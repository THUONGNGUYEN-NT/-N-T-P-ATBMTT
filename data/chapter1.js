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
      question: "Một cổng thanh toán trực tuyến vận hành liên tục trong chu kỳ 30 ngày (720 giờ), ghi nhận 4 lần gián đoạn với tổng thời gian ngừng để khắc phục là 3,6 giờ (thời gian còn lại phục vụ bình thường). Tỷ lệ sẵn dùng (Availability) và thời gian trung bình sửa chữa (MTTR) của hệ thống trong chu kỳ này lần lượt là bao nhiêu?",
      options: [
        "Tỷ lệ sẵn dùng A = 99,95% và thời gian sửa chữa trung bình MTTR = 54 phút.",
        "Tỷ lệ sẵn dùng A = 99,50% và thời gian sửa chữa trung bình MTTR = 90 phút.",
        "Tỷ lệ sẵn dùng A = 99,50% và thời gian sửa chữa trung bình MTTR = 54 phút.",
        "Tỷ lệ sẵn dùng A = 99,64% và thời gian sửa chữa trung bình MTTR = 45 phút."
      ],
      correct: 2,
      explanation: "Tổng thời gian quan sát là 720 giờ, Downtime = 3,6 giờ nên Uptime = 720 - 3,6 = 716,4 giờ. Tỷ lệ sẵn dùng A = 716,4 / 720 = 0,995 = 99,50%. Với 4 sự cố, thời gian sửa chữa trung bình MTTR = 3,6 giờ / 4 = 0,9 giờ = 54 phút.",
      optionExplanations: [
        "SAI: Mức A = 99,95% chỉ tương ứng tổng Downtime 0,36 giờ (nhỏ hơn 10 lần so với 3,6 giờ), dù giá trị MTTR = 54 phút là đúng.",
        "SAI: Giá trị A = 99,50% đúng nhưng MTTR = 90 phút (1,5 giờ) là sai vì 3,6 giờ chia cho 4 sự cố bằng 0,9 giờ (54 phút).",
        "ĐÚNG: A = (720 - 3,6) / 720 = 99,50% và MTTR = (3,6 × 60 phút) / 4 = 216 / 4 = 54 phút.",
        "SAI: Kết quả A = 99,64% do trừ nhầm trực tiếp 0,36% vào 100%, đồng thời MTTR = 45 phút không khớp với tổng 216 phút chia 4."
      ]
    },
    {
      id: "c1_q38",
      level: "hard",
      tag: "Lý thuyết",
      question: "Xét 4 nhận định sau về mối quan hệ giữa Điểm yếu (Weakness), Lỗ hổng (Vulnerability), Mối đe dọa (Threat) và Nguy cơ (Risk):\n(1) Mọi điểm yếu tồn tại trong mã nguồn đều tự động hình thành Nguy cơ ngay cả khi không có Mối đe dọa nào tiếp cận được hệ thống.\n(2) Lỗ hổng là bất kỳ điểm yếu nào trong hệ thống cho phép mối đe dọa có thể lợi dụng để gây tác hại.\n(3) Trong thực tế quản trị, tổ chức thường kiểm soát Nguy cơ bằng cách giảm thiểu Lỗ hổng thay vì tìm cách triệt tiêu toàn bộ Mối đe dọa.\n(4) Mối đe dọa là xác suất thống kê đo lường thiệt hại tài chính khi một lỗ hổng bảo mật bị tin tặc khai thác.\nTổ hợp nhận định nào là ĐÚNG?",
      options: [
        "Nhận định (1) và (2).",
        "Nhận định (2) và (3).",
        "Nhận định (1) và (4).",
        "Nhận định (3) và (4)."
      ],
      correct: 1,
      explanation: "Nguy cơ (Risk) chỉ hình thành khi có sự hiện diện đồng thời của Mối đe dọa và Lỗ hổng, còn Mối đe dọa (Threat) là hành động có thể gây hư hại đến tài nguyên hệ thống chứ không phải xác suất thống kê. Do đó chỉ (2) và (3) đúng.",
      optionExplanations: [
        "SAI: Nhận định (1) sai vì Nguy cơ không phát sinh nếu thiếu Mối đe dọa có khả năng khai thác điểm yếu.",
        "ĐÚNG: Cả (2) và (3) đều phản ánh chính xác định nghĩa Lỗ hổng và nguyên tắc kiểm soát Nguy cơ trong tài liệu Chương 1.",
        "SAI: Cả (1) và (4) đều sai bản chất định nghĩa Nguy cơ và Mối đe dọa.",
        "SAI: Nhận định (4) sai vì Mối đe dọa là hành động có thể gây hư hại tài nguyên, không phải xác suất thống kê thiệt hại."
      ]
    },
    {
      id: "c1_q39",
      level: "hard",
      tag: "Thực tiễn",
      question: "Một doanh nghiệp thương mại điện tử đã trang bị tường lửa biên, hệ thống IPS và phần mềm chống mã độc máy trạm nhưng vẫn bị mã độc tống tiền dạng WannaCry mã hóa toàn bộ máy chủ đơn hàng cùng ổ đĩa sao lưu gắn trực tiếp trong mạng LAN. Nhận định nào phản ánh ĐÚNG NHẤT khiếm khuyết cốt lõi trong tình huống này?",
      options: [
        "Thiếu chiến lược Đảm bảo thông tin với sao lưu ngoại vi tách biệt, khiến năng lực khôi phục tính sẵn dùng bị phá vỡ.",
        "Thiếu cơ chế cân bằng tải lưu lượng tại vùng biên LAN-to-WAN, khiến máy chủ đơn hàng quá tải trước kết nối hợp pháp.",
        "Thiếu kênh truyền mã hóa VPN trên môi trường công cộng WAN, khiến dữ liệu kế toán bị nghe trộm dưới dạng văn bản rõ.",
        "Thiếu giải pháp xác thực sinh trắc học cho quản trị viên hệ thống, khiến tài khoản quản trị bị dò vét cạn qua Internet."
      ],
      correct: 0,
      explanation: "Đặt bản sao lưu trực tiếp trên cùng mạng LAN khiến nó bị mã hóa cùng máy chủ chính khi ransomware bùng phát. Điều này cho thấy sự thiếu hụt ở lĩnh vực Đảm bảo thông tin (Information Assurance) với kỹ thuật sao lưu ngoại vi tách biệt (offsite backup), làm sụp đổ Tính sẵn dùng (Availability).",
      optionExplanations: [
        "ĐÚNG: Information Assurance nhấn mạnh bảo toàn dữ liệu trước sự cố phá hoại bằng dự phòng tách biệt/ngoại vi; thiếu yếu tố này làm mất khả năng khôi phục và phá vỡ Tính sẵn dùng.",
        "SAI: Hệ thống bị gián đoạn do dữ liệu bị ransomware mã hóa, không phải do quá tải lưu lượng hợp pháp cần cân bằng tải.",
        "SAI: Kịch bản đề cập tấn công mã hóa dữ liệu tống tiền trong mạng nội bộ, không phải sự cố nghe lén dữ liệu dạng rõ trên vùng WAN.",
        "SAI: Dù xác thực mạnh là cần thiết, nguyên nhân trực tiếp khiến doanh nghiệp không thể khôi phục sau khi bị mã hóa là thiếu sao lưu ngoại vi tách biệt."
      ]
    },
    {
      id: "c1_q40",
      level: "hard",
      tag: "Lý thuyết",
      question: "Kẻ xâm nhập truy cập trái phép vào cơ sở dữ liệu một bệnh viện để âm thầm sửa đổi nhóm máu và tiền sử dị ứng thuốc trong hồ sơ bệnh án điện tử, nhưng không làm gián đoạn hệ thống và không phát tán dữ liệu ra bên ngoài. Phát biểu nào sau đây là SAI khi phân tích sự cố theo tam giác CIA?",
      options: [
        "Tính toàn vẹn bị xâm phạm nghiêm trọng do dữ liệu y tế đã mất đi tính chính xác và tính hợp lệ.",
        "Tính bí mật vẫn bị xâm phạm vì đối tượng không có thẩm quyền đã truy nhập trái phép vào hồ sơ.",
        "Hậu quả của vi phạm tính toàn vẹn trong ngữ cảnh y tế có thể đe dọa trực tiếp tính mạng bệnh nhân.",
        "Tính sẵn dùng bị đánh sập trực tiếp do bác sĩ không còn truy xuất được phần mềm bệnh án điện tử."
      ],
      correct: 3,
      explanation: "Trong sự cố này, kẻ tấn công không làm gián đoạn dịch vụ nên Tính sẵn dùng (Availability) không bị đánh sập; ngược lại Tính toàn vẹn bị phá vỡ nghiêm trọng và Tính bí mật cũng bị vi phạm do hành vi truy nhập trái phép.",
      optionExplanations: [
        "SAI: Phát biểu này đúng với bản chất sự cố vì sửa đổi trái phép hồ sơ làm dữ liệu mất tính chính xác (accuracy) và hợp lệ (validity).",
        "SAI: Phát biểu này đúng vì chỉ riêng hành vi truy nhập trái phép vào dữ liệu nhạy cảm của người không có thẩm quyền đã vi phạm Tính bí mật.",
        "SAI: Phát biểu này đúng vì sai lệch nhóm máu và thông tin dị ứng thuốc có thể dẫn tới chỉ định điều trị nguy hiểm cho bệnh nhân.",
        "ĐÚNG: Đây là phát biểu SAI vì đề bài nêu rõ hệ thống không bị gián đoạn, bác sĩ vẫn truy xuất được phần mềm nên Tính sẵn dùng chưa bị đánh sập."
      ]
    },
    {
      id: "c1_q41",
      level: "hard",
      tag: "Lý thuyết",
      question: "Để ngăn nhân viên sắp nghỉ việc sao chép danh sách khách hàng VIP ra USB cá nhân, một công ty chứng khoán triển khai đồng thời ba biện pháp:\n(I) Ban hành quy định phân loại dữ liệu và quy trình thu hồi quyền khi nhân sự nghỉ việc;\n(II) Khóa cổng USB trên máy trạm bằng phần mềm quản trị và thiết lập phân quyền truy xuất CSDL;\n(III) Kiểm soát mang thiết bị lưu trữ cá nhân ra vào khu vực làm việc.\nBa biện pháp (I), (II), (III) lần lượt thuộc các mức chính sách ATTT nào?",
      options: [
        "(I) Mức tổ chức; (II) Mức vật lý; (III) Mức logic.",
        "(I) Mức tổ chức; (II) Mức logic; (III) Mức vật lý.",
        "(I) Mức logic; (II) Mức tổ chức; (III) Mức vật lý.",
        "(I) Mức vật lý; (II) Mức logic; (III) Mức tổ chức."
      ],
      correct: 1,
      explanation: "Chính sách ATTT gồm 3 mức: Tổ chức (quy định, phân loại, quy trình nhân sự), Logic (cấu hình phần mềm, phân quyền, khóa cổng bằng công cụ kỹ thuật) và Vật lý (kiểm soát thiết bị và ra vào khu vực làm việc).",
      optionExplanations: [
        "SAI: Hoán đổi sai giữa (II) khóa cổng USB/phân quyền bằng phần mềm (mức logic) và (III) kiểm soát mang thiết bị ra vào khu vực (mức vật lý).",
        "ĐÚNG: (I) quy định và quy trình nhân sự thuộc Mức tổ chức; (II) khóa cổng phần mềm và phân quyền thuộc Mức logic; (III) kiểm soát ra vào thiết bị tại khu vực làm việc thuộc Mức vật lý.",
        "SAI: Ban hành quy định phân loại dữ liệu và quy trình thu hồi quyền là chính sách Mức tổ chức, không phải Mức logic.",
        "SAI: Đảo ngược hoàn toàn giữa chính sách Mức vật lý và Mức tổ chức."
      ]
    },
    {
      id: "c1_q42",
      level: "hard",
      tag: "Lý thuyết",
      question: "Một kiểm toán viên dùng Wi-Fi công cộng tại quán cà phê để đăng nhập cổng nội bộ công ty bằng mật khẩu đơn giản và gửi báo cáo tài chính mật không mã hóa. Chuỗi rủi ro phát sinh (nghe trộm dữ liệu dạng rõ, nguy cơ vét cạn mật khẩu đăng nhập và rò rỉ do vi phạm phân loại dữ liệu) thuộc trực tiếp hai vùng hạ tầng nào trong mô hình 7 vùng?",
      options: [
        "Vùng mạng LAN (LAN) và Vùng biên LAN-to-WAN.",
        "Vùng máy trạm (Workstation) và Vùng mạng LAN.",
        "Vùng biên LAN-to-WAN và Vùng hệ thống/ứng dụng.",
        "Vùng mạng WAN (WAN) và Vùng truy nhập từ xa."
      ],
      correct: 3,
      explanation: "Môi trường Internet/Wi-Fi công cộng mở với dữ liệu dạng rõ (cleartext) dễ bị nghe trộm là đặc trưng của Vùng WAN; còn rủi ro tấn công vét cạn đăng nhập từ xa và vi phạm tiêu chuẩn phân loại dữ liệu thuộc Vùng truy nhập từ xa (Remote Access).",
      optionExplanations: [
        "SAI: Quán cà phê nằm ngoài mạng nội bộ công ty, không thuộc phạm vi Vùng mạng LAN hay thiết bị biên LAN-to-WAN.",
        "SAI: Vùng máy trạm và Vùng mạng LAN gắn với thiết bị và mạng cục bộ tại văn phòng, không phản ánh môi trường công cộng mở và kết nối từ xa.",
        "SAI: Vùng LAN-to-WAN liên quan rà quét cổng trên router/firewall, còn Vùng hệ thống/ứng dụng gắn với trung tâm dữ liệu và máy chủ lõi.",
        "ĐÚNG: Kịch bản kích hoạt trực tiếp nguy cơ nghe trộm cleartext trên Vùng WAN và nguy cơ vét cạn đăng nhập, vi phạm phân loại dữ liệu tại Vùng truy nhập từ xa."
      ]
    },
    {
      id: "c1_q43",
      level: "hard",
      tag: "Lý thuyết",
      question: "Trong mô hình 7 vùng cơ sở hạ tầng CNTT của Chương 1, cặp ghép giữa 'Vùng hạ tầng' và 'Nguy cơ đặc trưng' nào sau đây là KHÔNG CHÍNH XÁC?",
      options: [
        "Vùng LAN: Truy nhập trái phép mạng LAN vật lý, giả mạo trong mạng không dây WLAN và sai chuẩn cấu hình máy chủ.",
        "Vùng LAN-to-WAN: Thăm dò rà quét cổng dịch vụ, lỗ hổng bộ định tuyến/tường lửa và tải tệp không rõ nguồn gốc.",
        "Vùng WAN: Truy nhập trái phép tủ cáp phòng máy, lỗ hổng môi trường ảo hóa đám mây và quản lý máy chủ sẵn dùng cao.",
        "Vùng truy nhập từ xa: Tấn công vét cạn đăng nhập, tấn công điều khiển truy cập và rò rỉ dữ liệu do sai phân loại."
      ],
      correct: 2,
      explanation: "Truy nhập trái phép trung tâm dữ liệu/phòng máy/tủ cáp, an ninh môi trường ảo hóa đám mây và quản lý máy chủ yêu cầu tính sẵn dùng cao là các nguy cơ đặc trưng của Vùng hệ thống/ứng dụng (Systems/Applications), không phải Vùng WAN.",
      optionExplanations: [
        "SAI: Cặp ghép này hoàn toàn chính xác theo danh mục nguy cơ của Vùng mạng LAN trong tài liệu.",
        "SAI: Cặp ghép này hoàn toàn chính xác vì router, firewall và rà quét cổng biên thuộc Vùng LAN-to-WAN.",
        "ĐÚNG: Cặp ghép này KHÔNG CHÍNH XÁC vì cả ba nguy cơ nêu trên thuộc Vùng hệ thống/ứng dụng, còn Vùng WAN gắn với cleartext, nghe trộm, DoS/DDoS và email mã độc.",
        "SAI: Cặp ghép này hoàn toàn chính xác theo danh mục nguy cơ của Vùng truy nhập từ xa (Remote Access)."
      ]
    },
    {
      id: "c1_q44",
      level: "hard",
      tag: "Lý thuyết",
      question: "Khi đánh giá an toàn cho một máy chủ web doanh nghiệp, nhóm kiểm thử ghi nhận ba yếu tố: (1) lỗi chưa được vá trên hệ điều hành máy chủ; (2) hành vi rà quét cổng dịch vụ và gửi mã khai thác trái phép từ Internet qua vùng LAN-to-WAN; (3) tiềm năng máy chủ bị chiếm quyền gây lộ cơ sở dữ liệu khách hàng. Thứ tự ánh xạ chuẩn cho (1), (2), (3) theo thuật ngữ ATTT là gì?",
      options: [
        "(1) Điểm yếu/Lỗ hổng; (2) Mối đe dọa; (3) Nguy cơ.",
        "(1) Mối đe dọa; (2) Điểm yếu/Lỗ hổng; (3) Nguy cơ.",
        "(1) Điểm yếu/Lỗ hổng; (2) Nguy cơ; (3) Mối đe dọa.",
        "(1) Nguy cơ; (2) Mối đe dọa; (3) Điểm yếu/Lỗ hổng."
      ],
      correct: 0,
      explanation: "Lỗi hệ điều hành chưa vá là Điểm yếu/Lỗ hổng (Weakness/Vulnerability); hành vi rà quét và khai thác trái phép là Mối đe dọa (Threat); tiềm năng khai thác thành công gây rò rỉ dữ liệu là Nguy cơ (Risk).",
      optionExplanations: [
        "ĐÚNG: Ánh xạ khớp hoàn toàn với định nghĩa chuẩn trong Chương 1: (1) Weakness/Vulnerability, (2) Threat và (3) Risk.",
        "SAI: Đảo lộn giữa Mối đe dọa (hành động gây hại) và Điểm yếu/Lỗ hổng (khiếm khuyết tồn tại trong hệ thống).",
        "SAI: Hành vi rà quét cổng là Mối đe dọa chứ không phải Nguy cơ, còn tiềm năng lộ dữ liệu mới là Nguy cơ.",
        "SAI: Lỗi chưa vá là Điểm yếu/Lỗ hổng chứ không phải Nguy cơ độc lập."
      ]
    },
    {
      id: "c1_q45",
      level: "hard",
      tag: "Kinh tế - Xã hội",
      question: "Phân tích hai vụ án thực tế tại Việt Nam nêu trong bài giảng (chiêu lừa nâng cấp SIM gây thiệt hại hơn 2,1 tỷ đồng tại TP.HCM và vụ giả danh công an chiếm đoạt hơn 5 tỷ đồng tại Đà Nẵng), điểm chung bản chất nhất về mặt cấu trúc hạ tầng ATTT bị kẻ xấu lợi dụng là gì?",
      options: [
        "Kẻ tấn công khai thác lỗi cấu hình tường lửa ở Vùng LAN-to-WAN nhằm vượt qua lớp kiểm soát truy cập mạng lõi ngân hàng.",
        "Kẻ tấn công khai thác điểm yếu tại Vùng người dùng bằng thao túng tâm lý để chiếm quyền kiểm soát xác thực và tài khoản.",
        "Kẻ tấn công nghe lén dữ liệu văn bản rõ trên Vùng WAN do ứng dụng ngân hàng không mã hóa kênh truyền giao dịch trực tuyến.",
        "Kẻ tấn công cài mã độc vào Vùng hệ thống/ứng dụng tại trung tâm dữ liệu nhà mạng để vô hiệu hóa cơ sở dữ liệu thuê bao."
      ],
      correct: 1,
      explanation: "Cả thủ đoạn lừa nâng cấp SIM lẫn giả danh công an đều không cần phá vỡ tường lửa hay trung tâm dữ liệu mà đánh trực tiếp vào yếu tố con người (Vùng người dùng) thông qua thao túng tâm lý để chiếm quyền SIM/xác thực.",
      optionExplanations: [
        "SAI: Kẻ lừa đảo không tấn công kỹ thuật vào tường lửa biên của ngân hàng mà lừa trực tiếp nạn nhân cung cấp thông tin hoặc chuyển tiền.",
        "ĐÚNG: Cả hai vụ án minh họa rõ mắt xích dễ tổn thương nhất thuộc Vùng người dùng: thiếu nhận thức ATTT và bị thao túng tâm lý dẫn tới mất quyền kiểm soát xác thực.",
        "SAI: Kênh giao dịch của ứng dụng ngân hàng hiện đại đều được mã hóa, nguyên nhân mất tiền không đến từ nghe lén cleartext trên vùng WAN.",
        "SAI: Không có hành vi xâm nhập trung tâm dữ liệu nhà mạng trong hai vụ lừa đảo này; kẻ xấu lợi dụng chính nạn nhân để chiếm quyền SIM/tài khoản."
      ]
    },
    {
      id: "c1_q46",
      level: "hard",
      tag: "Lý thuyết",
      question: "So sánh hai sơ đồ Phòng vệ nhiều lớp (Defense in Depth) trong Chương 1 gồm sơ đồ 7 lớp tổng quát và sơ đồ 3 cụm lớp bảo vệ hệ thống điều khiển công nghiệp (DCS/SCADA). Nhận định nào sau đây mô tả ĐÚNG cấu trúc từ ngoài vào trong của cả hai sơ đồ?",
      options: [
        "Sơ đồ 7 lớp đi từ Chính sách/Nhận thức qua Vật lý, Biên, Mạng nội bộ, Host, Ứng dụng tới Dữ liệu; DCS/SCADA gồm Plant, Network Security và System Integrity.",
        "Sơ đồ 7 lớp đi từ Vật lý qua Chính sách, Biên, Mạng nội bộ, Host, Ứng dụng tới Dữ liệu; DCS/SCADA gồm Network Security, Plant Security và System Integrity.",
        "Sơ đồ 7 lớp đi từ Biên mạng qua Vật lý, Chính sách, Mạng nội bộ, Ứng dụng, Host tới Dữ liệu; DCS/SCADA gồm System Integrity, Network Security, Plant Security.",
        "Sơ đồ 7 lớp đi từ Chính sách/Nhận thức qua Biên, Vật lý, Host, Mạng nội bộ, Dữ liệu tới Ứng dụng; DCS/SCADA gồm Plant Security, System Integrity, Network Security."
      ],
      correct: 0,
      explanation: "Sơ đồ 7 lớp chuẩn xếp từ ngoài vào tâm Dữ liệu là Policies/Procedures/Awareness → Physical → Perimeter → Internal Network → Host → Application → Data. Sơ đồ DCS/SCADA gồm 3 cụm từ ngoài vào lõi: Plant Security → Network Security → System Integrity.",
      optionExplanations: [
        "ĐÚNG: Cả thứ tự 7 lớp bảo vệ dữ liệu lõi lẫn thứ tự 3 cụm lớp bảo vệ hệ thống điều khiển công nghiệp DCS/SCADA đều khớp hoàn toàn với bài giảng.",
        "SAI: Đảo sai vị trí giữa Chính sách với Vật lý ở sơ đồ 7 lớp và đảo sai giữa Plant Security với Network Security ở sơ đồ DCS/SCADA.",
        "SAI: Đặt Biên mạng ra ngoài Vật lý/Chính sách và đặt System Integrity ở lớp ngoài cùng của DCS/SCADA là ngược hoàn toàn với kiến trúc chuẩn.",
        "SAI: Đặt Dữ liệu ở ngoài Ứng dụng là sai vì Dữ liệu luôn là tài sản lõi ở tâm trong cùng, đồng thời đảo sai thứ tự hai lớp trong của DCS/SCADA."
      ]
    },
    {
      id: "c1_q47",
      level: "hard",
      tag: "Thực tiễn",
      question: "Một sàn thương mại điện tử hoạt động liên tục trong một năm không nhuận (8.760 giờ), mỗi giờ ngừng dịch vụ gây thiệt hại doanh thu trung bình 250 triệu đồng. Nếu doanh nghiệp nâng cam kết SLA từ mức sẵn dùng 99,9% lên 99,99%, thời gian ngừng tối đa giảm được và mức chênh lệch trần tổn thất doanh thu tránh được mỗi năm là bao nhiêu?",
      options: [
        "Giảm 8,760 giờ ngừng tối đa và tránh được trần tổn thất 2,190 tỷ đồng.",
        "Giảm 0,876 giờ ngừng tối đa và tránh được trần tổn thất 0,219 tỷ đồng.",
        "Giảm 7,884 giờ ngừng tối đa và tránh được trần tổn thất 1,971 tỷ đồng.",
        "Giảm 4,380 giờ ngừng tối đa và tránh được trần tổn thất 1,095 tỷ đồng."
      ],
      correct: 2,
      explanation: "Ở mức 99,9%, Downtime tối đa = 8.760 × 0,1% = 8,76 giờ (tổn thất tối đa 2,19 tỷ). Ở mức 99,99%, Downtime tối đa = 8.760 × 0,01% = 0,876 giờ (tổn thất tối đa 0,219 tỷ). Phần chênh lệch giảm được là 8,76 - 0,876 = 7,884 giờ, tương ứng 2,19 - 0,219 = 1,971 tỷ đồng.",
      optionExplanations: [
        "SAI: 8,760 giờ và 2,190 tỷ đồng là tổng trần Downtime và tổn thất ở mức SLA 99,9%, chưa trừ đi phần Downtime vẫn còn cho phép ở mức 99,99%.",
        "SAI: 0,876 giờ và 0,219 tỷ đồng là trần Downtime và tổn thất còn lại ở mức SLA 99,99%, không phải phần chênh lệch giảm được.",
        "ĐÚNG: Chênh lệch Downtime tối đa = 8,760 - 0,876 = 7,884 giờ; chênh lệch trần tổn thất doanh thu = 7,884 × 250 triệu = 1,971 tỷ đồng.",
        "SAI: 4,380 giờ và 1,095 tỷ đồng tương ứng mức giảm một nửa (từ 99,9% lên 99,95%), không phải từ 99,9% lên 99,99%."
      ]
    },
    {
      id: "c1_q48",
      level: "hard",
      tag: "Lý thuyết",
      question: "Trong quá trình vận hành Hệ thống quản lý an toàn thông tin (ISMS) theo chu trình PDCA, một doanh nghiệp thực hiện bốn nhóm công việc:\n(1) Thiết lập tài liệu chính sách, phạm vi và mục tiêu ISMS;\n(2) Triển khai biện pháp kiểm soát và vận hành ISMS hàng ngày;\n(3) Duy trì, khắc phục sai lệch và cải tiến hiệu lực ISMS;\n(4) Giám sát vận hành và rà soát đánh giá định kỳ ISMS.\nThứ tự tương ứng với bốn bước Plan → Do → Check → Act là gì?",
      options: [
        "(1) → (2) → (3) → (4)",
        "(1) → (4) → (2) → (3)",
        "(2) → (1) → (4) → (3)",
        "(1) → (2) → (4) → (3)"
      ],
      correct: 3,
      explanation: "Theo sơ đồ PDCA của ISMS trong bài giảng: Plan là thiết lập tài liệu ISMS (1); Do là triển khai và vận hành (2); Check là giám sát và rà soát (4); Act là duy trì và cải tiến hiệu lực (3).",
      optionExplanations: [
        "SAI: Đảo ngược thứ tự giữa bước Check (giám sát, rà soát) và bước Act (duy trì, cải tiến hiệu lực).",
        "SAI: Đặt giám sát rà soát (4) trước khi triển khai vận hành (2) là sai quy trình vòng lặp PDCA.",
        "SAI: Đặt triển khai vận hành (2) trước khi lập kế hoạch thiết lập tài liệu ISMS (1) là sai thứ tự chuẩn.",
        "ĐÚNG: Thứ tự chuẩn của chu trình PDCA là Plan (1) → Do (2) → Check (4) → Act (3)."
      ]
    },
    {
      id: "c1_q49",
      level: "hard",
      tag: "Kinh tế - Xã hội",
      question: "Các ngân hàng số tại Việt Nam áp dụng cơ chế xác thực phân tầng: giao dịch giá trị nhỏ dùng mã PIN hoặc OTP, còn giao dịch vượt ngưỡng giá trị lớn bắt buộc đối chiếu sinh trắc học khuôn mặt kết hợp OTP. Thiết kế này thể hiện trực tiếp nguyên tắc nào của Chương 1?",
      options: [
        "Cân bằng giữa An toàn, Tính hữu dụng và Chi phí bằng cách tăng cường xác thực mạnh cho giao dịch rủi ro cao.",
        "Thay thế vai trò của an ninh mạng và quản trị rủi ro bằng cơ chế xác thực sinh trắc học tại thiết bị đầu cuối.",
        "Đóng kín kênh giao dịch điện tử để hệ thống thông tin ngân hàng đạt tới trạng thái an toàn tuyệt đối trước tin tặc.",
        "Chuyển dịch nghĩa vụ bảo vệ tài sản số từ vùng hệ thống/ứng dụng ngân hàng sang trách nhiệm pháp lý của khách hàng."
      ],
      correct: 0,
      explanation: "Áp dụng xác thực sinh trắc học mạnh cho giao dịch giá trị lớn trong khi vẫn giữ sự nhanh gọn cho giao dịch nhỏ minh họa rõ nguyên lý cân bằng tam giác Security – Usability – Cost.",
      optionExplanations: [
        "ĐÚNG: Phân tầng xác thực giúp nâng cao an toàn chống chiếm đoạt khoản tiền lớn mà không gây phiền hà quá mức cho các giao dịch nhỏ hàng ngày, thể hiện đúng tam giác Usability – Cost – Security.",
        "SAI: Xác thực sinh trắc học chỉ là một lớp bảo vệ, không thể thay thế các lớp an ninh mạng, mã hóa và quản trị rủi ro.",
        "SAI: Ngân hàng số vẫn phục vụ mở 24/7 và không tồn tại hệ thống thông tin an toàn tuyệt đối.",
        "SAI: Việc đầu tư hạ tầng đối chiếu sinh trắc học nhằm tăng bảo vệ cho khách hàng và ngân hàng, không phải để né tránh trách nhiệm."
      ]
    },

    // ==================== NHÓM 4: EXPERT (6 câu: c1_q50 -> c1_q55) ====================
    {
      id: "c1_q50",
      level: "expert",
      tag: "Kinh tế - Xã hội",
      question: "Xét 4 nhận định sau về tác động kinh tế - xã hội và số liệu thực tiễn ATTT trong Chương 1:\n(1) Theo thống kê NCSC (2023), thiệt hại do tội phạm mạng ước tính khoảng 0,24% GDP Việt Nam (~883 triệu USD) và 1,18% GDP toàn cầu (~1.000 tỷ USD/năm).\n(2) Tổn thất của các sự cố lớn như vụ tấn công sân bay Nội Bài – Tân Sơn Nhất (2016) hay Marriott (2018) bao gồm cả thiệt hại gián tiếp về uy tín, niềm tin số và rủi ro lừa đảo thứ cấp.\n(3) Do tỷ lệ thiệt hại trên GDP của Việt Nam (0,24%) thấp hơn mức trung bình toàn cầu (1,18%), các doanh nghiệp vừa và nhỏ chưa cần ưu tiên đầu tư tuân thủ bảo mật.\n(4) Đầu tư bài bản cho ATTT là đầu tư chiến lược nhằm bảo vệ năng lực cạnh tranh, tính liên tục chuỗi cung ứng và thành quả tăng trưởng kinh tế số.\nTổ hợp nhận định nào là ĐÚNG?",
      options: [
        "Nhận định (1), (2) và (3).",
        "Nhận định (1), (2) và (4).",
        "Nhận định (1), (3) và (4).",
        "Nhận định (2), (3) và (4)."
      ],
      correct: 1,
      explanation: "Nhận định (1), (2) và (4) đều đúng với số liệu NCSC (2023) và bản chất chiến lược của ATTT; nhận định (3) sai vì mức 883 triệu USD đã rất lớn và doanh nghiệp vừa và nhỏ thường là mục tiêu dễ tổn thương nhất.",
      optionExplanations: [
        "SAI: Nhận định (3) sai vì doanh nghiệp vừa và nhỏ thường có phòng vệ yếu hơn và dễ bị tấn công ransomware hoặc bị lợi dụng làm bàn đạp chuỗi cung ứng.",
        "ĐÚNG: Cả ba nhận định (1), (2) và (4) đều chính xác về số liệu thống kê, tác động đa chiều của sự cố và vai trò đầu tư chiến lược của ATTT.",
        "SAI: Bao gồm nhận định (3) sai và bỏ sót nhận định (2) đúng về tổn thất gián tiếp của các sự cố lớn.",
        "SAI: Bao gồm nhận định (3) sai và bỏ sót nhận định (1) đúng về số liệu NCSC (2023)."
      ]
    },
    {
      id: "c1_q51",
      level: "expert",
      tag: "Lý thuyết",
      question: "Khi đánh giá hiệu lực của mô hình Phòng vệ nhiều lớp (Defense in Depth) kết hợp Hệ thống quản lý ATTT (ISMS) vận hành theo chu trình PDCA, nhận định nào sau đây là SAI về mặt nguyên lý?",
      options: [
        "Phòng vệ nhiều lớp bố trí nhiều tầng kiểm soát bổ trợ để khi một lớp bị vượt qua, các lớp kế tiếp vẫn ngăn chặn tấn công.",
        "Chu trình PDCA giúp tổ chức giám sát, rà soát định kỳ và cải tiến liên tục hiệu lực kiểm soát trước rủi ro mới phát sinh.",
        "Triển khai đồng bộ Defense in Depth và PDCA sẽ triệt tiêu mọi mối đe dọa khách quan bên ngoài và đưa nguy cơ về mức bằng 0.",
        "Quản trị an toàn thông tin luôn hướng tới giảm thiểu lỗ hổng và đưa nguy cơ về ngưỡng chấp nhận được phù hợp với chi phí."
      ],
      correct: 2,
      explanation: "Chương 1 khẳng định rõ không thể triệt tiêu hết các mối đe dọa khách quan (tin tặc, mã độc mới, thiên tai) và không tồn tại hệ thống an toàn tuyệt đối; do đó nguy cơ không thể về bằng 0.",
      optionExplanations: [
        "SAI: Nhận định này đúng với nguyên tắc cốt lõi của Phòng vệ nhiều lớp (một lớp đơn lẻ không đủ đảm bảo an toàn).",
        "SAI: Nhận định này đúng với chức năng của bước Check và Act trong vòng lặp cải tiến liên tục PDCA.",
        "ĐÚNG: Đây là nhận định SAI vì tổ chức không thể triệt tiêu hết mối đe dọa khách quan và không tồn tại trạng thái nguy cơ bằng 0 tuyệt đối.",
        "SAI: Nhận định này đúng vì mục tiêu thực tế của quản trị ATTT là giảm thiểu lỗ hổng và kiểm soát nguy cơ ở ngưỡng chấp nhận được."
      ]
    },
    {
      id: "c1_q52",
      level: "expert",
      tag: "Thực tiễn",
      question: "Một tập đoàn bán lẻ vận hành hệ thống CRM trên đám mây kết hợp làm việc từ xa (hybrid work) phát hiện đồng thời 3 lỗ hổng: (a) nhân viên tải dữ liệu nhạy cảm về máy cá nhân sai chuẩn phân loại; (b) máy chủ ảo đám mây chưa chuẩn hóa cấu hình an toàn; (c) dữ liệu truyền qua mạng công cộng ở dạng rõ. Kiến trúc khắc phục nào thể hiện đúng nhất Phòng vệ nhiều lớp (Defense in Depth) đồng thời đảm bảo tính hữu dụng (Usability)?",
      options: [
        "Đưa toàn bộ dữ liệu CRM về một máy chủ vật lý nội bộ ngắt kết nối Internet, đồng thời dừng toàn bộ cơ chế làm việc từ xa trên đám mây.",
        "Nâng cấp tường lửa biên thế hệ mới tại trụ sở chính để kiểm soát vùng LAN-to-WAN và giữ nguyên cấu hình máy chủ ảo nhằm tránh gián đoạn.",
        "Tổ chức tập huấn nhận thức phân loại dữ liệu cho nhân sự kết hợp yêu cầu đổi mật khẩu đăng nhập hàng tháng để tối ưu chi phí triển khai.",
        "Kết hợp chính sách phân loại dữ liệu, đường hầm VPN kèm xác thực mạnh cho kết nối từ xa, chuẩn hóa cấu hình máy chủ ảo và phân quyền dữ liệu."
      ],
      correct: 3,
      explanation: "Ba lỗ hổng trải dài trên Vùng người dùng, Vùng truy nhập từ xa, Vùng WAN và Vùng hệ thống/ứng dụng nên đòi hỏi kiểm soát đa lớp đồng bộ từ Chính sách → Mạng/Biên → Máy chủ → Ứng dụng/Dữ liệu mà vẫn duy trì hybrid work.",
      optionExplanations: [
        "SAI: Cô lập dữ liệu lên máy chủ không kết nối Internet phá vỡ hoàn toàn mô hình vận hành đa chi nhánh và Tính hữu dụng (Usability).",
        "SAI: Tường lửa tại trụ sở chính không bảo vệ kết nối trực tiếp từ nhân viên làm việc từ xa tới máy chủ đám mây và bỏ mặc lỗ hổng cấu hình máy chủ ảo.",
        "SAI: Tập huấn và đổi mật khẩu không xử lý được lỗ hổng truyền dữ liệu dạng rõ trên vùng WAN và cấu hình không an toàn của máy chủ ảo.",
        "ĐÚNG: Giải pháp phủ đúng cả 3 nhóm lỗ hổng theo kiến trúc đa lớp của Defense in Depth, vừa bảo vệ dữ liệu lõi vừa duy trì hiệu quả hybrid work."
      ]
    },
    {
      id: "c1_q53",
      level: "expert",
      tag: "Thực tiễn",
      question: "Một hệ thống ngân hàng trực tuyến có thời gian trung bình giữa các sự cố MTBF = 199 giờ và thời gian sửa chữa trung bình MTTR = 1 giờ. Biết tỷ lệ sẵn dùng lý thuyết được xác định theo công thức A = MTBF / (MTBF + MTTR). Nếu cam kết SLA yêu cầu mức sẵn dùng tối thiểu 99,9% trong một năm 8.760 giờ, đánh giá nào sau đây là CHÍNH XÁC?",
      options: [
        "Hệ thống đạt A = 99,50% với khoảng 43,8 giờ ngừng mỗi năm, không đáp ứng cam kết SLA 99,9% (tối đa 8,76 giờ/năm).",
        "Hệ thống đạt A = 99,95% với khoảng 4,38 giờ ngừng mỗi năm, đáp ứng vượt mức cam kết SLA 99,9% (tối đa 8,76 giờ/năm).",
        "Hệ thống đạt A = 99,50% với khoảng 8,76 giờ ngừng mỗi năm, vừa đủ đáp ứng cam kết SLA 99,9% trong năm tiêu chuẩn.",
        "Hệ thống đạt A = 99,90% với khoảng 8,76 giờ ngừng mỗi năm, vừa đủ đáp ứng cam kết SLA 99,9% mà chưa cần nâng cấp."
      ],
      correct: 0,
      explanation: "Tỷ lệ sẵn dùng A = 199 / (199 + 1) = 199 / 200 = 0,995 = 99,50%. Tỷ lệ ngừng hoạt động là 0,5%, tương ứng 8.760 × 0,005 = 43,8 giờ/năm, vượt xa trần 8,76 giờ/năm của SLA 99,9%.",
      optionExplanations: [
        "ĐÚNG: A = 199 / 200 = 99,50%; tổng Downtime dự kiến = 8.760 × 0,5% = 43,8 giờ/năm, không đạt ngưỡng 99,9% (chỉ cho phép tối đa 8,76 giờ/năm).",
        "SAI: Tính nhầm A = 99,95% (lệch một chữ số thập phân), dẫn tới kết luận sai là hệ thống đạt SLA.",
        "SAI: Dù tính đúng A = 99,50%, mức Downtime 8,76 giờ/năm là của SLA 99,9% chứ không phải của mức 99,50% (43,8 giờ/năm).",
        "SAI: Tỷ số 199 / 200 bằng 99,50%, không phải 99,90% (muốn đạt 99,90% với MTTR = 1 giờ thì MTBF phải đạt 999 giờ)."
      ]
    },
    {
      id: "c1_q54",
      level: "expert",
      tag: "Lý thuyết",
      question: "Xét mô hình Hệ thống thông tin dựa trên máy tính (CBIS) gồm 5 thành phần kết hợp vòng Phản hồi (Feedback) và chu trình PDCA. Nếu một tổ chức đầu tư mạnh vào 4 thành phần kỹ thuật (Hardware, Software, Databases, Networks) nhưng xem nhẹ thành phần Procedures (thủ tục/quy trình) và cơ chế Feedback, rủi ro hệ thống sẽ phát sinh theo cơ chế nào?",
      options: [
        "Các lớp kỹ thuật vẫn tự đồng bộ cấu hình an toàn, rủi ro phát sinh chủ yếu giới hạn ở nguy cơ gián đoạn nguồn điện vật lý.",
        "Dữ liệu trong cơ sở dữ liệu tự hỏng định dạng lưu trữ do phần cứng máy chủ không thực thi được truy xuất khi thiếu quy trình.",
        "Các thành phần kỹ thuật vận hành rời rạc thiếu chuẩn chung, đồng thời hệ thống mất vòng kiểm tra và cải tiến khi rủi ro đổi mới.",
        "Tính bí mật trên đường truyền WAN vẫn bảo toàn tối đa, nhưng năng lực tính toán của bộ vi xử lý máy chủ sẽ suy giảm dần."
      ],
      correct: 2,
      explanation: "Procedures là thành phần gắn kết Hardware, Software, Databases và Networks vận hành nhất quán; còn Feedback (tương ứng Check–Act trong PDCA) giúp phát hiện sai lệch và thích ứng trước mối đe dọa mới.",
      optionExplanations: [
        "SAI: Thiết bị kỹ thuật không thể tự xây dựng chuẩn cấu hình, phân quyền hay quy trình ứng phó sự cố nếu thiếu Procedures.",
        "SAI: Phần cứng và CSDL vẫn hoạt động về mặt kỹ thuật, vấn đề nằm ở lỗ hổng quản trị, cấu hình sai và thiếu phản hồi điều chỉnh.",
        "ĐÚNG: Thiếu Procedures làm rời rạc 4 thành phần kỹ thuật, còn thiếu Feedback làm đứt gãy cơ chế giám sát – cải tiến (Check–Act) trước bối cảnh mối đe dọa thay đổi.",
        "SAI: Thiếu quy trình quản trị khóa, chứng chỉ và phân loại dữ liệu sẽ làm suy yếu cả tính bí mật trên WAN chứ không làm suy giảm xung nhịp CPU."
      ]
    },
    {
      id: "c1_q55",
      level: "expert",
      tag: "Kinh tế - Xã hội",
      question: "Trong mô hình Internet of Everything (People – Process – Data – Things) tích hợp sâu vào hạ tầng trọng yếu quốc gia (hàng không, năng lượng DCS/SCADA, ngân hàng), vì sao một lỗ hổng nhỏ tại thiết bị IoT đầu cuối hoặc Vùng người dùng có thể kích hoạt hiệu ứng domino đe dọa đồng thời cả tam giác CIA và ổn định kinh tế - xã hội?",
      options: [
        "Vì mọi hạ tầng trọng yếu quốc gia đều dùng chung một mật khẩu quản trị mặc định và không triển khai phân vùng mạng DMZ.",
        "Vì sự liên thông cao cho phép kẻ tấn công leo thang từ điểm yếu đầu cuối vào mạng lõi, phá vỡ cả CIA và gây đình trệ dây chuyền.",
        "Vì thiết bị IoT đầu cuối có năng lực tính toán vượt trội máy chủ lõi nên có thể trực tiếp phá hủy phần cứng trạm biến áp từ xa.",
        "Vì theo giao thức chuẩn của IoE, khi một cảm biến đầu cuối ngừng hoạt động thì toàn bộ mạng WAN phải tự động ngắt kết nối khẩn cấp."
      ],
      correct: 1,
      explanation: "Tính liên thông dày đặc giữa Con người – Quy trình – Dữ liệu – Vạn vật khiến kẻ tấn công có thể dùng một thiết bị IoT hoặc tài khoản người dùng bị xâm nhập làm bàn đạp thâm nhập lõi nghiệp vụ/DCS-SCADA, gây mất Bí mật, Toàn vẹn, Sẵn dùng và lan tỏa tổn thất ra nền kinh tế.",
      optionExplanations: [
        "SAI: Hạ tầng trọng yếu quốc gia luôn áp dụng nhiều tầng phòng vệ như Plant Security, DMZ và phân quyền chứ không dùng chung một mật khẩu mặc định.",
        "ĐÚNG: Sự kết nối liên thông cao tạo đường dẫn leo thang tấn công từ mắt xích yếu nhất vào hệ thống lõi, gây tác động đồng thời lên CIA và hiệu ứng domino kinh tế - xã hội.",
        "SAI: Thiết bị IoT thường có tài nguyên tính toán hạn chế nên dễ thiếu cơ chế bảo mật mạnh và bị lợi dụng làm bàn đạp, không phải vì tính toán mạnh hơn máy chủ lõi.",
        "SAI: Không có quy chuẩn IoE nào yêu cầu tự động ngắt toàn bộ mạng diện rộng WAN khi một cảm biến đầu cuối ngừng hoạt động."
      ]
    }
  ]
});
