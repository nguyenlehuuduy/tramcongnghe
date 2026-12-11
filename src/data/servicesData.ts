export type ServiceGroupFilter = 'all' | 'office' | 'creative' | 'digital';

export interface QuickPromptChip {
  label: string;
  template: string;
}

export interface ServiceCategory {
  id: string;
  order: string;
  title: string;
  group: Exclude<ServiceGroupFilter, 'all'>;
  groupLabel: string;
  iconName:
    | 'FileText'
    | 'Table2'
    | 'Presentation'
    | 'Image'
    | 'Clapperboard'
    | 'Sparkles'
    | 'Globe'
    | 'MonitorCheck'
    | 'Store'
    | 'MessageHeart';
  description: string;
  examples: string[];
  customerPromptHint: string;
  quickPrompts: QuickPromptChip[];
}

export const SERVICE_FILTER_TABS: { id: ServiceGroupFilter; label: string }[] = [
  { id: 'all', label: 'Tất cả nhu cầu (10)' },
  { id: 'office', label: 'Văn phòng & Học tập' },
  { id: 'creative', label: 'Hình ảnh, Video & AI' },
  { id: 'digital', label: 'Website, Máy tính & Kinh doanh' },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'word-pdf-tai-lieu',
    order: '01',
    title: 'Word, PDF và tài liệu',
    group: 'office',
    groupLabel: 'Văn phòng & Học tập',
    iconName: 'FileText',
    description:
      'Chỉnh sửa bố cục ngay ngắn, căn lề chuẩn, tạo mục lục tự động và chuyển đổi định dạng để tài liệu của bạn sẵn sàng in ấn hoặc gửi đi.',
    examples: [
      'Căn chỉnh báo cáo, tiểu luận, giáo án bị nhảy dòng',
      'Chuyển PDF sang Word giữ nguyên bảng biểu, dấu tiếng Việt',
      'Thiết kế biểu mẫu, hồ sơ năng lực, CV gọn gàng',
    ],
    customerPromptHint:
      'Ví dụ: Mình có file báo cáo khoảng 30 trang đang bị lỗi mục lục và nhảy trang, cần chỉnh lại cho ngay ngắn để in vào thứ Năm.',
    quickPrompts: [
      {
        label: 'Căn lề & mục lục tự động',
        template:
          'Mình có file tài liệu Word đang bị nhảy dòng và lệch mục lục, muốn nhờ Trạm căn chỉnh lại bố cục chuẩn khổ A4 để sẵn sàng in ấn.',
      },
      {
        label: 'Chuyển PDF sang Word',
        template:
          'Mình có file PDF cần chuyển sang file Word giữ nguyên bảng biểu và phông chữ tiếng Việt để mình chỉnh sửa tiếp nội dung.',
      },
      {
        label: 'Trình bày lại CV / Biểu mẫu',
        template:
          'Mình đã có sẵn nội dung thô, muốn nhờ Trạm trình bày lại thành bản hồ sơ / biểu mẫu gọn gàng, lịch sự và dễ đọc.',
      },
    ],
  },
  {
    id: 'excel-xu-ly-du-lieu',
    order: '02',
    title: 'Excel và xử lý dữ liệu',
    group: 'office',
    groupLabel: 'Văn phòng & Học tập',
    iconName: 'Table2',
    description:
      'Gỡ rối bảng tính phức tạp, thiết lập công thức tự động, làm sạch dữ liệu và trình bày bảng theo dõi thu chi, tồn kho thật dễ nhìn.',
    examples: [
      'Sửa lỗi công thức, gộp dữ liệu từ nhiều file rời rạc',
      'Tạo file theo dõi doanh thu, công nợ, chấm công dễ nhập',
      'Trực quan hóa số liệu thành biểu đồ báo cáo rõ ràng',
    ],
    customerPromptHint:
      'Ví dụ: Cửa hàng mình đang ghi thu chi rời ở 4 sheet khác nhau, muốn làm một bảng tổng hợp tự cộng theo tháng dễ dùng trên máy tính.',
    quickPrompts: [
      {
        label: 'Tạo bảng thu chi tự động',
        template:
          'Mình muốn làm một file Excel theo dõi thu chi / tồn kho hằng ngày thật dễ nhập, tự động tổng hợp kết quả theo tháng mà không sợ bấm nhầm công thức.',
      },
      {
        label: 'Sửa lỗi công thức & gộp file',
        template:
          'Mình đang có mấy bảng dữ liệu Excel rời nhau bị lỗi công thức tính toán, muốn nhờ Trạm kiểm tra, làm sạch và gộp lại thành một bảng chuẩn.',
      },
      {
        label: 'Vẽ biểu đồ báo cáo số liệu',
        template:
          'Mình có sẵn bảng số liệu thô, nhờ Trạm thiết kế giúp trang tổng quan (Dashboard) có biểu đồ trực quan, sáng sủa để báo cáo.',
      },
    ],
  },
  {
    id: 'powerpoint-thiet-ke-slide',
    order: '03',
    title: 'PowerPoint và thiết kế slide',
    group: 'office',
    groupLabel: 'Văn phòng & Học tập',
    iconName: 'Presentation',
    description:
      'Biến dàn ý thô hoặc trang chữ dày đặc thành bài thuyết trình sáng sủa, có điểm nhấn thị giác và dẫn dắt người xem tự nhiên.',
    examples: [
      'Trình bày lại slide bài giảng, báo cáo tổng kết, bảo vệ đồ án',
      'Tóm tắt tài liệu Word dài thành bộ slide mạch lạc',
      'Đồng bộ màu sắc, biểu đồ và hiệu ứng chuyển trang tinh tế',
    ],
    customerPromptHint:
      'Ví dụ: Mình đã có sẵn nội dung bài giảng khoảng 15 slide nhưng nhiều chữ quá, nhờ Trạm trình bày lại cho thoáng và dễ nhìn hơn.',
    quickPrompts: [
      {
        label: 'Làm đẹp slide đã có nội dung',
        template:
          'Mình đã soạn sẵn nội dung trên PowerPoint nhưng trang còn nhiều chữ và đơn điệu, nhờ Trạm thiết kế lại bố cục cho thoáng, hiện đại và dễ theo dõi.',
      },
      {
        label: 'Chuyển file Word thành bộ Slide',
        template:
          'Mình có tài liệu Word dài cần tóm tắt ý chính và dàn thành bộ slide thuyết trình mạch lạc, có sơ đồ minh họa rõ ràng.',
      },
      {
        label: 'Slide bài giảng / bảo vệ đồ án',
        template:
          'Mình sắp có buổi thuyết trình quan trọng, muốn nhờ Trạm chăm chút lại bộ slide đồng bộ màu sắc và dễ tự chỉnh sửa chữ khi cần.',
      },
    ],
  },
  {
    id: 'thiet-ke-chinh-sua-hinh-anh',
    order: '04',
    title: 'Thiết kế và chỉnh sửa hình ảnh',
    group: 'creative',
    groupLabel: 'Hình ảnh, Video & AI',
    iconName: 'Image',
    description:
      'Chăm chút từng khung hình từ ảnh kỷ niệm cá nhân đến ấn phẩm truyền thông, giữ nét tự nhiên và đúng tinh thần bạn mong muốn.',
    examples: [
      'Chỉnh sáng, làm rõ ảnh kỷ niệm gia đình, tách nền sản phẩm',
      'Thiết kế ảnh bìa fanpage, poster sự kiện, menu quán, banner',
      'Xóa vật thể thừa, cân chỉnh bố cục ảnh chụp từ điện thoại',
    ],
    customerPromptHint:
      'Ví dụ: Quán mình mới chụp 12 món nước bằng điện thoại, muốn chỉnh màu sáng đẹp và ghép vào menu A4 để in để bàn.',
    quickPrompts: [
      {
        label: 'Chỉnh ảnh sản phẩm & làm Menu',
        template:
          'Mình có bộ ảnh chụp món ăn / sản phẩm bằng điện thoại hơi tối, muốn nhờ Trạm chỉnh sáng trong tự nhiên và dàn trang thành menu đẹp mắt.',
      },
      {
        label: 'Thiết kế banner / ảnh bìa Fanpage',
        template:
          'Mình cần thiết kế ảnh bìa và bộ hình đăng bài đồng bộ màu sắc, lịch sự để giới thiệu dịch vụ / cửa hàng của mình.',
      },
      {
        label: 'Chỉnh sửa & làm rõ ảnh kỷ niệm',
        template:
          'Mình có bức ảnh kỷ niệm gia đình bị tối / vướng chi tiết thừa phía sau, muốn nhờ Trạm chỉnh lại nhẹ nhàng, tự nhiên để rửa ảnh hoặc lưu giữ.',
      },
    ],
  },
  {
    id: 'san-xuat-chinh-sua-video',
    order: '05',
    title: 'Sản xuất và chỉnh sửa video',
    group: 'creative',
    groupLabel: 'Hình ảnh, Video & AI',
    iconName: 'Clapperboard',
    description:
      'Cắt ghép mượt mà các đoạn quay thô, chèn phụ đề dễ đọc, cân chỉnh âm thanh và nhịp điệu cho video kỷ niệm hoặc clip giới thiệu.',
    examples: [
      'Dựng video kỷ niệm gia đình, tổng kết lớp học, sự kiện công ty',
      'Biên tập video ngắn (Reels, TikTok, Shorts) có phụ đề chuẩn',
      'Lọc tạp âm cơ bản, ghép nhạc nền nhẹ nhàng và chèn tiêu đề',
    ],
    customerPromptHint:
      'Ví dụ: Mình có khoảng 20 đoạn quay ngắn chuyến đi của gia đình, muốn ghép thành một video kỷ niệm 3 phút có nhạc nhẹ và chữ mở đầu.',
    quickPrompts: [
      {
        label: 'Ghép clip kỷ niệm gia đình / lớp học',
        template:
          'Mình có các đoạn video và hình ảnh quay bằng điện thoại, muốn nhờ Trạm cắt ghép thành một clip kỷ niệm ấm áp có nhạc nền và chữ dẫn chuyện.',
      },
      {
        label: 'Dựng video ngắn có phụ đề tiếng Việt',
        template:
          'Mình có đoạn quay giới thiệu sản phẩm / chia sẻ ngắn, nhờ Trạm cắt bỏ đoạn thừa, cân lại âm thanh và chèn phụ đề tiếng Việt dễ đọc.',
      },
      {
        label: 'Video tổng kết sự kiện / hoạt động',
        template:
          'Mình cần biên tập một video tổng kết hoạt động dài khoảng 2–3 phút từ tư liệu có sẵn để chiếu trong buổi gặp mặt sắp tới.',
      },
    ],
  },
  {
    id: 'tri-tue-nhan-tao-ai',
    order: '06',
    title: 'Trí tuệ nhân tạo và sáng tạo AI',
    group: 'creative',
    groupLabel: 'Hình ảnh, Video & AI',
    iconName: 'Sparkles',
    description:
      'Ứng dụng AI có chọn lọc dưới sự kiểm duyệt kỹ lưỡng của con người, hoặc hướng dẫn bạn cách dùng công cụ AI phục vụ công việc hằng ngày.',
    examples: [
      'Tạo hình ảnh minh họa, phông nền sản phẩm, video ý tưởng bằng AI',
      'Xây dựng mẫu câu lệnh (prompt) riêng cho công việc lặp lại',
      'Hướng dẫn 1-1 cách dùng AI tóm tắt tài liệu, lên dàn ý an toàn',
    ],
    customerPromptHint:
      'Ví dụ: Mình muốn học cách dùng AI để soạn khung bài đăng và tạo ảnh minh họa đồng bộ cho tiệm bánh mà không bị cảm giác máy móc.',
    quickPrompts: [
      {
        label: 'Tạo bộ ảnh minh họa bằng AI + chỉnh tay',
        template:
          'Mình cần tạo bộ hình minh họa theo ý tưởng riêng bằng AI nhưng được Trạm tinh chỉnh lại chi tiết và đặt chữ tiếng Việt chuẩn xác, không bị lỗi nét.',
      },
      {
        label: 'Hướng dẫn dùng AI cho công việc',
        template:
          'Mình chưa quen dùng các công cụ AI mới, muốn nhờ Trạm hướng dẫn cách ứng dụng AI để tóm tắt tài liệu và hỗ trợ công việc hằng ngày hiệu quả, an toàn.',
      },
      {
        label: 'Xây dựng bộ mẫu câu lệnh (Prompt)',
        template:
          'Mình muốn có bộ câu lệnh mẫu thiết kế riêng cho ngành nghề của mình để dùng lặp lại hằng tuần mà vẫn giữ giọng văn tự nhiên.',
      },
    ],
  },
  {
    id: 'website-va-lap-trinh',
    order: '07',
    title: 'Website và lập trình',
    group: 'digital',
    groupLabel: 'Website, Máy tính & Kinh doanh',
    iconName: 'Globe',
    description:
      'Xây dựng trang web giới thiệu gọn nhẹ, dễ xem trên điện thoại và các tiện ích tự động hóa nhỏ giúp bạn bớt thao tác thủ công.',
    examples: [
      'Thiết kế landing page giới thiệu dịch vụ, cửa hàng, hồ sơ cá nhân',
      'Chỉnh sửa giao diện, cập nhật nội dung hoặc tối ưu tốc độ trang web',
      'Viết script nhỏ tự động hóa thao tác xử lý file lặp đi lặp lại',
    ],
    customerPromptHint:
      'Ví dụ: Mình cần làm một trang web đơn giản giới thiệu lớp học tiếng Anh và có form để phụ huynh để lại số điện thoại tư vấn.',
    quickPrompts: [
      {
        label: 'Làm trang web giới thiệu dịch vụ / cá nhân',
        template:
          'Mình muốn làm một trang web (Landing Page) gọn gàng, xem đẹp trên điện thoại để giới thiệu dịch vụ và có biểu mẫu cho khách để lại thông tin liên hệ.',
      },
      {
        label: 'Chỉnh sửa & nâng cấp giao diện web sẵn có',
        template:
          'Mình đã có sẵn trang web nhưng giao diện trên điện thoại chưa đẹp và muốn cập nhật lại nội dung, bố cục cho sáng sủa, chuyên nghiệp hơn.',
      },
      {
        label: 'Tiện ích nhỏ tự động hóa việc lặp lại',
        template:
          'Công việc hằng ngày của mình có khâu xử lý dữ liệu / tệp tin lặp đi lặp lại khá tốn giờ, muốn nhờ Trạm tư vấn viết công cụ nhỏ để làm nhanh hơn.',
      },
    ],
  },
  {
    id: 'ho-tro-may-tinh-phan-mem',
    order: '08',
    title: 'Hỗ trợ máy tính và phần mềm',
    group: 'digital',
    groupLabel: 'Website, Máy tính & Kinh doanh',
    iconName: 'MonitorCheck',
    description:
      'Đồng hành gỡ rối các trục trặc phần mềm thường gặp và hướng dẫn từng bước chậm rãi, dễ hiểu thông qua kết nối từ xa khi bạn đồng ý.',
    examples: [
      'Xử lý lỗi phông chữ tiếng Việt, lỗi in ấn, không mở được định dạng file',
      'Hướng dẫn sử dụng Google Drive, Zoom, phần mềm văn phòng cơ bản',
      'Sắp xếp lại thư mục tài liệu, tối ưu máy chạy ổn định hơn',
    ],
    customerPromptHint:
      'Ví dụ: Máy tính của mình tải file từ email về bị lỗi font chữ không đọc được, muốn nhờ Trạm kiểm tra và hướng dẫn cách khắc phục.',
    quickPrompts: [
      {
        label: 'Lỗi phông chữ / không mở được file',
        template:
          'Máy tính của mình đang gặp lỗi không đọc được phông chữ tiếng Việt / không mở được tệp tải về, muốn nhờ Trạm kiểm tra và hướng dẫn cách xử lý.',
      },
      {
        label: 'Hướng dẫn dùng Google Drive / công cụ số',
        template:
          'Mình muốn nhờ Trạm hướng dẫn từng bước dễ hiểu cách sắp xếp, chia sẻ thư mục trên Google Drive và sử dụng các công cụ làm việc trực tuyến.',
      },
      {
        label: 'Dọn dẹp & sắp xếp lại máy tính làm việc',
        template:
          'Thư mục tài liệu trên máy của mình đang khá lộn xộn và máy chạy hơi chậm, muốn nhờ Trạm tư vấn sắp xếp lại gọn gàng, an toàn dữ liệu.',
      },
    ],
  },
  {
    id: 'ho-tro-kinh-doanh-online',
    order: '09',
    title: 'Hỗ trợ kinh doanh online',
    group: 'digital',
    groupLabel: 'Website, Máy tính & Kinh doanh',
    iconName: 'Store',
    description:
      'Chuẩn bị bộ mặt chỉn chu trên môi trường số cho cửa hàng nhỏ và hộ kinh doanh mới bắt đầu mà chưa có đội ngũ chuyên trách.',
    examples: [
      'Thiết lập hình ảnh đồng bộ cho Fanpage, danh mục sản phẩm, ảnh bìa',
      'Tạo biểu mẫu đặt hàng online, bảng theo dõi đơn trên Google Sheets',
      'Chuẩn hóa bộ ảnh sản phẩm, mã QR thanh toán và menu điện tử',
    ],
    customerPromptHint:
      'Ví dụ: Mình sắp mở tiệm đồ ăn vặt online, cần làm bộ ảnh bìa fanpage, menu giá và một link đặt hàng đơn giản cho khách bấm chọn.',
    quickPrompts: [
      {
        label: 'Trọn bộ hình ảnh mở cửa hàng / Fanpage mới',
        template:
          'Mình sắp mở cửa hàng nhỏ trên mạng, muốn nhờ Trạm chuẩn bị bộ ảnh đại diện, ảnh bìa Fanpage và bảng menu sản phẩm đồng bộ, dễ nhìn.',
      },
      {
        label: 'Tạo link đặt hàng & sổ theo dõi đơn',
        template:
          'Mình muốn làm một đường link biểu mẫu đặt hàng đơn giản để gửi cho khách trên Zalo/Messenger, tự động lưu đơn vào bảng Google Sheets.',
      },
      {
        label: 'Thiết kế bảng QR thanh toán & thẻ cảm ơn',
        template:
          'Mình cần thiết kế bảng mã QR quầy thu ngân và mẫu phiếu cảm ơn nhỏ gọn mang đúng màu sắc riêng của tiệm.',
      },
    ],
  },
  {
    id: 'nhu-cau-cong-nghe-khac',
    order: '10',
    title: 'Những nhu cầu công nghệ khác',
    group: 'digital',
    groupLabel: 'Website, Máy tính & Kinh doanh',
    iconName: 'MessageHeart',
    description:
      'Chưa biết gọi tên công việc của mình thuộc nhóm nào? Không sao cả — bạn cứ kể lại điều đang vướng, Trạm sẽ lắng nghe và tìm hướng giúp bạn.',
    examples: [
      'Số hóa sổ sách giấy tờ cũ sang file mềm dễ tra cứu',
      'Tư vấn chọn công cụ miễn phí, phù hợp cho nhu cầu cá nhân',
      'Các đầu việc lặt vặt kết hợp cả văn bản, hình ảnh lẫn biểu mẫu',
    ],
    customerPromptHint:
      'Ví dụ: Mình chưa rõ cần dùng công cụ gì, chỉ biết đang có một xấp phiếu khảo sát giấy cần nhập và tổng hợp thành báo cáo ngắn.',
    quickPrompts: [
      {
        label: 'Chưa rõ cần dùng công cụ gì',
        template:
          'Mình đang có một công việc hơi tốn thời gian nhưng chưa biết nên dùng phần mềm hay cách làm nào cho gọn, muốn kể để Trạm tư vấn hướng phù hợp.',
      },
      {
        label: 'Chuyển giấy tờ / sổ tay sang file mềm',
        template:
          'Mình có một tập tài liệu chụp ảnh / ghi giấy muốn chuyển thành file máy tính sạch đẹp, dễ tìm kiếm và lưu trữ lâu dài.',
      },
      {
        label: 'Công việc kết hợp nhiều khâu nhỏ',
        template:
          'Mình có một đầu việc gồm cả chỉnh nội dung chữ, làm hình minh họa và xuất file hoàn chỉnh, muốn nhờ Trạm xem tổng thể và báo giá trọn gói.',
      },
    ],
  },
];
