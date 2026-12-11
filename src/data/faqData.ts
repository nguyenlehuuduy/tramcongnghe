export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
  reassuranceNote: string;
}

export interface CoreValueItem {
  id: string;
  title: string;
  description: string;
  iconName: 'Ear' | 'HeartHandshake' | 'ShieldCheck' | 'Lightbulb' | 'LockKeyhole';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: 'Bước 01',
    title: 'Chia sẻ điều bạn cần',
    description:
      'Kể cho Trạm nghe công việc bạn đang vướng bằng ngôn ngữ tự nhiên hằng ngày. Bạn không cần biết tên phần mềm hay thuật ngữ chuyên môn.',
    reassuranceNote: 'Mô tả ngắn gọn như nhắn cho một người bạn là đủ.',
  },
  {
    stepNumber: 'Bước 02',
    title: 'Trạm tư vấn và báo giá phù hợp',
    description:
      'Trạm xem xét kỹ yêu cầu, giải thích hướng thực hiện rõ ràng, đồng thời trao đổi minh bạch về phạm vi công việc, thời gian và chi phí.',
    reassuranceNote: 'Chỉ bắt đầu thực hiện khi bạn đã hoàn toàn đồng ý.',
  },
  {
    stepNumber: 'Bước 03',
    title: 'Thống nhất yêu cầu và nhận sản phẩm hoàn chỉnh',
    description:
      'Trạm tiến hành xử lý, rà soát cẩn thận từng lỗi định dạng, công thức hay chi tiết hình ảnh trước khi bàn giao đầy đủ đến tay bạn.',
    reassuranceNote: 'Hướng dẫn tận tình để bạn sử dụng file thuận tiện về sau.',
  },
];

export const CORE_VALUES: CoreValueItem[] = [
  {
    id: 'thau-hieu',
    title: 'Thấu hiểu',
    description:
      'Lắng nghe nhu cầu bằng ngôn ngữ đời thường, không phán xét kỹ năng công nghệ và luôn đặt mình vào hoàn cảnh sử dụng thực tế của bạn.',
    iconName: 'Ear',
  },
  {
    id: 'tan-tam',
    title: 'Tận tâm',
    description:
      'Tư vấn giải pháp vừa vặn với nhu cầu thật — việc nhỏ vẫn chăm chút chỉn chu, không vẽ vời thêm sự phức tạp không cần thiết.',
    iconName: 'HeartHandshake',
  },
  {
    id: 'uy-tin',
    title: 'Uy tín',
    description:
      'Thống nhất rõ phạm vi, chi phí trước khi làm; kiểm tra kỹ chất lượng sản phẩm trước khi bàn giao và nói rõ nếu yêu cầu nằm ngoài khả năng.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'sang-tao',
    title: 'Sáng tạo',
    description:
      'Kết hợp linh hoạt tư duy thiết kế, kỹ thuật và công cụ AI dưới sự kiểm soát của con người để tìm ra hướng giải quyết gọn gàng, hiệu quả.',
    iconName: 'Lightbulb',
  },
  {
    id: 'bao-mat',
    title: 'Bảo mật',
    description:
      'Tuyệt đối không yêu cầu mật khẩu cá nhân hay mã OTP; tôn trọng quyền riêng tư và không bao giờ tự ý công khai tài liệu của khách hàng.',
    iconName: 'LockKeyhole',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-cong-viec',
    question: 'Trạm hỗ trợ những công việc gì?',
    answer:
      'Trạm hỗ trợ đa dạng các công việc công nghệ số theo yêu cầu: soạn thảo và chuẩn hóa tài liệu Word/PDF, xử lý bảng tính Excel, thiết kế bài thuyết trình PowerPoint, chỉnh sửa hình ảnh, dựng video, ứng dụng AI có kiểm soát, làm website giới thiệu, gỡ rối phần mềm cơ bản và chuẩn bị hình ảnh kinh doanh online. Trạm không nhận các yêu cầu vi phạm pháp luật, làm giả giấy tờ, xâm phạm tài khoản hoặc vi phạm bản quyền.',
  },
  {
    id: 'faq-khong-ranh',
    question: 'Mình không rành công nghệ thì có thể nhờ Trạm không?',
    answer:
      'Hoàn toàn được — đây chính là lý do Trạm ra đời. Bạn không cần biết phải dùng phần mềm gì hay gọi tên kỹ thuật ra sao. Bạn chỉ cần kể lại kết quả mình mong muốn (ví dụ: "mình muốn in file này cho đẹp" hoặc "muốn ghép mấy đoạn quay điện thoại thành clip kỷ niệm"), Trạm sẽ chủ động gợi ý giải pháp dễ hiểu và phù hợp cho bạn.',
  },
  {
    id: 'faq-chi-phi',
    question: 'Chi phí được tính như thế nào?',
    answer:
      'Mỗi yêu cầu có độ dài, mức độ phức tạp và mong muốn riêng nên Trạm không áp một bảng giá cứng nhắc. Sau khi lắng nghe điều bạn cần, Trạm sẽ xem xét khối lượng thực tế rồi báo mức chi phí rõ ràng, hợp lý để bạn cân nhắc. Bạn hoàn toàn thoải mái trao đổi và Trạm chỉ bắt đầu thực hiện khi hai bên đã thống nhất.',
  },
  {
    id: 'faq-gui-yeu-cau',
    question: 'Làm thế nào để gửi yêu cầu?',
    answer:
      'Bạn có thể điền thông tin ngay tại biểu mẫu "Ghé Trạm nhé!" bên dưới hoặc nhắn cho Trạm qua các kênh liên hệ chính thức trên trang. Ở bước đầu tiên, bạn chưa cần tải lên các tài liệu nhạy cảm — sau khi kết nối và trao đổi cụ thể, bạn mới gửi file công việc qua kênh đã thống nhất.',
  },
  {
    id: 'faq-thoi-gian',
    question: 'Trạm mất bao lâu để hoàn thành?',
    answer:
      'Thời gian hoàn thành phụ thuộc vào khối lượng công việc cụ thể của từng yêu cầu — chẳng hạn một file văn bản ngắn sẽ khác với một bộ slide thuyết trình hay trang web hoàn chỉnh. Khi tư vấn, Trạm sẽ luôn trao đổi rõ mốc thời gian dự kiến phù hợp với lịch trình của bạn trước khi nhận việc.',
  },
  {
    id: 'faq-bao-mat',
    question: 'Thông tin cá nhân của mình được xử lý như thế nào?',
    answer:
      'Trạm chỉ thu thập thông tin liên hệ và nội dung mô tả công việc để tư vấn, phản hồi yêu cầu của bạn. Trạm tuyệt đối không yêu cầu mã OTP, mật khẩu tài khoản cá nhân hay dữ liệu ngoài phạm vi công việc; chỉ sử dụng công cụ hỗ trợ bên thứ ba khi có sự đồng ý phù hợp và không bao giờ đăng tải sản phẩm của bạn làm mẫu nếu chưa được bạn cho phép.',
  },
];
