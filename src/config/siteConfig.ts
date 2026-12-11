export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface ContactChannelConfig {
  id: 'facebook' | 'messenger' | 'zalo' | 'email';
  label: string;
  description: string;
  actionLabel: string;
  href: string | null;
  isConfigured: boolean;
}

function cleanEnvValue(raw?: string): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function ensureHttpsUrl(raw: string | null): string | null {
  if (!raw) return null;
  if (/^https?:\/\//i.test(raw)) return raw;
  return `https://${raw.replace(/^\/+/, '')}`;
}

function normalizeZaloHref(rawZalo: string | null): string | null {
  if (!rawZalo) return null;
  if (/^https?:\/\//i.test(rawZalo)) return rawZalo;
  if (/^zalo\.me\//i.test(rawZalo)) return `https://${rawZalo}`;

  // Nếu cấu hình chỉ nhập số điện thoại (VD: 0358650975 hoặc +84 358 650 975) -> chuẩn hóa sang https://zalo.me/0...
  const compactPhone = rawZalo.replace(/[\s.\-()]/g, '');
  if (/^(\+?84|0)\d{8,10}$/.test(compactPhone)) {
    const domesticDigits = compactPhone.replace(/^\+?84/, '0');
    return `https://zalo.me/${domesticDigits}`;
  }

  return `https://zalo.me/${rawZalo.replace(/^\/+/, '')}`;
}

function normalizeMessengerHref(rawMessenger: string | null): string | null {
  if (!rawMessenger) return null;
  if (/^https?:\/\/(www\.)?m\.me\//i.test(rawMessenger)) return rawMessenger;
  if (/^m\.me\//i.test(rawMessenger)) return `https://${rawMessenger}`;

  // Nếu dán nhầm link Fanpage https://www.facebook.com/<username> vào biến Messenger -> tự chuyển sang https://m.me/<username>
  const fbSlugMatch = rawMessenger.match(
    /^(?:https?:\/\/)?(?:www\.)?facebook\.com\/([a-zA-Z0-9._-]+)\/?$/i,
  );
  if (fbSlugMatch && fbSlugMatch[1] && fbSlugMatch[1].toLowerCase() !== 'profile.php') {
    return `https://m.me/${fbSlugMatch[1]}`;
  }

  if (/^https?:\/\//i.test(rawMessenger)) return rawMessenger;
  return `https://m.me/${rawMessenger.replace(/^\/+/, '')}`;
}

function normalizeEmailHref(rawEmail: string | null): string | null {
  if (!rawEmail) return null;
  if (rawEmail.startsWith('mailto:')) return rawEmail;
  return `mailto:${rawEmail}`;
}

const rawFormspreeEndpoint = cleanEnvValue(import.meta.env.VITE_FORMSPREE_ENDPOINT);
const normalizedFacebookUrl = ensureHttpsUrl(cleanEnvValue(import.meta.env.VITE_CONTACT_FACEBOOK_URL));
const normalizedMessengerUrl = normalizeMessengerHref(
  cleanEnvValue(import.meta.env.VITE_CONTACT_MESSENGER_URL),
);
const normalizedZaloUrl = normalizeZaloHref(cleanEnvValue(import.meta.env.VITE_CONTACT_ZALO_URL));
const rawContactEmail = cleanEnvValue(import.meta.env.VITE_CONTACT_EMAIL);

export const SITE_CONFIG = {
  brand: {
    officialName: 'Trạm Hỗ Trợ Công Nghệ Số',
    shortName: 'Trạm',
    eyebrow: 'CÔNG NGHỆ DÀNH CHO MỌI NGƯỜI',
    sloganLine1: 'Bạn cứ nói điều mình cần.',
    sloganLine2: 'Phần công nghệ, để Trạm lo.',
    fullSlogan: 'Bạn cứ nói điều mình cần. Phần công nghệ, để Trạm lo.',
    mission: 'Mang công nghệ đến gần hơn với mọi người.',
    independentNotice:
      'Trạm Hỗ Trợ Công Nghệ Số là dịch vụ hỗ trợ công nghệ độc lập hoạt động theo yêu cầu, không trực thuộc hay đại diện cho bất kỳ cơ quan nhà nước hay chương trình công quyền nào.',
    logoWebp: '/brand/logo-512.webp',
    logoPng: '/brand/logo-256.png',
    ogBanner: '/brand/og-banner.jpg',
  },
  navigation: [
    { label: 'Trang chủ', href: '#trang-chu', sectionId: 'trang-chu' },
    { label: 'Sản phẩm mẫu', href: '#san-pham', sectionId: 'san-pham' },
    { label: 'Dịch vụ', href: '#dich-vu', sectionId: 'dich-vu' },
    { label: 'Về Trạm', href: '#ve-tram', sectionId: 've-tram' },
    { label: 'Liên hệ', href: '#lien-he', sectionId: 'lien-he' },
  ] satisfies NavItem[],
  form: {
    providerName: 'Formspree',
    endpoint: rawFormspreeEndpoint,
    isConfigured: Boolean(
      rawFormspreeEndpoint && /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(rawFormspreeEndpoint),
    ),
    successMessage:
      'Cảm ơn bạn đã ghé Trạm! Trạm đã tiếp nhận yêu cầu và sẽ liên hệ với bạn qua thông tin đã cung cấp.',
  },
  contactChannels: [
    {
      id: 'facebook',
      label: 'Facebook Fanpage',
      description: 'Theo dõi các mẹo công nghệ dễ hiểu và sản phẩm mẫu mới tại Trạm.',
      actionLabel: 'Ghé Fanpage của Trạm',
      href: normalizedFacebookUrl,
      isConfigured: Boolean(normalizedFacebookUrl),
    },
    {
      id: 'messenger',
      label: 'Messenger',
      description: 'Nhắn tin trực tiếp, gửi ảnh chụp màn hình hoặc mô tả nhanh việc đang cần.',
      actionLabel: 'Nhắn qua Messenger',
      href: normalizedMessengerUrl,
      isConfigured: Boolean(normalizedMessengerUrl),
    },
    {
      id: 'zalo',
      label: 'Zalo',
      description: 'Trao đổi thuận tiện, gửi file tài liệu và nhận phản hồi nhanh trên điện thoại.',
      actionLabel: 'Trò chuyện qua Zalo',
      href: normalizedZaloUrl,
      isConfigured: Boolean(normalizedZaloUrl),
    },
    {
      id: 'email',
      label: 'Email',
      description: rawContactEmail
        ? `Gửi nội dung chi tiết về địa chỉ ${rawContactEmail.replace(/^mailto:/, '')}.`
        : 'Phù hợp cho các yêu cầu dài, tài liệu công việc hoặc trao đổi theo đầu mục.',
      actionLabel: 'Gửi Email cho Trạm',
      href: normalizeEmailHref(rawContactEmail),
      isConfigured: Boolean(rawContactEmail),
    },
  ] satisfies ContactChannelConfig[],
} as const;
