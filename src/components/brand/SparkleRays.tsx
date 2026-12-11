import React from 'react';

interface SparkleRaysProps {
  className?: string;
}

/**
 * Ba nét tia sáng đặc trưng được trích xuất từ biểu trưng chính thức của Trạm (avata.png & banner.png),
 * tạo điểm nhấn nhận diện tinh tế, ấm áp và thân thiện.
 */
export const SparkleRays: React.FC<SparkleRaysProps> = ({ className = 'h-5 w-5 text-[#1F4E79]' }) => {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M7 13L10.5 4.5"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M13.5 16.5L21.5 9.5"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M16.5 22L24.5 19.5"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
};
