import React, { useState } from 'react';
import { Check, FileText, MoveHorizontal, Play, Presentation, Sparkles, Table2 } from 'lucide-react';
import type { PortfolioItem } from '../../data/portfolioData';

type ComparisonMode = 'doc' | 'slide' | 'excel';

const COMPARISON_MODES: Array<{
  id: ComparisonMode;
  label: string;
  caption: string;
  Icon: React.FC<{ className?: string }>;
}> = [
  {
    id: 'doc',
    label: 'Word & Báo cáo',
    caption: 'Từ bản nháp nhảy dòng, gõ chấm mục lục thủ công sang tài liệu chuẩn khổ in A4.',
    Icon: FileText,
  },
  {
    id: 'slide',
    label: 'Slide Thuyết trình',
    caption: 'Từ trang chữ dày đặc khó theo dõi sang bố cục 3 trọng tâm sáng thoáng, có điểm nhấn.',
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
 * Thanh kéo so sánh Trước & Sau 3 chủ đề chất liệu 3D Porcelain (Chuột, Cảm ứng & Phím mũi tên WCAG 2.2 AA).
 */
export const InteractiveBeforeAfterDemo: React.FC = () => {
  const [splitPercent, setSplitPercent] = useState<number>(50);
  const [mode, setMode] = useState<ComparisonMode>('doc');

  const currentModeInfo = COMPARISON_MODES.find((m) => m.id === mode) ?? COMPARISON_MODES[0];

  return (
    <div className="elevated-3d-stage rounded-[2.25rem] p-5 sm:p-8">
      <div className="flex flex-col justify-between gap-4 pb-5 border-b border-[#DCEEFF] lg:flex-row lg:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDFFF] bg-[#EDF6FF] px-3 py-1 text-xs font-bold text-[#1F4E79] shadow-[inset_0_1px_0_#FFFFFF]">
            Trải nghiệm trực quan Trước & Sau
          </span>
          <h3 className="mt-2.5 text-lg sm:text-xl font-extrabold text-[#16324F]">
            Kéo thanh trượt để cảm nhận sự khác biệt khi qua tay Trạm
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-[#33506D]">{currentModeInfo.caption}</p>
        </div>

        {/* Bộ chuyển đổi 3 chủ đề Trước & Sau */}
        <div
          role="tablist"
          aria-label="Chọn loại sản phẩm để xem so sánh Trước và Sau"
          className="inline-flex flex-wrap gap-1.5 rounded-2xl bg-[#F5F9FC] p-1.5 border border-[#DCEEFF] shadow-[inset_0_1px_2px_rgba(22,50,79,0.05)]"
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
                className={`cursor-pointer inline-flex min-h-9.5 items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
                  isSelected
                    ? 'btn-tactile-primary text-white'
                    : 'text-[#33506D] hover:bg-white/80 hover:text-[#16324F]'
                }`}
              >
                <IconComp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Khung sân khấu so sánh 3D Recessed Frame */}
      <div className="relative mt-5 h-68 sm:h-76 w-full overflow-hidden rounded-2xl border border-[#BFDFFF] select-none bg-[#F5F9FC] shadow-[inset_0_2px_6px_rgba(22,50,79,0.06)]">
        {/* ================= LỚP SAU (BÊN PHẢI): BẢN ĐÃ QUA TAY TRẠM ================= */}
        {mode === 'doc' ? (
          <div className="absolute inset-0 flex flex-col justify-between bg-white p-4 sm:p-6">
            <div className="flex items-center justify-between border-b border-[#DCEEFF] pb-2.5">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#1F4E79] text-[11px] font-bold text-white shadow-2xs">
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
              <div className="col-span-5 rounded-xl bg-[#F5F9FC] p-3.5 border border-[#DCEEFF] shadow-[inset_0_1px_0_#FFFFFF]">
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

              <div className="col-span-7 rounded-xl bg-[#F5F9FC] p-3.5 border border-[#DCEEFF] shadow-[inset_0_1px_0_#FFFFFF]">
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
                { num: '01', title: 'Tối giản chữ trên màn chiếu', desc: 'Mỗi ý chính gói gọn trong 1 dòng dễ nhớ' },
                { num: '02', title: 'Phân cấp thị giác rõ ràng', desc: 'Học viên ngồi cuối lớp vẫn đọc sắc nét' },
                { num: '03', title: 'Sơ đồ hóa quy trình', desc: 'Dẫn dắt mạch nói tự nhiên, chuyên nghiệp' },
              ].map((card) => (
                <div
                  key={card.num}
                  className="rounded-2xl bg-white/12 p-3.5 border border-[#BFDFFF]/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]"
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

        {/* ================= LỚP TRƯỚC (BÊN TRÁI — CẮT THEO %): BẢN THÔ BAN ĐẦU ================= */}
        <div
          style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
          className="absolute inset-0 flex flex-col justify-between bg-[#EEF1F5] p-4 sm:p-6"
          aria-hidden="true"
        >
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
                  khiến cỡ chữ bị thu nhỏ lại chỉ còn 11pt, người ngồi từ hàng ghế thứ 3 trở đi khó
                  theo dõi được đâu là ý trọng tâm cần ghi nhớ...
                </p>
                <p>
                  - Không có khoảng nghỉ thị giác, màu chữ xám nhạt thiếu độ tương phản trên máy
                  chiếu phòng học sáng đèn...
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

        {/* Đường ranh giới & Nút kéo 3D Tactile Sapphire Knob */}
        <div
          style={{ left: `${splitPercent}%` }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-[#1F4E79] shadow-[0_0_12px_rgba(31,78,121,0.45)]"
        >
          <div className="btn-tactile-primary absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white ring-4 ring-white">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        {/* Input range chuẩn A11y phủ lên trên để kéo bằng chuột, chạm hoặc bàn phím */}
        <input
          type="range"
          min={10}
          max={90}
          value={splitPercent}
          onChange={(e) => setSplitPercent(Number(e.target.value))}
          aria-label={`Thanh trượt so sánh ${currentModeInfo.label} trước và sau khi Trạm chuẩn hóa`}
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#4C6A87]">
        <span>Mẹo: Chạm giữ thanh tròn ở giữa để kéo qua lại (hoặc dùng phím mũi tên ← →).</span>
        <span className="font-semibold text-[#1F4E79]">Sản phẩm mẫu minh họa năng lực</span>
      </div>
    </div>
  );
};

interface PortfolioCardArtworkProps {
  variant: PortfolioItem['visualVariant'];
}

export const PortfolioCardArtwork: React.FC<PortfolioCardArtworkProps> = ({ variant }) => {
  switch (variant) {
    case 'before-after-doc':
      return (
        <div className="grid h-44 w-full grid-cols-2 overflow-hidden rounded-2xl border border-[#DCEEFF] bg-[#F5F9FC] shadow-[inset_0_1px_2px_rgba(22,50,79,0.04)]">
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

    case 'photo-retouch':
      return (
        <div className="relative flex h-44 w-full items-center justify-between overflow-hidden rounded-2xl border border-[#DCEEFF] bg-gradient-to-br from-[#F5F9FC] via-[#DCEEFF]/75 to-[#BFDFFF]/65 p-4">
          <div className="w-1/2 pr-2">
            <div className="rounded-xl bg-white p-2.5 shadow-sm border border-[#DCEEFF]">
              <div className="text-[10px] font-bold text-[#1F4E79] uppercase">Thực đơn mùa mới</div>
              <div className="mt-1 text-xs font-bold text-[#16324F]">Trà Hoa Cúc Mật Ong</div>
              <div className="mt-2 space-y-1">
                <div className="h-1.5 w-full rounded bg-[#DCEEFF]" />
                <div className="h-1.5 w-3/4 rounded bg-[#DCEEFF]" />
              </div>
            </div>
          </div>
          <div className="relative flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl bg-white p-2 shadow-md border border-[#BFDFFF]">
            <svg viewBox="0 0 80 80" className="h-full w-full" aria-hidden="true">
              <circle cx="40" cy="42" r="28" fill="#DCEEFF" />
              <rect x="25" y="34" width="26" height="24" rx="6" fill="#1F4E79" />
              <path
                d="M51 39H55C57.8 39 60 41.2 60 44C60 46.8 57.8 49 55 49H51"
                stroke="#1F4E79"
                strokeWidth="3.5"
              />
              <path d="M32 27C32 23 35 21 35 18" stroke="#4C6A87" strokeWidth="2" strokeLinecap="round" />
              <path d="M40 27C40 23 43 21 43 18" stroke="#4C6A87" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="btn-tactile-primary absolute -top-1.5 -right-1.5 rounded-full px-2 py-0.5 text-[9px] font-bold">
              Cân sáng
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
                  className="rounded-xl bg-white/12 p-2 border border-[#BFDFFF]/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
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

    case 'video-reel':
      return (
        <div className="flex h-44 w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#DCEEFF] bg-gradient-to-br from-[#16324F] to-[#1F4E79] p-4 text-white">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold">
              <Play className="h-3 w-3 fill-current" /> 01:15 Full HD
            </span>
            <span className="text-[10px] text-[#DCEEFF]">Phụ đề tiếng Việt</span>
          </div>
          <div className="mx-auto my-1 rounded-xl bg-black/25 px-3 py-1.5 text-center text-[11px] font-medium text-[#DCEEFF] border border-white/15">
            “Mỗi khung hình nhỏ lưu lại một chặng đường đáng nhớ...”
          </div>
          <div className="space-y-1">
            <div className="flex gap-1">
              <div className="h-2.5 w-1/3 rounded bg-[#BFDFFF]" />
              <div className="h-2.5 w-2/5 rounded bg-[#DCEEFF]" />
              <div className="h-2.5 flex-1 rounded bg-[#BFDFFF]/75" />
            </div>
            <div className="h-1.5 w-full rounded bg-white/25" />
          </div>
        </div>
      );

    case 'ai-studio':
      return (
        <div className="flex h-44 w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#DCEEFF] bg-gradient-to-tr from-[#DCEEFF] via-[#F5F9FC] to-white p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#1F4E79] border border-[#BFDFFF] shadow-2xs">
              <Sparkles className="h-3 w-3" /> AI + Kiểm duyệt thủ công
            </span>
          </div>
          <div className="grid grid-cols-12 items-center gap-2">
            <div className="col-span-6 rounded-xl bg-white p-2.5 text-[10px] text-[#33506D] border border-[#DCEEFF]">
              <div className="font-bold text-[#16324F]">Định hướng ý tưởng</div>
              <div className="mt-1">Góc bàn đọc sách sáng sớm, tông xanh dịu ấm</div>
            </div>
            <div className="col-span-6 rounded-xl bg-[#1F4E79] p-2.5 text-[10px] text-white shadow-sm">
              <div className="font-bold">Tinh chỉnh tay</div>
              <div className="mt-1 text-[#DCEEFF]">Chuẩn nét chi tiết & đặt chữ tiếng Việt sắc sảo</div>
            </div>
          </div>
          <div className="text-[10px] font-medium text-[#4C6A87]">
            Minh bạch phạm vi sử dụng AI • Đồng nhất bảng màu thương hiệu
          </div>
        </div>
      );

    case 'web-landing':
      return (
        <div className="flex h-44 w-full flex-col overflow-hidden rounded-2xl border border-[#DCEEFF] bg-[#F5F9FC]">
          <div className="flex items-center gap-1.5 border-b border-[#DCEEFF] bg-white px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-[#BFDFFF]" />
            <span className="h-2 w-2 rounded-full bg-[#BFDFFF]" />
            <span className="ml-2 rounded bg-[#F5F9FC] px-2 py-0.5 text-[9px] font-medium text-[#4C6A87]">
              https://gioi-thieu-dich-vu.vn
            </span>
          </div>
          <div className="flex flex-1 items-center justify-between gap-3 p-3.5">
            <div className="space-y-1.5 flex-1">
              <div className="h-2.5 w-3/4 rounded bg-[#16324F]" />
              <div className="h-2 w-full rounded bg-[#BFDFFF]" />
              <div className="btn-tactile-primary mt-2 inline-block rounded-full px-2.5 py-1 text-[9px] font-bold">
                Để lại lời nhắn tư vấn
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
  }
};
