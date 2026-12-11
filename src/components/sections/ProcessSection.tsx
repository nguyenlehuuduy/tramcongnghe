import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  MessageSquareHeart,
  MessagesSquare,
} from 'lucide-react';
import { PROCESS_STEPS } from '../../data/faqData';

interface ProcessSectionProps {
  onStartRequest: () => void;
}

const STEP_ICONS = [MessageSquareHeart, MessagesSquare, FileCheck2];

export const ProcessSection: React.FC<ProcessSectionProps> = ({ onStartRequest }) => {
  return (
    <section
      id="quy-trinh"
      aria-labelledby="process-heading"
      className="healing-canvas-bg py-20 sm:py-26 border-t border-[#DCEEFF]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="elevated-3d-stage rounded-[2.5rem] p-6 sm:p-10 lg:p-14">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-[#BFDFFF] bg-white px-3.5 py-1 text-xs font-bold tracking-wider text-[#1F4E79] uppercase shadow-2xs">
              Cách Trạm đồng hành cùng bạn
            </span>
            <h2
              id="process-heading"
              className="mt-3.5 text-2xl font-extrabold tracking-tight text-[#16324F] sm:text-3xl lg:text-4xl"
            >
              Chỉ cần 3 bước, việc khó đã có Trạm.
            </h2>
            <p className="mt-3 text-base text-[#33506D]">
              Quy trình gọn nhẹ, rõ ràng ngay từ đầu để bạn luôn chủ động về thời gian và chi phí.
            </p>
          </div>

          {/* 3 Bước kết nối liền mạch trên thẻ 3D Porcelain */}
          <ol className="relative mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PROCESS_STEPS.map((step, index) => {
              const StepIcon = STEP_ICONS[index];
              return (
                <li
                  key={step.stepNumber}
                  className="porcelain-3d-card relative flex flex-col justify-between rounded-3xl p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center rounded-full border border-[#BFDFFF] bg-[#EDF6FF] px-3.5 py-1 text-xs font-extrabold text-[#1F4E79] shadow-[inset_0_1px_0_#FFFFFF]">
                        {step.stepNumber}
                      </span>
                      <span className="icon-jewel-3d inline-flex h-12 w-12 items-center justify-center rounded-2xl text-[#1F4E79]">
                        <StepIcon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-extrabold text-[#16324F]">{step.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#33506D]">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-start gap-2 rounded-2xl bg-[#F5F9FC] p-3.5 text-xs font-medium text-[#1F4E79] border border-[#DCEEFF] shadow-[inset_0_1px_0_#FFFFFF]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0F6A53]"
                      aria-hidden="true"
                    />
                    <span>{step.reassuranceNote}</span>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#BFDFFF]/80 pt-6 sm:flex-row sm:items-center">
            <p className="text-sm text-[#33506D]">
              Chưa chắc yêu cầu của mình có phù hợp không? Cứ nhắn thử, Trạm tư vấn hoàn toàn thoải
              mái.
            </p>
            <a
              href="#ghe-tram"
              onClick={(e) => {
                e.preventDefault();
                onStartRequest();
              }}
              className="btn-tactile-primary inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
            >
              <span>Bắt đầu chia sẻ với Trạm</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
