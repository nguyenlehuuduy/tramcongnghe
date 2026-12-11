import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FileLock2,
  Info,
  Loader2,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  WandSparkles,
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { SERVICE_CATEGORIES } from '../../data/servicesData';

export interface RequestFormValues {
  fullName: string;
  contactInfo: string;
  serviceCategory: string;
  requestDetails: string;
  preferredDeadline: string;
  additionalNotes: string;
  privacyConsent: boolean;
  honeypot: string;
}

type ValidationErrors = Partial<Record<keyof RequestFormValues, string>>;

interface RequestFormSectionProps {
  preselectedService: string;
  promptHint: string;
  selectionSignal: number;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isValidEmailOrPhone(raw: string): boolean {
  const value = raw.trim();
  if (!value) return false;
  if (value.includes('@')) {
    return EMAIL_PATTERN.test(value);
  }
  const digitsOnly = value.replace(/[\s.\-()]/g, '');
  return /^(\+?84|0)\d{8,10}$/.test(digitsOnly) || /^\+?\d{9,15}$/.test(digitsOnly);
}

export const RequestFormSection: React.FC<RequestFormSectionProps> = ({
  preselectedService,
  promptHint,
  selectionSignal,
}) => {
  const [values, setValues] = useState<RequestFormValues>({
    fullName: '',
    contactInfo: '',
    serviceCategory: preselectedService || SERVICE_CATEGORIES[0].title,
    requestDetails: '',
    preferredDeadline: '',
    additionalNotes: '',
    privacyConsent: false,
    honeypot: '',
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'success' | 'error' | 'unconfigured'
  >('idle');
  const [serverErrorMessage, setServerErrorMessage] = useState<string>('');
  const [justPreselected, setJustPreselected] = useState(false);

  const inFlightLockRef = useRef(false);
  const lastSubmittedSignatureRef = useRef<string | null>(null);
  const detailsTextareaRef = useRef<HTMLTextAreaElement | null>(null);
  const statusBannerRef = useRef<HTMLDivElement | null>(null);
  const fullNameRef = useRef<HTMLInputElement | null>(null);
  const contactRef = useRef<HTMLInputElement | null>(null);
  const serviceRef = useRef<HTMLSelectElement | null>(null);
  const consentRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!preselectedService || selectionSignal === 0) return;

    setValues((prev) => ({
      ...prev,
      serviceCategory: preselectedService,
    }));
    setErrors((prev) => ({ ...prev, serviceCategory: undefined }));
    setJustPreselected(true);

    const timer = window.setTimeout(() => {
      detailsTextareaRef.current?.focus({ preventScroll: true });
    }, 350);

    const badgeTimer = window.setTimeout(() => {
      setJustPreselected(false);
    }, 3200);

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(badgeTimer);
    };
  }, [preselectedService, selectionSignal]);

  const validateForm = (data: RequestFormValues): ValidationErrors => {
    const nextErrors: ValidationErrors = {};

    if (data.fullName.trim().length < 2) {
      nextErrors.fullName = 'Vui lòng cho Trạm biết tên hoặc cách xưng hô với bạn.';
    }

    if (!isValidEmailOrPhone(data.contactInfo)) {
      nextErrors.contactInfo =
        'Vui lòng nhập địa chỉ Email hoặc số điện thoại hợp lệ để Trạm liên hệ lại.';
    }

    if (!data.serviceCategory.trim()) {
      nextErrors.serviceCategory = 'Vui lòng chọn một nhóm dịch vụ gần nhất với nhu cầu của bạn.';
    }

    if (data.requestDetails.trim().length < 10) {
      nextErrors.requestDetails =
        'Vui lòng mô tả ngắn gọn điều bạn đang cần hỗ trợ (ít nhất khoảng 1 câu ngắn).';
    }

    if (!data.privacyConsent) {
      nextErrors.privacyConsent =
        'Vui lòng xác nhận đồng ý để Trạm sử dụng thông tin này liên hệ tư vấn cho bạn.';
    }

    return nextErrors;
  };

  const focusFirstInvalidField = (validationErrors: ValidationErrors) => {
    if (validationErrors.fullName) {
      fullNameRef.current?.focus();
    } else if (validationErrors.contactInfo) {
      contactRef.current?.focus();
    } else if (validationErrors.serviceCategory) {
      serviceRef.current?.focus();
    } else if (validationErrors.requestDetails) {
      detailsTextareaRef.current?.focus();
    } else if (validationErrors.privacyConsent) {
      consentRef.current?.focus();
    }
  };

  const handleFieldChange = <K extends keyof RequestFormValues>(
    field: K,
    fieldValue: RequestFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: fieldValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitStatus === 'error' || submitStatus === 'unconfigured') {
      setSubmitStatus('idle');
      setServerErrorMessage('');
    }
  };

  const handleApplyQuickPrompt = (template: string) => {
    handleFieldChange('requestDetails', template);
    window.setTimeout(() => {
      const el = detailsTextareaRef.current;
      if (el) {
        el.focus();
        el.setSelectionRange(template.length, template.length);
      }
    }, 20);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (inFlightLockRef.current || isSubmitting) return;
    if (values.honeypot.trim().length > 0) return;

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      focusFirstInvalidField(validationErrors);
      return;
    }

    if (!SITE_CONFIG.form.isConfigured || !SITE_CONFIG.form.endpoint) {
      setSubmitStatus('unconfigured');
      window.setTimeout(() => statusBannerRef.current?.focus(), 50);
      return;
    }

    const submissionSignature = `${values.fullName.trim()}|${values.contactInfo.trim()}|${values.serviceCategory}|${values.requestDetails.trim()}`;
    if (lastSubmittedSignatureRef.current === submissionSignature) {
      setSubmitStatus('error');
      setServerErrorMessage(
        'Yêu cầu này vừa được gửi đến Trạm rồi. Nếu muốn bổ sung thông tin mới, bạn hãy chỉnh sửa nội dung trước khi gửi lại nhé.',
      );
      window.setTimeout(() => statusBannerRef.current?.focus(), 50);
      return;
    }

    inFlightLockRef.current = true;
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setServerErrorMessage('');

    try {
      const contactTrimmed = values.contactInfo.trim();
      const payload: Record<string, string> = {
        _subject: `[Trạm Hỗ Trợ Công Nghệ Số] Yêu cầu mới: ${values.serviceCategory} — ${values.fullName.trim()}`,
        'Họ và tên': values.fullName.trim(),
        'Thông tin liên hệ': contactTrimmed,
        'Nhóm dịch vụ': values.serviceCategory,
        'Nội dung cần hỗ trợ': values.requestDetails.trim(),
        'Thời hạn mong muốn': values.preferredDeadline.trim() || 'Không ghi chú thời hạn cụ thể',
        'Ghi chú bổ sung': values.additionalNotes.trim() || 'Không có',
        'Xác nhận quyền riêng tư': 'Đã đồng ý để Trạm liên hệ tư vấn',
        _gotcha: values.honeypot,
      };

      if (EMAIL_PATTERN.test(contactTrimmed)) {
        payload.email = contactTrimmed;
      }

      const response = await fetch(SITE_CONFIG.form.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const responseData = (await response.json().catch(() => null)) as {
        ok?: boolean;
        errors?: Array<{ field?: string; message?: string }>;
      } | null;

      if (response.ok) {
        lastSubmittedSignatureRef.current = submissionSignature;
        setSubmitStatus('success');
        window.setTimeout(() => statusBannerRef.current?.focus(), 50);
      } else {
        const providerDetails = responseData?.errors
          ?.map((err) => err.message)
          .filter(Boolean)
          .join(' ');
        setSubmitStatus('error');
        setServerErrorMessage(
          providerDetails
            ? `Hệ thống tiếp nhận báo lỗi: ${providerDetails}`
            : 'Hiện chưa thể gửi biểu mẫu do gián đoạn kết nối với cổng email. Bạn vui lòng thử lại sau ít phút hoặc liên hệ qua các kênh bên dưới nhé.',
        );
        window.setTimeout(() => statusBannerRef.current?.focus(), 50);
      }
    } catch {
      setSubmitStatus('error');
      setServerErrorMessage(
        'Không thể kết nối mạng để gửi yêu cầu lúc này. Vui lòng kiểm tra kết nối Internet của bạn và thử lại nhé.',
      );
      window.setTimeout(() => statusBannerRef.current?.focus(), 50);
    } finally {
      inFlightLockRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleResetForNewRequest = () => {
    setValues((prev) => ({
      ...prev,
      requestDetails: '',
      preferredDeadline: '',
      additionalNotes: '',
      honeypot: '',
    }));
    setErrors({});
    setSubmitStatus('idle');
    setServerErrorMessage('');
  };

  const activeServiceObj =
    SERVICE_CATEGORIES.find((c) => c.title === values.serviceCategory) ?? SERVICE_CATEGORIES[0];

  const activeCategoryHint =
    promptHint ||
    activeServiceObj.customerPromptHint ||
    'Ví dụ: Mô tả ngắn gọn công việc bạn đang cần làm và kết quả bạn mong muốn nhận được...';

  return (
    <section
      id="ghe-tram"
      aria-labelledby="request-form-heading"
      className="healing-canvas-bg py-20 sm:py-26 border-t border-[#DCEEFF]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Cột trái: Hướng dẫn nhẹ nhàng & Cam kết không thu file nhạy cảm */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDFFF] bg-white px-3.5 py-1 text-xs font-bold tracking-wider text-[#1F4E79] uppercase shadow-2xs">
              Gửi lời nhắn cho Trạm
            </span>
            <h2
              id="request-form-heading"
              className="mt-3.5 text-2xl font-extrabold tracking-tight text-[#16324F] sm:text-3xl lg:text-4xl"
            >
              Ghé Trạm nhé!
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#33506D]">
              Chia sẻ điều bạn cần. Trạm sẽ xem xét, tư vấn và liên hệ lại với bạn.
            </p>

            <div className="mt-8 space-y-4">
              <div className="porcelain-3d-card rounded-3xl p-5 sm:p-6">
                <div className="flex items-center gap-2.5 text-sm font-bold text-[#16324F]">
                  <span className="icon-jewel-3d inline-flex h-9 w-9 items-center justify-center rounded-xl">
                    <Sparkles className="h-4 w-4 text-[#1F4E79]" aria-hidden="true" />
                  </span>
                  <span>Mẹo nhỏ khi nhắn cho Trạm</span>
                </div>
                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#33506D]">
                  Bạn cứ viết tự nhiên như đang kể chuyện: hiện tại bạn đang có gì (bản nháp, hình
                  chụp, ý tưởng...) và bạn muốn kết quả cuối cùng trông như thế nào. Hoặc chạm vào{' '}
                  <strong className="font-semibold text-[#16324F]">các câu gợi ý sẵn</strong> bên
                  cạnh để điền nhanh!
                </p>
              </div>

              <div className="porcelain-3d-card rounded-3xl p-5 sm:p-6">
                <div className="flex items-center gap-2.5 text-sm font-bold text-[#16324F]">
                  <span className="icon-jewel-3d inline-flex h-9 w-9 items-center justify-center rounded-xl">
                    <FileLock2 className="h-4 w-4 text-[#1F4E79]" aria-hidden="true" />
                  </span>
                  <span>An toàn cho tài liệu riêng của bạn</span>
                </div>
                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#33506D]">
                  Ở bước đầu tiên này, Trạm{' '}
                  <strong className="font-semibold text-[#16324F]">
                    chưa yêu cầu tải lên tệp đính kèm
                  </strong>{' '}
                  để bảo vệ dữ liệu của bạn. Sau khi Trạm liên hệ tư vấn và hai bên thống nhất, bạn
                  mới gửi file qua kênh trao đổi riêng.
                </p>
              </div>
            </div>
          </div>

          {/* Cột phải: Thẻ biểu mẫu 3D Porcelain Slab */}
          <div className="lg:col-span-7">
            <div className="elevated-3d-stage rounded-[2.25rem] p-6 sm:p-8 lg:p-10">
              {/* Thông báo minh bạch khi môi trường chưa gắn mã Formspree */}
              {!SITE_CONFIG.form.isConfigured ? (
                <div
                  role="note"
                  className="mb-6 flex items-start gap-3 rounded-2xl border border-[#F5D8B5] bg-[#FEF6EC] p-4 text-xs sm:text-sm text-[#7C4A15] shadow-[inset_0_1px_0_#FFFFFF]"
                >
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#9A5B1A]" aria-hidden="true" />
                  <div>
                    <p className="font-bold">
                      Cổng nhận biểu mẫu Email ({SITE_CONFIG.form.providerName}) đang chờ kết nối
                    </p>
                    <p className="mt-1 leading-relaxed">
                      Biến cấu hình{' '}
                      <code className="rounded bg-white/80 px-1.5 py-0.5 font-mono text-xs">
                        VITE_FORMSPREE_ENDPOINT
                      </code>{' '}
                      chưa được thiết lập nên trang sẽ không giả lập gửi thành công. Sau khi điền
                      endpoint Formspree vào tệp cấu hình, yêu cầu sẽ được gửi trực tiếp về hộp thư
                      của Trạm.
                    </p>
                  </div>
                </div>
              ) : null}

              {submitStatus === 'success' ? (
                <div
                  ref={statusBannerRef}
                  tabIndex={-1}
                  role="status"
                  aria-live="polite"
                  className="rounded-3xl border border-[#B5E4D5] bg-[#E8F7F2] p-6 sm:p-8 text-center shadow-[inset_0_1px_0_#FFFFFF]"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#0F6A53] shadow-sm">
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold text-[#16324F]">
                    Trạm đã nhận được lời nhắn của bạn
                  </h3>
                  <p className="mx-auto mt-2.5 max-w-md text-sm sm:text-base leading-relaxed text-[#0F6A53] font-medium">
                    {SITE_CONFIG.form.successMessage}
                  </p>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={handleResetForNewRequest}
                      className="btn-tactile-secondary cursor-pointer inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Gửi thêm một yêu cầu khác</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {submitStatus === 'unconfigured' ? (
                    <div
                      ref={statusBannerRef}
                      tabIndex={-1}
                      role="alert"
                      className="flex items-start gap-3 rounded-2xl border border-[#F5D8B5] bg-[#FEF6EC] p-4 text-sm text-[#7C4A15]"
                    >
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="font-bold">Chưa thể gửi yêu cầu qua Email lúc này</p>
                        <p className="mt-1 text-xs sm:text-sm leading-relaxed">
                          Biểu mẫu đã kiểm tra hợp lệ thông tin bạn nhập, nhưng cổng email{' '}
                          {SITE_CONFIG.form.providerName} chưa được kích hoạt trên môi trường này.
                          Vui lòng cấu hình{' '}
                          <code className="font-mono text-xs">VITE_FORMSPREE_ENDPOINT</code> hoặc
                          liên hệ qua các kênh đã mở ở bên dưới.
                        </p>
                      </div>
                    </div>
                  ) : null}

                  {submitStatus === 'error' ? (
                    <div
                      ref={statusBannerRef}
                      tabIndex={-1}
                      role="alert"
                      className="flex items-start gap-3 rounded-2xl border border-[#F4C7CE] bg-[#FDF2F4] p-4 text-sm text-[#A62639]"
                    >
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="font-bold">Gửi yêu cầu chưa thành công</p>
                        <p className="mt-1 text-xs sm:text-sm leading-relaxed">
                          {serverErrorMessage}
                        </p>
                      </div>
                    </div>
                  ) : null}

                  {/* Honeypot */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="tram-website-gotcha">
                      Vui lòng để trống ô này nếu bạn là người dùng thật
                    </label>
                    <input
                      id="tram-website-gotcha"
                      name="_gotcha"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.honeypot}
                      onChange={(e) => handleFieldChange('honeypot', e.target.value)}
                    />
                  </div>

                  {/* Hàng 1: Họ và tên + Email / SĐT */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="field-full-name"
                        className="block text-sm font-bold text-[#16324F]"
                      >
                        Họ và tên <span className="text-[#A62639]">*</span>
                      </label>
                      <input
                        ref={fullNameRef}
                        id="field-full-name"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Ví dụ: Minh Anh"
                        value={values.fullName}
                        onChange={(e) => handleFieldChange('fullName', e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                        className={`input-porcelain-well mt-1.5 block min-h-12 w-full rounded-xl border px-4 py-2.5 text-base text-[#16324F] placeholder:text-[#4C6A87]/65 transition-all ${
                          errors.fullName
                            ? 'border-[#A62639] !bg-[#FDF2F4]/50'
                            : 'border-[#BFDFFF] focus:border-[#1F4E79]'
                        }`}
                      />
                      {errors.fullName ? (
                        <p
                          id="error-full-name"
                          className="mt-1.5 text-xs font-medium text-[#A62639]"
                        >
                          {errors.fullName}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="field-contact-info"
                        className="block text-sm font-bold text-[#16324F]"
                      >
                        Email hoặc số điện thoại liên hệ <span className="text-[#A62639]">*</span>
                      </label>
                      <input
                        ref={contactRef}
                        id="field-contact-info"
                        name="contactInfo"
                        type="text"
                        required
                        autoComplete="email"
                        placeholder="Email hoặc SĐT / Zalo của bạn"
                        value={values.contactInfo}
                        onChange={(e) => handleFieldChange('contactInfo', e.target.value)}
                        aria-invalid={Boolean(errors.contactInfo)}
                        aria-describedby={errors.contactInfo ? 'error-contact-info' : undefined}
                        className={`input-porcelain-well mt-1.5 block min-h-12 w-full rounded-xl border px-4 py-2.5 text-base text-[#16324F] placeholder:text-[#4C6A87]/65 transition-all ${
                          errors.contactInfo
                            ? 'border-[#A62639] !bg-[#FDF2F4]/50'
                            : 'border-[#BFDFFF] focus:border-[#1F4E79]'
                        }`}
                      />
                      {errors.contactInfo ? (
                        <p
                          id="error-contact-info"
                          className="mt-1.5 text-xs font-medium text-[#A62639]"
                        >
                          {errors.contactInfo}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  {/* Hàng 2: Nhóm dịch vụ */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label
                        htmlFor="field-service-category"
                        className="block text-sm font-bold text-[#16324F]"
                      >
                        Nhóm dịch vụ <span className="text-[#A62639]">*</span>
                      </label>
                      {justPreselected ? (
                        <span
                          role="status"
                          aria-live="polite"
                          className="rounded-full bg-[#DCEEFF] px-3 py-0.5 text-xs font-bold text-[#1F4E79] border border-[#BFDFFF]"
                        >
                          Đã chọn sẵn theo mục bạn vừa bấm
                        </span>
                      ) : null}
                    </div>
                    <select
                      ref={serviceRef}
                      id="field-service-category"
                      name="serviceCategory"
                      required
                      value={values.serviceCategory}
                      onChange={(e) => handleFieldChange('serviceCategory', e.target.value)}
                      aria-invalid={Boolean(errors.serviceCategory)}
                      aria-describedby={
                        errors.serviceCategory ? 'error-service-category' : undefined
                      }
                      className={`input-porcelain-well mt-1.5 block min-h-12 w-full cursor-pointer rounded-xl border px-4 py-2.5 text-base text-[#16324F] transition-all ${
                        justPreselected
                          ? 'border-[#1F4E79] !bg-[#EAF5FF] ring-2 ring-[#BFDFFF]'
                          : errors.serviceCategory
                            ? 'border-[#A62639] !bg-[#FDF2F4]/50'
                            : 'border-[#BFDFFF] focus:border-[#1F4E79]'
                      }`}
                    >
                      {SERVICE_CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.title}>
                          {cat.order}. {cat.title}
                        </option>
                      ))}
                    </select>
                    {errors.serviceCategory ? (
                      <p
                        id="error-service-category"
                        className="mt-1.5 text-xs font-medium text-[#A62639]"
                      >
                        {errors.serviceCategory}
                      </p>
                    ) : null}
                  </div>

                  {/* Hàng 3: Gợi ý câu mẫu 1 chạm (One-Tap Prompt Chips) + Nội dung cần hỗ trợ */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label
                        htmlFor="field-request-details"
                        className="block text-sm font-bold text-[#16324F]"
                      >
                        Nội dung cần hỗ trợ <span className="text-[#A62639]">*</span>
                      </label>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#4C6A87]">
                        <WandSparkles className="h-3.5 w-3.5 text-[#1F4E79]" aria-hidden="true" />
                        Chạm gợi ý bên dưới để điền nhanh:
                      </span>
                    </div>

                    {/* Dải 3 One-Tap Prompt Chips theo đúng dịch vụ đang chọn */}
                    <div
                      className="mt-2 flex flex-wrap gap-2"
                      aria-label="Các câu mẫu gợi ý theo nhóm dịch vụ đang chọn"
                    >
                      {activeServiceObj.quickPrompts.map((chip) => (
                        <button
                          key={chip.label}
                          type="button"
                          onClick={() => handleApplyQuickPrompt(chip.template)}
                          className="btn-tactile-secondary cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#1F4E79] hover:text-[#16324F]"
                        >
                          + {chip.label}
                        </button>
                      ))}
                    </div>

                    <textarea
                      ref={detailsTextareaRef}
                      id="field-request-details"
                      name="requestDetails"
                      required
                      rows={4}
                      placeholder={activeCategoryHint}
                      value={values.requestDetails}
                      onChange={(e) => handleFieldChange('requestDetails', e.target.value)}
                      aria-invalid={Boolean(errors.requestDetails)}
                      aria-describedby={
                        errors.requestDetails
                          ? 'error-request-details hint-request-details'
                          : 'hint-request-details'
                      }
                      className={`input-porcelain-well mt-2.5 block w-full rounded-xl border px-4 py-3 text-base text-[#16324F] placeholder:text-[#4C6A87]/65 transition-all ${
                        errors.requestDetails
                          ? 'border-[#A62639] !bg-[#FDF2F4]/50'
                          : 'border-[#BFDFFF] focus:border-[#1F4E79]'
                      }`}
                    />
                    <p id="hint-request-details" className="mt-1.5 text-xs text-[#4C6A87]">
                      Bạn có thể chọn một gợi ý phía trên rồi sửa lại vài chữ cho đúng ý mình nhất.
                    </p>
                    {errors.requestDetails ? (
                      <p
                        id="error-request-details"
                        className="mt-1 text-xs font-medium text-[#A62639]"
                      >
                        {errors.requestDetails}
                      </p>
                    ) : null}
                  </div>

                  {/* Hàng 4: Thời hạn mong muốn & Ghi chú bổ sung */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="field-preferred-deadline"
                        className="block text-sm font-bold text-[#16324F]"
                      >
                        Thời hạn mong muốn{' '}
                        <span className="font-normal text-xs text-[#4C6A87]">(Tùy chọn)</span>
                      </label>
                      <input
                        id="field-preferred-deadline"
                        name="preferredDeadline"
                        type="text"
                        placeholder="Ví dụ: Trong tuần này / Trước thứ Sáu"
                        value={values.preferredDeadline}
                        onChange={(e) => handleFieldChange('preferredDeadline', e.target.value)}
                        className="input-porcelain-well mt-1.5 block min-h-12 w-full rounded-xl border border-[#BFDFFF] px-4 py-2.5 text-base text-[#16324F] placeholder:text-[#4C6A87]/65 transition-all focus:border-[#1F4E79]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="field-additional-notes"
                        className="block text-sm font-bold text-[#16324F]"
                      >
                        Ghi chú bổ sung{' '}
                        <span className="font-normal text-xs text-[#4C6A87]">(Tùy chọn)</span>
                      </label>
                      <input
                        id="field-additional-notes"
                        name="additionalNotes"
                        type="text"
                        placeholder="Ví dụ: Khung giờ tiện nghe máy / nhắn Zalo"
                        value={values.additionalNotes}
                        onChange={(e) => handleFieldChange('additionalNotes', e.target.value)}
                        className="input-porcelain-well mt-1.5 block min-h-12 w-full rounded-xl border border-[#BFDFFF] px-4 py-2.5 text-base text-[#16324F] placeholder:text-[#4C6A87]/65 transition-all focus:border-[#1F4E79]"
                      />
                    </div>
                  </div>

                  {/* Hàng 5: Checkbox đồng ý quyền riêng tư */}
                  <div className="rounded-2xl bg-[#F5F9FC] p-4 border border-[#DCEEFF] shadow-[inset_0_1px_0_#FFFFFF]">
                    <div className="flex items-start gap-3">
                      <input
                        ref={consentRef}
                        id="field-privacy-consent"
                        name="privacyConsent"
                        type="checkbox"
                        checked={values.privacyConsent}
                        onChange={(e) => handleFieldChange('privacyConsent', e.target.checked)}
                        aria-invalid={Boolean(errors.privacyConsent)}
                        aria-describedby={
                          errors.privacyConsent ? 'error-privacy-consent' : undefined
                        }
                        className="mt-1 h-5 w-5 shrink-0 cursor-pointer rounded border-[#1F4E79] accent-[#1F4E79]"
                      />
                      <label
                        htmlFor="field-privacy-consent"
                        className="cursor-pointer text-xs sm:text-sm leading-relaxed text-[#33506D]"
                      >
                        Mình đồng ý để{' '}
                        <strong className="text-[#16324F]">Trạm Hỗ Trợ Công Nghệ Số</strong> tiếp
                        nhận các thông tin trên nhằm mục đích xem xét yêu cầu, tư vấn giải pháp và
                        liên hệ phản hồi. <span className="text-[#A62639]">*</span>
                      </label>
                    </div>
                    {errors.privacyConsent ? (
                      <p
                        id="error-privacy-consent"
                        className="mt-2 pl-8 text-xs font-medium text-[#A62639]"
                      >
                        {errors.privacyConsent}
                      </p>
                    ) : null}
                  </div>

                  {/* Nút gửi 3D Tactile Capsule */}
                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-tactile-primary cursor-pointer inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-base font-bold disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                          <span>Đang gửi yêu cầu đến Trạm...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          <span>Gửi yêu cầu để Trạm tư vấn</span>
                        </>
                      )}
                    </button>

                    {/* Micro-trust cam kết quy trình dưới nút gửi */}
                    <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-[#4C6A87]">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#0F6A53]" aria-hidden="true" />
                      <span>
                        Tư vấn & báo giá rõ trước khi làm • Chỉ thực hiện khi bạn hoàn toàn đồng ý
                      </span>
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
