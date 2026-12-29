window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  id: 3,
  code: "Chương 3",
  title: "Phần mềm mã độc (Malware)",
  subtitle: "Phân loại Virus, Worm, Trojan, Rootkit, Ransomware, Botnet & 6 pha xử lý sự cố",
  sourceFile: "chuong_2_-_3._phan_mem_ma_doc.pdf",
  icon: "🦠",
  questions: [
    // ==================== MỨC 1: DỄ (20 CÂU: c3_q01 - c3_q20) ====================
    {
      id: "c3_q01",
      level: "easy",
      tag: "Lý thuyết",
      question: "Theo tài liệu học phần, thuật ngữ Malware (Malicious software) dùng để chỉ loại phần mềm nào sau đây?",
      options: [
        "Phần mềm được thiết kế, lập trình đặc biệt để gây hại cho máy tính hoặc làm gián đoạn môi trường hoạt động mạng",
        "Phần mềm thương mại bị lỗi kỹ thuật trong quá trình biên dịch khiến máy tính tự khởi động lại ngoài ý muốn",
        "Phần mềm hệ thống dùng để theo dõi hiệu năng phần cứng và tối ưu hóa băng thông truyền tải trong mạng nội bộ",
        "Phần mềm mã nguồn mở cho phép quản trị viên kiểm tra cấu hình tường lửa và sao lưu dữ liệu định kỳ"
      ],
      correct: 0,
      explanation: "Malware (mã độc) là tên gọi chung cho các phần mềm được lập trình chủ đích nhằm gây hại cho hệ thống máy tính hoặc làm gián đoạn hoạt động mạng.",
      optionExplanations: [
        "ĐÚNG: Đây là định nghĩa chính xác về Malware (phần mềm mã độc).",
        "SAI: Lỗi biên dịch ngoài ý muốn là lỗi phần mềm (bug), không phải mã độc có chủ đích.",
        "SAI: Đây là mô tả công cụ giám sát và tối ưu hóa hệ thống hợp pháp.",
        "SAI: Đây là mô tả công cụ quản trị và sao lưu hệ thống hợp pháp."
      ]
    },
    {
      id: "c3_q02",
      level: "easy",
      tag: "Lý thuyết",
      question: "Đặc trưng cơ bản về khả năng vận hành của mã độc (malicious code) và thứ tự 4 bước tấn công hệ thống bằng mã độc là gì?",
      options: [
        "Luôn đòi hỏi hacker nhập lệnh thủ công từng giây; thiết kế → phá hủy đĩa → quét cổng → đánh cắp mật khẩu",
        "Là tập mã thực thi tự chủ không cần hacker can thiệp liên tục; thiết kế → gửi tới máy đích → đánh cắp dữ liệu gửi về → tấn công hệ thống đích",
        "Chỉ hoạt động khi máy tính mất kết nối mạng; cài đặt hệ điều hành → tắt tường lửa → sao lưu dữ liệu → nâng cấp phần mềm",
        "Chỉ chạy trong môi trường trình duyệt web; tạo tài khoản quản trị → mã hóa toàn bộ đĩa → gửi hóa đơn → xóa nhật ký"
      ],
      correct: 1,
      explanation: "Mã độc là tập mã thực thi tự chủ đóng vai trò 'trợ thủ' cho kẻ tấn công qua 4 bước từ thiết kế, phát tán, thu thập dữ liệu đến tấn công đích.",
      optionExplanations: [
        "SAI: Mã độc có tính tự chủ cao, không cần nhập lệnh thủ công liên tục và sai trình tự 4 bước.",
        "ĐÚNG: Phản ánh đúng bản chất tự chủ và đúng 4 bước tấn công bằng mã độc trong giáo trình.",
        "SAI: Mã độc thường cần kết nối mạng để gửi dữ liệu về cho kẻ tấn công và sai các bước.",
        "SAI: Mã độc có thể hoạt động ở nhiều tầng hệ thống, không giới hạn trong trình duyệt."
      ]
    },
    {
      id: "c3_q03",
      level: "easy",
      tag: "Lý thuyết",
      question: "Hai tiêu chí cơ bản được sử dụng trong tài liệu để phân loại phần mềm mã độc là gì?",
      options: [
        "Theo ngôn ngữ lập trình tạo ra mã độc và theo dung lượng tệp thực thi trên ổ đĩa",
        "Theo hệ điều hành mục tiêu của mã độc và theo chi phí thiệt hại ước tính bằng tiền",
        "Theo đặc trưng thi hành (lệ thuộc ứng dụng chủ hay độc lập) và theo khả năng tự sao (tự sao hay không tự sao)",
        "Theo thời gian tồn tại trên mạng Internet và theo quốc gia xuất phát của cuộc tấn công"
      ],
      correct: 2,
      explanation: "Mã độc được phân loại theo hai trục chính: đặc trưng thi hành (cần vật chủ / độc lập) và khả năng tự sao chép (tự sao / không tự sao).",
      optionExplanations: [
        "SAI: Ngôn ngữ lập trình và dung lượng tệp không phải hai tiêu chí phân loại chuẩn trong bài học.",
        "SAI: Hệ điều hành và chi phí thiệt hại không phải tiêu chí phân loại cấu trúc mã độc.",
        "ĐÚNG: Đúng hai tiêu chí cơ bản: đặc trưng thi hành và khả năng tự sao.",
        "SAI: Thời gian tồn tại và xuất xứ địa lý không phản ánh bản chất kỹ thuật của mã độc."
      ]
    },
    {
      id: "c3_q04",
      level: "easy",
      tag: "Lý thuyết",
      question: "Theo sơ đồ phân loại mã độc, cặp mã độc nào sau đây thuộc nhóm thực thi độc lập (không cần chương trình chủ)?",
      options: [
        "Trap door (Cửa sập) và Logic bomb (Bom hẹn giờ)",
        "Trojan horse (Ngựa thành Troa) và Virus máy tính",
        "Virus máy tính và Logic bomb (Bom hẹn giờ)",
        "Worm (Sâu máy tính) và Zombie"
      ],
      correct: 3,
      explanation: "Trong sơ đồ phân loại, Worm và Zombie thuộc nhóm thực thi độc lập, còn Trap door, Logic bomb, Trojan horse và Virus thuộc nhóm cần vật chủ.",
      optionExplanations: [
        "SAI: Cả Trap door và Logic bomb đều cần nhúng vào chương trình chủ.",
        "SAI: Trojan horse và Virus đều lệ thuộc ứng dụng/chương trình chủ.",
        "SAI: Virus và Logic bomb đều thuộc nhóm cần vật chủ.",
        "ĐÚNG: Worm và Zombie là hai đại diện thuộc nhóm mã độc thực thi độc lập."
      ]
    },
    {
      id: "c3_q05",
      level: "easy",
      tag: "Lý thuyết",
      question: "Cửa sập (Trap door / Backdoor) trong phần mềm được hiểu đúng nhất là gì?",
      options: [
        "Một 'cửa vào' bí mật của chương trình cho phép người biết truy cập mà bỏ qua các thủ tục an ninh thông thường",
        "Một chương trình giả mạo trò chơi miễn phí nhằm hiển thị quảng cáo liên tục trên màn hình trình duyệt",
        "Một đoạn mã tự động nhân bản hàng loạt qua mạng nội bộ làm nghẽn băng thông của toàn doanh nghiệp",
        "Một công cụ hợp pháp của hệ điều hành dùng để kiểm tra chữ ký số của các tệp tin hệ thống"
      ],
      correct: 0,
      explanation: "Trap door/Backdoor là lối vào bí mật cho phép vượt qua cơ chế xác thực và kiểm soát an ninh thông thường của chương trình.",
      optionExplanations: [
        "ĐÚNG: Mô tả chính xác khái niệm Trap door / Backdoor.",
        "SAI: Đây là đặc điểm của Adware hoặc Trojan giả mạo.",
        "SAI: Đây là hành vi của sâu mạng (Worm).",
        "SAI: Đây là chức năng của công cụ kiểm tra toàn vẹn như Sigverif."
      ]
    },
    {
      id: "c3_q06",
      level: "easy",
      tag: "Lý thuyết",
      question: "Bom hẹn giờ (Logic Bomb) hoạt động theo cơ chế nào và ví dụ nào sau đây từng khai thác kỹ thuật này?",
      options: [
        "Hoạt động ngay khi tải tệp về máy; ví dụ tiêu biểu là phần mềm diệt virus Windows Defender và Avira",
        "Mã nhúng trong chương trình hợp lệ, tự kích hoạt khi thỏa điều kiện hẹn trước như ngày giờ; ví dụ virus Chernobyl (24/04), Michelangelo (06/03)",
        "Tự động mở cổng 80 để truyền hình ảnh màn hình ra ngoài; ví dụ tiêu biểu là giao thức HTTP và FTP",
        "Mã hóa dữ liệu và yêu cầu trả tiền chuộc ngay khi khởi động máy; ví dụ tiêu biểu là công cụ WinMD5"
      ],
      correct: 1,
      explanation: "Logic Bomb nằm ẩn trong chương trình hợp lệ và chỉ kích hoạt gây hại (sửa/xóa file, đĩa) khi điều kiện định sẵn như ngày tháng xảy ra.",
      optionExplanations: [
        "SAI: Logic Bomb chờ điều kiện kích hoạt, còn Windows Defender và Avira là phần mềm diệt virus.",
        "ĐÚNG: Nêu đúng bản chất Logic Bomb cùng hai ví dụ kinh điển Chernobyl (24/04) và Michelangelo (06/03).",
        "SAI: Mở cổng điều khiển từ xa là đặc trưng của Trojan, còn HTTP/FTP là giao thức mạng chuẩn.",
        "SAI: Đòi tiền chuộc là Ransomware, còn WinMD5 là công cụ kiểm tra toàn vẹn tệp."
      ]
    },
    {
      id: "c3_q07",
      level: "easy",
      tag: "Lý thuyết",
      question: "Đặc điểm nhận dạng cốt lõi của Ngựa thành Troa (Trojan Horse) là gì?",
      options: [
        "Tự nhân bản mạnh mẽ sang các máy chủ khác trên Internet mà không cần bất kỳ thao tác nào từ người dùng",
        "Chỉ lây nhiễm vào vùng khởi động 512 byte của đĩa cứng và không thể tồn tại dưới dạng tệp ứng dụng",
        "Chương trình có bề ngoài hấp dẫn (như trò chơi, bản nâng cấp) nhưng ẩn chứa tác dụng phụ độc hại khi thực thi",
        "Chương trình hợp pháp được hệ điều hành tích hợp sẵn để khóa quyền truy cập của người dùng khi quên mật khẩu"
      ],
      correct: 2,
      explanation: "Trojan Horse ngụy trang thành phần mềm hữu ích hoặc hấp dẫn để đánh lừa người dùng chạy, từ đó thực hiện các tác vụ độc hại ẩn bên trong.",
      optionExplanations: [
        "SAI: Tự nhân bản độc lập qua mạng là đặc trưng của Worm, không phải Trojan.",
        "SAI: Lây nhiễm vùng khởi động 512 byte là đặc trưng của Boot virus.",
        "ĐÚNG: Trojan có vỏ bọc hấp dẫn nhưng ẩn chức năng phá hoại, cài backdoor hoặc truy cập gián tiếp.",
        "SAI: Trojan là phần mềm độc hại, không phải cơ chế bảo vệ của hệ điều hành."
      ]
    },
    {
      id: "c3_q08",
      level: "easy",
      tag: "Lý thuyết",
      question: "Ngựa thành Troa thường sử dụng thành phần nào của mạng máy tính làm dấu hiệu nhận dạng và liên lạc với kẻ tấn công?",
      options: [
        "Chỉ sử dụng địa chỉ MAC của bộ định tuyến biên",
        "Chỉ sử dụng dung lượng bộ nhớ đệm RAM của CPU",
        "Chỉ sử dụng phân vùng khởi động dự phòng của đĩa mềm",
        "Các cổng mạng Port (trong dải 0–65535) để báo cáo thông tin và nhận lệnh"
      ],
      correct: 3,
      explanation: "Trojan sử dụng các cổng Port (0–65535) để liên lạc, báo cáo tình hình hệ thống và nhận nhiệm vụ từ hacker; ví dụ cổng 80 gắn với dịch vụ HTTP.",
      optionExplanations: [
        "SAI: Địa chỉ MAC chỉ hoạt động trong mạng cục bộ và không phải kênh nhận dạng chuẩn của Trojan.",
        "SAI: Dung lượng RAM không phải kênh giao tiếp mạng.",
        "SAI: Đĩa mềm là môi trường lây nhiễm cũ của Boot virus, không phải kênh liên lạc từ xa.",
        "ĐÚNG: Trojan dùng các cổng Port trong dải 0–65535 để giao tiếp và nhận lệnh."
      ]
    },
    {
      id: "c3_q09",
      level: "easy",
      tag: "Lý thuyết",
      question: "Bốn pha hoạt động cơ bản theo đúng trình tự của virus máy tính gồm những pha nào?",
      options: [
        "Không hoạt động → Lan truyền → Kích hoạt → Thực thi",
        "Khởi tạo → Mã hóa → Tống tiền → Giải mã",
        "Quét cổng → Cài driver → Khởi động lại → Xóa nhật ký",
        "Tải về → Đổi tên tệp → Gửi spam → Tự hủy"
      ],
      correct: 0,
      explanation: "Virus máy tính trải qua 4 pha: Không hoạt động (chờ điều kiện), Lan truyền (sao chép), Kích hoạt (khi gặp sự kiện) và Thực thi (chạy payload).",
      optionExplanations: [
        "ĐÚNG: Đây là đúng 4 pha hoạt động kinh điển của virus máy tính.",
        "SAI: Đây là quy trình tống tiền của Ransomware, không phải 4 pha chung của virus.",
        "SAI: Đây là các bước rời rạc gắn với Trojan/Rootkit, không phải 4 pha chuẩn của virus.",
        "SAI: Không phải mô hình 4 pha lý thuyết của virus máy tính."
      ]
    },
    {
      id: "c3_q10",
      level: "easy",
      tag: "Lý thuyết",
      question: "Virus ký sinh thường bám vào loại tệp tin nào trên hệ thống máy tính đích?",
      options: [
        "Chỉ bám vào tệp hình ảnh tĩnh và tệp âm thanh nén không có khả năng chạy lệnh",
        "Các tệp tin thi hành như .com, .exe, .pif, .scr, .dll ở đầu, giữa hoặc cuối tệp",
        "Chỉ bám vào bản ghi cấu hình DNS nằm trên máy chủ của nhà cung cấp dịch vụ Internet",
        "Chỉ tồn tại trên thẻ nhớ máy ảnh kỹ thuật số khi thiết bị đã tắt nguồn hoàn toàn"
      ],
      correct: 1,
      explanation: "Virus ký sinh gắn mã độc vào đầu, giữa hoặc cuối các tệp tin thực thi (.com, .exe, .pif, .scr, .dll...) để chạy khi ứng dụng chủ được mở.",
      optionExplanations: [
        "SAI: Virus ký sinh nhắm vào tệp thực thi, không phải tệp đa phương tiện thuần túy.",
        "ĐÚNG: Virus ký sinh bám vào các tệp thi hành (.com, .exe, .pif, .scr, .dll...).",
        "SAI: Bản ghi DNS không phải tệp thực thi chủ của virus ký sinh.",
        "SAI: Virus không thể thực thi khi thiết bị đã tắt nguồn hoàn toàn."
      ]
    },
    {
      id: "c3_q11",
      level: "easy",
      tag: "Lý thuyết",
      question: "Boot virus lây nhiễm vào thành phần nào của tổ chức đĩa lưu trữ?",
      options: [
        "Thư mục chứa tệp tạm của trình duyệt web",
        "Các tệp văn bản thuần túy có phần mở rộng .txt",
        "Mẫu tin khởi động (boot record – 512 byte) và Master Boot Record (MBR) ở side 0, track 0, sector 0",
        "Bộ nhớ chỉ đọc (ROM) không thể ghi đè của bàn phím máy tính"
      ],
      correct: 2,
      explanation: "Boot virus nhiễm vào mẫu tin khởi động 512 byte (boot record/MBR nằm ở side 0, track 0, sector 0) hoặc boot record của từng phân khu luận lý.",
      optionExplanations: [
        "SAI: Tệp tạm trình duyệt không phải mục tiêu đặc trưng của Boot virus.",
        "SAI: Tệp .txt không chứa mã khởi động hệ thống.",
        "ĐÚNG: Boot virus lây vào mẫu tin khởi động 512 byte / MBR tại side 0, track 0, sector 0.",
        "SAI: Bộ nhớ chỉ đọc của bàn phím không lưu mẫu tin khởi động ổ đĩa."
      ]
    },
    {
      id: "c3_q12",
      level: "easy",
      tag: "Lý thuyết",
      question: "Virus macro và Email virus (như ví dụ nổi tiếng Melissa) thường lây lan thông qua đối tượng nào?",
      options: [
        "Các thiết bị chuyển mạch mạng tầng vật lý không chạy phần mềm văn phòng",
        "Cáp nguồn điện xoay chiều kết nối giữa máy chủ và bộ lưu điện dự phòng",
        "Các trình điều khiển âm thanh cài sẵn trong bộ nhớ ROM của bo mạch chủ",
        "Các tệp dữ liệu có sử dụng macro/kịch bản (như Word .doc, Excel .xls, PowerPoint .ppt) thường đính kèm qua email"
      ],
      correct: 3,
      explanation: "Macro virus đính vào tệp dữ liệu chứa macro (Word, Excel, PowerPoint, PDF script...) và Email virus như Melissa phát tán qua tệp đính kèm chứa macro.",
      optionExplanations: [
        "SAI: Macro virus cần ứng dụng hỗ trợ macro/script, không lây qua phần cứng chuyển mạch thuần túy.",
        "SAI: Cáp nguồn điện không truyền tải dữ liệu tệp văn bản.",
        "SAI: Driver âm thanh không phải đối tượng của macro/email virus.",
        "ĐÚNG: Macro virus và Email virus Melissa nhắm vào tệp tài liệu văn phòng chứa macro đính kèm email."
      ]
    },
    {
      id: "c3_q13",
      level: "easy",
      tag: "Lý thuyết",
      question: "Điểm khác biệt cơ bản nhất của Sâu máy tính (Worm) so với Virus máy tính là gì?",
      options: [
        "Worm có khả năng tự nhân bản và tự lây nhiễm độc lập mà không cần tệp chủ mang nó",
        "Worm hoàn toàn không thể gây lãng phí băng thông mạng hay thả thêm mã độc khác",
        "Worm chỉ có thể lây lan khi người dùng sao chép thủ công bằng đĩa mềm vật lý",
        "Worm là tên gọi khác của phần mềm tường lửa cá nhân cài đặt trên máy trạm"
      ],
      correct: 0,
      explanation: "Khác với virus phải bám vào tệp chủ, Worm là chương trình độc lập có thể tự nhân bản và phát tán qua mạng (gồm Network service worm và Mass Mailing worm).",
      optionExplanations: [
        "ĐÚNG: Worm tự nhân bản và lan truyền độc lập, không cần vật chủ.",
        "SAI: Worm thường gây nghẽn băng thông mạng và có thể xóa file, mở backdoor, thả keylogger.",
        "SAI: Worm phát tán rộng qua email, chat room, Internet, P2P.",
        "SAI: Worm là mã độc, không phải công cụ tường lửa."
      ]
    },
    {
      id: "c3_q14",
      level: "easy",
      tag: "Lý thuyết",
      question: "Mục đích cốt lõi của Rootkit khi xâm nhập vào máy tính nạn nhân là gì?",
      options: [
        "Tự động tối ưu hóa tốc độ khởi động hệ điều hành và dọn dẹp tệp rác định kỳ",
        "Cung cấp bộ công cụ giúp kẻ tấn công khống chế hệ thống ở mức cao nhất (root) và che giấu sự hiện diện",
        "Chỉ hiển thị biểu ngữ quảng cáo sản phẩm thương mại khi người dùng mở trang tin tức",
        "Mã hóa đường truyền mạng nội bộ để bảo vệ mật khẩu của người dùng khỏi nghe lén"
      ],
      correct: 1,
      explanation: "Rootkit là bộ công cụ cho phép hacker giành và duy trì quyền kiểm soát mức cao nhất (root), có thể sửa kernel, driver hoặc chạy ẩn dưới lớp máy ảo.",
      optionExplanations: [
        "SAI: Rootkit là mã độc xâm chiếm quyền điều khiển, không phải tiện ích tối ưu máy.",
        "ĐÚNG: Rootkit nhằm khống chế hệ thống ở mức cao nhất (root) và ẩn mình sâu.",
        "SAI: Hiển thị quảng cáo là hành vi của Adware.",
        "SAI: Đây là chức năng của giao thức bảo mật mạng như VPN/TLS, không phải Rootkit."
      ]
    },
    {
      id: "c3_q15",
      level: "easy",
      tag: "Lý thuyết",
      question: "Nhận định nào sau đây phân biệt đúng về Spyware và Adware theo tài liệu?",
      options: [
        "Spyware là công cụ diệt virus miễn phí, còn Adware là hệ thống phát hiện xâm nhập mạng",
        "Spyware chỉ gây hại cho máy chủ lớn, còn Adware chỉ xuất hiện trên điện thoại cục gạch",
        "Spyware gây rò rỉ thông tin cá nhân, tiêu thụ tài nguyên và làm mất ổn định hệ thống; Adware là dạng spyware quảng cáo",
        "Spyware không thể lây qua việc tải phần mềm, còn Adware luôn mã hóa toàn bộ ổ cứng đòi tiền chuộc"
      ],
      correct: 2,
      explanation: "Spyware (phần mềm gián điệp) thường lây qua việc tải phần mềm, gây lộ thông tin cá nhân, hao tài nguyên, mất ổn định; Adware là một dạng spyware quảng cáo.",
      optionExplanations: [
        "SAI: Cả Spyware và Adware đều thuộc nhóm phần mềm không mong muốn/độc hại.",
        "SAI: Spyware ảnh hưởng trực tiếp đến máy tính cá nhân của người dùng.",
        "ĐÚNG: Phản ánh chính xác tác hại của Spyware và bản chất của Adware.",
        "SAI: Spyware lây phổ biến qua tải phần mềm; mã hóa đòi tiền chuộc là Ransomware."
      ]
    },
    {
      id: "c3_q16",
      level: "easy",
      tag: "Thực tiễn",
      question: "Đặc trưng nổi bật của Phần mềm tống tiền (Ransomware) trong thực tế là gì?",
      options: [
        "Chỉ đổi hình nền máy tính mà không bao giờ đòi hỏi bất kỳ khoản thanh toán nào",
        "Chỉ hoạt động như một tường lửa giúp ngăn chặn người lạ truy cập vào máy tính cá nhân",
        "Tự động sao lưu miễn phí toàn bộ tệp dữ liệu quan trọng của người dùng lên đám mây",
        "Hạn chế người dùng truy cập vào máy tính hoặc tệp tin rồi đòi một khoản tiền chuộc để gỡ bỏ hạn chế"
      ],
      correct: 3,
      explanation: "Ransomware khóa hoặc mã hóa quyền truy cập máy tính/tệp tin (như CryptoLocker) và ép nạn nhân trả tiền chuộc để lấy khóa khôi phục.",
      optionExplanations: [
        "SAI: Mục đích cốt lõi của Ransomware là tống tiền nạn nhân.",
        "SAI: Ransomware phá hoại tính sẵn sàng của dữ liệu, không phải công cụ bảo vệ.",
        "SAI: Ransomware mã hóa/khóa dữ liệu để tống tiền, không hỗ trợ sao lưu bảo vệ.",
        "ĐÚNG: Đây là định nghĩa và hành vi thực tế đặc trưng của Ransomware."
      ]
    },
    {
      id: "c3_q17",
      level: "easy",
      tag: "Lý thuyết",
      question: "Trong chủ đề Bot và Botnet, thuật ngữ 'Zombie' dùng để chỉ đối tượng nào?",
      options: [
        "Máy tính nạn nhân bị cài chương trình bot, âm thầm chạy đợi lệnh và bị kẻ tấn công điều khiển từ xa",
        "Người quản trị mạng trực ca đêm chuyên xử lý các cảnh báo an ninh thông tin",
        "Phần mềm diệt virus đã hết hạn bản quyền và không thể cập nhật cơ sở dữ liệu mẫu",
        "Thiết bị lưu trữ dự phòng đặt tại trung tâm dữ liệu phụ của doanh nghiệp"
      ],
      correct: 0,
      explanation: "Khi virus/worm cài đặt chương trình bot lên máy nạn nhân, máy đó trở thành một zombie chịu sự điều khiển từ xa; nhiều zombie hợp thành botnet.",
      optionExplanations: [
        "ĐÚNG: Zombie là máy tính bị nhiễm bot và chịu sự điều khiển từ xa trong mạng botnet.",
        "SAI: Zombie là máy tính bị kiểm soát, không phải nhân sự quản trị.",
        "SAI: Phần mềm diệt virus hết hạn không được gọi là zombie.",
        "SAI: Thiết bị sao lưu dự phòng không phải khái niệm zombie."
      ]
    },
    {
      id: "c3_q18",
      level: "easy",
      tag: "Lý thuyết",
      question: "Bốn trụ cột trong giải pháp tổng thể phòng chống phần mềm mã độc bao gồm những thành phần nào?",
      options: [
        "Mua máy tính mới, Cắt kết nối Internet, Đổi nhà mạng, Thuê bảo vệ vật lý",
        "Chính sách, Nhận thức của người dùng, Loại bỏ điểm yếu, Loại bỏ các nguy cơ",
        "Quét cổng, Tạo mật khẩu ngắn, Chia sẻ toàn bộ thư mục, Tắt tường lửa",
        "Thiết kế mã độc, Phát tán thử nghiệm, Mã hóa ổ đĩa, Thương lượng tiền chuộc"
      ],
      correct: 1,
      explanation: "Giải pháp tổng thể phòng chống mã độc gồm 4 trụ cột phối hợp: Chính sách, Nhận thức người dùng, Loại bỏ điểm yếu và Loại bỏ các nguy cơ.",
      optionExplanations: [
        "SAI: Các biện pháp này không phải 4 trụ cột tổng thể trong tài liệu.",
        "ĐÚNG: Nêu đầy đủ và chính xác 4 trụ cột phòng chống phần mềm mã độc.",
        "SAI: Chia sẻ toàn bộ thư mục và tắt tường lửa làm tăng nguy cơ mất an toàn.",
        "SAI: Đây là quy trình tấn công, không phải giải pháp phòng chống."
      ]
    },
    {
      id: "c3_q19",
      level: "easy",
      tag: "Thực tiễn",
      question: "Theo khuyến nghị thực tiễn của VNCERT được nêu trong bài giảng, người dùng cần thực hiện biện pháp nào để hạn chế nhiễm mã độc?",
      options: [
        "Bật chế độ tự động chạy (AutoRun) cho mọi thiết bị USB lạ cắm vào máy tính",
        "Mở ngay mọi tệp đính kèm có đuôi .exe, .vbs trong thư lạ để kiểm tra nội dung",
        "Cảnh giác với thư giả mạo, tắt chức năng AutoRun trên Windows và tỉnh táo trước đường link lừa đảo trên mạng xã hội",
        "Chia sẻ mật khẩu tài khoản quản trị cho đồng nghiệp để tiện cài đặt phần mềm miễn phí"
      ],
      correct: 2,
      explanation: "Khuyến nghị VNCERT nhấn mạnh cảnh giác email giả mạo, tắt AutoRun/AutoPlay của Windows và không bấm vào các đường link/ứng dụng lừa đảo trên mạng xã hội.",
      optionExplanations: [
        "SAI: Bật AutoRun tạo điều kiện cho mã độc trên USB tự động kích hoạt.",
        "SAI: Tuyệt đối không mở tệp thực thi (.exe, .bat, .vbs...) từ nguồn đáng ngờ.",
        "ĐÚNG: Đúng các khuyến nghị trọng tâm của VNCERT nhằm nâng cao nhận thức người dùng.",
        "SAI: Chia sẻ tài khoản quản trị vi phạm nghiêm trọng nguyên tắc an toàn."
      ]
    },
    {
      id: "c3_q20",
      level: "easy",
      tag: "Lý thuyết",
      question: "Trình tự đúng của 6 pha trong quy trình xử lý, loại trừ sự cố phần mềm mã độc là gì?",
      options: [
        "Khôi phục → Loại bỏ → Ngăn chặn → Phát hiện → Chuẩn bị → Hoạt động sau sự cố",
        "Phát hiện → Chuẩn bị → Khôi phục → Ngăn chặn → Loại bỏ → Hoạt động sau sự cố",
        "Ngăn chặn → Chuẩn bị → Loại bỏ → Phát hiện → Hoạt động sau sự cố → Khôi phục",
        "Chuẩn bị → Phát hiện và Phân tích → Ngăn chặn → Loại bỏ → Khôi phục → Hoạt động sau sự cố"
      ],
      correct: 3,
      explanation: "Vòng đời ứng phó sự cố mã độc đi tuần tự qua 6 pha: Chuẩn bị, Phát hiện & Phân tích, Ngăn chặn (Containment), Loại bỏ (Eradication), Khôi phục (Recovery) và Hoạt động sau sự cố.",
      optionExplanations: [
        "SAI: Thứ tự bị đảo ngược hoàn toàn.",
        "SAI: Pha Chuẩn bị phải thực hiện trước khi sự cố xảy ra.",
        "SAI: Không thể ngăn chặn và loại bỏ trước khi phát hiện sự cố.",
        "ĐÚNG: Đây là trình tự chuẩn của 6 pha xử lý sự cố phần mềm mã độc."
      ]
    },

    // ==================== MỨC 2: TRUNG BÌNH (23 CÂU: c3_q21 - c3_q43) ====================
    {
      id: "c3_q21",
      level: "medium",
      tag: "Lý thuyết",
      question: "Khi kết hợp cả hai tiêu chí phân loại (đặc trưng thi hành và khả năng tự sao), nhận định nào sau đây là chính xác?",
      options: [
        "Virus cần vật chủ và có khả năng tự sao; Trojan cần vật chủ nhưng không tự sao; Worm thực thi độc lập và có khả năng tự sao",
        "Trojan và Logic Bomb đều có khả năng tự sao chép độc lập qua mạng mà không cần vật chủ",
        "Virus và Worm đều thuộc nhóm không tự sao và bắt buộc phải nhúng trong tệp văn bản",
        "Zombie cần chương trình chủ để chạy và hoàn toàn không thuộc nhóm tự sao"
      ],
      correct: 0,
      explanation: "Theo sơ đồ phân loại: nhóm Tự sao gồm Virus (cần vật chủ), Worm và Zombie (độc lập); nhóm Không tự sao gồm Trap door, Logic bomb và Trojan (cần vật chủ).",
      optionExplanations: [
        "ĐÚNG: Xác định chính xác vị trí của Virus, Trojan và Worm theo cả hai tiêu chí.",
        "SAI: Trojan và Logic Bomb đều cần vật chủ và không có khả năng tự sao.",
        "SAI: Cả Virus và Worm đều có khả năng tự sao; Worm còn chạy độc lập.",
        "SAI: Trong sơ đồ giáo trình, Zombie nằm ở nhánh Độc lập và thuộc nhóm Tự sao."
      ]
    },
    {
      id: "c3_q22",
      level: "medium",
      tag: "Lý thuyết",
      question: "Vì sao Cửa sập (Trap door / Backdoor) được đánh giá là khó chặn ở cấp độ hệ điều hành và giải pháp căn cơ để hạn chế nó là gì?",
      options: [
        "Vì cửa sập chỉ tồn tại ở phần cứng màn hình; giải pháp là thay màn hình định kỳ",
        "Vì cửa sập nằm trong mã logic của chính ứng dụng (vốn từng được lập trình viên dùng); cần quy trình phát triển và cập nhật phần mềm tốt",
        "Vì cửa sập luôn tự đổi mật khẩu BIOS sau mỗi giờ; giải pháp là ngắt nguồn điện mỗi tối",
        "Vì cửa sập chỉ lây qua tệp âm thanh; giải pháp là gỡ bỏ trình phát nhạc trên máy tính"
      ],
      correct: 1,
      explanation: "Trap door nằm trực tiếp trong mã chương trình (nhiều khi do nhà phát triển để lại) nên HĐH khó phân biệt với hành vi hợp lệ; cần kiểm soát quy trình phát triển và cập nhật bản vá tốt.",
      optionExplanations: [
        "SAI: Trap door là thành phần phần mềm trong chương trình, không nằm ở màn hình.",
        "ĐÚNG: Tài liệu chỉ rõ Trap door rất khó chặn trong HĐH và đòi hỏi phát triển, cập nhật phần mềm tốt.",
        "SAI: Đây không phải cơ chế hoạt động của Trap door.",
        "SAI: Trap door không đặc thù cho tệp âm thanh."
      ]
    },
    {
      id: "c3_q23",
      level: "medium",
      tag: "Lý thuyết",
      question: "Ngoài việc phá hoại theo ngày hẹn, kẻ tấn công thường cài đặt Bom hẹn giờ (Logic Bomb) trước khi rút khỏi hệ thống bị xâm nhập nhằm mục đích gì?",
      options: [
        "Gửi lời cảm ơn tới quản trị viên vì đã hỗ trợ kiểm thử hệ thống",
        "Tăng tốc độ sao lưu dữ liệu sang máy chủ dự phòng của tổ chức",
        "Xóa mọi chứng cứ, dấu vết thâm nhập hoặc phá hủy tệp/đĩa khi điều kiện hẹn trước xảy ra",
        "Tự động vá các lỗ hổng bảo mật của hệ điều hành để ngăn hacker khác xâm nhập"
      ],
      correct: 2,
      explanation: "Trước khi rời khỏi hệ thống, kẻ tấn công thường cài Logic Bomb nhằm xóa chứng cứ, dấu vết xâm nhập và gây thiệt hại dữ liệu khi kích hoạt.",
      optionExplanations: [
        "SAI: Logic Bomb là công cụ phá hoại, không mang mục đích thông báo thân thiện.",
        "SAI: Logic Bomb gây sửa đổi/xóa dữ liệu, không phục vụ sao lưu.",
        "ĐÚNG: Xóa dấu vết thâm nhập và phá hủy dữ liệu khi thỏa điều kiện là mục đích điển hình được nêu trong bài.",
        "SAI: Hacker không cài Logic Bomb để vá lỗi bảo vệ hệ thống nạn nhân."
      ]
    },
    {
      id: "c3_q24",
      level: "medium",
      tag: "Thực tiễn",
      question: "Nhóm nào sau đây liệt kê đúng các loại Trojan và ví dụ Trojan tiêu biểu đã xuất hiện trong thực tế theo tài liệu?",
      options: [
        "Trojan sao lưu, Trojan biên dịch, Trojan diệt virus; ví dụ: BKAV, Norton, Avira",
        "Trojan mạng dây, Trojan cáp quang, Trojan ổ cứng; ví dụ: Tripwire, WinMD5, Capsa",
        "Trojan định tuyến, Trojan tường lửa, Trojan xác thực; ví dụ: Regshot, Sigverif, SrvMan",
        "Trojan truy cập từ xa, gửi dữ liệu, hủy hoại, proxy, FTP, tắt phần mềm an ninh, DoS; ví dụ: Zeus, Clampi, Back Orifice, NetBus, QAZ"
      ],
      correct: 3,
      explanation: "Tài liệu liệt kê 7 loại Trojan (truy cập từ xa, gửi dữ liệu, hủy hoại, proxy, FTP, tắt phần mềm an ninh, DoS) với các ví dụ tiêu biểu như Zeus, Clampi, Back Orifice, NetBus, QAZ.",
      optionExplanations: [
        "SAI: BKAV, Norton, Avira là các phần mềm diệt virus hợp pháp.",
        "SAI: Tripwire, WinMD5, Capsa là công cụ kiểm tra toàn vẹn và phân tích mạng.",
        "SAI: Regshot, Sigverif, SrvMan là công cụ phát hiện mã độc.",
        "ĐÚNG: Đầy đủ 7 loại Trojan và đúng các ví dụ thực tế trong bài giảng."
      ]
    },
    {
      id: "c3_q25",
      level: "medium",
      tag: "Lý thuyết",
      question: "Khi hệ thống thi hành một ứng dụng chủ đã bị nhiễm Virus ký sinh, trình tự chuyển giao quyền điều khiển CPU diễn ra như thế nào?",
      options: [
        "Payload của virus nắm quyền CPU → Vir-code thực thi thủ tục phá hoại dựa trên Vir-data → Trả quyền CPU cho ứng dụng chủ",
        "Ứng dụng chủ tự xóa mã virus → Cấp quyền CPU cho tường lửa → Khởi động lại BIOS",
        "Hệ điều hành chặn CPU vô thời hạn → Đóng gói Vir-data thành bản vá → Gửi email báo cáo",
        "Vir-data tự biên dịch thành hệ điều hành mới → Xóa sạch ứng dụng chủ mà không bao giờ chạy ứng dụng chủ"
      ],
      correct: 0,
      explanation: "Khi ứng dụng chủ bị nhiễm chạy, virus giành quyền CPU thực thi mã phá hoại (Vir-code dùng Vir-data), sau đó trả lại quyền CPU để ứng dụng chủ hoạt động nhằm che mắt người dùng.",
      optionExplanations: [
        "ĐÚNG: Đây là đúng cơ chế giành và trả quyền CPU của virus ký sinh.",
        "SAI: Ứng dụng chủ không có cơ chế tự nhận diện và xóa virus ký sinh.",
        "SAI: Hệ điều hành không tự chuyển mã độc thành bản vá.",
        "SAI: Virus ký sinh thường trả quyền cho ứng dụng chủ để tránh bị phát hiện ngay lập tức."
      ]
    },
    {
      id: "c3_q26",
      level: "medium",
      tag: "Lý thuyết",
      question: "Loại virus nào kết hợp đồng thời đặc tính của virus ký sinh (nhiễm vào tệp) và boot virus (nhiễm vào boot sector)?",
      options: [
        "Virus macro thuần túy",
        "Virus đa phần (Multi-partite virus)",
        "Phần mềm quảng cáo (Adware)",
        "Cửa sập ứng dụng (Trap door)"
      ],
      correct: 1,
      explanation: "Multi-partite virus tổ hợp tính năng của virus ký sinh và boot virus, có thể lây nhiễm cả tệp tin thực thi lẫn vùng boot sector của đĩa.",
      optionExplanations: [
        "SAI: Virus macro chỉ nhắm vào tệp dữ liệu có hỗ trợ macro.",
        "ĐÚNG: Multi-partite là loại virus kết hợp lây nhiễm cả tệp và boot sector.",
        "SAI: Adware là phần mềm gián điệp quảng cáo, không phải virus boot/file.",
        "SAI: Trap door là lối vào bí mật trong chương trình, không tự lây boot sector."
      ]
    },
    {
      id: "c3_q27",
      level: "medium",
      tag: "Lý thuyết",
      question: "Trong 6 kiểu virus phân loại theo cách tấn công, đặc điểm nào mô tả đúng bộ ba: virus thường trú bộ nhớ, virus lén lút và virus đa hình?",
      options: [
        "Cả ba chỉ hoạt động trên ổ đĩa mềm và tự xóa sau 1 giây khởi động",
        "Cả ba đều không có khả năng tự sao và chỉ hiển thị quảng cáo trình duyệt",
        "Thường trú nằm lại trong RAM để lây liên tục; lén lút tìm cách che giấu dấu vết; đa hình tự biến đổi hình thái mã để né tránh nhận diện chữ ký",
        "Cả ba đều là tính năng bảo mật hợp pháp tích hợp trong hệ điều hành Windows"
      ],
      correct: 2,
      explanation: "Virus thường trú bộ nhớ bám trụ trong RAM; virus lén lút (stealth) che giấu sự thay đổi trước hệ thống/AV; virus đa hình (polymorphic) biến đổi cấu trúc mã để tránh quét chữ ký.",
      optionExplanations: [
        "SAI: Ba loại virus này hoạt động tinh vi trên hệ thống hiện đại, không chỉ trên đĩa mềm.",
        "SAI: Virus luôn có khả năng tự sao và mục tiêu khác với Adware.",
        "ĐÚNG: Nêu đúng bản chất phân biệt của từng kiểu virus trong danh mục 6 kiểu virus.",
        "SAI: Đây đều là các kỹ thuật tấn công của mã độc, không phải tính năng bảo mật."
      ]
    },
    {
      id: "c3_q28",
      level: "medium",
      tag: "Lý thuyết",
      question: "Vì sao Email virus được đánh giá đặc biệt nguy hiểm ngay cả khi người dùng cẩn trọng chưa nhấn mở tệp đính kèm?",
      options: [
        "Vì email virus có thể tự làm hỏng nguồn điện máy tính thông qua sóng Wi-Fi",
        "Vì email virus tự động thay đổi phần cứng CPU của máy chủ thư điện tử",
        "Vì email virus chỉ lây khi người dùng xóa thư khỏi thùng rác",
        "Vì trong một số trường hợp, mã độc có thể kích hoạt ngay khi người dùng chỉ xem thư thông qua tính năng kịch bản (script) trong phần mềm đọc email"
      ],
      correct: 3,
      explanation: "Tài liệu lưu ý ngoài việc kích hoạt khi mở tệp đính kèm chứa macro, email virus còn có thể chạy ngay lúc xem thư nếu email agent bật tính năng kịch bản.",
      optionExplanations: [
        "SAI: Mã độc email không thể phá hủy nguồn điện qua Wi-Fi.",
        "SAI: Email virus không thay đổi được phần cứng vật lý của CPU.",
        "SAI: Xóa thư không phải cơ chế kích hoạt của email virus.",
        "ĐÚNG: Tính năng kịch bản trong email client (như Outlook cũ) có thể khiến mã độc chạy ngay khi xem thư."
      ]
    },
    {
      id: "c3_q29",
      level: "medium",
      tag: "Lý thuyết",
      question: "Hai nhóm Sâu máy tính (Worm) phổ biến là gì và vì sao phần mềm quét virus truyền thống đơn thuần thường gặp hạn chế khi xử lý worm?",
      options: [
        "Network service worm và Mass Mailing worm; vì worm chạy độc lập không cần tệp chủ để mang nó như virus truyền thống",
        "Boot worm và Macro worm; vì worm chỉ nằm trong tập tin hình ảnh",
        "Hardware worm và Firmware worm; vì worm chỉ tồn tại trên máy in văn phòng",
        "Offline worm và Manual worm; vì worm không bao giờ sử dụng kết nối mạng"
      ],
      correct: 0,
      explanation: "Worm chia thành Network service worm và Mass Mailing worm; do không lệ thuộc tệp chủ nên cách quét diệt virus ký sinh thông thường không đủ để loại bỏ worm.",
      optionExplanations: [
        "ĐÚNG: Đúng hai loại worm và đúng đặc điểm độc lập không cần tệp chủ trong tài liệu.",
        "SAI: Boot và Macro là phân loại của virus, không phải hai nhóm worm chính.",
        "SAI: Không có phân loại này trong bài giảng về worm.",
        "SAI: Worm lan truyền mạnh qua mạng (Internet, email, chat, P2P)."
      ]
    },
    {
      id: "c3_q30",
      level: "medium",
      tag: "Lý thuyết",
      question: "Rootkit sử dụng kỹ thuật máy ảo (virtual machine) qua mặt phần mềm diệt virus trên máy nạn nhân bằng cách nào?",
      options: [
        "Gửi thư điện tử yêu cầu nhà cung cấp phần mềm diệt virus gỡ bỏ ứng dụng từ xa",
        "Cài đặt như công cụ quản trị máy ảo rồi nạp toàn bộ hệ điều hành nạn nhân vào bên trong máy ảo đó khiến anti-virus trong OS không thấy được nó",
        "Nén toàn bộ ổ cứng thành tệp ảnh tĩnh rồi tắt hoàn toàn bộ nhớ RAM",
        "Đổi ngôn ngữ hiển thị của hệ điều hành để phần mềm diệt virus không đọc được tên tệp"
      ],
      correct: 1,
      explanation: "Rootkit dạng quản trị máy ảo nằm ở lớp bên dưới và nạp OS nạn nhân vào máy ảo, khiến phần mềm diệt virus chạy trong OS bị mù trước lớp quản trị này.",
      optionExplanations: [
        "SAI: Rootkit hoạt động bằng cơ chế kỹ thuật tầng sâu, không gửi yêu cầu cho hãng bảo mật.",
        "ĐÚNG: Nạp OS nạn nhân vào máy ảo do rootkit kiểm soát khiến AV trong OS không thể phát hiện.",
        "SAI: Tắt RAM sẽ làm dừng hệ thống, trái với mục đích kiểm soát âm thầm của rootkit.",
        "SAI: Đổi ngôn ngữ giao diện không vô hiệu hóa được cơ chế quét của phần mềm diệt virus."
      ]
    },
    {
      id: "c3_q31",
      level: "medium",
      tag: "Kinh tế - Xã hội",
      question: "Hai lý do phổ biến nhất khiến tội phạm mạng xây dựng mạng lưới Botnet hàng trăm nghìn máy tính là gì?",
      options: [
        "Hỗ trợ nghiên cứu khoa học công cộng và chia sẻ tài liệu học tập miễn phí",
        "Nâng cấp băng thông miễn phí cho doanh nghiệp và tối ưu hóa máy chủ thư điện tử",
        "Thực hiện tấn công DDoS làm ngập lụt mạng nạn nhân và phát tán lượng lớn thư rác (Spam) khó bị chặn do có hàng nghìn nguồn gửi",
        "Kiểm tra tự động bản quyền phần mềm và cập nhật bản vá hệ điều hành định kỳ"
      ],
      correct: 2,
      explanation: "Botnet giúp kẻ tấn công huy động lưu lượng khổng lồ cho DDoS (tống tiền, triệt hạ đối thủ) và gửi Spam phân tán từ hàng nghìn IP nạn nhân nên rất khó chặn lọc.",
      optionExplanations: [
        "SAI: Botnet là mạng máy tính bị chiếm quyền trái phép phục vụ mục đích xấu.",
        "SAI: Botnet làm tiêu hao băng thông và gây nghẽn máy chủ, không nâng cấp hệ thống.",
        "ĐÚNG: DDoS và Spam là hai mục đích kinh tế – tấn công chủ yếu của Botnet trong tài liệu.",
        "SAI: Botnet không phục vụ hoạt động cập nhật bảo mật hợp pháp."
      ]
    },
    {
      id: "c3_q32",
      level: "medium",
      tag: "Lý thuyết",
      question: "Trong trụ cột 'Loại bỏ điểm yếu', vì sao nguyên tắc Cấp quyền tối thiểu (Least Privilege) và Quản lý bản vá lại có vai trò then chốt?",
      options: [
        "Cấp quyền tối thiểu giúp mọi nhân viên tự do cài phần mềm; quản lý bản vá giúp tắt vĩnh viễn tường lửa",
        "Cấp quyền tối thiểu tăng tốc độ tải phim; quản lý bản vá xóa bỏ hoàn toàn nhu cầu sao lưu dữ liệu",
        "Cấp quyền tối thiểu ngăn người dùng đăng nhập máy tính; quản lý bản vá thay thế hoàn toàn phần mềm diệt virus",
        "Quản lý bản vá là cách phổ biến nhất khắc phục lỗi phần mềm/HĐH; cấp quyền tối thiểu ngăn mã độc chiếm quyền quản trị để cài đặt sâu vào hệ thống"
      ],
      correct: 3,
      explanation: "Quản lý bản vá bịt lỗ hổng đã biết trên phần mềm/HĐH, còn cấp quyền tối thiểu chỉ cấp đủ quyền hoạt động nên chặn được nhiều mã độc vốn cần quyền quản trị.",
      optionExplanations: [
        "SAI: Quyền tối thiểu hạn chế quyền cài đặt tùy tiện, và bản vá không tắt tường lửa.",
        "SAI: Hai biện pháp này phục vụ an toàn hệ thống và không thay thế việc sao lưu.",
        "SAI: Người dùng vẫn đăng nhập làm việc bình thường trong phạm vi quyền được giao.",
        "ĐÚNG: Nêu đúng vai trò của quản lý bản vá và nguyên tắc quyền tối thiểu trong trụ cột Loại bỏ điểm yếu."
      ]
    },
    {
      id: "c3_q33",
      level: "medium",
      tag: "Lý thuyết",
      question: "Trong trụ cột 'Loại bỏ các nguy cơ', hệ thống IPS bổ sung khả năng bảo vệ nào mà phần mềm diệt virus (AV) thông thường không đảm nhận đầy đủ?",
      options: [
        "Phân tích mạng và giao thức để chặn mối đe dọa chưa biết, bảo vệ thành phần ngoài phạm vi AV (như DNS) và chặn lưu lượng lớn phát sinh từ worm",
        "Chỉ quét các tệp văn bản Word đã lưu trên đĩa mềm ngoại tuyến",
        "Thay thế hoàn toàn chính sách an toàn thông tin và đào tạo nhận thức người dùng",
        "Tự động thương lượng giảm giá tiền chuộc khi hệ thống bị nhiễm Ransomware"
      ],
      correct: 0,
      explanation: "IPS kết hợp chữ ký tấn công với phân tích mạng/giao thức để chặn mối đe dọa chưa biết, bảo vệ dịch vụ như DNS và ngăn lưu lượng lớn từ worm.",
      optionExplanations: [
        "ĐÚNG: Đúng các ưu điểm bổ sung của hệ thống IPS so với phần mềm diệt virus.",
        "SAI: IPS giám sát lưu lượng mạng trực tiếp, không chỉ quét tệp ngoại tuyến.",
        "SAI: Công cụ kỹ thuật không bao giờ thay thế được chính sách và con người.",
        "SAI: IPS dùng để ngăn chặn xâm nhập, không phải công cụ thương lượng."
      ]
    },
    {
      id: "c3_q34",
      level: "medium",
      tag: "Lý thuyết",
      question: "Sự phối hợp giữa Bộ định tuyến (Router) và Tường lửa (Firewall, bao gồm tường lửa trên host) giúp ngăn chặn mã độc như thế nào?",
      options: [
        "Bộ định tuyến tự sửa mã nguồn ứng dụng bị lỗi, còn tường lửa tự động giải mã tệp bị Ransomware khóa",
        "Bộ định tuyến đứng trước tường lửa lọc lưu lượng vào/ra và ngăn worm qua dịch vụ mạng; tường lửa chặn IP độc hại và tường lửa trên host ngăn phát tán hàng loạt email",
        "Bộ định tuyến thay thế hoàn toàn phần mềm diệt virus, còn tường lửa chỉ dùng để hiển thị cảnh báo quảng cáo",
        "Cả hai thiết bị đều phải đặt phía sau máy trạm cá nhân và chỉ bật lên sau khi sự cố đã kết thúc"
      ],
      correct: 1,
      explanation: "Bộ định tuyến đứng trước tường lửa thực hiện lọc sơ bộ vào/ra và chặn phát tán worm; tường lửa chặn kết nối tới IP độc hại (như tải Trojan) và tường lửa trên host chặn hành vi phát tán bất thường.",
      optionExplanations: [
        "SAI: Router và Firewall không có chức năng sửa mã nguồn hay giải mã Ransomware.",
        "ĐÚNG: Mô tả chính xác vị trí và chức năng bổ trợ của Router, Firewall mạng và Host Firewall.",
        "SAI: Router/Firewall phối hợp phòng thủ theo lớp cùng AV và IPS, không thay thế AV.",
        "SAI: Router và Firewall nằm ở ranh giới mạng và phải hoạt động liên tục để phòng ngừa."
      ]
    },
    {
      id: "c3_q35",
      level: "medium",
      tag: "Thực tiễn",
      question: "Để giảm nguy cơ lây nhiễm qua 'Cấu hình ứng dụng' hàng ngày (email client, trình duyệt web, soạn thảo văn bản), người dùng nên áp dụng nhóm thiết lập nào?",
      options: [
        "Cho phép mọi pop-up, chấp nhận toàn bộ cookie bên thứ ba và tắt bộ lọc thư rác",
        "Tự động chạy mọi kịch bản macro trong văn bản tải từ Internet để tiết kiệm thời gian",
        "Vô hiệu hóa tính năng không cần thiết, chặn tệp đính kèm đáng ngờ, lọc spam, lọc nội dung Web, hạn chế Web cookie và chặn Web pop-up",
        "Gỡ bỏ toàn bộ trình duyệt web và chỉ sử dụng tài khoản quản trị mặc định cho mọi công việc"
      ],
      correct: 2,
      explanation: "Cấu hình ứng dụng an toàn nhằm vô hiệu hóa tính năng thừa và bật các lớp lọc (tệp đính kèm, spam, nội dung Web, cookie, pop-up) để thu hẹp bề mặt lây nhiễm.",
      optionExplanations: [
        "SAI: Các thiết lập này làm tăng mạnh rủi ro nhiễm spyware, adware và lừa đảo.",
        "SAI: Tự động chạy macro là nguyên nhân hàng đầu lây nhiễm macro virus.",
        "ĐÚNG: Đúng các hành động cấu hình ứng dụng an toàn được khuyến nghị trong bài.",
        "SAI: Sử dụng tài khoản quản trị mặc định vi phạm nguyên tắc loại bỏ điểm yếu."
      ]
    },
    {
      id: "c3_q36",
      level: "medium",
      tag: "Lý thuyết",
      question: "Khi kiểm tra máy tính nghi nhiễm Trojan, bộ công cụ nào tương ứng đúng với việc quét cổng mở đáng ngờ và quét tiến trình chạy đáng ngờ?",
      options: [
        "Cổng mở: WinMD5, Tripwire; Tiến trình: Driverview, Driverscanner",
        "Cổng mở: Autorun, Starter; Tiến trình: Capsa NetworkAnalyzer",
        "Cổng mở: Regshot, Sigverif; Tiến trình: Windows Media Player",
        "Cổng mở: netstat, currport, TCPView; Tiến trình: Task Manager, What is running?"
      ],
      correct: 3,
      explanation: "Tài liệu chỉ rõ: quét cổng mở đáng ngờ dùng netstat, currport, TCPView; quét tiến trình chạy đáng ngờ dùng Task Manager, What is running?.",
      optionExplanations: [
        "SAI: WinMD5/Tripwire kiểm tra toàn vẹn tệp; Driverview kiểm tra driver.",
        "SAI: Autorun/Starter kiểm tra chương trình khởi động; Capsa phân tích lưu lượng mạng.",
        "SAI: Regshot quét registry; Sigverif kiểm tra chữ ký tệp hệ thống.",
        "ĐÚNG: Khớp hoàn toàn danh mục công cụ cho hai phương pháp nhận biết đầu tiên."
      ]
    },
    {
      id: "c3_q37",
      level: "medium",
      tag: "Lý thuyết",
      question: "Nhóm công cụ nào dùng để phát hiện thay đổi Registry đáng ngờ, kiểm tra trình điều khiển thiết bị (driver) và quét chương trình tự khởi động?",
      options: [
        "Registry: regshot; Driver: Driverview, Driverscanner; Chương trình khởi động: Autorun, Starter",
        "Registry: TCPView; Driver: netstat; Chương trình khởi động: Capsa",
        "Registry: WinMD5; Driver: Task Manager; Chương trình khởi động: currport",
        "Registry: BKAV; Driver: Outlook; Chương trình khởi động: Excel"
      ],
      correct: 0,
      explanation: "Tương ứng từng hạng mục: regshot so sánh thay đổi registry, Driverview/Driverscanner xác minh driver, và Autorun/Starter kiểm tra mục tự khởi động.",
      optionExplanations: [
        "ĐÚNG: Ghép cặp chính xác ba nhóm công cụ phát hiện mã độc theo tài liệu.",
        "SAI: TCPView, netstat và Capsa là các công cụ giám sát cổng và lưu lượng mạng.",
        "SAI: WinMD5 kiểm tra mã băm tệp, Task Manager xem tiến trình, currport xem cổng.",
        "SAI: Outlook và Excel là ứng dụng văn phòng, không phải công cụ rà soát hệ thống."
      ]
    },
    {
      id: "c3_q38",
      level: "medium",
      tag: "Lý thuyết",
      question: "Công cụ SrvMan/Process Hacker và bộ công cụ Tripwire/Sigverif/WinMD5 lần lượt phục vụ mục đích nhận biết mã độc nào?",
      options: [
        "Quét cổng mạng rảnh rỗi và chặn quảng cáo pop-up trên trình duyệt",
        "Giám sát dịch vụ hệ thống đáng ngờ và kiểm tra tính toàn vẹn của tập tin, thư mục",
        "Cập nhật bản vá hệ điều hành và định tuyến lưu lượng Internet ra bên ngoài",
        "Tạo máy ảo chạy thử virus và gửi email cảnh báo cho khách hàng"
      ],
      correct: 1,
      explanation: "SrvMan và Process Hacker giúp giám sát các dịch vụ Windows đáng ngờ (như dịch vụ giả danh của Trojan), còn Tripwire, Sigverif, WinMD5 kiểm tra tính toàn vẹn tệp và thư mục.",
      optionExplanations: [
        "SAI: Quét cổng là vai trò của netstat/TCPView/currport.",
        "ĐÚNG: Phản ánh chính xác chức năng của hai nhóm công cụ trong mục 3.1.",
        "SAI: Đây không phải công cụ cập nhật bản vá hay định tuyến mạng.",
        "SAI: Các công cụ này dùng để rà soát dịch vụ và tính toàn vẹn tệp."
      ]
    },
    {
      id: "c3_q39",
      level: "medium",
      tag: "Lý thuyết",
      question: "Trong danh sách 11 phương pháp nhận biết hệ thống bị nhiễm mã độc, công cụ Capsa NetworkAnalyzer được dùng cho phương pháp nào?",
      options: [
        "Quét và xác minh trình điều khiển thiết bị tải từ nguồn không tin cậy",
        "Quét các tệp văn bản Word có chứa mã kịch bản macro",
        "Quét và theo dõi các hoạt động mạng, lưu lượng mạng đáng ngờ đến địa chỉ bất thường",
        "Quét mẫu tin khởi động 512 byte trên phân vùng đĩa cứng"
      ],
      correct: 2,
      explanation: "Capsa NetworkAnalyzer là công cụ phân tích mạng giúp theo dõi lưu lượng và kết nối tới các địa chỉ đáng ngờ trong phương pháp thứ 8.",
      optionExplanations: [
        "SAI: Xác minh driver dùng Driverview hoặc Driverscanner.",
        "SAI: Quét macro virus thuộc chức năng phần mềm diệt virus.",
        "ĐÚNG: Capsa NetworkAnalyzer dùng để giám sát hoạt động và lưu lượng mạng bất thường.",
        "SAI: Quét boot sector thuộc tính năng của phần mềm diệt virus."
      ]
    },
    {
      id: "c3_q40",
      level: "medium",
      tag: "Lý thuyết",
      question: "Hoạt động nào sau đây thuộc pha 'Chuẩn bị' trong quy trình xử lý sự cố phần mềm mã độc?",
      options: [
        "Gỡ bỏ các hạn chế kết nối mạng tạm thời sau khi đã cài lại hệ điều hành",
        "Ngắt khẩn cấp một dịch vụ đang bị sâu mạng lợi dụng để phát tán",
        "Xóa bỏ hoàn toàn tệp mã độc khỏi máy chủ bị nhiễm trong nhiều tuần",
        "Xây dựng chính sách/thủ tục phân công vai trò, đào tạo định kỳ, lập nhóm điều phối truyền thông và điểm liên lạc xác minh tính hợp pháp của cảnh báo"
      ],
      correct: 3,
      explanation: "Pha Chuẩn bị tập trung vào năng lực sẵn sàng trước sự cố: chính sách, vai trò, đào tạo thực hành, cơ chế liên lạc, điểm xác minh cảnh báo và chuẩn bị công cụ phần cứng/phần mềm.",
      optionExplanations: [
        "SAI: Gỡ bỏ biện pháp ngăn chặn tạm thời thuộc pha Khôi phục (Recovery).",
        "SAI: Vô hiệu hóa dịch vụ đang bị lợi dụng thuộc pha Ngăn chặn (Containment).",
        "SAI: Xóa mã độc khỏi máy nhiễm thuộc pha Loại bỏ (Eradication).",
        "ĐÚNG: Bao quát đúng các hạng mục trọng tâm của pha Chuẩn bị."
      ]
    },
    {
      id: "c3_q41",
      level: "medium",
      tag: "Thực tiễn",
      question: "Tập hợp dấu hiệu nào sau đây là chỉ dẫn điển hình trong pha 'Phát hiện và Phân tích' cho thấy hệ thống có nguy cơ đã nhiễm mã độc?",
      options: [
        "Web server bị sập, hệ thống cạn tài nguyên/khởi động chậm, mở trình duyệt máy tự khởi động lại, lượng lớn email trả về đáng ngờ, AV/tường lửa bị vô hiệu hóa",
        "Màn hình tự giảm độ sáng khi pin yếu, cập nhật bản vá hoàn tất đúng lịch và băng thông mạng ổn định",
        "Người dùng đổi mật khẩu định kỳ đúng chính sách và phần mềm diệt virus báo không có cảnh báo mới",
        "Ổ cứng còn nhiều dung lượng trống và máy tính khởi động nhanh hơn sau khi nâng cấp SSD"
      ],
      correct: 0,
      explanation: "Các dấu hiệu bất thường về hiệu năng, tự khởi động lại khi mở trình duyệt, email bị trả về hàng loạt, tên tệp ký tự lạ, AV/tường lửa bị tắt và lưu lượng mạng lệch chuẩn đều là chỉ dẫn nhiễm mã độc.",
      optionExplanations: [
        "ĐÚNG: Liệt kê chính xác các dấu hiệu cảnh báo sự cố mã độc nêu trong pha Phát hiện và Phân tích.",
        "SAI: Đây là các trạng thái vận hành bình thường của máy tính.",
        "SAI: Đây là dấu hiệu tuân thủ tốt chính sách an toàn thông tin.",
        "SAI: Cải thiện hiệu năng sau nâng cấp phần cứng không phải dấu hiệu mã độc."
      ]
    },
    {
      id: "c3_q42",
      level: "medium",
      tag: "Lý thuyết",
      question: "Pha Ngăn chặn (Containment) gồm hai mục tiêu chính nào và bốn nhóm biện pháp triển khai nào?",
      options: [
        "Hai mục tiêu: điều tra danh tính hacker và đòi bồi thường; biện pháp: gửi email xin lỗi và đổi tên miền",
        "Hai mục tiêu: ngăn chặn sự lây lan và ngăn thiệt hại thêm; biện pháp: sự tham gia của người dùng, công cụ tự động, vô hiệu hóa dịch vụ và vô hiệu hóa kết nối",
        "Hai mục tiêu: cài mới toàn bộ máy trạm và mua bảo hiểm; biện pháp: tắt điện toàn tòa nhà và hủy ổ cứng",
        "Hai mục tiêu: cập nhật bài học kinh nghiệm và sửa chính sách; biện pháp: tổ chức hội thảo và khảo sát nhân viên"
      ],
      correct: 1,
      explanation: "Containment nhằm khóa phạm vi sự cố (ngăn lây lan & ngăn thiệt hại thêm) thông qua hướng dẫn người dùng, công cụ tự động, vô hiệu hóa dịch vụ và hạn chế kết nối mạng.",
      optionExplanations: [
        "SAI: Điều tra pháp lý và đòi bồi thường không phải hai thành phần chính của Containment.",
        "ĐÚNG: Đúng hai thành phần mục tiêu và bốn biện pháp ngăn chặn trong tài liệu.",
        "SAI: Tắt điện và hủy ổ cứng không phải 4 biện pháp tiêu chuẩn của pha Ngăn chặn.",
        "SAI: Rút bài học và sửa chính sách thuộc pha Hoạt động sau sự cố."
      ]
    },
    {
      id: "c3_q43",
      level: "medium",
      tag: "Lý thuyết",
      question: "Điểm khác biệt cốt lõi giữa pha Loại bỏ (Eradication), pha Khôi phục (Recovery) và pha Hoạt động sau sự cố là gì?",
      options: [
        "Cả ba pha đều chỉ làm một việc duy nhất là chạy lại phần mềm diệt virus trên máy chủ",
        "Loại bỏ là viết chính sách; Khôi phục là quét cổng mở; Hoạt động sau sự cố là ngắt mạng Internet",
        "Loại bỏ xóa sạch mã độc và cấu hình lại hệ thống; Khôi phục đưa chức năng/dữ liệu hoạt động lại và gỡ biện pháp ngăn chặn tạm thời; Sau sự cố rút bài học và cải tiến chính sách/cấu hình",
        "Loại bỏ chỉ do người dùng thực hiện; Khôi phục chỉ do nhà cung cấp điện thực hiện; Sau sự cố là bước không bắt buộc"
      ],
      correct: 2,
      explanation: "Mỗi pha đảm nhận một sứ mệnh riêng nối tiếp nhau: làm sạch triệt để (Eradication), khôi phục vận hành an toàn (Recovery) và cải tiến phòng thủ dài hạn (Post-incident).",
      optionExplanations: [
        "SAI: Ba pha có mục tiêu và đầu ra khác nhau rõ rệt.",
        "SAI: Gán nhầm chức năng giữa các pha.",
        "ĐÚNG: Phân biệt mạch lạc mục tiêu của ba pha cuối trong vòng đời ứng phó sự cố.",
        "SAI: Xử lý sự cố cần đội ứng phó chuyên trách và pha sau sự cố rất quan trọng để chống tái diễn."
      ]
    },

    // ==================== MỨC 3: KHÓ (15 CÂU: c3_q44 - c3_q58) ====================
    {
      id: "c3_q44",
      level: "hard",
      tag: "Lý thuyết",
      question: "Xét hai trục phân loại phần mềm mã độc (lệ thuộc vật chủ/độc lập và tự sao/không tự sao), nhận định nào sau đây ĐÚNG?\n(1) Virus máy tính và Worm đều có khả năng tự sao, nhưng Virus cần vật chủ còn Worm chạy độc lập.\n(2) Trojan Horse và Logic Bomb đều cần nhúng vào chương trình chủ và không có khả năng tự sao.\n(3) Trap door thuộc nhóm thực thi độc lập không cần vật chủ, còn Zombie thuộc nhóm lệ thuộc ứng dụng chủ.\n(4) Trong sơ đồ phân loại chuẩn, cả Worm và Zombie đều nằm ở nhánh thực thi độc lập và có khả năng tự sao.",
      options: [
        "(1), (2) và (3)",
        "(1), (3) và (4)",
        "(1), (2) và (4)",
        "(2), (3) và (4)"
      ],
      correct: 2,
      explanation: "Virus, Trojan, Logic Bomb và Trap door đều cần vật chủ; Worm và Zombie chạy độc lập. Về khả năng tự sao, nhóm tự sao gồm Virus, Worm và Zombie.",
      optionExplanations: [
        "SAI: Nhận định (3) sai vì Trap door cần chương trình chủ, còn Zombie chạy độc lập.",
        "SAI: Nhận định (3) đảo ngược vị trí đặc trưng thi hành của Trap door và Zombie.",
        "ĐÚNG: Cả (1), (2) và (4) đều khớp chính xác sơ đồ phân loại hai trục của mã độc.",
        "SAI: Thiếu nhận định đúng (1) và chọn nhầm nhận định sai (3)."
      ]
    },
    {
      id: "c3_q45",
      level: "hard",
      tag: "Lý thuyết",
      question: "Khi phân tích cơ chế hoạt động của các dòng Virus máy tính kinh điển, nhận định nào sau đây là SAI?",
      options: [
        "Boot virus lây nhiễm vào mẫu tin khởi động 512 byte hoặc Master Boot Record (MBR) tại side 0, track 0, sector 0 của đĩa cứng",
        "Virus ký sinh sau khi thực thi đoạn mã phá hoại Vir-code sẽ giữ vĩnh viễn quyền CPU và không trả lại quyền cho ứng dụng chủ",
        "Virus đa phần (Multi-partite virus) tổ hợp đặc tính của virus ký sinh và boot virus, có thể lây cả tệp thực thi lẫn boot sector",
        "Vòng đời chuẩn của virus máy tính đi qua bốn pha: không hoạt động, lan truyền, kích hoạt khi gặp điều kiện và thực thi payload"
      ],
      correct: 1,
      explanation: "Virus ký sinh giành quyền CPU chạy Vir-code dựa trên Vir-data, sau đó trả lại quyền điều khiển cho ứng dụng chủ để ứng dụng chạy bình thường nhằm che mắt người dùng.",
      optionExplanations: [
        "SAI: Đây là mô tả đúng về vị trí lây nhiễm của Boot virus trên tổ chức đĩa.",
        "ĐÚNG: Nhận định này sai vì virus ký sinh trả lại quyền CPU cho ứng dụng chủ sau khi chạy mã độc.",
        "SAI: Đây là định nghĩa chính xác của virus đa phần (Multi-partite virus).",
        "SAI: Đây là đúng bốn pha hoạt động cơ bản của virus máy tính."
      ]
    },
    {
      id: "c3_q46",
      level: "hard",
      tag: "Lý thuyết",
      question: "Một mẫu virus sau khi xâm nhập đã bám trụ liên tục trong RAM để lây sang mọi tệp thực thi mới mở, đồng thời chặn lời gọi đọc hệ thống để trả về kích thước tệp gốc khi phần mềm diệt virus quét. Đây là sự kết hợp của cặp kỹ thuật nào?",
      options: [
        "Virus thường trú bộ nhớ kết hợp với kỹ thuật virus lén lút (Stealth)",
        "Virus đa hình (Polymorphic) kết hợp với kỹ thuật virus đa phần (Multi-partite)",
        "Virus ký sinh tệp tin kết hợp với kỹ thuật virus macro trong tài liệu văn phòng",
        "Virus khởi động (Boot sector) kết hợp với kỹ thuật cửa sập ứng dụng (Trap door)"
      ],
      correct: 0,
      explanation: "Virus thường trú bộ nhớ (Memory-resident) nằm lại trong RAM để lây liên tục, còn virus lén lút (Stealth) can thiệp lời gọi hệ thống để che giấu dấu vết thay đổi trước phần mềm diệt virus.",
      optionExplanations: [
        "ĐÚNG: Phản ánh chính xác hai cơ chế cư trú trong RAM và đánh lừa quá trình quét tệp.",
        "SAI: Đa hình biến đổi cấu trúc mã để né chữ ký, còn đa phần lây cả tệp và boot sector.",
        "SAI: Virus macro nhắm vào tệp dữ liệu văn phòng, không đặc trưng bởi kỹ thuật chặn lời gọi đọc.",
        "SAI: Boot virus nhắm vào MBR và Trap door là lối vào bí mật trong mã chương trình."
      ]
    },
    {
      id: "c3_q47",
      level: "hard",
      tag: "Thực tiễn",
      question: "Một nhân viên nhận email đáng ngờ có tệp đính kèm nhưng chưa hề nhấn mở tệp, song máy trạm vẫn bị kích hoạt mã độc ngay khi xem trước nội dung thư trên phần mềm đọc email cũ. Cơ chế kỹ thuật nào giải thích chính xác nhất hiện tượng này?",
      options: [
        "Boot virus đã tự động ghi đè lên mẫu tin khởi động 512 byte ngay khi máy chủ thư đồng bộ hộp thư đến",
        "Network service worm khai thác trực tiếp lỗ hổng dịch vụ DNS thông qua địa chỉ người gửi trong tiêu đề thư",
        "Virus ký sinh đã tự biên dịch mã nhị phân tệp .exe từ phần chữ ký văn bản thuần túy của bức thư điện tử",
        "Email virus kích hoạt ngay lúc xem thư do ứng dụng email đang bật tính năng thực thi kịch bản (script)"
      ],
      correct: 3,
      explanation: "Ngoài lây qua tệp đính kèm chứa macro (như Melissa), Email virus có thể kích hoạt ngay khi người dùng xem thư nếu phần mềm đọc email hỗ trợ và đang bật tính năng chạy kịch bản.",
      optionExplanations: [
        "SAI: Boot virus không thể tự ghi đè MBR chỉ thông qua thao tác xem trước nội dung email.",
        "SAI: Network service worm lây qua lỗ hổng dịch vụ mạng, không kích hoạt từ thao tác xem thư.",
        "SAI: Văn bản thuần túy không thể tự biên dịch thành tệp thực thi .exe nếu không có lỗi/script.",
        "ĐÚNG: Tính năng kịch bản (script) trong email client là nguyên nhân khiến email virus chạy ngay khi xem thư."
      ]
    },
    {
      id: "c3_q48",
      level: "hard",
      tag: "Lý thuyết",
      question: "Khi so sánh hai nhóm Sâu máy tính (Worm) phổ biến và đặc tính lây lan của chúng so với Virus, nhận định nào sau đây KHÔNG đúng?",
      options: [
        "Sâu máy tính thực thi độc lập không cần tệp chủ nên các trình quét virus ký sinh truyền thống gặp nhiều hạn chế khi xử lý",
        "Mass Mailing worm chủ yếu lây qua lỗ hổng dịch vụ mạng tầng giao vận mà không sử dụng thư điện tử hay tệp đính kèm",
        "Network service worm khai thác trực tiếp các lỗ hổng trên dịch vụ mạng đang lắng nghe để tự nhân bản sang máy đích",
        "Ngoài việc gây tắc nghẽn băng thông mạng, sâu máy tính còn có thể xóa tệp tin, mở cửa hậu hoặc thả thêm phần mềm gián điệp"
      ],
      correct: 1,
      explanation: "Mass Mailing worm phát tán hàng loạt thông qua email (thường lợi dụng sổ địa chỉ và tệp đính kèm/liên kết), trong khi khai thác lỗ hổng dịch vụ mạng là đặc trưng của Network service worm.",
      optionExplanations: [
        "SAI: Đây là nhận định đúng về tính độc lập của Worm và hạn chế của trình quét virus tệp truyền thống.",
        "ĐÚNG: Nhận định này sai vì đã đánh tráo bản chất giữa Mass Mailing worm và Network service worm.",
        "SAI: Đây là mô tả chính xác về cơ chế phát tán của Network service worm.",
        "SAI: Worm thực tế vừa gây hao tốn băng thông vừa thường mang payload phá hoại hoặc cài thêm mã độc."
      ]
    },
    {
      id: "c3_q49",
      level: "hard",
      tag: "Thực tiễn",
      question: "Phân tích máy trạm bị nhiễm Trojan cho thấy tiến trình độc hại không phá hủy tệp tin hay gửi lưu lượng làm nghẽn mạng, mà mở cổng trong dải 0–65535 để kẻ tấn công mượn địa chỉ IP máy nạn nhân làm trung gian tấn công hệ thống thứ ba. Đây là loại Trojan nào?",
      options: [
        "Trojan Proxy nhằm biến máy tính nạn nhân thành trạm trung gian che giấu nguồn tấn công",
        "Trojan truy cập từ xa nhằm chiếm toàn quyền điều khiển giao diện và tệp tin trên máy đích",
        "Trojan gửi dữ liệu nhằm thu thập thông tin đăng nhập, mật khẩu và tài khoản ngân hàng gửi về",
        "Trojan vô hiệu hóa phần mềm an ninh nhằm tắt tường lửa và trình diệt virus trên máy trạm"
      ],
      correct: 0,
      explanation: "Trong 7 loại Trojan chuẩn, Trojan Proxy biến máy nạn nhân thành máy chủ proxy trung gian để kẻ tấn công chuyển tiếp lưu lượng và ẩn danh khi xâm nhập mục tiêu khác.",
      optionExplanations: [
        "ĐÚNG: Khớp hoàn toàn với hành vi mở cổng và mượn IP nạn nhân làm cầu nối trung gian.",
        "SAI: Trojan truy cập từ xa (RAT) tập trung điều khiển trực tiếp máy nạn nhân chứ không chuyên chuyển tiếp ẩn danh.",
        "SAI: Trojan gửi dữ liệu (như Zeus, Clampi) chuyên đánh cắp thông tin nhạy cảm gửi ra ngoài.",
        "SAI: Trojan tắt phần mềm an ninh tập trung vô hiệu hóa AV/Firewall để mở đường cho mã độc khác."
      ]
    },
    {
      id: "c3_q50",
      level: "hard",
      tag: "Lý thuyết",
      question: "Xét các nhận định sau về cơ chế hoạt động và phòng chống Rootkit:\n(1) Mục đích cốt lõi của Rootkit là giành quyền kiểm soát mức cao nhất (root) và che giấu sự tồn tại của nó.\n(2) Rootkit có thể can thiệp sâu ở tầng nhân hệ điều hành (kernel) hoặc cài đặt dưới dạng trình điều khiển thiết bị (driver).\n(3) Rootkit kỹ thuật máy ảo hoạt động như lớp quản trị ảo hóa bên dưới và nạp toàn bộ hệ điều hành nạn nhân vào máy ảo.\n(4) Phần mềm diệt virus chạy bên trong hệ điều hành bị nhiễm luôn phát hiện triệt để được Rootkit kỹ thuật máy ảo.",
      options: [
        "(1), (2) và (4)",
        "(1), (3) và (4)",
        "(2), (3) và (4)",
        "(1), (2) và (3)"
      ],
      correct: 3,
      explanation: "Rootkit chiếm quyền mức cao nhất ở tầng kernel, driver hoặc hypervisor (máy ảo). Khi OS bị nạp vào máy ảo do Rootkit kiểm soát, AV chạy bên trong OS đó không nhìn thấy lớp bên dưới.",
      optionExplanations: [
        "SAI: Nhận định (4) sai vì AV chạy trong OS bị Rootkit máy ảo bao bọc sẽ bị mù trước lớp quản trị bên dưới.",
        "SAI: Thiếu nhận định đúng (2) và bao gồm nhận định sai (4).",
        "SAI: Thiếu nhận định đúng (1) và bao gồm nhận định sai (4).",
        "ĐÚNG: Cả ba nhận định (1), (2) và (3) đều mô tả chuẩn xác bản chất và các tầng triển khai của Rootkit."
      ]
    },
    {
      id: "c3_q51",
      level: "hard",
      tag: "Thực tiễn",
      question: "Đội ứng phó nghi ngờ mã độc đã nạp một trình điều khiển thiết bị (driver) không tin cậy, sửa đổi khóa Registry và thiết lập mục tự chạy khi khởi động Windows. Bộ công cụ nào trong 11 phương pháp nhận biết khớp chính xác nhất với ba dấu hiệu trên?",
      options: [
        "TCPView để rà soát driver, currport để kiểm tra khóa Registry và Capsa để quét mục tự khởi động",
        "WinMD5 để rà soát driver, Tripwire để kiểm tra khóa Registry và Sigverif để quét mục tự khởi động",
        "Driverview để rà soát driver, regshot để so sánh thay đổi Registry và Autorun để quét mục tự khởi động",
        "SrvMan để rà soát driver, netstat để so sánh thay đổi Registry và Task Manager để quét mục tự khởi động"
      ],
      correct: 2,
      explanation: "Trong 11 phương pháp nhận biết mã độc: Driverview/Driverscanner kiểm tra driver, regshot so sánh ảnh chụp Registry, và Autorun/Starter rà soát chương trình tự khởi động.",
      optionExplanations: [
        "SAI: TCPView/currport dùng để quét cổng mở, còn Capsa dùng phân tích lưu lượng mạng.",
        "SAI: WinMD5, Tripwire và Sigverif đều là nhóm công cụ kiểm tra tính toàn vẹn tệp tin, thư mục.",
        "ĐÚNG: Ánh xạ chính xác từng công cụ với ba hạng mục driver, Registry và chương trình khởi động.",
        "SAI: SrvMan kiểm tra dịch vụ hệ thống, netstat xem cổng mạng và Task Manager xem tiến trình."
      ]
    },
    {
      id: "c3_q52",
      level: "hard",
      tag: "Lý thuyết",
      question: "Trong danh mục 11 phương pháp và công cụ nhận biết hệ thống bị nhiễm mã độc, ghép cặp nào sau đây là SAI giữa công cụ và mục đích kiểm tra?",
      options: [
        "SrvMan và Process Hacker — giám sát các dịch vụ hệ thống đáng ngờ hoặc giả danh dịch vụ chuẩn của Windows",
        "Tripwire, Sigverif và WinMD5 — kiểm tra tính toàn vẹn và phát hiện sửa đổi trái phép ở tệp tin, thư mục",
        "Capsa NetworkAnalyzer — chụp và so sánh các thay đổi bất thường trong hệ thống khóa của Windows Registry",
        "netstat, currport và TCPView — rà soát các cổng mạng đang mở và kết nối bất thường do Trojan thiết lập"
      ],
      correct: 2,
      explanation: "Capsa NetworkAnalyzer là công cụ theo dõi, phân tích hoạt động và lưu lượng mạng đáng ngờ; công cụ dùng để so sánh thay đổi Registry là regshot.",
      optionExplanations: [
        "SAI: Đây là ghép cặp đúng cho phương pháp giám sát dịch vụ hệ thống đáng ngờ.",
        "SAI: Đây là ghép cặp đúng cho phương pháp kiểm tra tính toàn vẹn tệp và thư mục.",
        "ĐÚNG: Ghép cặp này sai vì Capsa dùng phân tích lưu lượng mạng, không phải quét Registry.",
        "SAI: Đây là ghép cặp đúng cho phương pháp quét cổng mở đáng ngờ trên máy trạm."
      ]
    },
    {
      id: "c3_q53",
      level: "hard",
      tag: "Thực tiễn",
      question: "Mạng nội bộ doanh nghiệp đột ngột phát sinh lưu lượng khổng lồ nghi do Network service worm lây lan kèm các truy vấn bất thường vào máy chủ DNS, trong khi phần mềm diệt virus chưa cập nhật chữ ký mới. Lớp phòng vệ nào giữ vai trò trực tiếp nhất để chặn tình huống này?",
      options: [
        "Hệ thống ngăn chặn xâm nhập (IPS) phân tích giao thức, bảo vệ dịch vụ ngoài tầm AV như DNS và chặn lưu lượng lớn",
        "Phần mềm diệt virus (AV) trên máy trạm thực hiện quét chữ ký tĩnh đối với các tệp tin thực thi đang lưu trên ổ đĩa cứng",
        "Cấu hình ứng dụng trình duyệt web tăng cường bộ lọc nội dung, hạn chế cookie bên thứ ba và chặn cửa sổ quảng cáo pop-up",
        "Công cụ kiểm tra tính toàn vẹn tệp tin (Tripwire/WinMD5) chạy định kỳ trên các thư mục văn bản dùng chung của phòng ban"
      ],
      correct: 0,
      explanation: "IPS bổ sung cho AV nhờ phân tích mạng và giao thức để chặn mối đe dọa chưa biết chữ ký, bảo vệ thành phần ngoài phạm vi AV (như DNS) và ngăn lưu lượng lớn từ worm.",
      optionExplanations: [
        "ĐÚNG: Phản ánh chính xác thế mạnh của IPS trong trụ cột Loại bỏ các nguy cơ.",
        "SAI: Quét chữ ký tĩnh của AV không phát hiện được biến thể mới chưa có mẫu và không trực tiếp lọc lưu lượng DNS.",
        "SAI: Cấu hình trình duyệt web không chặn được sâu dịch vụ mạng ở tầng giao vận và dịch vụ DNS.",
        "SAI: Kiểm tra toàn vẹn tệp chỉ phát hiện tệp đã bị thay đổi chứ không ngăn chặn lưu lượng mạng đang bùng phát."
      ]
    },
    {
      id: "c3_q54",
      level: "hard",
      tag: "Lý thuyết",
      question: "Trong giải pháp tổng thể phòng chống mã độc, nhận định nào phân biệt ĐÚNG vai trò của Bộ định tuyến (Router), Tường lửa trên host (Host Firewall) và Cấp quyền tối thiểu (Least Privilege)?",
      options: [
        "Router kiểm tra chữ ký tệp đính kèm email; Host Firewall vá lỗ hổng hệ điều hành; Least Privilege lọc lưu lượng truy vấn máy chủ DNS",
        "Router đứng trước tường lửa lọc worm dịch vụ mạng; Host Firewall chặn gửi email hàng loạt; Least Privilege ngăn mã độc chiếm quyền quản trị",
        "Router lưu trữ bản sao lưu ngoại tuyến chống Ransomware; Host Firewall thay thế phần mềm diệt virus; Least Privilege tự động cập nhật bản vá ứng dụng",
        "Router thực thi chính sách quét USB đầu cuối; Host Firewall so sánh thay đổi khóa Registry; Least Privilege chặn lưu lượng DDoS từ Botnet bên ngoài"
      ],
      correct: 1,
      explanation: "Router lọc sơ bộ trước tường lửa để chặn worm qua dịch vụ mạng; Host Firewall kiểm soát kết nối ra từ máy trạm (như ngăn mass mailing); Least Privilege giới hạn quyền hạn để mã độc không thể cài đặt sâu.",
      optionExplanations: [
        "SAI: Gán sai chức năng quét email, vá lỗi HĐH và lọc DNS cho ba lớp kiểm soát trên.",
        "ĐÚNG: Xác định chuẩn vị trí và chức năng bổ trợ của Router, Host Firewall và Least Privilege.",
        "SAI: Ba lớp kiểm soát này không đảm nhận vai trò sao lưu ngoại tuyến hay tự động cập nhật bản vá.",
        "SAI: Quét USB, so sánh Registry và chặn DDoS biên không phải chức năng tương ứng của ba thành phần này."
      ]
    },
    {
      id: "c3_q55",
      level: "hard",
      tag: "Thực tiễn",
      question: "Tại một chi nhánh, chỉ 1 máy trạm hiện cảnh báo AV về sâu mạng, nhưng nhiều nhân viên báo mạng chậm và IDS ghi nhận lưu lượng quét cổng tăng đột biến từ 5 địa chỉ IP nội bộ khác. Nguyên tắc xử lý đúng nhất trong pha Phát hiện và Phân tích là gì?",
      options: [
        "Tập trung cô lập và quét lại riêng máy trạm có cảnh báo AV nhằm hạn chế ảnh hưởng đến công việc của 5 máy trạm còn lại",
        "Tạm tắt các quy tắc phát hiện của IDS để giải phóng tài nguyên xử lý mạng trước khi kiểm tra nhật ký trên từng máy trạm",
        "Chuyển ngay sang pha Khôi phục để khởi động lại bộ định tuyến chi nhánh rồi chờ bản cập nhật chữ ký mới từ hãng diệt virus",
        "Tương quan dữ liệu từ báo cáo người dùng, nhân viên IT và các công cụ AV/IDS để xác định đầy đủ phạm vi hệ thống đã lây nhiễm"
      ],
      correct: 3,
      explanation: "Pha Phát hiện và Phân tích yêu cầu tương quan thông tin đa nguồn (người dùng, IT, AV, IDS/IPS) để nhận diện toàn bộ phạm vi sự cố, tránh bỏ sót máy đã nhiễm nhưng chưa kích hoạt cảnh báo AV.",
      optionExplanations: [
        "SAI: Bỏ qua 5 địa chỉ IP đang quét cổng bất thường sẽ khiến sâu mạng tiếp tục lây lan trong chi nhánh.",
        "SAI: Tắt IDS làm mất khả năng giám sát diễn biến tấn công và phạm vi phát tán của sâu.",
        "SAI: Không thể nhảy cóc sang pha Khôi phục khi chưa phân tích, ngăn chặn và loại bỏ mã độc.",
        "ĐÚNG: Tương quan đa nguồn là nguyên tắc cốt lõi giúp xác định chính xác phạm vi lây lan thực tế."
      ]
    },
    {
      id: "c3_q56",
      level: "hard",
      tag: "Thực tiễn",
      question: "Trong pha Ngăn chặn (Containment) trước một sự cố mã độc lan nhanh mà phần mềm diệt virus hiện tại chưa có chữ ký nhận diện, hành động nào sau đây KHÔNG phù hợp với nguyên tắc ứng phó?",
      options: [
        "Ngắt khẩn cấp mọi dịch vụ mạng cốt lõi của tổ chức mà không cần đánh giá trước tác động vận hành hay thông báo phối hợp",
        "Sử dụng chủ động các công cụ bảo mật thay thế như bộ lọc email, quy tắc IPS và tường lửa để chặn kênh phát tán của mã độc",
        "Hướng dẫn người dùng thực hiện các thao tác hạn chế lây lan tạm thời song song với việc cô lập phân đoạn mạng bị ảnh hưởng",
        "Đánh giá hậu quả đối với hệ thống trước khi quyết định vô hiệu hóa tạm thời dịch vụ mạng đang bị sâu lợi dụng để lan truyền"
      ],
      correct: 0,
      explanation: "Trong Containment, việc vô hiệu hóa dịch vụ hoặc kết nối phải đi kèm đánh giá rõ hậu quả đối với hoạt động hệ thống để tránh gây thiệt hại vận hành lớn hơn cần thiết.",
      optionExplanations: [
        "ĐÚNG: Hành động này sai nguyên tắc vì đóng dịch vụ cốt lõi thiếu đánh giá tác động có thể gây gián đoạn nghiêm trọng.",
        "SAI: Đây là biện pháp đúng khi AV chưa nhận diện được biến thể mã độc mới.",
        "SAI: Kết hợp sự tham gia của người dùng và vô hiệu hóa kết nối cục bộ là biện pháp chuẩn của Containment.",
        "SAI: Đánh giá hậu quả trước khi khóa dịch vụ là yêu cầu bắt buộc được nhấn mạnh trong tài liệu."
      ]
    },
    {
      id: "c3_q57",
      level: "hard",
      tag: "Kinh tế - Xã hội",
      question: "Khi một doanh nghiệp bị Ransomware mã hóa dữ liệu và nhận yêu cầu thanh toán tiền chuộc bằng tiền mã hóa, nhận định nào phân tích ĐÚNG nhất rủi ro kinh tế và kỹ thuật của việc trả tiền chuộc?",
      options: [
        "Trả tiền chuộc bảo đảm khôi phục tức thời toàn bộ hệ thống sạch mã độc và giúp doanh nghiệp không cần đầu tư sao lưu ngoại tuyến",
        "Trả tiền chuộc buộc kẻ tấn công tự động gỡ bỏ các cửa hậu đã cài đặt và vá lại lỗ hổng xâm nhập ban đầu trên máy chủ doanh nghiệp",
        "Trả tiền chuộc không bảo đảm nhận được khóa giải mã hiệu quả, tiếp tay tài chính cho tội phạm và tăng nguy cơ bị tống tiền lặp lại",
        "Trả tiền chuộc luôn có tổng chi phí thấp hơn mọi giải pháp phòng ngừa và được các cơ quan an ninh khuyến nghị ưu tiên thực hiện trước"
      ],
      correct: 2,
      explanation: "Trả tiền chuộc không đảm bảo lấy lại được dữ liệu (nhiều biến thể không giải mã được hoặc lỗi khóa), không khắc phục lỗ hổng ban đầu, đồng thời tài trợ cho tội phạm và khiến nạn nhân bị nhắm lại.",
      optionExplanations: [
        "SAI: Ngay cả khi có khóa giải mã, hệ thống vẫn không tự sạch mã độc và sao lưu ngoại tuyến vẫn là biện pháp cốt lõi.",
        "SAI: Tội phạm mạng không vá lỗ hổng hay gỡ Backdoor cho nạn nhân sau khi nhận tiền.",
        "ĐÚNG: Nêu đầy đủ rủi ro kỹ thuật (không chắc giải mã thành công) và hệ lụy kinh tế – an ninh khi trả tiền chuộc.",
        "SAI: Các chuyên gia và cơ quan chức năng đều khuyến cáo không nên vội trả tiền chuộc."
      ]
    },
    {
      id: "c3_q58",
      level: "hard",
      tag: "Kinh tế - Xã hội",
      question: "Vì sao mô hình kinh tế Ransomware-as-a-Service (RaaS) kết hợp mạng lưới Botnet lại làm gia tăng mạnh cả tần suất sự cố lẫn thiệt hại gián tiếp đối với doanh nghiệp?",
      options: [
        "RaaS chỉ cho phép các chuyên gia mật mã cao cấp mua mã nguồn nên làm giảm số lượng vụ việc nhưng tăng thời gian mỗi cuộc tấn công",
        "RaaS hạ thấp rào cản kỹ thuật nhờ phân công ăn chia tiền chuộc, còn Botnet gây nghẽn băng thông và khiến IP vào danh sách đen",
        "RaaS giúp các doanh nghiệp nhỏ thuê dịch vụ sao lưu đám mây chi phí thấp, còn Botnet hỗ trợ kiểm thử tải hợp pháp cho máy chủ thư điện tử",
        "RaaS tự động thương lượng bồi thường với hãng bảo hiểm rủi ro mạng, còn Botnet chỉ tác động đến máy tính cá nhân không kết nối mạng nội bộ"
      ],
      correct: 1,
      explanation: "RaaS thương mại hóa mã độc theo mô hình chia sẻ lợi nhuận khiến nhiều đối tượng ít kỹ năng vẫn tấn công được; Botnet vừa tiêu hao băng thông cho DDoS/Spam vừa khiến IP doanh nghiệp bị blacklist, gián đoạn giao dịch.",
      optionExplanations: [
        "SAI: RaaS làm hạ thấp rào cản kỹ thuật và khiến số lượng kẻ tấn công lẫn vụ việc bùng nổ.",
        "ĐÚNG: Phản ánh chính xác động lực kinh tế của RaaS và tổn thất băng thông, blacklist IP từ Botnet.",
        "SAI: Cả RaaS và Botnet đều là mô hình tội phạm mạng bất hợp pháp gây hại cho tổ chức.",
        "SAI: RaaS không liên quan đến thương lượng bảo hiểm hợp pháp, và Botnet ảnh hưởng nặng tới doanh nghiệp."
      ]
    },

    // ==================== MỨC 4: VẬN DỤNG CAO (7 CÂU: c3_q59 - c3_q65) ====================
    {
      id: "c3_q59",
      level: "expert",
      tag: "Lý thuyết",
      question: "Một mẫu mã độc tự khai thác lỗ hổng dịch vụ mạng để lây lan độc lập không cần tệp chủ; sau khi xâm nhập, nó mở một cổng TCP bí mật vượt qua xác thực và chờ lệnh từ máy chủ điều khiển để đồng loạt tấn công DDoS. Chuỗi phân loại nào mô tả chính xác nhất mã độc đa thành phần này?",
      options: [
        "Khởi đầu bằng Virus ký sinh tệp thực thi, tiếp theo kích hoạt Macro virus văn phòng và cuối cùng chuyển thành Adware",
        "Khởi đầu bằng Mass Mailing worm qua thư điện tử, tiếp theo ghi đè Boot virus vào MBR và cuối cùng chạy Logic Bomb",
        "Khởi đầu bằng Trap door ứng dụng web, tiếp theo cài đặt Spyware quảng cáo và cuối cùng hiện Ransomware giả mạo",
        "Khởi đầu bằng Network service worm, tiếp theo cài Backdoor/Trojan mở cổng và cuối cùng biến máy thành Zombie trong Botnet"
      ],
      correct: 3,
      explanation: "Tự nhân bản độc lập qua lỗ hổng dịch vụ là Network service worm; mở cổng vượt xác thực là Backdoor/Trojan; nhận lệnh tham gia DDoS là Bot biến máy thành Zombie trong mạng Botnet.",
      optionExplanations: [
        "SAI: Virus ký sinh cần tệp chủ và Adware chỉ hiển thị quảng cáo, không khớp chuỗi hành vi trên.",
        "SAI: Không có yếu tố phát tán qua email, lây nhiễm MBR 512 byte hay bom hẹn giờ theo điều kiện.",
        "SAI: Không khớp với cơ chế tự lây qua dịch vụ mạng và huy động tấn công DDoS phân tán.",
        "ĐÚNG: Nhận diện chính xác cả ba lớp mã độc kết hợp trong chuỗi tấn công hiện đại."
      ]
    },
    {
      id: "c3_q60",
      level: "expert",
      tag: "Lý thuyết",
      question: "Một máy chủ nghi bị nhiễm Rootkit kỹ thuật máy ảo (nạp toàn bộ hệ điều hành nạn nhân vào bên trong máy ảo). Quản trị viên chạy phần mềm diệt virus cập nhật mới nhất ngay trên chính hệ điều hành đó và nhận báo cáo '0 mối đe dọa'. Kết luận chuyên môn nào chính xác nhất?",
      options: [
        "Chưa thể kết luận máy sạch vì Rootkit lớp máy ảo kiểm soát tầm nhìn của HĐH, cần kiểm tra ngoại tuyến từ môi trường tin cậy",
        "Có thể khẳng định máy hoàn toàn sạch vì phần mềm diệt virus đã cập nhật cơ sở dữ liệu mới nhất và quét ở quyền quản trị cao nhất",
        "Khởi động lại tường lửa trên máy chủ và chạy lệnh netstat trong chính hệ điều hành là đủ phát hiện chính xác lớp quản trị máy ảo",
        "Báo cáo này chứng tỏ máy chủ chỉ bị nhiễm Adware trên trình duyệt web nên không tạo ra thay đổi nào ở tầng nhân hệ điều hành"
      ],
      correct: 0,
      explanation: "Rootkit cấp máy ảo nằm dưới hệ điều hành nạn nhân nên có thể thao túng toàn bộ thông tin mà hệ điều hành và AV chạy bên trong nó nhìn thấy; cần kiểm tra từ môi trường sạch bên ngoài/ngoại tuyến.",
      optionExplanations: [
        "ĐÚNG: Chỉ rõ giới hạn tầm nhìn của công cụ quét chạy trong chính OS đã bị lớp ảo hóa độc hại bao bọc.",
        "SAI: Ngay cả quyền quản trị bên trong OS bị ảo hóa vẫn nằm dưới sự kiểm soát của lớp hypervisor độc hại.",
        "SAI: Các công cụ như netstat chạy trong OS bị kiểm soát cũng có thể bị Rootkit che giấu kết quả.",
        "SAI: Không thể suy luận ngược thành Adware khi công cụ quét nội bộ vốn không đáng tin trước Rootkit máy ảo."
      ]
    },
    {
      id: "c3_q61",
      level: "expert",
      tag: "Thực tiễn",
      question: "Trong quy trình 6 pha xử lý sự cố mã độc quy mô lớn, nhận định nào sau đây là SAI khi chuyển tiếp giữa pha Loại bỏ (Eradication), Khôi phục (Recovery) và Hoạt động sau sự cố (Post-Incident)?",
      options: [
        "Pha Loại bỏ trên quy mô lớn có thể kéo dài nhiều tuần, đòi hỏi phối hợp nhiều biện pháp làm sạch và cấu hình lại hệ điều hành, ứng dụng",
        "Cần gỡ bỏ toàn bộ biện pháp ngăn chặn mạng tạm thời trước khi hoàn tất loại bỏ mã độc để dịch vụ kinh doanh sớm hoạt động lại",
        "Pha Khôi phục gồm khôi phục chức năng, dữ liệu từ nguồn sạch và chỉ dỡ bỏ các biện pháp ngăn chặn tạm thời vào thời điểm an toàn",
        "Pha Hoạt động sau sự cố chuyển hóa bài học kinh nghiệm thành cải tiến chính sách, cấu hình và năng lực phát hiện cho pha Chuẩn bị"
      ],
      correct: 1,
      explanation: "Nếu dỡ bỏ các biện pháp ngăn chặn tạm thời trước khi loại bỏ triệt để mã độc và dựng lại hệ thống sạch, mã độc còn sót lại sẽ nhanh chóng lây lan và gây tái nhiễm diện rộng.",
      optionExplanations: [
        "SAI: Đây là đặc điểm thực tế đúng của pha Loại bỏ trong sự cố quy mô lớn.",
        "ĐÚNG: Nhận định này sai nghiêm trọng vì gỡ ngăn chặn quá sớm sẽ dẫn tới bùng phát tái nhiễm.",
        "SAI: Đây là đúng hai khía cạnh cốt lõi của pha Khôi phục (Recovery).",
        "SAI: Đây là bản chất vòng lặp cải tiến liên tục từ Hoạt động sau sự cố quay về Chuẩn bị."
      ]
    },
    {
      id: "c3_q62",
      level: "expert",
      tag: "Thực tiễn",
      question: "Một tập đoàn hạ tầng trọng yếu phát hiện đồng thời dấu hiệu Backdoor duy trì truy cập, Logic Bomb xóa nhật ký và Ransomware bắt đầu mã hóa máy chủ chi nhánh. Trình tự hành động nào vừa đúng vòng đời 6 pha vừa giảm thiểu nguy cơ tái nhiễm cao nhất?",
      options: [
        "Gỡ quy tắc tường lửa tránh nghẽn giao dịch → trả tiền chuộc lấy khóa → giữ nguyên HĐH cũ → xóa nhật ký hệ thống → cập nhật phần mềm diệt virus",
        "Ngắt điện trung tâm dữ liệu lập tức → xóa toàn bộ bản sao lưu ngoại tuyến → chạy công cụ diệt virus → mở lại mạng trước khi phân tích nhật ký",
        "Kích hoạt điều phối → tương quan AV/IDS → khoanh vùng có đánh giá tác động → dựng lại sạch → khôi phục rồi gỡ cô lập → cải tiến chính sách",
        "Chờ hãng bảo mật phát hành bản vá mới → quét virus trên máy chủ chi nhánh → bỏ qua rà soát Backdoor mạng lõi → đóng sự cố ngay sau khi mở dịch vụ"
      ],
      correct: 2,
      explanation: "Ứng phó sự cố phức hợp đòi hỏi tuân thủ đủ 6 pha: điều phối (Chuẩn bị), tương quan xác định phạm vi (Phát hiện), khoanh vùng có kiểm soát (Ngăn chặn), dựng lại sạch diệt tận gốc Backdoor/Logic Bomb (Loại bỏ), khôi phục trước khi gỡ cô lập (Khôi phục) và cải tiến (Sau sự cố).",
      optionExplanations: [
        "SAI: Trả tiền chuộc và giữ nguyên HĐH nhiễm sẽ để lại Backdoor/Logic Bomb cho đợt tấn công tiếp theo.",
        "SAI: Xóa bản sao lưu và mở lại mạng khi chưa phân tích sẽ làm mất dữ liệu và gây lây lan tiếp.",
        "ĐÚNG: Vận dụng đầy đủ và đúng trình tự cả 6 pha xử lý sự cố cho kịch bản đa mã độc phức tạp.",
        "SAI: Bỏ qua rà soát mạng lõi và không cải tiến sau sự cố sẽ khiến hệ thống nhanh chóng bị xâm nhập lại."
      ]
    },
    {
      id: "c3_q63",
      level: "expert",
      tag: "Kinh tế - Xã hội",
      question: "Dưới góc độ quản trị rủi ro kinh tế trước mối đe dọa Ransomware và sự cố hạ tầng thiết yếu, nhận định nào đánh giá ĐÚNG nhất về vai trò của Bảo hiểm rủi ro mạng (Cyber Insurance)?",
      options: [
        "Cho phép doanh nghiệp cắt giảm hoàn toàn ngân sách quản lý bản vá, sao lưu ngoại tuyến và đào tạo nhận thức người dùng định kỳ",
        "Bảo đảm hệ thống miễn nhiễm kỹ thuật trước biến thể Ransomware mới và khôi phục trọn vẹn uy tín thương hiệu bị suy giảm sau sự cố",
        "Chỉ áp dụng bồi thường cho lỗi hỏng hóc phần cứng vật lý và chỉ chi trả khi doanh nghiệp đồng ý trả tiền chuộc cho kẻ tấn công",
        "Là công cụ chuyển giao một phần tổn thất tài chính nhưng chỉ hiệu quả khi song hành với các kiểm soát an ninh nền tảng của tổ chức"
      ],
      correct: 3,
      explanation: "Cyber Insurance giúp san sẻ chi phí ứng phó và gián đoạn kinh doanh, nhưng không thay thế năng lực phòng thủ kỹ thuật; các hãng bảo hiểm cũng yêu cầu doanh nghiệp duy trì kiểm soát cơ bản (bản vá, phân quyền, sao lưu).",
      optionExplanations: [
        "SAI: Bỏ phòng thủ nền tảng vừa tăng rủi ro sụp đổ vừa có thể khiến doanh nghiệp bị từ chối bồi thường.",
        "SAI: Bảo hiểm không có khả năng ngăn chặn kỹ thuật và không bù đắp hết tổn thất uy tín dài hạn.",
        "SAI: Bảo hiểm rủi ro mạng thiết kế cho sự cố an ninh mạng và không yêu cầu mặc định phải trả tiền chuộc.",
        "ĐÚNG: Xác định đúng vai trò chuyển giao rủi ro tài chính và điều kiện song hành với 4 trụ cột phòng chống."
      ]
    },
    {
      id: "c3_q64",
      level: "expert",
      tag: "Thực tiễn",
      question: "Một tổ chức đã triển khai tường lửa biên, IPS và phần mềm diệt virus cập nhật, nhưng vẫn bị chiếm tài khoản và phát tán mã độc do nhân viên làm theo tin nhắn lừa đảo dán mã vào Console trình duyệt hoặc bật macro tệp `.xls` giả danh. Nguyên nhân gốc rễ nào chính xác nhất?",
      options: [
        "Tường lửa biên và hệ thống IPS tự động tắt toàn bộ quy tắc lọc lưu lượng mỗi khi nhân viên mở trình duyệt web hoặc ứng dụng Excel",
        "Kẻ tấn công thao túng tâm lý khiến người dùng tự thực thi mã trong phiên hợp lệ, cho thấy lỗ hổng về đào tạo nhận thức và cấu hình ứng dụng",
        "Phần mềm diệt virus trên máy trạm chỉ có chức năng quét Boot virus trong vùng MBR 512 byte mà không kiểm tra tệp tài liệu tải từ email",
        "Bộ định tuyến nội bộ đã tự động nâng đặc quyền quản trị cao nhất (root) cho mọi tài khoản văn phòng khi người dùng truy cập mạng xã hội"
      ],
      correct: 1,
      explanation: "Như các cảnh báo thực tiễn của VNCERT, tấn công thao túng tâm lý lợi dụng chính hành động tự nguyện của người dùng trong phiên hợp lệ để lách qua nhiều lớp kỹ thuật; cần kết hợp đào tạo nhận thức và khóa cấu hình ứng dụng.",
      optionExplanations: [
        "SAI: Tường lửa và IPS không tự vô hiệu hóa khi mở trình duyệt web hay Excel.",
        "ĐÚNG: Chỉ rõ vai trò không thể thay thế của trụ cột Nhận thức người dùng và Cấu hình ứng dụng an toàn.",
        "SAI: Phần mềm diệt virus hiện đại quét cả tệp thực thi, tài liệu macro lẫn tiến trình bộ nhớ.",
        "SAI: Bộ định tuyến mạng không có cơ chế tự cấp quyền quản trị hệ điều hành cho máy trạm."
      ]
    },
    {
      id: "c3_q65",
      level: "expert",
      tag: "Thực tiễn",
      question: "Xét các nhận định tổng hợp sau về 4 trụ cột phòng chống và 6 pha xử lý sự cố phần mềm mã độc:\n(1) Trong pha Chuẩn bị, tổ chức cần thiết lập điểm liên lạc để xác minh tính hợp pháp của các cảnh báo và thông báo sự cố.\n(2) Quản lý bản vá và Cấp quyền tối thiểu thuộc trụ cột 'Loại bỏ điểm yếu', còn AV, IPS, Firewall và Router thuộc trụ cột 'Loại bỏ các nguy cơ'.\n(3) Mũi tên từ 'Hoạt động sau sự cố' quay về 'Chuẩn bị' thể hiện việc cập nhật chính sách, cấu hình và năng lực phát hiện cho sự cố tương lai.\n(4) Khi máy tính hiện cửa sổ đòi tiền chuộc giả mạo (chưa mã hóa dữ liệu thật), cách duy nhất để xử lý là trả tiền chuộc rồi thay ổ đĩa mới.",
      options: [
        "(1), (2) và (3)",
        "(1), (2) và (4)",
        "(1), (3) và (4)",
        "(2), (3) và (4)"
      ],
      correct: 0,
      explanation: "Cả (1), (2) và (3) đều đúng với kiến trúc 4 trụ cột và vòng đời 6 pha. Với ransomware giả mạo chưa mã hóa dữ liệu thật, có thể cô lập và gỡ bỏ hoàn toàn mà không cần trả tiền chuộc hay thay ổ đĩa.",
      optionExplanations: [
        "ĐÚNG: Tổng hợp chính xác ba nhận định đúng về pha Chuẩn bị, phân nhóm 4 trụ cột và vòng lặp cải tiến.",
        "SAI: Nhận định (4) sai vì ransomware giả mạo có thể gỡ bỏ theo quy trình mà không cần trả tiền chuộc.",
        "SAI: Thiếu nhận định đúng (2) và chọn nhầm nhận định sai (4).",
        "SAI: Thiếu nhận định đúng (1) và chọn nhầm nhận định sai (4)."
      ]
    }
  ]
});
