window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  id: 1,
  code: "Chương 1",
  title: "Tổng quan về An toàn thông tin",
  subtitle: "Khái niệm ATTT, Tam giác CIA, 7 vùng hạ tầng CNTT & Phòng vệ nhiều lớp",
  sourceFile: "bai_1_tong_quan_ve_attt.pdf",
  icon: "🛡️",
  questions: [
    // ==================== NHÓM 1: EASY (16 câu: c1_q01 -> c1_q16) ====================
    {
      id: "c1_q01",
      level: "easy",
      tag: "Lý thuyết",
      question: "Theo tài liệu học phần, khái niệm An toàn thông tin (Information Security) được hiểu đầy đủ nhất là gì?",
      options: [
        "Là việc cài đặt phần mềm diệt virus và tường lửa trên toàn bộ máy tính cá nhân của người dùng trong cơ quan.",
        "Là việc bảo vệ chống truy nhập, sử dụng, tiết lộ, sửa đổi hoặc phá hủy thông tin trái phép, đồng thời bảo vệ các thành phần và hệ thống quản lý, lưu trữ, xử lý, trao đổi thông tin.",
        "Là việc mã hóa toàn bộ cơ sở dữ liệu doanh nghiệp bằng thuật toán khóa công khai để ngăn chặn mọi kết nối từ Internet.",
        "Là việc sao lưu dữ liệu định kỳ ra thiết bị lưu trữ ngoại vi nhằm khôi phục hồ sơ khi xảy ra thiên tai hoặc hỏa hoạn."
      ],
      correct: 1,
      explanation: "An toàn thông tin không chỉ bảo vệ bản thân dữ liệu trước các hành vi trái phép mà còn bao gồm việc bảo vệ toàn bộ các thành phần và hệ thống dùng để quản lý, lưu trữ, xử lý và trao đổi thông tin.",
      optionExplanations: [
        "SAI: Cài đặt phần mềm diệt virus và tường lửa chỉ là hai biện pháp kỹ thuật cụ thể, không bao quát toàn bộ khái niệm an toàn thông tin.",
        "ĐÚNG: Khái niệm chuẩn của Information Security bao gồm cả bảo vệ thông tin khỏi truy nhập/sử dụng/tiết lộ/sửa đổi/phá hủy trái phép và bảo vệ hệ thống xử lý, lưu trữ, trao đổi thông tin.",
        "SAI: Mã hóa dữ liệu chỉ là một kỹ thuật bảo đảm tính bí mật, chưa phản ánh đầy đủ phạm vi bảo vệ hệ thống và các thuộc tính an toàn khác.",
        "SAI: Sao lưu dữ liệu ngoại vi là kỹ thuật đặc trưng của lĩnh vực Đảm bảo thông tin (Information Assurance), chỉ là một phần của bức tranh tổng thể."
      ]
    },
    {
      id: "c1_q02",
      level: "easy",
      tag: "Thực tiễn",
      question: "Sự cố tấn công mạng nghiêm trọng ngày 29/7/2016 tại Việt Nam đã nhắm vào hai mục tiêu nào và gây ra hậu quả gì?",
      options: [
        "Hai sân bay Nội Bài và Tân Sơn Nhất bị tấn công, làm ảnh hưởng hơn 100 chuyến bay và đánh cắp 411.000 thông tin cá nhân.",
        "Hai sàn giao dịch chứng khoán Hà Nội và TP.HCM bị tấn công, làm gián đoạn giao dịch và đánh cắp 500.000 hồ sơ nhà đầu tư.",
        "Hai trung tâm dữ liệu viễn thông lớn tại miền Bắc bị tấn công, làm mất sóng di động và lộ 1,5 triệu thông tin thuê bao.",
        "Hai hệ thống thanh toán liên ngân hàng tại Đà Nẵng và TP.HCM bị tấn công, làm treo giao dịch và thất thoát hơn 5 tỷ đồng."
      ],
      correct: 0,
      explanation: "Ngày 29/7/2016 là dấu mốc cảnh báo lớn về an toàn thông tin tại Việt Nam khi hệ thống hiển thị và dữ liệu liên quan tại hai sân bay Nội Bài và Tân Sơn Nhất bị tấn công.",
      optionExplanations: [
        "ĐÚNG: Theo số liệu trong bài giảng, sự cố ngày 29/7/2016 tại sân bay Nội Bài và Tân Sơn Nhất đã ảnh hưởng hơn 100 chuyến bay và làm lộ 411.000 thông tin cá nhân.",
        "SAI: Không có sự cố ngày 29/7/2016 nào tại hai sàn giao dịch chứng khoán với con số 500.000 hồ sơ trong tài liệu bài giảng.",
        "SAI: Con số 1,5 triệu trong bài giảng đề cập đến số máy tính người dùng Việt Nam bị lây nhiễm mã độc Macro, không phải sự cố ngày 29/7/2016.",
        "SAI: Con số hơn 5 tỷ đồng là vụ một nạn nhân tại Đà Nẵng bị đối tượng giả danh công an lừa đảo chiếm đoạt tiền trong tài khoản ngân hàng."
      ]
    },
    {
      id: "c1_q03",
      level: "easy",
      tag: "Kinh tế - Xã hội",
      question: "Theo thống kê của NCSC năm 2023 được trích dẫn trong bài giảng, thiệt hại do tội phạm mạng gây ra ước tính tương đương bao nhiêu phần trăm GDP của Việt Nam và GDP toàn cầu?",
      options: [
        "Khoảng 1,18% GDP của Việt Nam và khoảng 0,24% GDP toàn cầu mỗi năm.",
        "Khoảng 0,50% GDP của Việt Nam và khoảng 2,50% GDP toàn cầu mỗi năm.",
        "Khoảng 0,24% GDP của Việt Nam (883 triệu USD) và khoảng 1,18% GDP toàn cầu (1.000 tỷ USD/năm).",
        "Khoảng 0,10% GDP của Việt Nam (200 triệu USD) và khoảng 0,75% GDP toàn cầu (500 tỷ USD/năm)."
      ],
      correct: 2,
      explanation: "Tội phạm mạng gây tổn thất kinh tế rất lớn: khoảng 883 triệu USD (0,24% GDP) tại Việt Nam và lên tới 1.000 tỷ USD/năm (1,18% GDP) trên phạm vi toàn cầu.",
      optionExplanations: [
        "SAI: Phương án này đảo ngược hai tỷ lệ giữa Việt Nam và toàn cầu.",
        "SAI: Các tỷ lệ 0,50% và 2,50% không đúng với số liệu thống kê của NCSC (2023) trong bài giảng.",
        "ĐÚNG: Theo NCSC (2023), thiệt hại tội phạm mạng ước tính khoảng 883 triệu USD (0,24% GDP Việt Nam) và khoảng 1.000 tỷ USD/năm (1,18% GDP toàn cầu).",
        "SAI: Các con số 0,10% và 0,75% thấp hơn nhiều so với số liệu thống kê thực tế được trình bày trong giáo trình."
      ]
    },
    {
      id: "c1_q04",
      level: "easy",
      tag: "Lý thuyết",
      question: "Ba thuộc tính cốt lõi của an toàn hệ thống thông tin (thường gọi là tam giác CIA) bao gồm những yêu cầu nào?",
      options: [
        "Kiểm soát (Control), Định danh (Identification) và Xác thực (Authentication).",
        "Mã hóa (Cryptography), Phân lập (Isolation) và Kiểm toán (Auditing).",
        "Tuân thủ (Compliance), Tích hợp (Integration) và Tự động hóa (Automation).",
        "Bí mật (Confidentiality), Toàn vẹn (Integrity) và Sẵn dùng (Availability)."
      ],
      correct: 3,
      explanation: "Tam giác CIA là nền tảng kinh điển của An toàn thông tin, đại diện cho Confidentiality (Bí mật), Integrity (Toàn vẹn) và Availability (Sẵn dùng/Khả dụng).",
      optionExplanations: [
        "SAI: Control, Identification và Authentication là các cơ chế hỗ trợ điều khiển truy cập, không phải ba thuộc tính cốt lõi của tam giác CIA.",
        "SAI: Cryptography và Auditing là các công cụ và hoạt động bảo mật cụ thể, không phải tên ba thuộc tính của CIA.",
        "SAI: Compliance, Integration và Automation thuộc phạm trù quản trị và tích hợp hệ thống CNTT nói chung.",
        "ĐÚNG: Tam giác CIA gồm đúng ba thuộc tính: Bí mật (Confidentiality), Toàn vẹn (Integrity) và Sẵn dùng (Availability)."
      ]
    },
    {
      id: "c1_q05",
      level: "easy",
      tag: "Lý thuyết",
      question: "Trong ba thuộc tính của tam giác CIA, Tính bí mật (Confidentiality) đòi hỏi điều gì?",
      options: [
        "Chỉ những người dùng có thẩm quyền mới được phép truy nhập vào thông tin.",
        "Thông tin luôn có thể được truy nhập bởi mọi người dùng bất cứ khi nào có yêu cầu.",
        "Thông tin phải được lưu trữ đồng thời ở ít nhất hai trung tâm dữ liệu khác nhau.",
        "Mọi thay đổi đối với thông tin đều phải được ghi nhật ký công khai trên toàn hệ thống."
      ],
      correct: 0,
      explanation: "Tính bí mật nhằm ngăn chặn việc tiết lộ thông tin cho các đối tượng không có quyền, đảm bảo chỉ người có thẩm quyền mới được truy nhập.",
      optionExplanations: [
        "ĐÚNG: Theo định nghĩa trong bài giảng, tính bí mật đảm bảo chỉ những người dùng có thẩm quyền mới được truy nhập thông tin.",
        "SAI: Đảm bảo thông tin truy nhập được bất cứ khi nào người dùng hợp pháp yêu cầu là định nghĩa của Tính sẵn dùng (Availability).",
        "SAI: Lưu trữ dự phòng ở nhiều địa điểm là biện pháp bảo đảm tính sẵn dùng và đảm bảo thông tin (Information Assurance), không phải định nghĩa tính bí mật.",
        "SAI: Ghi nhật ký công khai toàn hệ thống thậm chí có thể làm lộ thông tin nhạy cảm, đi ngược lại mục tiêu giữ bí mật."
      ]
    },
    {
      id: "c1_q06",
      level: "easy",
      tag: "Lý thuyết",
      question: "Theo bài giảng, dữ liệu được coi là đảm bảo Tính toàn vẹn (Integrity) khi thỏa mãn đồng thời ba tiêu chí nào sau đây?",
      options: [
        "Dữ liệu được mã hóa, dữ liệu được nén dung lượng và dữ liệu được sao lưu định kỳ.",
        "Dữ liệu có tốc độ truy xuất nhanh, dữ liệu dễ đọc và dữ liệu có cấu trúc rõ ràng.",
        "Dữ liệu không bị thay đổi trái phép, dữ liệu hợp lệ (validity) và dữ liệu chính xác (accuracy).",
        "Dữ liệu chỉ lưu nội bộ, dữ liệu không truyền qua Internet và dữ liệu được ký điện tử."
      ],
      correct: 2,
      explanation: "Tính toàn vẹn đảm bảo thông tin chỉ được sửa đổi bởi người có thẩm quyền, gắn chặt với tính không bị thay đổi trái phép, tính hợp lệ và tính chính xác.",
      optionExplanations: [
        "SAI: Mã hóa, nén và sao lưu là các kỹ thuật xử lý/bảo vệ dữ liệu, không phải ba tiêu chí định nghĩa dữ liệu toàn vẹn.",
        "SAI: Tốc độ truy xuất và cấu trúc rõ ràng liên quan đến hiệu năng và khả năng sử dụng của hệ thống dữ liệu.",
        "ĐÚNG: Bài giảng nêu rõ dữ liệu toàn vẹn khi đáp ứng ba điều kiện: không bị thay đổi trái phép, hợp lệ (validity) và chính xác (accuracy).",
        "SAI: Dữ liệu vẫn có thể đảm bảo toàn vẹn khi truyền qua Internet nếu áp dụng đúng cơ chế kiểm tra toàn vẹn và kiểm soát quyền sửa đổi."
      ]
    },
    {
      id: "c1_q07",
      level: "easy",
      tag: "Lý thuyết",
      question: "Công thức tính tỷ lệ phục vụ A để đánh giá Tính sẵn dùng (Availability) của một hệ thống thông tin là gì?",
      options: [
        "A = Downtime / (Uptime + Downtime)",
        "A = Uptime / (Uptime + Downtime)",
        "A = (Uptime - Downtime) / Uptime",
        "A = Uptime / Downtime"
      ],
      correct: 1,
      explanation: "Tỷ lệ phục vụ A thể hiện phần trăm thời gian hệ thống hoạt động bình thường (Uptime) trên tổng thời gian quan sát (Uptime + Downtime).",
      optionExplanations: [
        "SAI: Tỷ số Downtime / (Uptime + Downtime) biểu thị tỷ lệ thời gian ngừng hoạt động (Unavailability), không phải tính sẵn dùng.",
        "ĐÚNG: Công thức chuẩn trong tài liệu là A = Uptime / (Uptime + Downtime), cho giá trị trong đoạn từ 0 đến 1 (hoặc 0% đến 100%).",
        "SAI: Công thức (Uptime - Downtime) / Uptime có thể cho giá trị âm khi Downtime lớn hơn Uptime và không đúng định nghĩa chuẩn.",
        "SAI: Tỷ số Uptime / Downtime không bị giới hạn ở 100% và sẽ không xác định khi Downtime bằng 0."
      ]
    },
    {
      id: "c1_q08",
      level: "easy",
      tag: "Lý thuyết",
      question: "Một Hệ thống thông tin dựa trên máy tính (CBIS - Computer-Based Information System) bao gồm 5 thành phần cơ bản nào?",
      options: [
        "Người dùng, Tường lửa, Máy chủ, Ứng dụng web và Đường truyền Internet.",
        "Phần cứng, Hệ điều hành, Mã hóa, Chính sách bảo mật và Sao lưu dự phòng.",
        "Phần cứng, Phần mềm, Người quản trị, Bộ định tuyến và Hệ thống giám sát.",
        "Phần cứng (Hardware), Phần mềm (Software), Cơ sở dữ liệu (Databases), Mạng (Networks) và Các thủ tục/quy trình (Procedures)."
      ],
      correct: 3,
      explanation: "CBIS kết hợp 5 thành phần cốt lõi: Hardware, Software, Databases, Networks và Procedures để thu thập, lưu trữ, xử lý và truyền dẫn thông tin.",
      optionExplanations: [
        "SAI: Tường lửa và ứng dụng web chỉ là các thiết bị/phần mềm cụ thể, không phải 5 thành phần chuẩn của mô hình CBIS.",
        "SAI: Mã hóa, chính sách bảo mật và sao lưu dự phòng là các biện pháp đảm bảo ATTT, không phải cấu trúc 5 thành phần của CBIS.",
        "SAI: Thiếu Cơ sở dữ liệu và Các thủ tục (Procedures), đồng thời gộp các đối tượng cụ thể như bộ định tuyến và hệ thống giám sát.",
        "ĐÚNG: Tài liệu quy định rõ 5 thành phần của CBIS gồm Hardware, Software, Databases, Networks và Procedures."
      ]
    },
    {
      id: "c1_q09",
      level: "easy",
      tag: "Lý thuyết",
      question: "Trong thuật ngữ an toàn thông tin, Mối đe dọa (Threat) được định nghĩa như thế nào?",
      options: [
        "Là bất kỳ hành động nào có thể gây hư hại đến các tài nguyên hệ thống như phần cứng, phần mềm, cơ sở dữ liệu, tệp tin hoặc hạ tầng mạng.",
        "Là những khiếm khuyết hoặc lỗi lập trình tồn tại sẵn bên trong mã nguồn hệ điều hành và ứng dụng.",
        "Là xác suất thống kê cho biết một doanh nghiệp sẽ bị phạt hành chính khi vi phạm quy định bảo mật.",
        "Là tập hợp các chính sách nội bộ quy định quyền truy cập của nhân viên vào phòng máy chủ."
      ],
      correct: 0,
      explanation: "Mối đe dọa là tác nhân hoặc hành động có khả năng gây tổn hại cho tài nguyên hệ thống thông tin.",
      optionExplanations: [
        "ĐÚNG: Mối đe dọa (Threat) là bất kỳ hành động nào có thể gây hư hại đến tài nguyên hệ thống (phần cứng, phần mềm, CSDL, dữ liệu, hạ tầng mạng vật lý...).",
        "SAI: Những khiếm khuyết hoặc lỗi tồn tại sẵn trong phần cứng, phần mềm là định nghĩa của Điểm yếu (Weakness).",
        "SAI: Khả năng gây tổn hại gắn với xác suất/tiềm năng khai thác lỗ hổng liên quan đến Nguy cơ (Risk), không phải Mối đe dọa.",
        "SAI: Tập hợp quy định quyền truy cập thuộc về Chính sách an toàn thông tin (Security Policy)."
      ]
    },
    {
      id: "c1_q10",
      level: "easy",
      tag: "Lý thuyết",
      question: "Khái niệm Lỗ hổng (Vulnerability) trong an toàn thông tin là gì?",
      options: [
        "Là hành vi cố ý phá hoại hệ thống từ các nhân viên bất mãn trong nội bộ doanh nghiệp.",
        "Là các thiết bị mạng trung gian như bộ định tuyến và tường lửa đặt giữa mạng LAN và WAN.",
        "Là bất kỳ điểm yếu nào tồn tại trong hệ thống cho phép mối đe dọa có thể lợi dụng để gây tác hại.",
        "Là tổng chi phí tài chính mà tổ chức phải chi trả để khắc phục sự cố sau một cuộc tấn công mạng."
      ],
      correct: 2,
      explanation: "Lỗ hổng là điểm yếu có thể bị mối đe dọa khai thác để xâm hại hệ thống.",
      optionExplanations: [
        "SAI: Hành vi phá hoại của nhân viên bất mãn là một dạng Mối đe dọa (Threat) thuộc vùng người dùng.",
        "SAI: Bộ định tuyến và tường lửa là thành phần hạ tầng mạng, không phải định nghĩa của lỗ hổng.",
        "ĐÚNG: Lỗ hổng (Vulnerability) là bất kỳ điểm yếu nào trong hệ thống cho phép mối đe dọa có thể khai thác và gây tác hại.",
        "SAI: Tổng chi phí khắc phục là thiệt hại kinh tế của sự cố, không phải định nghĩa của lỗ hổng bảo mật."
      ]
    },
    {
      id: "c1_q11",
      level: "easy",
      tag: "Lý thuyết",
      question: "Theo nội dung Chương 1, An toàn thông tin bao gồm 4 thành phần chính nào?",
      options: [
        "Phần cứng, Phần mềm, Cơ sở dữ liệu và Hạ tầng mạng.",
        "An toàn máy tính và dữ liệu, An ninh mạng, Quản lý ATTT và Chính sách ATTT.",
        "Bí mật, Toàn vẹn, Sẵn dùng và Không thể chối bỏ.",
        "Phòng ngừa, Phát hiện, Ứng phó sự cố và Khôi phục dữ liệu."
      ],
      correct: 1,
      explanation: "Bốn thành phần tạo nên bức tranh tổng thể của ATTT gồm: An toàn máy tính và dữ liệu, An ninh mạng, Quản lý ATTT và Chính sách ATTT.",
      optionExplanations: [
        "SAI: Đây là 4 trong 5 thành phần cấu tạo của Hệ thống thông tin dựa trên máy tính (CBIS), thiếu Procedures.",
        "ĐÚNG: Theo mục 1.3 của giáo trình, 4 thành phần của ATTT là An toàn máy tính và dữ liệu, An ninh mạng, Quản lý ATTT và Chính sách ATTT.",
        "SAI: Đây là các thuộc tính/yêu cầu đảm bảo an toàn thông tin (CIA mở rộng), không phải 4 thành phần cấu trúc của ATTT.",
        "SAI: Đây là các giai đoạn trong quy trình xử lý sự cố an ninh mạng, không phải phân loại 4 thành phần trong chương 1."
      ]
    },
    {
      id: "c1_q12",
      level: "easy",
      tag: "Lý thuyết",
      question: "Chu trình quản lý liên tục của Hệ thống quản lý an toàn thông tin (ISMS) được viết tắt là PDCA, đại diện cho bốn bước nào theo đúng thứ tự?",
      options: [
        "Protect – Detect – Control – Audit",
        "Prevent – Defend – Check – Analyze",
        "Prepare – Deploy – Configure – Assess",
        "Plan – Do – Check – Act"
      ],
      correct: 3,
      explanation: "ISMS vận hành theo vòng lặp cải tiến liên tục PDCA: Lập kế hoạch (Plan) – Thực hiện (Do) – Kiểm tra (Check) – Hành động cải tiến (Act).",
      optionExplanations: [
        "SAI: Protect – Detect – Control – Audit không phải là các bước chuẩn của chu trình PDCA trong ISMS.",
        "SAI: Prevent – Defend – Check – Analyze là cách diễn giải sai các chữ cái viết tắt của PDCA.",
        "SAI: Prepare – Deploy – Configure – Assess mô tả tiến trình triển khai kỹ thuật, không phải chu trình PDCA.",
        "ĐÚNG: Chu trình PDCA của ISMS gồm đúng 4 bước theo thứ tự: Plan (Lập kế hoạch) – Do (Thực hiện) – Check (Kiểm tra) – Act (Hành động/Cải tiến)."
      ]
    },
    {
      id: "c1_q13",
      level: "easy",
      tag: "Lý thuyết",
      question: "Chính sách an toàn thông tin (Information Security Policy) được xây dựng dựa trên ba mức (ba trụ cột) nào?",
      options: [
        "Mức vật lý (Physical), Mức tổ chức (Organisational) và Mức logic (Logical).",
        "Mức cá nhân (Personal), Mức phòng ban (Departmental) và Mức quốc gia (National).",
        "Mức phần cứng (Hardware), Mức hệ điều hành (OS) và Mức ứng dụng (Application).",
        "Mức nội bộ (Internal), Mức biên mạng (Perimeter) và Mức điện toán đám mây (Cloud)."
      ],
      correct: 0,
      explanation: "Chính sách ATTT bao quát ba trụ cột bổ trợ lẫn nhau: Chính sách vật lý, Chính sách tổ chức và Chính sách logic.",
      optionExplanations: [
        "ĐÚNG: Theo mục 1.3.4 của giáo trình, chính sách ATTT gồm ba mức: vật lý (Physical), tổ chức (Organisational) và logic (Logical).",
        "SAI: Đây là cách phân chia theo phạm vi hành chính, không phải ba trụ cột của chính sách ATTT trong tài liệu.",
        "SAI: Đây là các lớp kỹ thuật của máy tính, không bao gồm yếu tố vật lý và quản trị tổ chức.",
        "SAI: Đây là các vùng kiến trúc mạng trong phòng vệ nhiều lớp, không phải ba mức chính sách ATTT."
      ]
    },
    {
      id: "c1_q14",
      level: "easy",
      tag: "Lý thuyết",
      question: "Trong mô hình 7 vùng cơ sở hạ tầng CNTT của Chương 1, phương án nào sau đây KHÔNG phải là tên một vùng hạ tầng chuẩn?",
      options: [
        "Vùng người dùng (User domain) và Vùng máy trạm (Workstation domain).",
        "Vùng điện toán lượng tử (Quantum domain) và Vùng trí tuệ nhân tạo (AI domain).",
        "Vùng mạng LAN (LAN domain) và Vùng LAN-to-WAN (LAN-to-WAN domain).",
        "Vùng WAN (WAN domain), Vùng truy nhập từ xa (Remote Access domain) và Vùng hệ thống/ứng dụng (Systems/Applications domain)."
      ],
      correct: 1,
      explanation: "7 vùng cơ sở hạ tầng CNTT gồm: Người dùng, Máy trạm, Mạng LAN, LAN-to-WAN, WAN, Truy nhập từ xa và Hệ thống/Ứng dụng.",
      optionExplanations: [
        "SAI: Cả Vùng người dùng và Vùng máy trạm đều nằm trong 7 vùng hạ tầng CNTT chuẩn.",
        "ĐÚNG: Vùng điện toán lượng tử và Vùng trí tuệ nhân tạo không có trong mô hình 7 vùng hạ tầng CNTT của tài liệu học phần.",
        "SAI: Vùng mạng LAN và Vùng LAN-to-WAN là vùng thứ 3 và thứ 4 trong mô hình 7 vùng hạ tầng CNTT.",
        "SAI: Ba vùng này chính là vùng thứ 5, thứ 6 và thứ 7 trong mô hình 7 vùng hạ tầng CNTT."
      ]
    },
    {
      id: "c1_q15",
      level: "easy",
      tag: "Lý thuyết",
      question: "Theo sơ đồ mô hình Internet of Everything (IoE) trong bài giảng, bốn thành tố cốt lõi kết nối với nhau là gì?",
      options: [
        "Phần cứng (Hardware), Phần mềm (Software), Mạng (Network) và Lưu trữ (Storage).",
        "Cảm biến (Sensors), Đám mây (Cloud), Tường lửa (Firewall) và Mạng di động (Mobile).",
        "Con người (People), Quy trình (Process), Dữ liệu (Data) và Vạn vật (Things).",
        "Doanh nghiệp (Business), Chính phủ (Government), Ngân hàng (Bank) và Công dân (Citizen)."
      ],
      correct: 2,
      explanation: "Internet of Everything (IoE) mở rộng vượt ra ngoài IoT (chỉ kết nối thiết bị) để kết hợp đồng bộ 4 yếu tố: Con người, Quy trình, Dữ liệu và Vạn vật.",
      optionExplanations: [
        "SAI: Đây là các thành phần hạ tầng kỹ thuật máy tính, không phải 4 trụ cột của mô hình IoE.",
        "SAI: Cảm biến, đám mây và mạng di động là công nghệ triển khai IoT, chưa bao quát khái niệm quy trình và con người của IoE.",
        "ĐÚNG: Sơ đồ mô hình IoE trong bài giảng thể hiện rõ 4 trụ cột xoay quanh tâm: People (Con người), Process (Quy trình), Data (Dữ liệu) và Things (Vạn vật).",
        "SAI: Đây là các chủ thể trong hệ sinh thái chuyển đổi số, không phải 4 thành tố của mô hình IoE."
      ]
    },
    {
      id: "c1_q16",
      level: "easy",
      tag: "Thực tiễn",
      question: "Năm 2017 tại Việt Nam, hơn 1.900 máy tính đã bị lây nhiễm loại mã độc tống tiền nổi tiếng nào làm mã hóa dữ liệu và đòi tiền chuộc?",
      options: [
        "Sâu máy tính Stuxnet chuyên tấn công nhà máy hạt nhân.",
        "Mã độc Macro lây lan qua các tệp văn bản bảng tính.",
        "Phần mềm gián điệp đánh cắp mật khẩu trên nền tảng mạng xã hội.",
        "Virus/mã độc tống tiền WannaCry."
      ],
      correct: 3,
      explanation: "WannaCry là đợt bùng phát ransomware quy mô toàn cầu năm 2017, trong đó hơn 1.900 máy tính tại Việt Nam bị mã hóa dữ liệu và đòi tiền chuộc.",
      optionExplanations: [
        "SAI: Stuxnet là sâu máy tính nhắm vào hệ thống điều khiển công nghiệp, không phải sự cố làm hơn 1.900 máy tính Việt Nam bị đòi tiền chuộc năm 2017.",
        "SAI: Mã độc Macro trong bài giảng gắn với con số hơn 1,5 triệu máy tính người dùng Việt Nam bị lây nhiễm, không phải sự cố WannaCry năm 2017.",
        "SAI: Phần mềm gián điệp đánh cắp mật khẩu không hoạt động theo cơ chế mã hóa dữ liệu và đòi tiền chuộc như ransomware.",
        "ĐÚNG: Bài giảng nêu rõ năm 2017 có hơn 1.900 máy tính tại Việt Nam nhiễm WannaCry, bị mã hóa dữ liệu và đòi tiền chuộc."
      ]
    },

    // ==================== NHÓM 2: MEDIUM (20 câu: c1_q17 -> c1_q36) ====================
    {
      id: "c1_q17",
      level: "medium",
      tag: "Lý thuyết",
      question: "Điểm khác biệt trọng tâm giữa An toàn CNTT (IT Security) và Đảm bảo thông tin (Information Assurance) theo bài giảng là gì?",
      options: [
        "IT Security chỉ áp dụng cho dữ liệu giấy tờ vật lý, còn Information Assurance chỉ áp dụng cho hệ thống điện toán đám mây.",
        "IT Security tập trung bảo vệ các hệ thống CNTT khỏi các tấn công mạng, còn Information Assurance tập trung đảm bảo thông tin không bị mất khi xảy ra sự cố (thiên tai, hỏng hóc, trộm cắp, phá hoại) thông qua kỹ thuật như sao lưu ngoại vi (offsite backup).",
        "IT Security chỉ do ban giám đốc thực hiện bằng chính sách, còn Information Assurance hoàn toàn do thiết bị tường lửa thực thi tự động.",
        "Hai khái niệm này hoàn toàn đồng nhất về phạm vi, chỉ khác nhau về cách gọi giữa các tổ chức châu Âu và Hoa Kỳ."
      ],
      correct: 1,
      explanation: "IT Security (Computer Security) hướng tới chống tấn công mạng vào hệ thống CNTT, trong khi Information Assurance nhấn mạnh khả năng bảo toàn và không để mất thông tin trước cả thảm họa, sự cố vật lý nhờ dự phòng ngoại vi.",
      optionExplanations: [
        "SAI: Ngược lại, IT Security áp dụng trực tiếp cho các hệ thống công nghệ thông tin (máy tính, mạng), không phải dữ liệu giấy tờ.",
        "ĐÚNG: Bài giảng phân biệt rõ hai lĩnh vực: IT Security bảo vệ hệ thống CNTT khỏi tấn công mạng; Information Assurance đảm bảo không mất thông tin trước thiên tai, hỏng hóc, trộm cắp, phá hoại và thường dùng offsite backup.",
        "SAI: IT Security đòi hỏi nhiều biện pháp kỹ thuật và quản trị kết hợp, còn Information Assurance bao gồm cả quy trình sao lưu và kế hoạch khôi phục sau thảm họa.",
        "SAI: Đây là hai lĩnh vực chính bổ trợ cho nhau trong ATTT, có trọng tâm khác nhau chứ không đồng nhất hoàn toàn."
      ]
    },
    {
      id: "c1_q18",
      level: "medium",
      tag: "Kinh tế - Xã hội",
      question: "Ngoài mục tiêu kỹ thuật là ngăn chặn truy cập trái phép và duy trì hệ thống ổn định, vì sao doanh nghiệp hiện đại bắt buộc phải đầu tư nghiêm túc vào an toàn thông tin ở góc độ kinh tế - xã hội?",
      options: [
        "Để tăng uy tín và niềm tin của khách hàng/đối tác, giảm thiểu thiệt hại tài chính do lừa đảo hoặc khắc phục sự cố, và đảm bảo tuân thủ pháp luật về bảo mật thông tin.",
        "Để thay thế hoàn toàn nhu cầu mua bảo hiểm tài sản vật lý và giảm nghĩa vụ thuế thu nhập doanh nghiệp hàng năm.",
        "Để độc quyền khai thác dữ liệu cá nhân của khách hàng trên thị trường mà không cần xin phép cơ quan quản lý.",
        "Để cắt giảm toàn bộ đội ngũ nhân sự vận hành CNTT và loại bỏ hoàn toàn quy trình kiểm toán nội bộ."
      ],
      correct: 0,
      explanation: "Theo 7 lý do cần đảm bảo ATTT trong bài giảng, yếu tố kinh tế - xã hội thể hiện rõ ở việc gia tăng uy tín, giảm tổn thất tài chính và tuân thủ quy định pháp luật.",
      optionExplanations: [
        "ĐÚNG: Bài giảng chỉ rõ các lợi ích kinh tế - xã hội cốt lõi gồm: tăng uy tín và tin cậy, giảm thiểu thiệt hại kinh tế (do lừa đảo, mất dữ liệu, khắc phục sự cố) và tuân thủ pháp luật, quy định.",
        "SAI: ATTT không thay thế bảo hiểm tài sản vật lý hay trực tiếp làm giảm thuế suất thu nhập doanh nghiệp.",
        "SAI: ATTT nhằm bảo vệ dữ liệu và tuân thủ pháp luật về quyền riêng tư, hoàn toàn trái ngược với việc khai thác trái phép dữ liệu khách hàng.",
        "SAI: Đảm bảo ATTT đòi hỏi duy trì nhân sự chuyên trách, đào tạo người dùng và kiểm tra đánh giá định kỳ, không thể cắt bỏ kiểm toán."
      ]
    },
    {
      id: "c1_q19",
      level: "medium",
      tag: "Thực tiễn",
      question: "Trong các sự cố rò rỉ dữ liệu nghiêm trọng trên thế giới được đề cập ở Chương 1, cặp sự cố – quy mô nạn nhân nào sau đây là CHÍNH XÁC?",
      options: [
        "Tập đoàn khách sạn Marriott (tháng 9/2018) bị lộ thông tin của 100 triệu khách hàng.",
        "Trang hẹn hò Tinder (năm 2016) bị đánh cắp thông tin nhạy cảm của 1 tỷ tài khoản.",
        "Tập đoàn khách sạn Marriott (tháng 9/2018) bị lộ thông tin của 500 triệu khách hàng; trang Tinder (năm 2016) bị đánh cắp 400 triệu tài khoản.",
        "Hàn Quốc (năm 2014) bị đánh cắp 500 triệu thông tin thẻ tín dụng bởi nhóm tin tặc Nga."
      ],
      correct: 2,
      explanation: "Các mốc sự cố quốc tế lớn trong bài giảng gồm: Hàn Quốc 2014 (>100 triệu thẻ tín dụng), Hacker Nga 2014 (>1 tỷ mật khẩu), Tinder 2016 (400 triệu tài khoản) và Hotel Marriott 9/2018 (500 triệu khách hàng).",
      optionExplanations: [
        "SAI: Con số hơn 100 triệu là số thông tin thẻ tín dụng bị đánh cắp tại Hàn Quốc năm 2014, còn sự cố Marriott lên tới 500 triệu khách hàng.",
        "SAI: Con số hơn 1 tỷ là số mật khẩu bị đánh cắp bởi hacker Nga năm 2014, còn Tinder năm 2016 là 400 triệu tài khoản.",
        "ĐÚNG: Cả hai sự cố và quy mô nạn nhân đều khớp hoàn toàn với thống kê trong tài liệu bài giảng.",
        "SAI: Vụ đánh cắp hơn 100 triệu thẻ tín dụng tại Hàn Quốc và vụ hơn 1 tỷ mật khẩu liên quan đến hacker Nga là hai sự cố riêng biệt cùng năm 2014."
      ]
    },
    {
      id: "c1_q20",
      level: "medium",
      tag: "Lý thuyết",
      question: "Phương án nào sau đây diễn tả chính xác nhất mối quan hệ giữa Mối đe dọa (Threat), Lỗ hổng (Vulnerability) và Nguy cơ (Risk)?",
      options: [
        "Nguy cơ tồn tại độc lập ngay cả khi hệ thống không có bất kỳ lỗ hổng hay mối đe dọa nào.",
        "Lỗ hổng là nguyên nhân sinh ra mối đe dọa, còn nguy cơ chỉ là tên gọi khác của điểm yếu phần mềm.",
        "Mối đe dọa luôn xuất phát từ lỗi phần cứng, còn nguy cơ chỉ xuất hiện khi dữ liệu không được sao lưu.",
        "Nguy cơ là tiềm năng một mối đe dọa có thể khai thác một lỗ hổng để tấn công hoặc gây nguy hiểm cho hệ thống; nguy cơ chỉ xuất hiện khi có cả mối đe dọa và lỗ hổng."
      ],
      correct: 3,
      explanation: "Nguy cơ (Risk) là giao điểm giữa Mối đe dọa và Lỗ hổng: nếu thiếu một trong hai yếu tố này, nguy cơ tấn công tương ứng sẽ không hình thành.",
      optionExplanations: [
        "SAI: Nguy cơ không tồn tại độc lập mà chỉ phát sinh khi có sự hiện diện đồng thời của mối đe dọa và lỗ hổng bảo mật.",
        "SAI: Lỗ hổng không sinh ra mối đe dọa (ví dụ tin tặc hay thiên tai tồn tại khách quan), và nguy cơ khác hoàn toàn điểm yếu phần mềm.",
        "SAI: Mối đe dọa có thể là tin tặc, mã độc, lạm dụng người dùng hoặc thiên tai, không giới hạn ở lỗi phần cứng.",
        "ĐÚNG: Theo định nghĩa chuẩn trong bài giảng, nguy cơ xuất hiện khi có mối đe dọa và lỗ hổng bảo mật, biểu thị tiềm năng mối đe dọa khai thác lỗ hổng gây hại."
      ]
    },
    {
      id: "c1_q21",
      level: "medium",
      tag: "Lý thuyết",
      question: "Vì sao trong thực tế quản trị an toàn thông tin, tổ chức thường tập trung rà soát và khắc phục Lỗ hổng (Vulnerability) để giảm thiểu Nguy cơ (Risk)?",
      options: [
        "Vì tổ chức không thể triệt tiêu hết các mối đe dọa từ bên ngoài hoặc tự nhiên, nhưng có thể chủ động kiểm soát và giảm thiểu lỗ hổng trong hệ thống của mình.",
        "Vì các mối đe dọa không có khả năng khai thác các lỗ hổng đã biết nếu hệ thống đã cài đặt hệ điều hành bản quyền.",
        "Vì chi phí khắc phục mọi lỗ hổng luôn bằng không và không ảnh hưởng đến hoạt động của người dùng.",
        "Vì khi đã vá một lỗ hổng phần mềm, hệ thống sẽ vĩnh viễn đạt trạng thái an toàn tuyệt đối."
      ],
      correct: 0,
      explanation: "Mối đe dọa (tin tặc, mã độc, thiên tai...) nằm ngoài tầm triệt tiêu hoàn toàn của một tổ chức; cách tiếp cận khả thi nhất là giảm thiểu lỗ hổng để thu hẹp khả năng bị lợi dụng.",
      optionExplanations: [
        "ĐÚNG: Giáo trình nhấn mạnh không thể triệt tiêu hết các mối đe dọa, nhưng có thể giảm thiểu các lỗ hổng, qua đó giảm khả năng bị tận dụng để tấn công.",
        "SAI: Ngay cả phần mềm và hệ điều hành bản quyền vẫn tồn tại lỗ hổng bảo mật và thường xuyên cần cập nhật bản vá.",
        "SAI: Rà soát, kiểm thử và vá lỗ hổng luôn đòi hỏi nguồn lực, chi phí và có thể yêu cầu thời gian bảo trì hệ thống.",
        "SAI: Không tồn tại hệ thống an toàn tuyệt đối vì lỗ hổng mới liên tục phát sinh cùng với các thay đổi công nghệ."
      ]
    },
    {
      id: "c1_q22",
      level: "medium",
      tag: "Lý thuyết",
      question: "Trong sơ đồ mô hình Hệ thống thông tin (Information System) đặt trong tổ chức và môi trường kinh doanh, hoạt động xử lý (Processing) gồm ba tác vụ cốt lõi nào và hệ thống tương tác với những nhóm tác nhân môi trường nào?",
      options: [
        "Xử lý gồm Mã hóa, Nén, Lưu trữ; tương tác với Tin tặc và Nhà cung cấp dịch vụ đám mây.",
        "Xử lý gồm Thu thập, Lưu trữ, Xóa dữ liệu; tương tác duy nhất với Khách hàng và Nhân viên nội bộ.",
        "Xử lý gồm Phân loại (Classify), Sắp xếp (Arrange), Tính toán (Calculate) kèm vòng Phản hồi (Feedback); tương tác với Nhà cung cấp, Khách hàng, Cơ quan quản lý, Cổ đông và Đối thủ cạnh tranh.",
        "Xử lý gồm Cài đặt, Vận hành, Bảo trì; tương tác với Bộ phận kế toán và Bộ phận kinh doanh."
      ],
      correct: 2,
      explanation: "Mô hình IS biến đổi Đầu vào (Input) qua Xử lý (Classify, Arrange, Calculate) thành Đầu ra (Output) kèm Phản hồi (Feedback), phục vụ tổ chức tương tác với 5 nhóm đối tượng môi trường.",
      optionExplanations: [
        "SAI: Mã hóa, nén và lưu trữ không phải ba tác vụ trong khối Processing của sơ đồ mô hình hệ thống thông tin.",
        "SAI: Hệ thống thông tin doanh nghiệp tương tác với nhiều bên liên quan ngoài môi trường chứ không chỉ khách hàng và nhân viên.",
        "ĐÚNG: Sơ đồ mô hình HTTT trong bài giảng ghi rõ khối Processing (Classify, Arrange, Calculate), vòng Feedback và 5 tác nhân môi trường: Suppliers, Customers, Regulatory Agencies, Stockholders, Competitors.",
        "SAI: Cài đặt, vận hành, bảo trì thuộc vòng đời kỹ thuật hệ thống, còn kế toán/kinh doanh là các phòng ban bên trong tổ chức."
      ]
    },
    {
      id: "c1_q23",
      level: "medium",
      tag: "Lý thuyết",
      question: "Theo bài giảng, ba nhóm thông tin điển hình cần được bảo vệ nghiêm ngặt về Tính bí mật (Confidentiality) là gì và công nghệ mạng nào thường được minh họa để bảo vệ tính bí mật trên đường truyền?",
      options: [
        "Thông tin quảng cáo sản phẩm, báo cáo tài chính công khai và bản đồ giao thông; dùng công nghệ cân bằng tải.",
        "Dữ liệu riêng của cá nhân, thông tin sở hữu trí tuệ của doanh nghiệp/tổ chức và thông tin liên quan đến an ninh quốc gia; dùng kênh mã hóa VPN.",
        "Lịch họp công khai, danh mục sản phẩm bán lẻ và hướng dẫn sử dụng; dùng kỹ thuật sao lưu ngoại vi.",
        "Mã nguồn mở cộng đồng, tin tức báo chí và dữ liệu thời tiết; dùng hệ thống nguồn điện dự phòng UPS."
      ],
      correct: 1,
      explanation: "Tính bí mật bảo vệ các dữ liệu nhạy cảm của cá nhân, tài sản trí tuệ doanh nghiệp và bí mật quốc gia; kênh mã hóa VPN giúp bảo vệ dữ liệu khỏi bị nghe lén khi truyền qua mạng.",
      optionExplanations: [
        "SAI: Thông tin quảng cáo và báo cáo công khai là dữ liệu công chúng, không yêu cầu giữ bí mật; cân bằng tải phục vụ tính sẵn dùng.",
        "ĐÚNG: Tài liệu liệt kê chính xác ba nhóm thông tin bí mật này và minh họa trực tiếp việc đảm bảo tính bí mật bằng kênh mã hóa VPN.",
        "SAI: Các dữ liệu này không phải bí mật nhạy cảm, còn sao lưu ngoại vi phục vụ mục tiêu đảm bảo thông tin và tính sẵn dùng.",
        "SAI: Mã nguồn mở và dữ liệu thời tiết mang tính công khai; nguồn điện dự phòng UPS phục vụ duy trì tính sẵn dùng của hệ thống."
      ]
    },
    {
      id: "c1_q24",
      level: "medium",
      tag: "Lý thuyết",
      question: "Để đo lường Tính sẵn dùng (Availability) của hệ thống thông tin, bài giảng nêu nhiều tiêu chí đánh giá. Tiêu chí nào sau đây KHÔNG thuộc nhóm tiêu chí đo lường tính sẵn dùng?",
      options: [
        "Thời gian cung cấp dịch vụ (Uptime) và Thời gian ngừng cung cấp dịch vụ (Downtime).",
        "Thời gian trung bình giữa các sự cố và Thời gian trung bình ngừng để sửa chữa.",
        "Thời gian khôi phục sau sự cố và Tỷ lệ phục vụ A.",
        "Độ dài khóa mã hóa (tính bằng bit) và Độ phức tạp ký tự của mật khẩu người dùng."
      ],
      correct: 3,
      explanation: "Tính sẵn dùng được đo bằng các đại lượng về thời gian hoạt động, thời gian ngừng, tần suất sự cố và thời gian khôi phục, không đo bằng độ dài khóa mã hóa hay độ phức tạp mật khẩu.",
      optionExplanations: [
        "SAI: Uptime và Downtime là hai đại lượng cơ bản nhất để đo tính sẵn dùng.",
        "SAI: Thời gian trung bình giữa các sự cố (MTBF) và thời gian trung bình ngừng sửa chữa (MTTR) đều được bài giảng liệt kê để đo tính sẵn dùng.",
        "SAI: Thời gian khôi phục sau sự cố và tỷ lệ phục vụ A là các chỉ số trực tiếp của tính sẵn dùng.",
        "ĐÚNG: Độ dài khóa mã hóa và độ phức tạp mật khẩu đánh giá cường độ bảo mật/xác thực (chủ yếu liên quan đến tính bí mật và điều khiển truy cập), không đo tính sẵn dùng."
      ]
    },
    {
      id: "c1_q25",
      level: "medium",
      tag: "Lý thuyết",
      question: "Nhóm biện pháp nào sau đây thuộc trực tiếp thành phần 'An toàn máy tính và dữ liệu' (Computer and data security) trong 4 thành phần của ATTT?",
      options: [
        "An toàn hệ điều hành, an toàn ứng dụng/dịch vụ, điều khiển truy cập, mã hóa dữ liệu, phòng chống mã độc và sao lưu dự phòng dữ liệu.",
        "Triển khai tường lửa biên, thiết lập mạng riêng ảo VPN và giám sát lưu lượng mạng diện rộng.",
        "Xây dựng chu trình PDCA, ban hành chuẩn ATTT quốc tế và tổ chức đào tạo nhận thức người dùng.",
        "Kiểm soát ra vào cổng bảo vệ, lắp đặt camera hành lang và bố trí khóa sinh trắc học cho tòa nhà."
      ],
      correct: 0,
      explanation: "An toàn máy tính và dữ liệu tập trung trực tiếp vào hệ điều hành, ứng dụng, dữ liệu lưu trữ, kiểm soát truy cập, chống mã độc và sao lưu.",
      optionExplanations: [
        "ĐÚNG: Đây là đủ 6 nội dung của mục 1.3.1 An toàn máy tính và dữ liệu trong bài giảng.",
        "SAI: Tường lửa, VPN và giám sát mạng thuộc thành phần An ninh mạng (Network security).",
        "SAI: Chu trình PDCA, chuẩn ATTT và đào tạo người dùng thuộc thành phần Quản lý ATTT (Management of information security).",
        "SAI: Kiểm soát ra vào tòa nhà và camera thuộc Chính sách ATTT ở mức vật lý (Physical security policy)."
      ]
    },
    {
      id: "c1_q26",
      level: "medium",
      tag: "Lý thuyết",
      question: "Thành phần 'An ninh mạng' (Network security) trong tài liệu học phần bao gồm những nhóm giải pháp kỹ thuật tiêu biểu nào?",
      options: [
        "Quản lý rủi ro, đào tạo người dùng, sao lưu dữ liệu ngoại vi và xác thực sinh trắc học.",
        "Tường lửa (Firewall), Mạng riêng ảo (VPN), Bảo mật dữ liệu truyền, Phát hiện/ngăn chặn xâm nhập (IDS/IPS) và Giám sát mạng.",
        "Cài đặt bản vá hệ điều hành, phân loại tài liệu mật, kiểm tra lý lịch nhân sự và khóa tủ cáp.",
        "Thu thập dữ liệu đầu vào, phân loại thông tin, tính toán báo cáo và gửi phản hồi khách hàng."
      ],
      correct: 1,
      explanation: "An ninh mạng bảo vệ hạ tầng truyền dẫn và lưu lượng mạng bằng 5 giải pháp cốt lõi: Firewall, VPN, bảo mật dữ liệu truyền, IDS/IPS và giám sát mạng.",
      optionExplanations: [
        "SAI: Quản lý rủi ro và đào tạo thuộc Quản lý ATTT; sao lưu ngoại vi thuộc An toàn máy tính & dữ liệu/Information Assurance.",
        "ĐÚNG: Mục 1.3.2 của bài giảng liệt kê chính xác 5 nội dung này cho thành phần An ninh mạng.",
        "SAI: Bản vá hệ điều hành thuộc an toàn máy tính; kiểm tra lý lịch nhân sự và khóa tủ cáp thuộc chính sách tổ chức và vật lý.",
        "SAI: Đây là quy trình xử lý thông tin của mô hình IS, không phải giải pháp an ninh mạng."
      ]
    },
    {
      id: "c1_q27",
      level: "medium",
      tag: "Lý thuyết",
      question: "Trong chu trình PDCA của Hệ thống quản lý an toàn thông tin (ISMS), sự khác nhau cơ bản giữa bước 'Check' và bước 'Act' là gì?",
      options: [
        "Check là thiết lập tài liệu chính sách ban đầu, còn Act là mua sắm thiết bị bảo mật mới.",
        "Check là vận hành hệ thống hàng ngày, còn Act là dừng hệ thống khi phát hiện sự cố.",
        "Check là giám sát và rà soát hiệu quả hoạt động của ISMS, còn Act là duy trì và cải tiến hiệu lực của ISMS dựa trên kết quả kiểm tra.",
        "Check chỉ áp dụng cho máy chủ vật lý, còn Act chỉ áp dụng cho quy định nhân sự nội bộ."
      ],
      correct: 2,
      explanation: "Trong sơ đồ ISMS PDCA: Plan (thiết lập ISMS bằng văn bản) -> Do (triển khai và vận hành) -> Check (giám sát và rà soát) -> Act (duy trì và cải tiến hiệu lực).",
      optionExplanations: [
        "SAI: Thiết lập tài liệu ISMS là nhiệm vụ của bước Plan (Establish the documented ISMS), không phải Check.",
        "SAI: Triển khai và vận hành ISMS là nhiệm vụ của bước Do (Implement and operate the ISMS).",
        "ĐÚNG: Theo sơ đồ PDCA trong bài giảng, Check là 'Monitor and review the ISMS' còn Act là 'Maintain and improve the effectiveness of the ISMS'.",
        "SAI: Cả bốn bước của PDCA đều áp dụng đồng bộ trên toàn bộ phạm vi của hệ thống quản lý ATTT."
      ]
    },
    {
      id: "c1_q28",
      level: "medium",
      tag: "Lý thuyết",
      question: "Trong chính sách an toàn thông tin, việc áp dụng chính sách xác thực 'mạnh' sử dụng đặc điểm sinh trắc học (Biometric) thay cho mật khẩu truyền thống nhằm giải quyết hạn chế nào?",
      options: [
        "Loại bỏ hoàn toàn nhu cầu mã hóa dữ liệu truyền trên mạng Internet công cộng.",
        "Giúp mọi nhân viên dùng chung một tài khoản quản trị duy nhất mà không cần phân quyền.",
        "Giảm chi phí đầu tư phần cứng máy trạm xuống mức thấp hơn so với dùng mật khẩu văn bản.",
        "Khắc phục điểm yếu dễ bị đoán, chia sẻ, quên hoặc dò vét cạn của mật khẩu truyền thống, gắn chặt danh tính người dùng với đặc điểm sinh học riêng biệt."
      ],
      correct: 3,
      explanation: "Xác thực sinh trắc học (vân tay, khuôn mặt, mống mắt...) là cơ chế xác thực mạnh gắn trực tiếp với chủ thể, hạn chế rủi ro lộ hoặc vét cạn mật khẩu truyền thống.",
      optionExplanations: [
        "SAI: Xác thực sinh trắc học chỉ giải quyết khâu định danh/xác thực truy cập, không thay thế việc mã hóa dữ liệu trên đường truyền.",
        "SAI: Nguyên tắc bảo mật đòi hỏi định danh cá nhân riêng biệt, tuyệt đối không cho phép dùng chung tài khoản quản trị.",
        "SAI: Triển khai cảm biến sinh trắc học thường đòi hỏi thêm chi phí phần cứng và tích hợp so với mật khẩu thuần túy.",
        "ĐÚNG: Xác thực mạnh bằng sinh trắc học khắc phục các nhược điểm cố hữu của mật khẩu truyền thống như đặt mật khẩu yếu, quên, cho mượn hoặc bị dò vét cạn."
      ]
    },
    {
      id: "c1_q29",
      level: "medium",
      tag: "Lý thuyết",
      question: "Nhóm nguy cơ nào sau đây là đặc trưng trực tiếp của Vùng người dùng (User domain) trong 7 vùng hạ tầng CNTT?",
      options: [
        "Thiếu ý thức về ATTT, coi nhẹ hoặc vi phạm chính sách (đưa USB/CD cá nhân, tải media trái phép), phá hoại từ nhân viên bất mãn, tống tiền hoặc chiếm đoạt thông tin nhạy cảm.",
        "Lỗ hổng bảo mật trên bộ định tuyến biên và hoạt động thăm dò, rà quét cổng dịch vụ từ bên ngoài Internet.",
        "Dữ liệu truyền dưới dạng rõ (cleartext) trên mạng diện rộng công cộng dễ bị nghe trộm và tấn công DDoS.",
        "Lỗ hổng trong môi trường ảo hóa của điện toán đám mây và sự cố truy nhập trái phép tủ cáp phòng máy chủ."
      ],
      correct: 0,
      explanation: "Vùng người dùng tập trung vào yếu tố con người: nhận thức, thái độ tuân thủ chính sách và nguy cơ nội gián (nhân viên bất mãn, trục lợi).",
      optionExplanations: [
        "ĐÚNG: Tất cả các nguy cơ này được liệt kê trực tiếp trong mục 'Các đe dọa/nguy cơ với vùng người dùng' của tài liệu.",
        "SAI: Rà quét cổng dịch vụ và lỗ hổng bộ định tuyến/tường lửa là nguy cơ đặc trưng của Vùng LAN-to-WAN.",
        "SAI: Dữ liệu dạng rõ trên môi trường công cộng và tấn công DDoS là nguy cơ đặc trưng của Vùng WAN.",
        "SAI: An ninh môi trường ảo hóa đám mây và truy nhập trái phép tủ cáp/phòng máy thuộc Vùng hệ thống/ứng dụng."
      ]
    },
    {
      id: "c1_q30",
      level: "medium",
      tag: "Lý thuyết",
      question: "So với Vùng máy trạm (Workstation domain), Vùng mạng LAN (LAN domain) phát sinh thêm những nguy cơ đặc thù nổi bật nào?",
      options: [
        "Tấn công vét cạn mật khẩu từ xa qua kết nối VPN và vi phạm tiêu chuẩn phân loại dữ liệu khi mang thiết bị ra nước ngoài.",
        "Truy nhập trái phép vào mạng LAN vật lý, lỗ hổng hệ điều hành/ứng dụng máy chủ, nguy cơ giả mạo và đe dọa tính bí mật trong mạng không dây WLAN, cùng việc không tuân thủ chuẩn cấu hình máy chủ LAN.",
        "Tấn công từ chối dịch vụ phân tán (DDoS) từ mạng Internet công cộng và gửi email đính kèm mã độc hàng loạt.",
        "Nhân viên bất mãn tống tiền doanh nghiệp và tự ý tải nhạc, video cá nhân về ổ cứng máy tính bàn."
      ],
      correct: 1,
      explanation: "Vùng mạng LAN mở rộng phạm vi từ máy trạm đơn lẻ sang hạ tầng mạng cục bộ, mạng không dây WLAN và hệ thống máy chủ nội bộ.",
      optionExplanations: [
        "SAI: Tấn công vét cạn đăng nhập từ xa và vi phạm phân loại dữ liệu khi truy nhập từ xa là nguy cơ của Vùng truy nhập từ xa (Remote Access domain).",
        "ĐÚNG: Bài giảng nêu đúng các nguy cơ đặc thù của Vùng LAN gồm truy nhập LAN vật lý trái phép, lỗ hổng OS/ứng dụng máy chủ, rủi ro mạng WLAN và không tuân thủ chuẩn cấu hình máy chủ LAN.",
        "SAI: DDoS trên môi trường công cộng và email đính kèm mã độc là các nguy cơ điển hình của Vùng WAN.",
        "SAI: Nhân viên bất mãn là nguy cơ Vùng người dùng, còn tải nhạc/video trái phép xuất hiện ở Vùng người dùng và Vùng máy trạm."
      ]
    },
    {
      id: "c1_q31",
      level: "medium",
      tag: "Lý thuyết",
      question: "Vùng LAN-to-WAN (LAN-to-WAN domain) là điểm giao tiếp giữa mạng nội bộ và mạng diện rộng nên thường đối mặt trực tiếp với nhóm nguy cơ nào sau đây?",
      options: [
        "Khó khăn trong quản lý các máy chủ yêu cầu tính sẵn dùng cao và hỏng hóc vật lý thiết bị lưu trữ trung tâm.",
        "Nhân viên đưa đĩa CD/DVD cá nhân vào ổ đĩa máy trạm và thiếu ý thức về chính sách bảo mật.",
        "Thăm dò và rà quét trái phép các cổng dịch vụ, truy nhập trái phép, lỗ hổng trong bộ định tuyến/tường lửa/thiết bị mạng, và việc người dùng LAN tải tệp không rõ nguồn gốc.",
        "Nguy cơ mất tính bí mật trên sóng mạng không dây WLAN nội bộ và giả mạo điểm phát Wi-Fi trong văn phòng."
      ],
      correct: 2,
      explanation: "Vùng LAN-to-WAN chứa các thiết bị biên như router, firewall nên là tuyến đầu hứng chịu hoạt động rà quét cổng, lỗ hổng thiết bị mạng và luồng tải tệp từ bên ngoài vào LAN.",
      optionExplanations: [
        "SAI: Quản lý máy chủ tính sẵn dùng cao và hỏng hóc dữ liệu trung tâm thuộc Vùng hệ thống/ứng dụng.",
        "SAI: Đưa CD/DVD cá nhân và thiếu ý thức thuộc Vùng người dùng và Vùng máy trạm.",
        "ĐÚNG: Tài liệu quy định đúng 4 nhóm nguy cơ này cho Vùng LAN-to-WAN.",
        "SAI: Nguy cơ giả mạo và lộ bí mật mạng WLAN thuộc Vùng mạng LAN."
      ]
    },
    {
      id: "c1_q32",
      level: "medium",
      tag: "Lý thuyết",
      question: "Đặc trưng môi trường của Vùng WAN (WAN domain) dẫn đến các mối đe dọa chủ yếu nào sau đây?",
      options: [
        "Truy nhập trái phép vào tủ cáp nội bộ và lỗ hổng cấu hình hệ điều hành máy trạm văn phòng.",
        "Lỗ hổng trong phần mềm ảo hóa trung tâm dữ liệu và sự cố cháy nổ phòng máy chủ.",
        "Nhân viên không tuân thủ chuẩn cấu hình máy chủ LAN và cắm USB cá nhân chứa mã độc.",
        "Dữ liệu truyền trong môi trường công cộng mở chủ yếu ở dạng rõ (cleartext/plaintext) nên dễ bị nghe trộm, phá hoại, tấn công DoS/DDoS và phát tán email đính kèm virus, sâu, mã độc."
      ],
      correct: 3,
      explanation: "Vùng WAN (tiêu biểu là Internet) là môi trường công cộng và mở, nơi kẻ tấn công dễ dàng nghe trộm dữ liệu không mã hóa, phát động DoS/DDoS và gửi mã độc qua email.",
      optionExplanations: [
        "SAI: Tủ cáp thuộc Vùng hệ thống/ứng dụng, còn hệ điều hành máy trạm thuộc Vùng máy trạm.",
        "SAI: Phần mềm ảo hóa và phòng máy chủ là phạm vi của Vùng hệ thống/ứng dụng.",
        "SAI: Chuẩn cấu hình máy chủ LAN thuộc Vùng LAN, cắm USB thuộc Vùng người dùng và Vùng máy trạm.",
        "ĐÚNG: Mục 'Các đe dọa/nguy cơ với vùng WAN' chỉ rõ bản chất môi trường công cộng mở, dữ liệu cleartext dễ bị nghe trộm, tấn công phá hoại, DoS/DDoS và email chứa mã độc."
      ]
    },
    {
      id: "c1_q33",
      level: "medium",
      tag: "Lý thuyết",
      question: "Nguy cơ nào sau đây được tài liệu học phần xếp vào nhóm đặc thù của Vùng truy nhập từ xa (Remote Access domain)?",
      options: [
        "Tấn công vét cạn (brute force) tên người dùng/mật khẩu, tấn công hệ thống đăng nhập và điều khiển truy cập, đánh cắp thông tin bí mật từ xa và rò rỉ dữ liệu do vi phạm tiêu chuẩn phân loại dữ liệu.",
        "Thăm dò rà quét cổng dịch vụ trên bộ định tuyến biên và người dùng LAN tải tệp không xác định nội dung.",
        "Truy nhập trái phép vào phòng máy chủ, trung tâm dữ liệu hoặc tủ cáp vật lý.",
        "Lây nhiễm virus trên máy trạm văn phòng do nhân viên tự ý đưa đĩa CD/DVD cá nhân vào sử dụng."
      ],
      correct: 0,
      explanation: "Khi người dùng kết nối từ bên ngoài vào tài nguyên nội bộ, cổng đăng nhập dễ bị tấn công vét cạn và dữ liệu nhạy cảm dễ bị rò rỉ nếu không tuân thủ quy định phân loại dữ liệu.",
      optionExplanations: [
        "ĐÚNG: Đây là đầy đủ các nguy cơ đặc trưng của Vùng truy nhập từ xa được nêu tại mục 1.4.2 trong bài giảng.",
        "SAI: Rà quét cổng và lỗ hổng bộ định tuyến là nguy cơ của Vùng LAN-to-WAN.",
        "SAI: Truy nhập trái phép trung tâm dữ liệu, phòng máy hoặc tủ cáp là nguy cơ của Vùng hệ thống/ứng dụng.",
        "SAI: Đưa CD/DVD cá nhân vào máy trạm là nguy cơ của Vùng người dùng và Vùng máy trạm."
      ]
    },
    {
      id: "c1_q34",
      level: "medium",
      tag: "Lý thuyết",
      question: "Những nguy cơ nào sau đây thuộc phạm vi Vùng hệ thống/ứng dụng (Systems/Applications domain)?",
      options: [
        "Người dùng thiếu ý thức về chính sách bảo mật và bị nghe trộm dữ liệu dạng rõ trên mạng Internet công cộng.",
        "Truy nhập trái phép trung tâm dữ liệu/phòng máy/tủ cáp, khó quản lý máy chủ yêu cầu tính sẵn dùng cao, lỗ hổng quản lý ứng dụng của OS máy chủ, vấn đề an ninh môi trường ảo đám mây và hỏng hóc/mất dữ liệu.",
        "Tấn công vét cạn vào cổng đăng nhập từ xa và nguy cơ người dùng giả mạo trong mạng không dây WLAN.",
        "Tấn công từ chối dịch vụ phân tán DDoS và kẻ tấn công gửi email đính kèm mã độc qua mạng công cộng."
      ],
      correct: 1,
      explanation: "Vùng hệ thống/ứng dụng là nơi đặt các tài sản lõi (máy chủ, trung tâm dữ liệu, nền tảng đám mây, ứng dụng nghiệp vụ), đòi hỏi kiểm soát chặt cả vật lý, ảo hóa và tính sẵn dùng.",
      optionExplanations: [
        "SAI: Thiếu ý thức thuộc Vùng người dùng, còn nghe trộm dữ liệu dạng rõ trên Internet thuộc Vùng WAN.",
        "ĐÚNG: Tất cả 5 nguy cơ nêu trong phương án này đều thuộc chính xác danh sách nguy cơ của Vùng hệ thống/ứng dụng.",
        "SAI: Vét cạn đăng nhập từ xa thuộc Vùng truy nhập từ xa, còn giả mạo trong WLAN thuộc Vùng mạng LAN.",
        "SAI: DDoS và phát tán email mã độc trên môi trường mở là nguy cơ của Vùng WAN."
      ]
    },
    {
      id: "c1_q35",
      level: "medium",
      tag: "Lý thuyết",
      question: "Theo sơ đồ các lớp phòng vệ có chiều sâu (Defense in Depth Layers) trong bài giảng, thứ tự 7 lớp bảo vệ đi TỪ NGOÀI VÀO TRONG (hướng tới tài sản lõi) là gì?",
      options: [
        "Dữ liệu → Ứng dụng → Máy chủ (Host) → Mạng nội bộ → Biên mạng → Vật lý → Chính sách, Quy trình, Nhận thức.",
        "Vật lý → Biên mạng → Ứng dụng → Mạng nội bộ → Máy chủ (Host) → Chính sách → Dữ liệu.",
        "Chính sách, Quy trình, Nhận thức → Vật lý → Biên mạng (Perimeter) → Mạng nội bộ → Máy chủ (Host) → Ứng dụng → Dữ liệu (Data).",
        "Biên mạng → Chính sách → Vật lý → Máy chủ (Host) → Dữ liệu → Ứng dụng → Mạng nội bộ."
      ],
      correct: 2,
      explanation: "Mô hình Phòng vệ nhiều lớp bao bọc tài sản quan trọng nhất ở tâm là Dữ liệu (Data) bằng các vòng bảo vệ đồng tâm từ quản trị/nhận thức đến vật lý, mạng, máy chủ và ứng dụng.",
      optionExplanations: [
        "SAI: Phương án này liệt kê ngược thứ tự từ trong ra ngoài (từ Dữ liệu ra Chính sách).",
        "SAI: Thứ tự đặt Ứng dụng bên ngoài Mạng nội bộ và đặt Chính sách sát Dữ liệu là sai so với cấu trúc đồng tâm chuẩn.",
        "ĐÚNG: Sơ đồ Defense in Depth Layers trong bài giảng sắp xếp từ lớp ngoài cùng vào tâm gồm: Policies/Procedures/Awareness → Physical → Perimeter → Internal Network → Host → Application → Data.",
        "SAI: Dữ liệu luôn là tài sản lõi ở tâm trong cùng, không nằm ở giữa lớp Máy chủ và Ứng dụng."
      ]
    },
    {
      id: "c1_q36",
      level: "medium",
      tag: "Kinh tế - Xã hội",
      question: "Theo nguyên tắc đảm bảo an toàn thông tin trong Chương 1, vì sao 'không tồn tại hệ thống thông tin an toàn tuyệt đối' và doanh nghiệp cần cân bằng ba yếu tố nào khi ra quyết định đầu tư?",
      options: [
        "Vì công nghệ mã hóa luôn bị phá vỡ trong vài giây; doanh nghiệp cần cân bằng giữa Tốc độ, Dung lượng và Thương hiệu.",
        "Vì pháp luật không cho phép doanh nghiệp bảo mật tuyệt đối; cần cân bằng giữa Nhân sự, Pháp lý và Quảng bá.",
        "Vì mọi phần cứng đều có tuổi thọ ngắn; cần cân bằng giữa Bảo hành, Nâng cấp và Tiêu thụ điện năng.",
        "Vì một hệ thống an toàn tuyệt đối thường phải đóng kín và không hoặc ít có giá trị sử dụng; cần cân bằng giữa Tính hữu dụng (Usability), Chi phí (Cost) và An toàn (Security)."
      ],
      correct: 3,
      explanation: "Một hệ thống bị cô lập hoàn toàn khỏi mạng và người dùng có thể rất an toàn nhưng mất hết giá trị phục vụ kinh doanh; vì vậy phải tối ưu hóa điểm cân bằng giữa Usability, Cost và Security.",
      optionExplanations: [
        "SAI: Các chuẩn mã hóa mạnh hiện đại không bị phá vỡ trong vài giây, và ba yếu tố cân bằng chuẩn không phải tốc độ – dung lượng – thương hiệu.",
        "SAI: Pháp luật khuyến khích bảo vệ thông tin ở mức phù hợp, không cấm doanh nghiệp tăng cường an toàn.",
        "SAI: Vấn đề không nằm ở tuổi thọ phần cứng hay điện năng mà ở sự đánh đổi cố hữu giữa mức độ đóng kín bảo mật, chi phí và tính tiện dụng.",
        "ĐÚNG: Giáo trình nêu rõ hệ thống an toàn tuyệt đối là hệ thống đóng kín ít có giá trị sử dụng, do đó luôn phải cân bằng tam giác Usability – Cost – Security."
      ]
    },

    // ==================== NHÓM 3: HARD (13 câu: c1_q37 -> c1_q49) ====================
    {
      id: "c1_q37",
      level: "hard",
      tag: "Thực tiễn",
      question: "Một cổng thanh toán trực tuyến vận hành liên tục trong tháng 30 ngày (720 giờ). Trong tháng đó, hệ thống bị gián đoạn tổng cộng 3,6 giờ do sự cố máy chủ và bảo trì khẩn cấp, thời gian còn lại hoạt động bình thường. Tỷ lệ sẵn dùng (Availability) của hệ thống trong tháng là bao nhiêu?",
      options: [
        "99,50%",
        "99,95%",
        "95,00%",
        "99,64%"
      ],
      correct: 0,
      explanation: "Tổng thời gian quan sát là Uptime + Downtime = 720 giờ; Uptime = 720 - 3,6 = 716,4 giờ. Áp dụng công thức A = 716,4 / 720 = 0,995 = 99,50%.",
      optionExplanations: [
        "ĐÚNG: Uptime = 720 - 3,6 = 716,4 giờ. Tỷ lệ sẵn dùng A = 716,4 / 720 = 0,995, tương đương 99,50%.",
        "SAI: Mức 99,95% chỉ cho phép Downtime tối đa 0,36 giờ (21,6 phút) trong 720 giờ, nhỏ hơn gấp 10 lần so với 3,6 giờ.",
        "SAI: Mức 95,00% tương ứng với Downtime lên tới 36 giờ (nhầm lẫn dịch dấu thập phân một chữ số).",
        "SAI: Kết quả 99,64% là sai phép tính do lấy nhầm 100% trừ trực tiếp 0,36% mà không chia cho tổng số giờ 720."
      ]
    },
    {
      id: "c1_q38",
      level: "hard",
      tag: "Kinh tế - Xã hội",
      question: "Xét hai vụ án thực tế tại Việt Nam nêu trong bài giảng: nạn nhân ở TP.HCM mất hơn 2,1 tỷ đồng do chiêu lừa nâng cấp SIM và nạn nhân ở Đà Nẵng bị đối tượng giả danh công an chiếm đoạt hơn 5 tỷ đồng. Điểm yếu cốt lõi nhất bị kẻ xấu lợi dụng trong cả hai vụ việc này nằm ở đâu?",
      options: [
        "Lỗ hổng phần cứng của thiết bị định tuyến biên tại trụ sở chính ngân hàng.",
        "Dữ liệu giao dịch ngân hàng bị truyền dưới dạng rõ (cleartext) không mã hóa trên hạ tầng cáp quang biển.",
        "Yếu tố con người (vùng người dùng): thiếu nhận thức an toàn thông tin, tâm lý dễ bị thao túng và tiết lộ thông tin xác thực/quyền kiểm soát tài khoản.",
        "Hỏng hóc vật lý trung tâm dữ liệu quốc gia khiến hệ thống xác thực sinh trắc học ngừng hoạt động."
      ],
      correct: 2,
      explanation: "Các chiêu lừa đảo nâng cấp SIM hay giả danh cơ quan công an đều đánh trực tiếp vào yếu tố con người (social engineering) — mắt xích dễ tổn thương nhất thuộc Vùng người dùng.",
      optionExplanations: [
        "SAI: Kẻ lừa đảo không xâm nhập thiết bị định tuyến của ngân hàng mà thao túng trực tiếp nạn nhân để chiếm quyền SIM hoặc thông tin tài khoản.",
        "SAI: Ứng dụng ngân hàng hiện đại đều mã hóa kênh truyền; nguyên nhân mất tiền không đến từ lỗi truyền dữ liệu dạng rõ trên cáp quang.",
        "ĐÚNG: Cả hai vụ việc minh họa rõ rủi ro từ yếu tố con người trong Vùng người dùng: thiếu cảnh giác và kỹ năng nhận diện thủ đoạn lừa đảo dẫn tới thiệt hại tài chính nghiêm trọng.",
        "SAI: Không có sự cố hỏng hóc vật lý trung tâm dữ liệu nào trong hai vụ lừa đảo này."
      ]
    },
    {
      id: "c1_q39",
      level: "hard",
      tag: "Thực tiễn",
      question: "Một doanh nghiệp thương mại điện tử bị tấn công mã hóa dữ liệu tống tiền tương tự WannaCry khiến toàn bộ đơn hàng và dữ liệu kế toán bị khóa. Khi khôi phục, đội kỹ thuật phát hiện bản sao lưu cũng bị mã hóa vì đặt chung trên cùng mạng nội bộ với máy chủ chính. Sự cố này phản ánh sự thiếu hụt nghiêm trọng ở yếu tố nào?",
      options: [
        "Chỉ thiếu hụt về Tính bí mật (Confidentiality) do dữ liệu bị rò rỉ ra báo chí công khai.",
        "Thiếu hụt kỹ thuật Đảm bảo thông tin (Information Assurance) với sao lưu ngoại vi (offsite backup) tách biệt, dẫn tới phá vỡ Tính sẵn dùng (Availability) của hệ thống.",
        "Chỉ thiếu hụt về thành phần Phần cứng (Hardware) trong mô hình CBIS do ổ cứng máy chủ có dung lượng nhỏ.",
        "Thiếu hụt cơ chế cân bằng tải tại vùng WAN khiến khách hàng không truy cập được trang chủ do lưu lượng tăng đột biến."
      ],
      correct: 1,
      explanation: "Information Assurance yêu cầu dự phòng ngoại vi/tách biệt (offsite backup) để dữ liệu vẫn khôi phục được khi hệ thống chính gặp thảm họa hoặc bị ransomware mã hóa toàn mạng nội bộ.",
      optionExplanations: [
        "SAI: Trong kịch bản ransomware khóa dữ liệu tại chỗ, tác động trực tiếp nhất là mất khả năng sử dụng hệ thống và dữ liệu (Availability), không nhất thiết là rò rỉ ra báo chí.",
        "ĐÚNG: Đặt bản sao lưu chung mạng nội bộ khiến nó bị mã hóa theo hệ thống chính, cho thấy thiếu chiến lược Information Assurance (offsite backup tách biệt) và gây mất Tính sẵn dùng nghiêm trọng.",
        "SAI: Nguyên nhân mất khả năng khôi phục là kiến trúc sao lưu không tách biệt và lỗ hổng chống mã độc, không phải do dung lượng ổ cứng nhỏ.",
        "SAI: Hệ thống gián đoạn vì dữ liệu bị mã hóa bởi ransomware, không phải vì quá tải lưu lượng hợp pháp cần cân bằng tải."
      ]
    },
    {
      id: "c1_q40",
      level: "hard",
      tag: "Lý thuyết",
      question: "Giả sử kẻ xâm nhập truy cập trái phép vào cơ sở dữ liệu một bệnh viện và bí mật sửa đổi nhóm máu cùng kết quả dị ứng thuốc trong hồ sơ bệnh án điện tử, nhưng không làm sập hệ thống và không phát tán thông tin ra bên ngoài. Thuộc tính nào trong tam giác CIA bị xâm phạm trực tiếp và nguy hiểm nhất trong tình huống này?",
      options: [
        "Tính sẵn dùng (Availability), vì bác sĩ không thể mở được phần mềm quản lý bệnh án.",
        "Tính không thể chối bỏ (Non-repudiation), vì bệnh viện không biết máy tính nào đang hoạt động.",
        "Chỉ xâm phạm chính sách vật lý, vì không có dữ liệu nào bị công khai lên mạng Internet.",
        "Tính toàn vẹn (Integrity), vì dữ liệu y tế đã bị thay đổi trái phép làm mất tính chính xác và hợp lệ, đe dọa trực tiếp tính mạng bệnh nhân."
      ],
      correct: 3,
      explanation: "Mặc dù hệ thống vẫn chạy bình thường (Availability còn) và dữ liệu chưa phát tán công khai, việc sửa đổi trái phép hồ sơ đã phá hủy hoàn toàn Tính toàn vẹn (accuracy & validity).",
      optionExplanations: [
        "SAI: Đề bài nêu rõ hệ thống không bị sập, bác sĩ vẫn truy nhập được hồ sơ nên Tính sẵn dùng chưa bị đánh sập.",
        "SAI: Vấn đề cốt lõi và nguy hiểm nhất ở đây là dữ liệu bị làm sai lệch chứ không đơn thuần là tính không thể chối bỏ.",
        "SAI: Xâm nhập trái phép vào cơ sở dữ liệu và sửa đổi dữ liệu là vi phạm nghiêm trọng an toàn thông tin (cả tính bí mật khi truy nhập trái phép và đặc biệt là tính toàn vẹn).",
        "ĐÚNG: Sửa đổi trái phép dữ liệu làm mất tính chính xác và hợp lệ là vi phạm điển hình đối với Tính toàn vẹn (Integrity), gây hậu quả đặc biệt nghiêm trọng trong y tế."
      ]
    },
    {
      id: "c1_q41",
      level: "hard",
      tag: "Lý thuyết",
      question: "Một nhân viên kinh doanh sắp nghỉ việc tại công ty chứng khoán đã cắm USB cá nhân vào máy tính làm việc để sao chép toàn bộ danh sách khách hàng VIP mang sang đối thủ. Để ngăn chặn triệt để kịch bản này theo Chương 1, tổ chức cần kết hợp đồng bộ các biện pháp thuộc những mức chính sách nào?",
      options: [
        "Mức tổ chức (quy định bảo mật, phân loại dữ liệu, quy trình thu hồi quyền khi nghỉ việc), Mức vật lý (kiểm soát thiết bị ngoại vi/môi trường làm việc) và Mức logic (khóa cổng USB, điều khiển truy cập, giám sát sao chép dữ liệu).",
        "Chỉ cần Mức logic bằng cách cài đặt tường lửa mạng biên ở vùng LAN-to-WAN.",
        "Chỉ cần Mức vật lý bằng cách lắp đặt khóa cửa từ tại sảnh lễ tân và tăng cường nhân viên bảo vệ cổng.",
        "Chỉ cần ký thỏa thuận miệng với nhân viên và yêu cầu đổi mật khẩu đăng nhập hàng tuần."
      ],
      correct: 0,
      explanation: "Sự cố xuất phát từ Vùng người dùng và Vùng máy trạm đòi hỏi áp dụng đồng bộ cả 3 trụ cột chính sách ATTT: Tổ chức, Vật lý và Logic.",
      optionExplanations: [
        "ĐÚNG: Sự kết hợp đầy đủ 3 trụ cột (Organisational, Physical, Logical) giúp kiểm soát từ quy trình nhân sự, thiết bị vật lý đến chặn kỹ thuật cổng USB và phân quyền truy cập.",
        "SAI: Tường lửa biên LAN-to-WAN kiểm soát lưu lượng mạng ra Internet, hoàn toàn không chặn được hành vi sao chép trực tiếp qua cổng USB trên máy trạm nội bộ.",
        "SAI: Nhân viên hợp pháp vẫn có quyền vào văn phòng nên kiểm soát cửa sảnh không ngăn được việc chép dữ liệu tại máy trạm.",
        "SAI: Thỏa thuận miệng thiếu tính ràng buộc pháp lý, còn đổi mật khẩu không ngăn được chính người sở hữu tài khoản sao chép dữ liệu."
      ]
    },
    {
      id: "c1_q42",
      level: "hard",
      tag: "Lý thuyết",
      question: "Một kiểm toán viên làm việc từ xa tại quán cà phê sử dụng Wi-Fi công cộng để đăng nhập bằng mật khẩu đơn giản vào hệ thống nội bộ không mã hóa đường truyền nhằm gửi báo cáo tài chính mật. Tình huống này kích hoạt đồng thời các nguy cơ của hai vùng hạ tầng nào và giải pháp khắc phục chuẩn là gì?",
      options: [
        "Vùng máy trạm và Vùng hệ thống/ứng dụng; khắc phục bằng cách mua máy tính xách tay cấu hình cao hơn.",
        "Vùng WAN (môi trường công cộng mở, dữ liệu dạng rõ dễ bị nghe trộm) và Vùng truy nhập từ xa (tấn công đăng nhập, đánh cắp thông tin bí mật từ xa, vi phạm phân loại dữ liệu); khắc phục bằng kênh mã hóa VPN, xác thực mạnh và tuân thủ quy định phân loại dữ liệu.",
        "Vùng mạng LAN và Vùng LAN-to-WAN; khắc phục bằng cách thay đổi dây cáp mạng tại trụ sở chính của doanh nghiệp.",
        "Chỉ riêng Vùng người dùng; khắc phục bằng cách cấm toàn bộ nhân viên sử dụng máy tính xách tay trong công việc."
      ],
      correct: 1,
      explanation: "Truyền dữ liệu qua Wi-Fi công cộng Internet nằm trên Vùng WAN (dễ bị nghe trộm cleartext), đồng thời thao tác kết nối vào hệ thống công ty từ ngoài văn phòng nằm ở Vùng truy nhập từ xa.",
      optionExplanations: [
        "SAI: Nâng cấp cấu hình máy tính xách tay không giải quyết được vấn đề nghe lén trên mạng công cộng hay mật khẩu yếu.",
        "ĐÚNG: Kịch bản này hội tụ đúng rủi ro của Vùng WAN và Vùng truy nhập từ xa; giải pháp chuẩn là mã hóa kênh truyền qua VPN, áp dụng xác thực mạnh và tuân thủ chuẩn phân loại dữ liệu.",
        "SAI: Quán cà phê nằm ngoài mạng LAN vật lý của công ty nên thay dây cáp tại trụ sở chính không có tác dụng.",
        "SAI: Dù có yếu tố ý thức người dùng, bản chất kỹ thuật của nguy cơ trải rộng trên Vùng WAN và Vùng truy nhập từ xa; cấm hoàn toàn laptop sẽ phá vỡ tính hữu dụng (Usability)."
      ]
    },
    {
      id: "c1_q43",
      level: "hard",
      tag: "Kinh tế - Xã hội",
      question: "Khi đánh giá tổn thất từ các sự cố lớn như vụ tấn công hai sân bay Nội Bài – Tân Sơn Nhất (2016) hoặc vụ lộ dữ liệu 500 triệu khách hàng của Hotel Marriott (2018), nhận định nào sau đây phản ánh đúng nhất tác động kinh tế - xã hội toàn diện?",
      options: [
        "Thiệt hại chỉ giới hạn ở chi phí mua mới vài máy chủ bị nhiễm mã độc và hoàn toàn kết thúc ngay sau khi khôi phục hệ thống.",
        "Chỉ có doanh nghiệp cung cấp dịch vụ chịu tổn thất tài chính, còn khách hàng và xã hội không bị ảnh hưởng lâu dài.",
        "Ngoài chi phí khắc phục kỹ thuật và gián đoạn vận hành tức thời, sự cố còn gây thiệt hại gián tiếp rất lớn về uy tín thương hiệu, mất niềm tin khách hàng, rủi ro lừa đảo thứ cấp từ dữ liệu cá nhân bị đánh cắp và ảnh hưởng đến an ninh – trật tự xã hội.",
        "Các sự cố lộ dữ liệu giúp doanh nghiệp được truyền thông nhắc tên nhiều hơn nên không gây tác động tiêu cực đến năng lực cạnh tranh."
      ],
      correct: 2,
      explanation: "Thiệt hại của sự cố ATTT giống như 'tảng băng chìm': phần nổi là chi phí sửa chữa và gián đoạn, phần chìm khổng lồ là uy tín, kiện tụng, phạt pháp lý và nguy cơ dữ liệu cá nhân bị tội phạm khai thác lâu dài.",
      optionExplanations: [
        "SAI: Chi phí mua sắm phần cứng thường chỉ chiếm một tỷ lệ rất nhỏ so với tổng tổn thất do đình trệ kinh doanh, mất uy tín và xử lý hậu quả pháp lý.",
        "SAI: Hàng trăm nghìn đến hàng trăm triệu khách hàng bị lộ dữ liệu cá nhân sẽ đối mặt lâu dài với nguy cơ lừa đảo tài chính, đánh cắp danh tính.",
        "ĐÚNG: Phân tích toàn diện cho thấy tổn thất bao gồm cả trực tiếp (đình trệ hàng trăm chuyến bay, chi phí khắc phục) và gián tiếp (uy tín, niềm tin, rủi ro thứ cấp cho công dân và an ninh xã hội).",
        "SAI: Tai tiếng do mất an toàn dữ liệu làm suy giảm nghiêm trọng uy tín và khiến khách hàng rời bỏ sang đối thủ cạnh tranh."
      ]
    },
    {
      id: "c1_q44",
      level: "hard",
      tag: "Lý thuyết",
      question: "Một doanh nghiệp vận hành máy chủ web có lỗi bảo mật chưa được vá trên hệ điều hành (1). Kẻ tấn công bên ngoài liên tục rà quét cổng dịch vụ qua vùng LAN-to-WAN (2) để tìm cách chiếm quyền điều khiển máy chủ (3). Khả năng hệ thống bị chiếm quyền gây rò rỉ dữ liệu khách hàng là rất cao (4). Việc ánh xạ đúng 4 thành tố theo thứ tự khái niệm ATTT là gì?",
      options: [
        "(1) Mối đe dọa; (2) Điểm yếu; (3) Chính sách; (4) Tính toàn vẹn.",
        "(1) Nguy cơ; (2) Lỗ hổng; (3) Mối đe dọa; (4) Đảm bảo thông tin.",
        "(1) Tính sẵn dùng; (2) Nguy cơ; (3) Điểm yếu; (4) Mối đe dọa.",
        "(1) Điểm yếu/Lỗ hổng (Weakness/Vulnerability); (2) và (3) Mối đe dọa (Threat); (4) Nguy cơ (Risk)."
      ],
      correct: 3,
      explanation: "Lỗi hệ điều hành chưa vá là điểm yếu/lỗ hổng; hành vi rà quét và ý đồ chiếm quyền của kẻ tấn công là mối đe dọa; tiềm năng khai thác thành công gây lộ dữ liệu chính là nguy cơ (Risk).",
      optionExplanations: [
        "SAI: Lỗi bảo mật trên hệ điều hành là điểm yếu/lỗ hổng, không phải mối đe dọa; hành vi rà quét là mối đe dọa chứ không phải điểm yếu.",
        "SAI: Đảo lộn hoàn toàn định nghĩa giữa Nguy cơ (Risk) và Lỗ hổng (Vulnerability).",
        "SAI: Lỗi chưa vá không phải tính sẵn dùng và hành vi rà quét không phải nguy cơ độc lập.",
        "ĐÚNG: Chuỗi ánh xạ hoàn toàn khớp với định nghĩa chuẩn: (1) Weakness/Vulnerability, (2)-(3) Threat và (4) Risk."
      ]
    },
    {
      id: "c1_q45",
      level: "hard",
      tag: "Kinh tế - Xã hội",
      question: "Khi các đô thị chuyển dịch mạnh mẽ sang mô hình Thành phố thông minh (Smart City), Cộng đồng thông minh và Ngôi nhà thông minh (Smart Home) dựa trên IoT/IoE, tại sao rủi ro mất an toàn thông tin lại gia tăng nhanh chóng và tác động trực tiếp đến đời sống dân sinh?",
      options: [
        "Vì hàng loạt thiết bị đời sống, giao thông, y tế, năng lượng được kết nối mạng liên tục làm mở rộng mạnh bề mặt tấn công; sự cố số có thể chuyển hóa thành mất an toàn vật lý, gián đoạn dịch vụ thiết yếu và xâm phạm quyền riêng tư cư dân.",
        "Vì các thiết bị IoT trong ngôi nhà thông minh không bao giờ sử dụng mạng không dây và chỉ chạy trên máy chủ trung tâm quốc gia.",
        "Vì người dân sống trong thành phố thông minh không còn sử dụng tài khoản ngân hàng hay dữ liệu cá nhân trực tuyến.",
        "Vì mô hình Smart City chỉ kết nối đèn chiếu sáng công cộng nên hoàn toàn không liên quan đến dữ liệu cá nhân hay hạ tầng trọng yếu."
      ],
      correct: 0,
      explanation: "IoT/IoE đưa kết nối mạng vào tận sinh hoạt gia đình và hạ tầng đô thị (y tế từ xa, giám sát an ninh, năng lượng, nông nghiệp tự động), khiến tấn công mạng có thể gây hậu quả thực thể ngay ngoài đời sống.",
      optionExplanations: [
        "ĐÚNG: Sự kết nối dày đặc của thiết bị cảm biến, y tế, năng lượng, camera và giao thông mở rộng diện tích tấn công, kéo theo nguy cơ gián đoạn dân sinh và xâm phạm đời tư.",
        "SAI: Phần lớn thiết bị IoT trong Smart Home/Smart City kết nối qua mạng không dây (Wi-Fi, mạng cảm biến không dây, di động), đây chính là nguồn phát sinh nhiều rủi ro.",
        "SAI: Ngược lại, trong thành phố thông minh, giao dịch số và dữ liệu cá nhân của công dân được tạo ra và trao đổi với mật độ dày đặc hơn nhiều.",
        "SAI: Bài giảng minh họa IoT bao trùm từ y tế từ xa (telemedicine), quản lý tòa nhà, năng lượng, an ninh giám sát đến ngôi nhà thông minh."
      ]
    },
    {
      id: "c1_q46",
      level: "hard",
      tag: "Lý thuyết",
      question: "Trong sơ đồ phòng vệ nhiều lớp áp dụng cho hệ thống điều khiển công nghiệp (DCS/SCADA) ở cuối Chương 1, ba nhóm lớp bảo vệ chính từ ngoài vào trong là gì?",
      options: [
        "Bảo mật trình duyệt → Bảo mật email → Bảo mật mạng xã hội.",
        "An ninh nhà máy (Plant Security: vật lý, chính sách & BCM/DR) → An ninh mạng (Network Security: phân vùng DMZ, Firewall, VPN) → Toàn vẹn hệ thống (System Integrity: tăng cứng hệ thống, quản lý tài khoản, vá lỗi, chống mã độc & whitelisting).",
        "Sao lưu băng từ → Quản lý nhân sự kinh doanh → Quảng bá sản phẩm trên nền tảng số.",
        "Xác thực vân tay khách hàng → Mã hóa hóa đơn điện tử → Lưu trữ trên thiết bị USB cá nhân."
      ],
      correct: 1,
      explanation: "Slide cuối Chương 1 minh họa kiến trúc Defense in Depth bảo vệ lõi DCS/SCADA qua 3 cụm lớp: Plant Security, Network Security và System Integrity.",
      optionExplanations: [
        "SAI: Đây là các ứng dụng văn phòng/cá nhân, không phải kiến trúc bảo vệ hệ thống điều khiển công nghiệp DCS/SCADA.",
        "ĐÚNG: Sơ đồ bảo vệ DCS/SCADA trong bài giảng phân chia đúng 3 cụm lớp này nhằm ngăn chặn tấn công từ bên ngoài xuyên qua nhiều tầng trước khi chạm tới lõi điều khiển.",
        "SAI: Quản lý nhân sự kinh doanh và quảng bá sản phẩm không nằm trong các lớp phòng vệ kỹ thuật của DCS/SCADA.",
        "SAI: Hóa đơn điện tử và USB cá nhân không phải mô hình bảo vệ hạ tầng điều khiển công nghiệp; USB thậm chí còn là nguồn lây mã độc nguy hiểm."
      ]
    },
    {
      id: "c1_q47",
      level: "hard",
      tag: "Thực tiễn",
      question: "Một sàn thương mại điện tử cam kết mức độ sẵn dùng (Availability) đạt 99,9% trong một năm không nhuận (8.760 giờ). Giả sử mỗi giờ hệ thống ngừng hoạt động gây tổn thất doanh thu trung bình 250 triệu đồng. Thời gian ngừng dịch vụ tối đa cho phép trong năm và mức tổn thất doanh thu tối đa tương ứng là bao nhiêu?",
      options: [
        "Tối đa 87,6 giờ/năm và tổn thất tối đa 21,9 tỷ đồng.",
        "Tối đa 0,876 giờ/năm và tổn thất tối đa 219 triệu đồng.",
        "Tối đa 8,76 giờ/năm (khoảng 8 giờ 45 phút) và tổn thất tối đa 2,19 tỷ đồng.",
        "Tối đa 4,38 giờ/năm và tổn thất tối đa 1,095 tỷ đồng."
      ],
      correct: 2,
      explanation: "Với A = 99,9%, tỷ lệ Downtime tối đa là 1 - 0,999 = 0,001 (0,1%). Downtime tối đa = 8.760 × 0,001 = 8,76 giờ; thiệt hại tối đa = 8,76 × 250 triệu = 2.190 triệu đồng = 2,19 tỷ đồng.",
      optionExplanations: [
        "SAI: 87,6 giờ tương ứng mức sẵn dùng chỉ 99,0% (sai lệch một bậc thập phân), dẫn đến tính nhầm thiệt hại gấp 10 lần.",
        "SAI: 0,876 giờ (~52,5 phút) tương ứng với mức cam kết cao hơn là 99,99% (bốn số chín), không phải 99,9%.",
        "ĐÚNG: Downtime tối đa = 8.760 × 0,1% = 8,76 giờ (8 giờ 45 phút 36 giây); thiệt hại doanh thu tương ứng = 8,76 × 250 triệu = 2,19 tỷ đồng.",
        "SAI: 4,38 giờ tương ứng mức sẵn dùng 99,95%, không khớp với giả thiết 99,9%."
      ]
    },
    {
      id: "c1_q48",
      level: "hard",
      tag: "Lý thuyết",
      question: "Một ngân hàng chi hàng chục tỷ đồng mua tường lửa thế hệ mới, hệ thống IPS và giải pháp mã hóa hiện đại, nhưng lại không xây dựng quy trình quản lý rủi ro, không rà soát theo chu trình PDCA và không đào tạo nhận thức cho nhân viên. Theo mô hình 4 thành phần của ATTT, hệ quả tất yếu nhất là gì?",
      options: [
        "Hệ thống vẫn đạt an toàn tuyệt đối vì công nghệ mạng và mã hóa đã thay thế hoàn toàn yếu tố con người.",
        "Các thiết bị tường lửa và IPS sẽ tự động soạn thảo chính sách tổ chức và đào tạo nhân viên.",
        "Ngân hàng sẽ giảm được 100% nguy cơ từ cả 7 vùng hạ tầng CNTT mà không cần kiểm tra định kỳ.",
        "Xuất hiện lỗ hổng lớn ở khâu Quản lý ATTT và Vùng người dùng; kẻ tấn công vẫn có thể vượt qua lớp phòng vệ công nghệ bằng lừa đảo, sai sót cấu hình hoặc lạm dụng nội bộ."
      ],
      correct: 3,
      explanation: "Công nghệ đơn lẻ không thể đảm bảo an toàn; 4 thành phần của ATTT phải hoạt động đồng bộ, trong đó Quản lý ATTT (quản lý rủi ro, chuẩn, chính sách, đào tạo) giữ vai trò điều phối.",
      optionExplanations: [
        "SAI: Không tồn tại hệ thống an toàn tuyệt đối và công nghệ không thể tự bù đắp hoàn toàn cho sai sót của con người.",
        "SAI: Thiết bị kỹ thuật không thể thay thế ban lãnh đạo xây dựng chính sách tổ chức hay đào tạo ý thức cho nhân sự.",
        "SAI: Thiếu kiểm tra (Check) và cải tiến (Act) trong PDCA sẽ khiến cấu hình lỗi thời và rủi ro tích tụ theo thời gian.",
        "ĐÚNG: Bỏ qua Quản lý ATTT tạo ra mắt xích yếu chí mạng ở Vùng người dùng và quy trình vận hành, làm suy giảm hiệu lực của cả khoản đầu tư công nghệ tốn kém."
      ]
    },
    {
      id: "c1_q49",
      level: "hard",
      tag: "Kinh tế - Xã hội",
      question: "Khi các ngân hàng số tại Việt Nam áp dụng xác thực sinh trắc học khuôn mặt kết hợp mã OTP cho các giao dịch chuyển tiền giá trị lớn, giải pháp này thể hiện nguyên tắc nào trong Chương 1?",
      options: [
        "Nguyên tắc cân bằng giữa An toàn (Security), Tính hữu dụng (Usability) và Chi phí (Cost) kết hợp xác thực mạnh: tăng lớp bảo vệ ở giao dịch rủi ro cao nhưng vẫn giữ sự thuận tiện cho giao dịch giá trị nhỏ.",
        "Nguyên tắc đóng kín hoàn toàn hệ thống để đạt trạng thái an toàn tuyệt đối bất chấp trải nghiệm khách hàng.",
        "Nguyên tắc loại bỏ hoàn toàn vai trò của an ninh mạng và chính sách tổ chức để chỉ dùng duy nhất sinh trắc học.",
        "Nguyên tắc ưu tiên giảm chi phí đầu tư về mức tối thiểu bằng cách chuyển toàn bộ rủi ro lừa đảo sang phía khách hàng."
      ],
      correct: 0,
      explanation: "Phân tầng mức xác thực theo giá trị giao dịch giúp nâng cao rõ rệt mức độ an toàn chống chiếm đoạt tài sản lớn mà không gây phiền hà quá mức cho các giao dịch mua sắm nhỏ hàng ngày.",
      optionExplanations: [
        "ĐÚNG: Đây là minh họa thực tiễn điển hình cho việc áp dụng xác thực mạnh sinh trắc học một cách hợp lý theo tam giác cân bằng Security – Usability – Cost.",
        "SAI: Ngân hàng số vẫn mở phục vụ 24/7 cho hàng chục triệu khách hàng, không hề đóng kín hệ thống.",
        "SAI: Sinh trắc học chỉ là một lớp trong kiến trúc phòng vệ nhiều lớp, vẫn phải kết hợp chặt với an ninh mạng, mã hóa và quản trị rủi ro.",
        "SAI: Triển khai hạ tầng đối chiếu sinh trắc học đòi hỏi chi phí đầu tư đáng kể với mục tiêu bảo vệ tài sản và quyền lợi của khách hàng."
      ]
    },

    // ==================== NHÓM 4: EXPERT (6 câu: c1_q50 -> c1_q55) ====================
    {
      id: "c1_q50",
      level: "expert",
      tag: "Kinh tế - Xã hội",
      question: "Từ số liệu thiệt hại tội phạm mạng khoảng 883 triệu USD (~0,24% GDP Việt Nam) và 1.000 tỷ USD/năm (~1,18% GDP toàn cầu), nhận định chiến lược nào sau đây đúng nhất đối với doanh nghiệp và quốc gia trong kỷ nguyên chuyển đổi số?",
      options: [
        "Chi phí cho an toàn thông tin chỉ là khoản chi tiêu hành chính thụ động nên cần cắt giảm tối đa để tăng lợi nhuận ngắn hạn.",
        "Đầu tư bài bản vào an toàn thông tin là khoản đầu tư chiến lược giúp bảo vệ năng lực cạnh tranh, duy trì chuỗi cung ứng liên tục, củng cố niềm tin số và bảo vệ thành quả tăng trưởng kinh tế quốc gia.",
        "Các nước đang phát triển có tỷ lệ thiệt hại trên GDP thấp hơn mức trung bình toàn cầu nên chưa cần ưu tiên hoàn thiện hành lang pháp lý và hạ tầng ATTT.",
        "Chỉ các doanh nghiệp công nghệ lớn mới cần quan tâm đến ATTT, còn doanh nghiệp vừa và nhỏ không nằm trong tầm ngắm của tội phạm mạng."
      ],
      correct: 1,
      explanation: "Trong kinh tế số, mọi hoạt động sản xuất, tài chính, thương mại và hành chính công đều dựa trên HTTT; do đó ATTT là điều kiện tiên quyết bảo vệ năng lực cạnh tranh và tăng trưởng bền vững.",
      optionExplanations: [
        "SAI: Cắt giảm đầu tư ATTT để tối ưu lợi nhuận ngắn hạn sẽ phơi bày doanh nghiệp trước rủi ro gián đoạn và tổn thất tài chính gấp nhiều lần chi phí phòng ngừa.",
        "ĐÚNG: ATTT trực tiếp bảo vệ tài sản trí tuệ, niềm tin thị trường, tính liên tục của dịch vụ và ổn định kinh tế vĩ mô, nên phải được nhìn nhận là đầu tư chiến lược.",
        "SAI: Tỷ lệ 0,24% GDP (~883 triệu USD) đã là con số tổn thất rất lớn và có xu hướng tăng nhanh cùng tốc độ chuyển đổi số nếu thiếu đầu tư và khung pháp lý kịp thời.",
        "SAI: Doanh nghiệp vừa và nhỏ thường có phòng vệ yếu hơn và thường là mục tiêu dễ bị tấn công ransomware hoặc bị lợi dụng làm bàn đạp tấn công chuỗi cung ứng."
      ]
    },
    {
      id: "c1_q51",
      level: "expert",
      tag: "Lý thuyết",
      question: "Đánh giá tính đúng đắn của nhận định sau: 'Nếu một tổ chức áp dụng thành công mô hình Phòng vệ nhiều lớp (Defense in Depth) cùng hệ thống quản lý ISMS theo chu trình PDCA, tổ chức đó có thể triệt tiêu hoàn toàn mọi Mối đe dọa (Threat) và đưa Nguy cơ (Risk) về đúng bằng 0'.",
      options: [
        "Đúng hoàn toàn, vì chu trình PDCA khi lặp lại đủ nhiều lần sẽ loại bỏ vĩnh viễn mọi tin tặc và thiên tai.",
        "Đúng một phần, vì Defense in Depth không giảm được rủi ro nhưng ISMS có thể triệt tiêu hết mọi mối đe dọa.",
        "Sai hoàn toàn, vì tổ chức không thể triệt tiêu mọi mối đe dọa khách quan và không tồn tại hệ thống thông tin an toàn tuyệt đối; mục tiêu của Defense in Depth và PDCA là giảm thiểu lỗ hổng và kiểm soát nguy cơ xuống mức chấp nhận được.",
        "Sai, vì mô hình Defense in Depth và chu trình PDCA chỉ áp dụng cho hệ thống mạng nội bộ không kết nối Internet."
      ],
      correct: 2,
      explanation: "Đây là câu hỏi kiểm tra tư duy bản chất: Threat (tin tặc, mã độc mới, thiên tai...) luôn tồn tại khách quan, nên Risk không bao giờ bằng 0 tuyệt đối mà chỉ được quản trị và giảm thiểu liên tục.",
      optionExplanations: [
        "SAI: Không một hệ thống quản lý nào có thể xóa sổ hoàn toàn tin tặc toàn cầu hay ngăn chặn tuyệt đối thiên tai xảy ra.",
        "SAI: Nhận định này sai cả hai vế: Defense in Depth giúp giảm mạnh rủi ro, còn ISMS không thể triệt tiêu mọi mối đe dọa.",
        "ĐÚNG: Giáo trình khẳng định rõ hai chân lý nền tảng: không thể triệt tiêu hết các mối đe dọa và không tồn tại HTTT an toàn tuyệt đối; mọi mô hình phòng vệ và quản trị đều nhằm giảm lỗ hổng và đưa rủi ro về ngưỡng chấp nhận được.",
        "SAI: Defense in Depth và PDCA được thiết kế đặc biệt hiệu quả cho các hệ thống mở, kết nối đa vùng hạ tầng bao gồm cả WAN và đám mây."
      ]
    },
    {
      id: "c1_q52",
      level: "expert",
      tag: "Lý thuyết",
      question: "Một tập đoàn bán lẻ chuyển hệ thống quản trị khách hàng lên môi trường điện toán đám mây kết hợp làm việc từ xa (hybrid work). Khảo sát phát hiện 3 lỗ hổng đồng thời: (a) nhân viên tải dữ liệu nhạy cảm về máy cá nhân không theo tiêu chuẩn phân loại, (b) máy chủ ảo đám mây chưa áp dụng chuẩn cấu hình an toàn, và (c) dữ liệu truyền qua mạng công cộng không mã hóa. Kiến trúc khắc phục nào thể hiện đúng tinh thần Phòng vệ nhiều lớp (Defense in Depth) toàn diện nhất?",
      options: [
        "Chỉ mua thêm một thiết bị tường lửa đắt tiền đặt tại văn phòng chính để chặn toàn bộ lưu lượng truy cập từ xa.",
        "Chỉ tổ chức một buổi tập huấn cho nhân viên và giữ nguyên cấu hình máy chủ ảo đám mây để tiết kiệm chi phí.",
        "Đưa toàn bộ dữ liệu khách hàng trở lại lưu trữ trên một máy tính đơn lẻ không kết nối mạng tại phòng kế toán.",
        "Triển khai đồng bộ đa lớp: ban hành chính sách phân loại dữ liệu và đào tạo (Policies/Awareness), mã hóa kênh truyền VPN cho vùng WAN và xác thực mạnh vùng Remote Access (Perimeter/Network), chuẩn hóa cấu hình và tăng cứng máy chủ ảo đám mây (Host/System), kết hợp mã hóa và kiểm soát truy cập ở lớp Ứng dụng và Dữ liệu."
      ],
      correct: 3,
      explanation: "Ba lỗ hổng trải dài trên Vùng người dùng, Vùng truy nhập từ xa, Vùng WAN và Vùng hệ thống/ứng dụng đòi hỏi giải pháp đa lớp đồng bộ từ Chính sách → Mạng → Máy chủ → Ứng dụng → Dữ liệu.",
      optionExplanations: [
        "SAI: Tường lửa tại văn phòng chính không bảo vệ được kết nối trực tiếp giữa nhân viên làm việc từ xa với máy chủ đám mây và làm mất tính hữu dụng.",
        "SAI: Chỉ tập huấn mà bỏ mặc cấu hình máy chủ đám mây và kênh truyền cleartext vi phạm nguyên tắc 'một lớp phòng vệ đơn lẻ không đảm bảo an toàn'.",
        "SAI: Cô lập hoàn toàn lên một máy đơn lẻ phá hủy mô hình kinh doanh đa chi nhánh và tính hữu dụng (Usability) của hệ thống.",
        "ĐÚNG: Giải pháp bao phủ chính xác cả 3 nhóm lỗ hổng theo đúng kiến trúc đa lớp của Defense in Depth và cân bằng với nhu cầu vận hành hybrid work."
      ]
    },
    {
      id: "c1_q53",
      level: "expert",
      tag: "Kinh tế - Xã hội",
      question: "Liên hệ giữa các vụ lộ dữ liệu hàng loạt (411.000 thông tin hành khách hàng không, 5,4 triệu khách hàng bán lẻ tại Việt Nam, 500 triệu khách hàng Marriott) với yêu cầu tuân thủ pháp luật và phát triển kinh tế số, phân tích nào sau đây sâu sắc và chính xác nhất?",
      options: [
        "Rò rỉ dữ liệu cá nhân không chỉ là sự cố kỹ thuật làm mất Tính bí mật mà còn làm xói mòn 'niềm tin số' của công dân, kéo theo trách nhiệm pháp lý ngày càng nghiêm khắc và có thể kìm hãm tốc độ chuyển đổi số của toàn ngành.",
        "Khi dữ liệu cá nhân đã bị lộ với quy mô lớn, người tiêu dùng sẽ quen dần nên uy tín doanh nghiệp không bị suy giảm theo thời gian.",
        "Pháp luật về bảo mật thông tin chỉ đặt trách nhiệm lên cơ quan nhà nước, còn doanh nghiệp thương mại không chịu nghĩa vụ bảo vệ dữ liệu khách hàng.",
        "Để tránh vi phạm pháp luật bảo vệ dữ liệu cá nhân, giải pháp tốt nhất là ngừng cung cấp mọi dịch vụ trực tuyến và quay về giao dịch giấy tờ truyền thống."
      ],
      correct: 0,
      explanation: "Niềm tin số (digital trust) là nền tảng của thương mại điện tử và dịch vụ công trực tuyến; bảo vệ dữ liệu cá nhân vừa là yêu cầu kỹ thuật (Confidentiality), vừa là nghĩa vụ pháp lý và điều kiện phát triển kinh tế số.",
      optionExplanations: [
        "ĐÚNG: Phân tích kết nối chặt chẽ ba chiều kỹ thuật (mất Confidentiality), pháp lý (tuân thủ quy định bảo vệ dữ liệu) và kinh tế - xã hội (niềm tin số và tốc độ chuyển đổi số).",
        "SAI: Thực tế thị trường cho thấy các vụ lộ dữ liệu lớn làm khách hàng mất niềm tin, chuyển sang đối thủ và dẫn tới nhiều án phạt hành chính, bồi thường dân sự nặng nề.",
        "SAI: Mọi tổ chức, doanh nghiệp thu thập và xử lý dữ liệu khách hàng đều phải tuân thủ nghiêm ngặt pháp luật về an toàn thông tin và bảo vệ dữ liệu cá nhân.",
        "SAI: Quay về giao dịch giấy tờ là giải pháp cực đoan làm mất hoàn toàn tính hữu dụng và năng lực cạnh tranh trong nền kinh tế số."
      ]
    },
    {
      id: "c1_q54",
      level: "expert",
      tag: "Lý thuyết",
      question: "Xét mô hình Hệ thống thông tin dựa trên máy tính (CBIS) gồm 5 thành phần và mô hình quản trị ISMS (PDCA). Nếu một tổ chức bảo vệ rất tốt Phần cứng, Phần mềm, Cơ sở dữ liệu và Mạng nhưng lại xem nhẹ thành phần thứ 5 là Các thủ tục/quy trình (Procedures) và cơ chế Phản hồi (Feedback), rủi ro hệ thống sẽ bộc phát theo cơ chế nào?",
      options: [
        "Không có rủi ro nào bộc phát vì 4 thành phần kỹ thuật đã tự động vận hành chính xác mà không cần quy trình kết hợp.",
        "Các thành phần kỹ thuật bị vận hành rời rạc, thiếu chuẩn cấu hình và quy trình ứng phó thống nhất; khi môi trường và mối đe dọa thay đổi, hệ thống không có vòng phản hồi (Feedback/Check-Act) để phát hiện sai lệch và cải tiến kịp thời.",
        "Chỉ phát sinh rủi ro mất điện vật lý tại trung tâm dữ liệu, còn mọi hoạt động bảo mật logic vẫn duy trì hiệu quả tối đa.",
        "Dữ liệu tự động bị nén sai định dạng do phần cứng không thể hoạt động khi thiếu văn bản thủ tục."
      ],
      correct: 1,
      explanation: "Procedures là chất kết dính kết hợp Hardware, Software, Databases và Networks tạo ra kết quả mong muốn; còn Feedback (tương ứng Check-Act trong PDCA) giúp hệ thống thích ứng trước rủi ro mới.",
      optionExplanations: [
        "SAI: Phần cứng, phần mềm và mạng không thể tự phối hợp an toàn nếu thiếu quy trình cấu hình, phân quyền, sao lưu và xử lý sự cố (Procedures).",
        "ĐÚNG: Thiếu Procedures làm đứt gãy sự phối hợp giữa các thành phần kỹ thuật, còn thiếu Feedback khiến hệ thống 'mù' trước sai lệch vận hành và không thể tự cải tiến theo vòng PDCA.",
        "SAI: Rủi ro phát sinh rộng khắp từ cấu hình sai máy chủ LAN, quản lý tài khoản lỏng lẻo đến chậm vá lỗ hổng, không chỉ giới hạn ở nguồn điện.",
        "SAI: Phần cứng vẫn chạy bình thường về mặt vật lý, vấn đề nằm ở sai lệch nghiệp vụ và lỗ hổng quản trị an toàn thông tin."
      ]
    },
    {
      id: "c1_q55",
      level: "expert",
      tag: "Kinh tế - Xã hội",
      question: "Trong bối cảnh Internet of Everything (People – Process – Data – Things) gắn liền với hạ tầng trọng yếu quốc gia (như hàng không, năng lượng dùng DCS/SCADA và tài chính – ngân hàng), tại sao một sự cố nhỏ ở Vùng người dùng hoặc thiết bị IoT đầu cuối lại có thể tạo hiệu ứng domino đe dọa đồng thời cả 3 thuộc tính CIA và ổn định kinh tế - xã hội?",
      options: [
        "Vì tất cả các hệ thống hạ tầng trọng yếu quốc gia đều dùng chung một mật khẩu mặc định duy nhất và không có tường lửa.",
        "Vì thiết bị IoT luôn có công suất tính toán mạnh hơn siêu máy tính nên chỉ một thiết bị cũng đủ phá hủy mạng lưới điện quốc gia.",
        "Vì các hệ thống kết nối liên thông cao: kẻ tấn công có thể mượn điểm yếu ở người dùng/thiết bị đầu cuối làm bàn đạp xâm nhập sâu vào mạng lõi, vừa đánh cắp dữ liệu (mất Bí mật), vừa sửa đổi lệnh điều khiển/giao dịch (mất Toàn vẹn), vừa đánh sập dịch vụ thiết yếu (mất Sẵn dùng), gây đình trệ dây chuyền nhiều ngành kinh tế.",
        "Vì khi một cảm biến IoT hỏng pin, toàn bộ mạng Internet toàn cầu sẽ tự động ngắt kết nối theo giao thức bảo vệ khẩn cấp."
      ],
      correct: 2,
      explanation: "Tính liên kết chặt chẽ của IoE và chuỗi giá trị số khiến rủi ro không còn bị cô lập ở một thiết bị đơn lẻ mà có thể lan truyền xuyên vùng hạ tầng, tác động đồng thời cả 3 trụ cột CIA và gây hiệu ứng domino kinh tế - xã hội.",
      optionExplanations: [
        "SAI: Hạ tầng trọng yếu quốc gia được bảo vệ nghiêm ngặt bằng nhiều lớp kỹ thuật chứ không dùng chung một mật khẩu mặc định duy nhất.",
        "SAI: Ngược lại, thiết bị IoT thường có tài nguyên tính toán hạn chế nên hay thiếu cơ chế bảo mật mạnh, từ đó dễ bị chiếm quyền làm bàn đạp tấn công.",
        "ĐÚNG: Chính sự liên thông giữa Con người – Quy trình – Dữ liệu – Vạn vật tạo điều kiện cho tấn công leo thang từ mắt xích yếu nhất xuyên vào lõi nghiệp vụ/DCS-SCADA, phá vỡ đồng thời CIA và lan tỏa tổn thất ra nền kinh tế.",
        "SAI: Không tồn tại cơ chế tự động ngắt Internet toàn cầu khi một cảm biến IoT hết pin."
      ]
    }
  ]
});
