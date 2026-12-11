export type PortfolioCategoryKey =
  | 'all'
  | 'image-editing'
  | 'video-production'
  | 'website'
  | 'ai-creativity'
  | 'before-after'
  | 'presentation'
  | 'excel-dashboard';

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
    | 'poster-creation'
    | 'photo-composite'
    | 'video-reel'
    | 'ai-video-visual'
    | 'web-landing'
    | 'web-portfolio'
    | 'before-after-doc'
    | 'slide-deck'
    | 'excel-sheet';
}

export const PORTFOLIO_FILTERS: { id: PortfolioCategoryKey; label: string }[] = [
  { id: 'all', label: 'Tất cả (9)' },
  { id: 'image-editing', label: 'Tạo & Ghép ảnh' },
  { id: 'video-production', label: 'Tạo & Dựng video' },
  { id: 'website', label: 'Build Website' },
  { id: 'ai-creativity', label: 'Sáng tạo AI' },
  { id: 'before-after', label: 'Word & PDF' },
  { id: 'presentation', label: 'Thiết kế Slide' },
  { id: 'excel-dashboard', label: 'Excel Dashboard' },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'demo-create-product-poster',
    category: 'image-editing',
    categoryLabel: 'Tạo ảnh & Thiết kế Poster',
    demoBadge: 'Sản phẩm mẫu minh họa',
    title: 'Tạo bộ ảnh sản phẩm & Poster quảng cáo từ ảnh chụp điện thoại',
    subtitle:
      'Tách nền sạch từng chi tiết, dựng bối cảnh ánh sáng studio ấm áp và dàn trang bộ poster, thực đơn đồng bộ nhận diện.',
    relatedServiceTitle: 'Thiết kế và chỉnh sửa hình ảnh',
    scenarioBrief:
      'Tình huống mô phỏng: Chủ quán nhỏ chỉ có vài tấm ảnh chụp món nước trên bàn làm việc bằng điện thoại, cần tạo thành bộ poster đăng Fanpage và thực đơn in quầy thật bắt mắt.',
    howTramSolvedIt: [
      'Tách chủ thể sắc nét, khử ám màu đèn phòng và tái tạo đổ bóng tự nhiên trên phông nền sáng.',
      'Thiết kế bố cục chữ tiếng Việt có điểm nhấn chính – phụ rõ ràng, không rối mắt.',
      'Xuất trọn bộ tỉ lệ vuông (1:1), dọc (9:16) cho mạng xã hội và file chuẩn màu CMYK để đi in.',
    ],
    deliverableSummary: 'Bộ ảnh sản phẩm hoàn chỉnh + Poster truyền thông & file in thực đơn A4.',
    visualVariant: 'poster-creation',
  },
  {
    id: 'demo-video-short-creation',
    category: 'video-production',
    categoryLabel: 'Tạo & Dựng Video',
    demoBadge: 'Sản phẩm mẫu minh họa',
    title: 'Dựng video giới thiệu sản phẩm & clip ngắn TikTok / Reels cuốn hút',
    subtitle:
      'Biến các đoạn quay thô rời rạc thành video hoàn chỉnh có nhịp cắt bắt tai, hiệu ứng mượt, chỉnh màu trong trẻo và phụ đề nổi bật.',
    relatedServiceTitle: 'Sản xuất và chỉnh sửa video',
    scenarioBrief:
      'Tình huống mô phỏng: Khách quay được hơn 20 đoạn clip ngắn hậu trường và sản phẩm nhưng không biết chọn cảnh nào, âm thanh lẫn tạp âm và thiếu mạch dẫn dắt 3 giây đầu.',
    howTramSolvedIt: [
      'Lên kịch bản dựng ngắn gọn: mở đầu thu hút, thân bài rõ điểm mạnh, kết thúc có lời mời hành động.',
      'Cân chỉnh màu sắc đồng nhất giữa các góc quay, lọc tạp âm nền và ghép nhạc hợp nhịp chuyển cảnh.',
      'Tạo phụ đề tiếng Việt động (Kinetic Captions) dễ đọc ngay cả khi người xem tắt tiếng.',
    ],
    deliverableSummary: 'File video Full HD (9:16 & 16:9) dung lượng tối ưu, sẵn sàng đăng đa nền tảng.',
    visualVariant: 'video-reel',
  },
  {
    id: 'demo-build-business-website',
    category: 'website',
    categoryLabel: 'Build Website',
    demoBadge: 'Sản phẩm mẫu minh họa',
    title: 'Build Website giới thiệu dịch vụ & tiếp nhận khách hàng 24/7',
    subtitle:
      'Thiết kế và lập trình trang web hiện đại, tải cực nhanh trên 4G di động, tích hợp sẵn biểu mẫu nhận yêu cầu và nút chat Zalo/Messenger.',
    relatedServiceTitle: 'Website và lập trình',
    scenarioBrief:
      'Tình huống mô phỏng: Cửa hàng / trung tâm dịch vụ trước giờ chỉ tư vấn qua tin nhắn nên khách hỏi lặp đi lặp lại rất tốn sức, cần một website chỉn chu để tăng uy tín và gom thông tin khách.',
    howTramSolvedIt: [
      'Thiết kế giao diện riêng theo màu sắc thương hiệu, bố cục rõ: Dịch vụ — Sản phẩm mẫu — Đặt lịch.',
      'Lập trình chuẩn Responsive hiển thị đẹp trên cả iPhone màn hình nhỏ lẫn máy tính bàn.',
      'Tối ưu SEO cơ bản, ảnh chia sẻ mạng xã hội (Open Graph) và bàn giao toàn quyền quản trị tên miền.',
    ],
    deliverableSummary: 'Website hoàn chỉnh chạy trực tuyến có HTTPS + Hướng dẫn tự cập nhật thông tin.',
    visualVariant: 'web-landing',
  },
  {
    id: 'demo-ai-visual-video',
    category: 'ai-creativity',
    categoryLabel: 'Tạo ảnh & Video bằng AI',
    demoBadge: 'Sản phẩm mẫu minh họa',
    title: 'Tạo bộ Visual ý tưởng & Video minh họa bằng AI kết hợp tinh chỉnh tay',
    subtitle:
      'Biến ý tưởng chữ viết thành hình ảnh bối cảnh 3D/minh họa hoặc clip chuyển động ngắn, được con người kiểm soát kỹ từng chi tiết.',
    relatedServiceTitle: 'Trí tuệ nhân tạo và sáng tạo AI',
    scenarioBrief:
      'Tình huống mô phỏng: Khách cần bộ hình minh họa chủ đề sáng tạo và đoạn intro chuyển động ngắn cho bài thuyết trình / chiến dịch mới nhưng không có ngân sách thuê studio chụp dựng.',
    howTramSolvedIt: [
      'Thiết kế câu lệnh (Prompt) khóa chặt bảng màu và phong cách ánh sáng để cả bộ hình đồng nhất 100%.',
      'Hậu kỳ thủ công trên Photoshop/trình dựng để xóa sạch lỗi chi tiết và đặt chữ tiếng Việt chuẩn nét.',
      'Tạo chuyển động camera nhẹ nhàng cho khung hình tĩnh để làm video intro thu hút.',
    ],
    deliverableSummary: 'Trọn bộ hình ảnh độ phân giải cao + Clip chuyển động ngắn đã kiểm duyệt kỹ.',
    visualVariant: 'ai-video-visual',
  },
  {
    id: 'demo-photo-family-composite',
    category: 'image-editing',
    categoryLabel: 'Ghép ảnh & Phục chế',
    demoBadge: 'Sản phẩm mẫu minh họa',
    title: 'Ghép ảnh gia đình tự nhiên & làm sáng rõ ảnh kỷ niệm cũ',
    subtitle:
      'Ghép thêm thành viên vắng mặt hoặc phục hồi bức ảnh cũ bị mờ ố, cân lại tông da và ánh sáng hài hòa để in đóng khung.',
    relatedServiceTitle: 'Thiết kế và chỉnh sửa hình ảnh',
    scenarioBrief:
      'Tình huống mô phỏng: Gia đình muốn có một bức ảnh đông đủ ông bà con cháu để treo phòng khách nhưng mỗi người chụp ở một bối cảnh sáng tối khác nhau.',
    howTramSolvedIt: [
      'Cân chỉnh lại hướng sáng, nhiệt độ màu và tỉ lệ cơ thể để các thành viên hòa vào cùng một không gian.',
      'Khử nhiễu hạt, làm nét khuôn mặt vừa phải để giữ thần thái tự nhiên chứ không bị bệt da.',
      'Xuất file độ phân giải cao đúng kích thước khung gỗ gia đình dự định rửa.',
    ],
    deliverableSummary: 'File ảnh gốc độ phân giải cao để phóng lớn in khung + Bản nén nhẹ gửi điện thoại.',
    visualVariant: 'photo-composite',
  },
  {
    id: 'demo-build-personal-portfolio-web',
    category: 'website',
    categoryLabel: 'Build Web Cá nhân / Cửa hàng',
    demoBadge: 'Sản phẩm mẫu minh họa',
    title: 'Build trang Hồ sơ năng lực (Web Portfolio) & Menu đặt hàng trực tuyến',
    subtitle:
      'Một đường link gọn gàng gắn trên tiểu sử Facebook/Zalo/CV giúp đối tác hoặc khách mua hàng xem trọn dự án và bấm liên hệ ngay.',
    relatedServiceTitle: 'Website và lập trình',
    scenarioBrief:
      'Tình huống mô phỏng: Freelancer / chủ shop nhỏ muốn gom tất cả sản phẩm tiêu biểu, bảng dịch vụ và kênh liên hệ về một trang web riêng thay vì gửi hàng chục file PDF rời rạc.',
    howTramSolvedIt: [
      'Xây dựng giao diện tối giản, sang trọng làm nổi bật hình ảnh dự án và câu chuyện cá nhân.',
      'Tích hợp bộ lọc danh mục mượt mà và nút gọi nhanh / nhắn Zalo chỉ với 1 chạm.',
      'Triển khai trên nền tảng lưu trữ tĩnh miễn phí phí duy trì máy chủ hằng tháng.',
    ],
    deliverableSummary: 'Trang Web Portfolio / Bio Link riêng biệt + Mã nguồn sạch dễ mở rộng về sau.',
    visualVariant: 'web-portfolio',
  },
  {
    id: 'demo-before-after-report',
    category: 'before-after',
    categoryLabel: 'Chuẩn hóa Word & PDF',
    demoBadge: 'Sản phẩm mẫu minh họa',
    title: 'Chuẩn hóa tài liệu báo cáo, đồ án & cẩm nang hướng dẫn dài trang',
    subtitle:
      'Từ bản nháp lệch lề, rối phông chữ sang tài liệu đồng bộ hệ thống Heading, mục lục tự động và bảng biểu vừa khít khổ in A4.',
    relatedServiceTitle: 'Word, PDF và tài liệu',
    scenarioBrief:
      'Tình huống mô phỏng: Bản thảo 36 trang ghép từ nhiều người soạn nên sai cỡ chữ, bảng tràn khổ giấy và cứ sửa một đoạn là nhảy trang phía sau.',
    howTramSolvedIt: [
      'Thiết lập lại toàn bộ Style chuẩn và mục lục tự động cập nhật chỉ với một cú nhấp chuột.',
      'Căn chỉnh lại bảng biểu, đánh số trang/chương mạch lạc và kiểm tra kỹ từng ngắt trang.',
      'Bàn giao song song file Word dễ sửa tiếp và file PDF khóa cứng định dạng để đi in.',
    ],
    deliverableSummary: 'File .docx chuẩn hệ thống Style + File .pdf sắc nét sẵn sàng in ấn.',
    visualVariant: 'before-after-doc',
  },
  {
    id: 'demo-presentation-educator',
    category: 'presentation',
    categoryLabel: 'Thiết kế Slide',
    demoBadge: 'Sản phẩm mẫu minh họa',
    title: 'Thiết kế bộ Slide bài giảng, bảo vệ đồ án & thuyết trình chuyên đề',
    subtitle:
      'Chuyển hóa trang chữ dày đặc thành bố cục trực quan có sơ đồ tóm tắt, biểu tượng đồng bộ và nhịp nghỉ dễ theo dõi.',
    relatedServiceTitle: 'PowerPoint và thiết kế slide',
    scenarioBrief:
      'Tình huống mô phỏng: Nội dung chuyên môn đã có đủ nhưng slide cũ toàn chữ nhỏ chi chít khiến người nghe khó nắm bắt ý trọng tâm.',
    howTramSolvedIt: [
      'Chắt lọc mỗi slide một thông điệp chính, sơ đồ hóa quy trình thành các khối trực quan.',
      'Dùng phông chữ tiếng Việt độ tương phản cao, chiếu trên màn chiếu phòng sáng vẫn rõ nét.',
      'Dựng bằng công cụ gốc của PowerPoint để bạn tự sửa số liệu, câu chữ dễ dàng.',
    ],
    deliverableSummary: 'File .pptx hoàn chỉnh + Bộ khung trang mẫu (Master Slide) dùng lại lâu dài.',
    visualVariant: 'slide-deck',
  },
  {
    id: 'demo-excel-small-biz',
    category: 'excel-dashboard',
    categoryLabel: 'Excel Dashboard',
    demoBadge: 'Sản phẩm mẫu minh họa',
    title: 'Xây dựng bảng Excel theo dõi thu chi, công nợ & tồn kho tự động',
    subtitle:
      'Chỉ cần nhập dòng bán hàng hằng ngày, bảng tự động cộng doanh thu, vẽ biểu đồ trực quan và báo mã hàng sắp hết.',
    relatedServiceTitle: 'Excel và xử lý dữ liệu',
    scenarioBrief:
      'Tình huống mô phỏng: Chủ cửa hàng ngại phần mềm kế toán rườm rà, chỉ muốn một file Excel quen thuộc nhưng khóa chặt công thức để nhân viên nhập không bị lỗi #REF!.',
    howTramSolvedIt: [
      'Tách riêng sheet Nhập liệu tối giản và sheet Dashboard tổng quan khóa công thức an toàn.',
      'Thiết lập hàm tự động làm sạch dữ liệu và trực quan hóa bằng biểu đồ sáng sủa.',
      'Gắn kèm hướng dẫn sử dụng 5 bước ngay ở trang mở đầu.',
    ],
    deliverableSummary: 'File Excel / Google Sheets tự động hóa + Hướng dẫn thao tác chi tiết.',
    visualVariant: 'excel-sheet',
  },
];
