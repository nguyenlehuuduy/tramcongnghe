export type PortfolioCategoryKey =
  | 'all'
  | 'before-after'
  | 'image-editing'
  | 'video-production'
  | 'presentation'
  | 'excel-dashboard'
  | 'ai-creativity'
  | 'website';

export interface PortfolioItem {
  id: string;
  category: Exclude<PortfolioCategoryKey, 'all'>;
  categoryLabel: string;
  demoBadge: string;
  title: string;
  subtitle: string;
  relatedServiceTitle: string;
  scenarioBrief: string;
  howTramSolvedIt: string[];
  deliverableSummary: string;
  visualVariant:
    | 'before-after-doc'
    | 'photo-retouch'
    | 'video-reel'
    | 'slide-deck'
    | 'excel-sheet'
    | 'ai-studio'
    | 'web-landing';
}

export const PORTFOLIO_FILTERS: { id: PortfolioCategoryKey; label: string }[] = [
  { id: 'all', label: 'Tất cả mẫu minh họa' },
  { id: 'before-after', label: 'Trước & Sau' },
  { id: 'image-editing', label: 'Chỉnh sửa ảnh' },
  { id: 'video-production', label: 'Dựng video' },
  { id: 'presentation', label: 'Thiết kế Slide' },
  { id: 'excel-dashboard', label: 'Excel Dashboard' },
  { id: 'ai-creativity', label: 'Sáng tạo AI' },
  { id: 'website', label: 'Website' },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'demo-before-after-report',
    category: 'before-after',
    categoryLabel: 'Dự án Trước & Sau',
    demoBadge: 'Sản phẩm mẫu minh họa',
    title: 'Chuẩn hóa tài liệu báo cáo & cẩm nang hướng dẫn 36 trang',
    subtitle: 'Từ bản nháp lệch lề, rối phông chữ sang tài liệu đồng bộ, có mục lục tự động và bảng biểu sáng rõ.',
    relatedServiceTitle: 'Word, PDF và tài liệu',
    scenarioBrief:
      'Tình huống mô phỏng: Bản thảo tổng kết được ghép từ nhiều người soạn khác nhau nên sai lệch cỡ chữ, bảng tràn khổ giấy A4 và mất nhiều giờ chỉnh tay vẫn nhảy dòng.',
    howTramSolvedIt: [
      'Thiết lập lại hệ thống Heading chuẩn và mục lục tự động cập nhật chỉ với một cú nhấp.',
      'Đồng bộ bảng màu thương hiệu nhẹ nhàng, căn chỉnh lại toàn bộ bảng số liệu vừa khít khổ in.',
      'Xuất song song bản Word dễ chỉnh sửa về sau và bản PDF khóa định dạng sắc nét.',
    ],
    deliverableSummary: 'File .docx chuẩn hệ thống Style + File .pdf sẵn sàng gửi đối tác hoặc in ấn.',
    visualVariant: 'before-after-doc',
  },
  {
    id: 'demo-image-menu-retouch',
    category: 'image-editing',
    categoryLabel: 'Chỉnh sửa hình ảnh',
    demoBadge: 'Sản phẩm mẫu minh họa',
    title: 'Làm sáng ảnh chụp sản phẩm thủ công & trình bày thẻ thực đơn',
    subtitle: 'Cân bằng ánh sáng tự nhiên từ ảnh chụp điện thoại, tách nền gọn gàng và dàn trang menu ấm áp.',
    relatedServiceTitle: 'Thiết kế và chỉnh sửa hình ảnh',
    scenarioBrief:
      'Tình huống mô phỏng: Tiệm trà và bánh nhà làm tự chụp ảnh sản phẩm dưới đèn phòng hơi tối, nền lộn xộn nhưng muốn giữ vẻ chân thật của món ăn chứ không ghép ảo.',
    howTramSolvedIt: [
      'Khử ám vàng ánh đèn, nâng độ trong và giữ nguyên kết cấu tự nhiên của món bánh.',
      'Làm sạch hậu cảnh, đặt bố cục thông thoáng kèm tên món và ghi chú thành phần dễ đọc.',
      'Chuẩn bị đủ kích thước cho cả in ấn tại quầy lẫn đăng bài trên điện thoại.',
    ],
    deliverableSummary: 'Bộ ảnh sản phẩm đã chỉnh màu + File thiết kế thực đơn khổ A4 & tỉ lệ dọc đăng mạng xã hội.',
    visualVariant: 'photo-retouch',
  },
  {
    id: 'demo-presentation-educator',
    category: 'presentation',
    categoryLabel: 'Thiết kế bài thuyết trình',
    demoBadge: 'Sản phẩm mẫu minh họa',
    title: 'Bộ slide bài giảng & thuyết trình chuyên đề dễ theo dõi',
    subtitle: 'Chuyển hóa trang văn bản dày đặc thành bố cục trực quan có sơ đồ tóm tắt và nhịp nghỉ cho mắt.',
    relatedServiceTitle: 'PowerPoint và thiết kế slide',
    scenarioBrief:
      'Tình huống mô phỏng: Giảng viên có nội dung chuyên môn rất tâm huyết nhưng slide cũ chứa quá nhiều chữ nhỏ, người ngồi xa khó nắm bắt ý chính.',
    howTramSolvedIt: [
      'Chắt lọc mỗi slide một thông điệp trọng tâm, thay đoạn văn dài bằng sơ đồ 3 nhánh trực quan.',
      'Sử dụng cặp chữ Be Vietnam Pro độ tương phản cao, đảm bảo chiếu lên màn chiếu lớp học vẫn rõ nét.',
      'Bàn giao file PowerPoint gốc sử dụng sẵn thành phần cơ bản để thầy cô tự sửa chữ dễ dàng.',
    ],
    deliverableSummary: 'File .pptx 18 trang hoàn chỉnh + Bộ trang mẫu (Master Slide) tái sử dụng được lâu dài.',
    visualVariant: 'slide-deck',
  },
  {
    id: 'demo-excel-small-biz',
    category: 'excel-dashboard',
    categoryLabel: 'Excel Dashboard',
    demoBadge: 'Sản phẩm mẫu minh họa',
    title: 'Bảng theo dõi thu chi & tồn kho gọn nhẹ cho cửa hàng nhỏ',
    subtitle: 'Chỉ cần nhập dòng bán hàng hằng ngày, bảng tự động tổng hợp doanh thu, nhóm hàng bán chạy và cảnh báo sắp hết kho.',
    relatedServiceTitle: 'Excel và xử lý dữ liệu',
    scenarioBrief:
      'Tình huống mô phỏng: Chủ cửa hàng ngại phần mềm kế toán nhiều nút phức tạp, chỉ cần một file Excel quen thuộc nhưng không bị sai công thức khi thêm dòng mới.',
    howTramSolvedIt: [
      'Tách riêng vùng "Nhập liệu hằng ngày" đơn giản và trang "Tổng quan tháng" khóa công thức an toàn.',
      'Thiết kế thẻ chỉ số to, rõ cùng biểu đồ thanh nhẹ nhàng giúp nhìn ngay kết quả cuối tuần.',
      'Đính kèm tờ hướng dẫn 5 bước ngắn gọn ngay trong sheet đầu tiên.',
    ],
    deliverableSummary: 'File Excel / Google Sheets tự động hóa công thức + Hướng dẫn thao tác trực quan.',
    visualVariant: 'excel-sheet',
  },
  {
    id: 'demo-video-memory-story',
    category: 'video-production',
    categoryLabel: 'Sản xuất & dựng video',
    demoBadge: 'Sản phẩm mẫu minh họa',
    title: 'Biên tập video hành trình & giới thiệu câu chuyện thương hiệu ngắn',
    subtitle: 'Chọn lọc khoảnh khắc đắt giá từ nhiều clip điện thoại rời rạc, cân âm lượng êm tai và chèn phụ đề tiếng Việt chỉn chu.',
    relatedServiceTitle: 'Sản xuất và chỉnh sửa video',
    scenarioBrief:
      'Tình huống mô phỏng: Khách hàng quay được nhiều đoạn clip hậu trường chân thực nhưng rung lắc, âm thanh lúc to lúc nhỏ và chưa có mạch kể chuyện.',
    howTramSolvedIt: [
      'Sắp xếp lại mạch hình mở đầu — điểm nhấn — lời kết gọn trong 75 giây thu hút.',
      'Chỉnh màu trong trẻo đồng nhất giữa các cảnh quay sáng tối khác nhau, lọc bớt tiếng ồn nền.',
      'Chèn phụ đề tiếng Việt rõ ràng trên mọi kích thước màn hình điện thoại.',
    ],
    deliverableSummary: 'File video Full HD (16:9 hoặc 9:16) dung lượng tối ưu, sẵn sàng đăng tải hoặc lưu trữ.',
    visualVariant: 'video-reel',
  },
  {
    id: 'demo-ai-creative-assisted',
    category: 'ai-creativity',
    categoryLabel: 'Sáng tạo cùng AI',
    demoBadge: 'Sản phẩm mẫu minh họa',
    title: 'Minh họa bối cảnh ý tưởng bằng AI kết hợp tinh chỉnh thủ công',
    subtitle: 'Dùng AI để phác thảo nhanh không gian sáng tạo, sau đó con người kiểm soát chi tiết, ánh sáng và chữ tiếng Việt chuẩn xác.',
    relatedServiceTitle: 'Trí tuệ nhân tạo và sáng tạo AI',
    scenarioBrief:
      'Tình huống mô phỏng: Dự án nhỏ cần bộ hình minh họa chủ đề đọc sách và học tập ấm áp nhưng ngân sách chưa cho phép dựng bối cảnh chụp studio riêng.',
    howTramSolvedIt: [
      'Xây dựng bộ câu lệnh định hướng bảng màu đồng nhất thay vì tạo ảnh ngẫu nhiên rời rạc.',
      'Chỉnh sửa hậu kỳ bằng tay để loại bỏ hoàn toàn các chi tiết sai lệch thường gặp của AI.',
      'Dàn trang và đặt chữ tiếng Việt sắc nét bằng phần mềm thiết kế chuyên dụng.',
    ],
    deliverableSummary: 'Bộ ấn phẩm hoàn chỉnh đã qua kiểm duyệt thủ công + Ghi chú rõ phạm vi ứng dụng AI.',
    visualVariant: 'ai-studio',
  },
  {
    id: 'demo-website-service-page',
    category: 'website',
    categoryLabel: 'Thiết kế Website',
    demoBadge: 'Sản phẩm mẫu minh họa',
    title: 'Trang web giới thiệu dịch vụ & tiếp nhận lịch hẹn trên di động',
    subtitle: 'Giao diện thoáng đãng, tải nhanh trên 4G, giúp khách xem rõ thông tin và gửi lời nhắn chỉ trong dưới một phút.',
    relatedServiceTitle: 'Website và lập trình',
    scenarioBrief:
      'Tình huống mô phỏng: Lớp học kỹ năng và studio cá nhân thường bị trôi tin nhắn trên mạng xã hội, cần một địa chỉ web gọn gàng để gửi cho khách xem tổng quan.',
    howTramSolvedIt: [
      'Tổ chức nội dung theo đúng mạch câu hỏi của người xem mới: Dịch vụ gì — Cách làm việc — Gửi yêu cầu.',
      'Tối ưu hiển thị mượt mà trên màn hình điện thoại nhỏ với cỡ chữ thoáng, nút bấm vừa tầm ngón tay.',
      'Kết nối biểu mẫu gửi thẳng thông tin về email của chủ dự án mà không tốn phí duy trì máy chủ phức tạp.',
    ],
    deliverableSummary: 'Mã nguồn website tĩnh hiện đại, chuẩn SEO cơ bản + Hướng dẫn quản lý tên miền.',
    visualVariant: 'web-landing',
  },
];
