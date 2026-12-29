window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  id: 4,
  code: "Chương 4",
  title: "Kỹ nghệ xã hội (Social Engineering)",
  subtitle: "Tâm lý con người, Human/Computer-based, Insider, Đánh cắp danh tính & Phòng chống",
  sourceFile: "bai_3._social_engineering.pdf",
  icon: "🎭",
  questions: [
    // ==================== MỨC 1: DỄ (20 CÂU: c4_q01 - c4_q20) ====================
    {
      id: "c4_q01",
      level: "easy",
      tag: "Khái niệm cơ bản",
      question: "Theo tài liệu môn học, Kỹ nghệ xã hội (Social Engineering) được định nghĩa chính xác nhất là gì?",
      options: [
        "Nghệ thuật thuyết phục, thao túng con người nhằm khiến họ tiết lộ thông tin bí mật hoặc cấp quyền truy cập",
        "Kỹ thuật rà quét lỗ hổng phần mềm trên máy chủ bằng các công cụ tự động hóa mạng",
        "Phương pháp mã hóa dữ liệu nhạy cảm bằng thuật toán khóa công khai để chống nghe lén",
        "Quy trình thiết kế kiến trúc tường lửa nhiều lớp nhằm ngăn chặn lưu lượng truy cập trái phép"
      ],
      correct: 0,
      explanation: "Social Engineering tập trung khai thác yếu tố tâm lý và sự bất cẩn của con người thay vì lỗ hổng kỹ thuật thuần túy.",
      optionExplanations: [
        "ĐÚNG: Social Engineering là nghệ thuật thuyết phục con người tiết lộ thông tin bí mật, chi tiết ủy quyền hoặc chi tiết truy cập.",
        "SAI: Đây là hoạt động quét lỗ hổng kỹ thuật (vulnerability scanning), không phải khai thác tâm lý con người.",
        "SAI: Đây là biện pháp mật mã học nhằm bảo mật dữ liệu trên đường truyền.",
        "SAI: Đây là hoạt động phòng thủ hạ tầng mạng, không phải khái niệm Social Engineering."
      ]
    },
    {
      id: "c4_q02",
      level: "easy",
      tag: "Khái niệm cơ bản",
      question: "Trong chuỗi bảo mật của một tổ chức, yếu tố nào thường được coi là 'liên kết yếu nhất' đối với tấn công Social Engineering?",
      options: [
        "Hệ thống tường lửa biên và thiết bị định tuyến lõi",
        "Yếu tố con người do dễ bị tác động bởi niềm tin và sự bất cẩn",
        "Các phần mềm diệt virus cài đặt trên máy trạm đầu cuối",
        "Hệ thống sao lưu dữ liệu định kỳ đặt tại trung tâm dữ liệu"
      ],
      correct: 1,
      explanation: "Dù chính sách và công nghệ bảo mật mạnh đến đâu, con người vẫn là điểm nhạy cảm nhất và 'không có bản vá lỗi cho sự bất cẩn'.",
      optionExplanations: [
        "SAI: Tường lửa có thể cấu hình và cập nhật bản vá, không phải điểm yếu cốt lõi mà SE nhắm tới.",
        "ĐÚNG: Con người dễ tin tưởng, thiếu cảnh giác hoặc bất cẩn nên luôn là mắt xích nhạy cảm nhất trước SE.",
        "SAI: Phần mềm diệt virus là lớp phòng thủ kỹ thuật, không thể ngăn người dùng tự nguyện cung cấp mật khẩu.",
        "SAI: Hệ thống sao lưu phục vụ khôi phục dữ liệu, không phải yếu tố tâm lý bị SE khai thác trực tiếp."
      ]
    },
    {
      id: "c4_q03",
      level: "easy",
      tag: "Tâm lý & Dấu hiệu",
      question: "Yếu tố tâm lý nào được xem là nền tảng cơ bản nhất của các cuộc tấn công Social Engineering?",
      options: [
        "Sự hoài nghi tuyệt đối của nhân viên với mọi yêu cầu nội bộ",
        "Sự thành thạo các ngôn ngữ lập trình và quản trị hệ thống",
        "Sự tin tưởng tự nhiên của con người trong giao tiếp và công việc",
        "Khả năng ghi nhớ mật khẩu phức tạp của người dùng đầu cuối"
      ],
      correct: 2,
      explanation: "Kẻ tấn công SE khai thác lòng tin, sự sẵn sàng giúp đỡ và thiếu hiểu biết về rủi ro an ninh của nạn nhân.",
      optionExplanations: [
        "SAI: Sự hoài nghi và kiểm chứng giúp phòng chống SE chứ không phải nền tảng giúp SE thành công.",
        "SAI: Trình độ lập trình không phải là nền tảng tâm lý của tấn công Social Engineering.",
        "ĐÚNG: Sự tin tưởng là nền tảng cơ bản để kẻ tấn công thuyết phục nạn nhân hợp tác và chia sẻ thông tin.",
        "SAI: Việc ghi nhớ mật khẩu liên quan đến thói quen quản lý xác thực, không phải nền tảng tâm lý của SE."
      ]
    },
    {
      id: "c4_q04",
      level: "easy",
      tag: "Tâm lý & Dấu hiệu",
      question: "Trong các yếu tố sau, đâu KHÔNG phải là nguyên nhân khiến doanh nghiệp dễ bị tổn thương trước Social Engineering?",
      options: [
        "Thiếu các chương trình đào tạo nhận thức an ninh thông tin cho nhân viên",
        "Thông tin nội bộ dễ dàng bị tiếp cận do thiếu kiểm soát chặt chẽ",
        "Thiếu các chính sách an ninh thông tin rõ ràng và nhất quán",
        "Triển khai đồng bộ đào tạo nhận thức, phân quyền tối thiểu và xác thực đa yếu tố"
      ],
      correct: 3,
      explanation: "Doanh nghiệp dễ bị tấn công khi thiếu đào tạo, thiếu chính sách, thông tin dễ truy cập hoặc có nhiều đơn vị tổ chức phân tán.",
      optionExplanations: [
        "SAI: Thiếu đào tạo an ninh là một trong bốn nguyên nhân chính làm doanh nghiệp dễ bị SE khai thác.",
        "SAI: Thông tin dễ dàng truy cập tạo điều kiện cho kẻ tấn công thu thập dữ liệu phục vụ mạo danh.",
        "SAI: Thiếu chính sách an ninh khiến nhân viên không có quy trình chuẩn để xác minh yêu cầu lạ.",
        "ĐÚNG: Đây là nhóm giải pháp phòng thủ hiệu quả giúp giảm thiểu rủi ro, không phải nguyên nhân gây dễ tổn thương."
      ]
    },
    {
      id: "c4_q05",
      level: "easy",
      tag: "Tâm lý & Dấu hiệu",
      question: "Dấu hiệu nào sau đây thường xuất hiện trong một cuộc tấn công Social Engineering qua điện thoại?",
      options: [
        "Tạo cảm giác khẩn cấp và từ chối cung cấp số điện thoại gọi lại để xác minh",
        "Chủ động đề nghị người nghe kiểm tra lại yêu cầu qua kênh chính thức của công ty",
        "Tuân thủ đầy đủ quy trình phê duyệt bằng văn bản có chữ ký số của lãnh đạo",
        "Từ chối tiếp nhận mật khẩu hoặc mã xác thực từ phía nhân viên hỗ trợ"
      ],
      correct: 0,
      explanation: "Năm dấu hiệu kinh điển của SE gồm: tạo tình huống khẩn cấp, khen tặng bất ngờ, khó chịu/đe dọa khi bị hỏi thẩm quyền, yêu cầu phi chính thức và không cung cấp số gọi lại.",
      optionExplanations: [
        "ĐÚNG: Tạo áp lực khẩn cấp và né tránh cung cấp số gọi lại là dấu hiệu rõ ràng nhằm ngăn nạn nhân kịp xác minh.",
        "SAI: Đề nghị xác minh qua kênh chính thức là hành vi minh bạch, trái ngược với thủ đoạn của kẻ tấn công.",
        "SAI: Quy trình phê duyệt chính thức giúp ngăn chặn yêu cầu giả mạo chứ không phải dấu hiệu SE.",
        "SAI: Kẻ tấn công SE thường tìm cách thu thập mật khẩu/thông tin nhạy cảm chứ không từ chối."
      ]
    },
    {
      id: "c4_q06",
      level: "easy",
      tag: "Quy trình tấn công",
      question: "Quy trình một cuộc tấn công Social Engineering tiêu chuẩn gồm 4 giai đoạn theo đúng thứ tự nào sau đây?",
      options: [
        "Khai thác → Nghiên cứu → Phát triển mối quan hệ → Lựa chọn nạn nhân",
        "Nghiên cứu công ty mục tiêu → Lựa chọn nạn nhân → Phát triển mối quan hệ → Khai thác mối quan hệ",
        "Lựa chọn nạn nhân → Khai thác mối quan hệ → Nghiên cứu công ty mục tiêu → Xóa dấu vết",
        "Phát triển mối quan hệ → Nghiên cứu công ty mục tiêu → Lựa chọn nạn nhân → Khai thác"
      ],
      correct: 1,
      explanation: "Kẻ tấn công cần thu thập thông tin trước, chọn đúng đối tượng phù hợp, xây dựng lòng tin rồi mới khai thác thông tin nhạy cảm.",
      optionExplanations: [
        "SAI: Không thể khai thác trước khi nghiên cứu và tiếp cận nạn nhân.",
        "ĐÚNG: Trình tự chuẩn là Nghiên cứu → Lựa chọn nạn nhân → Phát triển mối quan hệ → Khai thác mối quan hệ.",
        "SAI: Việc chọn nạn nhân hiệu quả đòi hỏi phải nghiên cứu mục tiêu trước.",
        "SAI: Cần nghiên cứu và chọn nạn nhân trước khi xây dựng mối quan hệ với họ."
      ]
    },
    {
      id: "c4_q07",
      level: "easy",
      tag: "Human-based",
      question: "Hai nhóm kỹ thuật Social Engineering chính được phân loại trong giáo trình là gì?",
      options: [
        "Tấn công lớp mạng và tấn công lớp ứng dụng web",
        "Tấn công chủ động bằng mã độc và tấn công từ chối dịch vụ",
        "Kỹ thuật dựa trên con người (Human-based) và dựa trên máy tính (Computer-based)",
        "Kỹ thuật mã hóa đối xứng và kỹ thuật mã hóa bất đối xứng"
      ],
      correct: 2,
      explanation: "Social Engineering được chia thành Human-based (tương tác trực tiếp/gián tiếp với con người) và Computer-based (thực hiện với sự trợ giúp của máy tính/phần mềm).",
      optionExplanations: [
        "SAI: Đây là phân loại theo mô hình mạng kỹ thuật, không phải phân loại kỹ thuật SE.",
        "SAI: Đây là các dạng tấn công kỹ thuật mạng, không bao quát bản chất tương tác con người của SE.",
        "ĐÚNG: Tài liệu chia SE thành hai nhóm lớn: Human-based và Computer-based.",
        "SAI: Đây là phân loại thuật toán mật mã học."
      ]
    },
    {
      id: "c4_q08",
      level: "easy",
      tag: "Human-based",
      question: "Hành vi nhìn trộm qua vai nạn nhân (hoặc dùng ống nhòm từ xa) để lấy mật khẩu, số tài khoản, mã PIN được gọi là gì?",
      options: [
        "Dumpster Diving",
        "Eavesdropping",
        "Piggybacking",
        "Shoulder Surfing"
      ],
      correct: 3,
      explanation: "Shoulder Surfing là kỹ thuật quan sát trực tiếp màn hình hoặc bàn phím của nạn nhân để đánh cắp thông tin xác thực.",
      optionExplanations: [
        "SAI: Dumpster Diving là hành vi lục tìm thông tin bị vứt bỏ trong thùng rác.",
        "SAI: Eavesdropping là nghe lén hội thoại hoặc chặn đọc tin nhắn/kênh truyền thông.",
        "SAI: Piggybacking là lợi dụng người có thẩm quyền giữ cửa mở để vào khu vực hạn chế.",
        "ĐÚNG: Shoulder Surfing là quan sát qua vai hoặc từ xa để thu thập mật khẩu, số CMND/CCCD, số tài khoản."
      ]
    },
    {
      id: "c4_q09",
      level: "easy",
      tag: "Human-based",
      question: "Kỹ thuật 'Dumpster Diving' trong Social Engineering nhằm mục đích gì?",
      options: [
        "Tìm kiếm hóa đơn, ghi chú, tài liệu nhạy cảm bị vứt bỏ trong thùng rác hoặc thùng máy in",
        "Gửi thư điện tử giả mạo ngân hàng để yêu cầu người dùng nhập mật khẩu",
        "Nghe lén cuộc gọi nội bộ thông qua thiết bị gắn trên tổng đài PBX",
        "Tạo nhóm giả mạo trên mạng xã hội để kết bạn với nhân viên mới"
      ],
      correct: 0,
      explanation: "Dumpster Diving ví như 'tìm kho báu trong thùng rác' nhằm thu thập thông tin liên lạc, hoạt động và tài chính chưa được hủy đúng cách.",
      optionExplanations: [
        "ĐÚNG: Dumpster Diving khai thác các tài liệu như hóa đơn điện thoại, ghi chú, giấy in hỏng bị vứt bỏ mà không cắt nhỏ.",
        "SAI: Đây là kỹ thuật Phishing (Computer-based), không phải Dumpster Diving.",
        "SAI: Đây là hành vi nghe lén (Eavesdropping) trên đường dây điện thoại.",
        "SAI: Đây là thủ đoạn mạo danh trên mạng xã hội."
      ]
    },
    {
      id: "c4_q10",
      level: "easy",
      tag: "Human-based",
      question: "Thuật ngữ 'Eavesdropping' trong nhóm kỹ thuật Human-based chỉ hành vi nào?",
      options: [
        "Giả mạo kỹ thuật viên điều hòa HVAC để vào phòng máy chủ",
        "Nghe lén hoặc chặn đọc trái phép cuộc hội thoại, âm thanh, video hoặc tin nhắn",
        "Đứng sát sau lưng nhân viên tại cổng kiểm soát thẻ để đi theo vào văn phòng",
        "Nhắc tên giám đốc tài chính để yêu cầu kế toán gửi bản báo cáo mật"
      ],
      correct: 1,
      explanation: "Eavesdropping là hành vi nghe trộm hoặc chặn thông tin trên các cuộc trò chuyện trực tiếp, đường dây điện thoại, email hay tin nhắn tức thời.",
      optionExplanations: [
        "SAI: Đây là kỹ thuật mạo danh nhân viên dịch vụ/hỗ trợ kỹ thuật.",
        "ĐÚNG: Eavesdropping là nghe lén hoặc chặn trái phép âm thanh, video, văn bản qua hội thoại hoặc kênh truyền thông.",
        "SAI: Đây là hành vi Tailgating/Piggybacking nhằm xâm nhập vật lý.",
        "SAI: Đây là kỹ thuật mạo danh bên ủy quyền thứ ba (Third-party authorization)."
      ]
    },
    {
      id: "c4_q11",
      level: "easy",
      tag: "Computer-based",
      question: "Trong nhóm tấn công Computer-based, 'Hoax' (thư lừa bịp) có đặc điểm nào sau đây?",
      options: [
        "Cửa sổ tự động bật lên trên trình duyệt yêu cầu đăng nhập tài khoản ngân hàng",
        "Ứng dụng giả mạo cho phép xem trộm tin nhắn SMS của người khác",
        "Email cảnh báo giả mạo về virus, trojan hoặc sâu máy tính gây hoang mang cho người dùng",
        "Tin nhắn SMS giả danh bộ phận bảo mật ngân hàng yêu cầu gọi lại ngay"
      ],
      correct: 2,
      explanation: "Hoax là các email cảnh báo giả về mã độc, khiến người dùng lo sợ, làm theo hướng dẫn sai lệch hoặc phát tán tin giả.",
      optionExplanations: [
        "SAI: Đây là đặc điểm của cửa sổ Pop-up lừa đảo.",
        "SAI: Đây là thủ đoạn 'Fake SMS Spying Tool'.",
        "ĐÚNG: Thư Hoax đưa ra cảnh báo giả về virus, trojan, sâu có thể làm hại máy tính người dùng.",
        "SAI: Đây là hình thức lừa đảo qua SMS (Smishing)."
      ]
    },
    {
      id: "c4_q12",
      level: "easy",
      tag: "Computer-based",
      question: "Đặc trưng nhận biết của 'Chain Letters' (thư dây chuyền) là gì?",
      options: [
        "Yêu cầu quản trị viên cài đặt ngay bản vá hệ điều hành trong vòng 10 phút",
        "Chứa tệp đính kèm thực thi giả danh hóa đơn thuế điện tử của doanh nghiệp",
        "Tự động ghi lại thao tác bàn phím người dùng khi truy cập trang web",
        "Hứa hẹn quà tặng miễn phí như tiền hoặc phần mềm với điều kiện phải chuyển tiếp cho nhiều người khác"
      ],
      correct: 3,
      explanation: "Chain Letters lợi dụng lòng tham hoặc sự tò mò để buộc nạn nhân lan truyền thư tới nhiều địa chỉ khác.",
      optionExplanations: [
        "SAI: Đây là thủ đoạn tạo áp lực khẩn cấp trong mạo danh kỹ thuật/kiểm toán.",
        "SAI: Đây là hình thức phát tán mã độc đính kèm qua email.",
        "SAI: Đây là chức năng của phần mềm gián điệp Keylogger.",
        "ĐÚNG: Chain Letters hứa tặng quà miễn phí (tiền, phần mềm) kèm điều kiện người nhận phải chuyển tiếp cho nhiều người khác."
      ]
    },
    {
      id: "c4_q13",
      level: "easy",
      tag: "Computer-based",
      question: "Kỹ thuật Phishing (lừa đảo qua email/web giả mạo) hoạt động chủ yếu theo cơ chế nào?",
      options: [
        "Gửi email giả danh tổ chức uy tín để dẫn dụ người dùng đến trang web giả và nhập thông tin cá nhân",
        "Bẻ khóa mật khẩu quản trị máy chủ bằng phương pháp thử sai liên tục",
        "Can thiệp trực tiếp vào phần cứng bộ định tuyến của nhà cung cấp dịch vụ Internet",
        "Tắt nguồn hệ thống làm mát phòng máy chủ nhằm gây gián đoạn dịch vụ"
      ],
      correct: 0,
      explanation: "Phishing mạo danh tổ chức hợp pháp (ngân hàng, mạng xã hội, công ty) nhằm đánh lừa nạn nhân tự điền thông tin tài khoản trên trang giả mạo.",
      optionExplanations: [
        "ĐÚNG: Email Phishing hoặc Pop-up chuyển hướng người dùng đến website giả mạo giống thật để thu thập dữ liệu nhạy cảm.",
        "SAI: Đây là tấn công vét cạn mật khẩu (Brute-force), không phải Phishing.",
        "SAI: Đây là can thiệp hạ tầng mạng vật lý/kỹ thuật, không phải Phishing.",
        "SAI: Đây là phá hoại vật lý nhằm gây mất tính sẵn sàng."
      ]
    },
    {
      id: "c4_q14",
      level: "easy",
      tag: "Insider",
      question: "Theo thống kê nêu trong tài liệu bài giảng, khoảng bao nhiêu phần trăm các cuộc tấn công an ninh xảy ra từ phía sau tường lửa (mối đe dọa nội bộ - Insider)?",
      options: [
        "Khoảng 10%",
        "Khoảng 60%",
        "Khoảng 25%",
        "Khoảng 95%"
      ],
      correct: 1,
      explanation: "Tài liệu nhấn mạnh 60% các cuộc tấn công xảy ra phía sau tường lửa, cho thấy mối đe dọa nội bộ đặc biệt nguy hiểm và khó phòng chống.",
      optionExplanations: [
        "SAI: Con số này thấp hơn nhiều so với thống kê thực tế được nêu trong bài giảng.",
        "ĐÚNG: Bài giảng chỉ rõ khoảng 60% các cuộc tấn công diễn ra từ bên trong, phía sau tường lửa.",
        "SAI: Đây không phải tỷ lệ được trích dẫn trong tài liệu môn học.",
        "SAI: Tỷ lệ này bị phóng đại so với số liệu 60% của giáo trình."
      ]
    },
    {
      id: "c4_q15",
      level: "easy",
      tag: "Đánh cắp danh tính",
      question: "Hành vi 'Ăn cắp danh tính' (Identity Theft) được hiểu đúng nhất là gì?",
      options: [
        "Mượn máy tính của đồng nghiệp để kiểm tra hòm thư công việc khi được đồng ý",
        "Quên mật khẩu tài khoản mạng xã hội và phải tạo một tài khoản mới",
        "Đánh cắp tên và các thông tin cá nhân của người khác để sử dụng cho mục đích gian lận",
        "Thay đổi địa chỉ cư trú hợp pháp trên giấy tờ tùy thân tại cơ quan nhà nước"
      ],
      correct: 2,
      explanation: "Identity Theft xảy ra khi kẻ gian chiếm đoạt tên, số định danh cá nhân/an ninh xã hội và thông tin riêng tư để mạo danh thực hiện giao dịch gian lận.",
      optionExplanations: [
        "SAI: Mượn thiết bị có sự đồng ý không cấu thành hành vi đánh cắp danh tính.",
        "SAI: Việc tự tạo tài khoản mới của bản thân không phải đánh cắp danh tính người khác.",
        "ĐÚNG: Đánh cắp danh tính là lấy cắp tên và thông tin cá nhân của nạn nhân nhằm phục vụ mục đích gian lận tài chính hoặc pháp lý.",
        "SAI: Đây là thủ tục hành chính hợp pháp của chính chủ."
      ]
    },
    {
      id: "c4_q16",
      level: "easy",
      tag: "Phòng chống",
      question: "Hai công cụ/dịch vụ hỗ trợ phát hiện và chống trang web lừa đảo (Anti-Phishing) được giới thiệu cụ thể trong tài liệu là gì?",
      options: [
        "Wireshark và Nmap",
        "Metasploit và Nessus",
        "Snort và OpenSSL",
        "Netcraft và PhishTank"
      ],
      correct: 3,
      explanation: "Bài giảng giới thiệu thanh công cụ chống lừa đảo Netcraft và hệ thống cơ sở dữ liệu cộng đồng kiểm tra liên kết lừa đảo PhishTank.",
      optionExplanations: [
        "SAI: Wireshark (bắt gói tin) và Nmap (quét cổng) là công cụ phân tích/kiểm tra mạng.",
        "SAI: Metasploit và Nessus là công cụ kiểm thử và rà quét lỗ hổng kỹ thuật.",
        "SAI: Snort là hệ thống phát hiện xâm nhập (IDS) và OpenSSL là thư viện mật mã.",
        "ĐÚNG: Netcraft và PhishTank là hai công cụ chống lừa đảo Phishing được nêu trực tiếp trong tài liệu."
      ]
    },
    {
      id: "c4_q17",
      level: "easy",
      tag: "Phòng chống",
      question: "Biện pháp vật lý đơn giản nhưng hiệu quả nhất để ngăn chặn tấn công Dumpster Diving là gì?",
      options: [
        "Cắt nhỏ (băm nhỏ) toàn bộ tài liệu chứa thông tin nhạy cảm trước khi vứt bỏ",
        "Cài đặt phần mềm diệt virus phiên bản mới nhất trên máy tính văn phòng",
        "Đổi mật khẩu Wi-Fi nội bộ của công ty mỗi tháng một lần",
        "Tắt chức năng hiển thị cửa sổ Pop-up trên trình duyệt web"
      ],
      correct: 0,
      explanation: "Hủy tài liệu bằng máy cắt giấy giúp loại bỏ khả năng kẻ tấn công lục thùng rác để tái dựng hóa đơn, báo cáo hay ghi chú mật.",
      optionExplanations: [
        "ĐÚNG: Cắt/băm nhỏ tài liệu vô dụng chứa dữ liệu nhạy cảm ngăn kẻ xấu khai thác từ thùng rác.",
        "SAI: Phần mềm diệt virus bảo vệ hệ thống số, không bảo vệ giấy tờ vứt trong thùng rác.",
        "SAI: Đổi mật khẩu Wi-Fi không ngăn được việc đọc lén tài liệu giấy bị vứt bỏ.",
        "SAI: Chặn Pop-up là biện pháp phòng chống Computer-based SE trên trình duyệt."
      ]
    },
    {
      id: "c4_q18",
      level: "easy",
      tag: "Phòng chống",
      question: "Theo nguyên tắc phân loại thông tin trong phòng chống Social Engineering, dữ liệu doanh nghiệp thường được phân thành các mức cơ bản nào?",
      options: [
        "Dữ liệu văn bản, dữ liệu hình ảnh, dữ liệu âm thanh và dữ liệu video",
        "Tối mật, độc quyền, sử dụng nội bộ và sử dụng công cộng",
        "Dữ liệu ngắn hạn, dữ liệu dài hạn và dữ liệu lưu trữ đám mây",
        "Dữ liệu kế toán, dữ liệu nhân sự và dữ liệu tiếp thị"
      ],
      correct: 1,
      explanation: "Phân loại thông tin theo mức độ nhạy cảm (tối mật, độc quyền, nội bộ, công cộng) giúp xác định rõ dữ liệu nào không được phép tiết lộ ra ngoài.",
      optionExplanations: [
        "SAI: Đây là phân loại theo định dạng đa phương tiện, không phải mức độ bảo mật thông tin.",
        "ĐÚNG: Tài liệu nêu 4 mức phân loại thông tin: tối mật, độc quyền, sử dụng nội bộ và sử dụng công cộng.",
        "SAI: Đây là phân loại theo vòng đời và nơi lưu trữ, không phản ánh mức độ nhạy cảm.",
        "SAI: Đây là phân loại theo phòng ban chức năng chứ không phải cấp độ mật."
      ]
    },
    {
      id: "c4_q19",
      level: "easy",
      tag: "Thử nghiệm xâm nhập",
      question: "Mục tiêu cốt lõi của hoạt động 'Thử nghiệm Social Engineering' (SE Penetration Testing) đối với một tổ chức là gì?",
      options: [
        "Đánh giá tốc độ xử lý đường truyền Internet của doanh nghiệp trong giờ cao điểm",
        "Tìm cách xử phạt kỷ luật nặng các nhân viên mắc lỗi để cắt giảm nhân sự",
        "Kiểm tra sức mạnh của yếu tố con người trong chuỗi bảo mật và nâng cao nhận thức nhân viên",
        "Thay thế hoàn toàn nhu cầu xây dựng chính sách bảo mật và tường lửa kỹ thuật"
      ],
      correct: 2,
      explanation: "Thử nghiệm SE giúp đo lường khả năng cảnh giác thực tế của đội ngũ nhân sự và làm cơ sở cải thiện chương trình đào tạo nhận thức.",
      optionExplanations: [
        "SAI: Kiểm tra băng thông là bài toán hiệu năng mạng, không liên quan đến SE.",
        "SAI: Mục đích của thử nghiệm là nâng cao nhận thức an toàn thông tin, không nhằm trừng phạt nhân viên.",
        "ĐÚNG: Thử nghiệm SE kiểm tra độ vững chắc của mắt xích con người và nâng cao nhận thức bảo mật trong tổ chức.",
        "SAI: Thử nghiệm SE chỉ bổ trợ cho chính sách và kỹ thuật chứ không thể thay thế chúng."
      ]
    },
    {
      id: "c4_q20",
      level: "easy",
      tag: "Thực tiễn",
      question: "Tại Việt Nam, thủ đoạn gọi điện tự xưng là cán bộ công an hoặc viện kiểm sát, thông báo nạn nhân liên quan đến vụ án rửa tiền và yêu cầu chuyển tiền để 'xác minh' là biểu hiện điển hình của hình thức nào?",
      options: [
        "Tấn công từ chối dịch vụ phân tán vào hệ thống ngân hàng",
        "Tấn công chèn mã độc vào thiết bị định tuyến gia đình",
        "Tấn công vét cạn mật khẩu tài khoản thư điện tử cá nhân",
        "Tấn công Kỹ nghệ xã hội khai thác tâm lý sợ hãi và uy quyền"
      ],
      correct: 3,
      explanation: "Kẻ lừa đảo lợi dụng danh nghĩa cơ quan pháp luật để gây hoảng loạn, tạo tình huống khẩn cấp khiến nạn nhân mất bình tĩnh và làm theo yêu cầu.",
      optionExplanations: [
        "SAI: Không có hành vi làm quá tải lưu lượng mạng vào hệ thống ngân hàng trong tình huống này.",
        "SAI: Tình huống tập trung vào thuyết phục qua điện thoại, không phải khai thác phần cứng router.",
        "SAI: Kẻ lừa đảo không dò mật khẩu email bằng phần mềm mà thao túng tâm lý trực tiếp.",
        "ĐÚNG: Đây là Social Engineering điển hình qua điện thoại (Vishing), kết hợp mạo danh thẩm quyền và đe dọa hậu quả pháp lý."
      ]
    },

    // ==================== MỨC 2: TRUNG BÌNH (23 CÂU: c4_q21 - c4_q43) ====================
    {
      id: "c4_q21",
      level: "medium",
      tag: "Khái niệm cơ bản",
      question: "Vì sao tài liệu nhận định rằng 'không có phần mềm hay phần cứng nào có thể chống lại hoàn toàn một cuộc tấn công Social Engineering'?",
      options: [
        "Vì tấn công SE nhắm vào hành vi, nhận thức và sự hợp tác tự nguyện của con người thay vì lỗ hổng thiết bị",
        "Vì phần mềm bảo mật hiện nay không thể cài đặt trên các máy tính văn phòng",
        "Vì kẻ tấn công SE luôn có quyền quản trị gốc trên mọi máy chủ trước khi tấn công",
        "Vì tường lửa chỉ hoạt động với giao thức mạng không dây mà không kiểm soát mạng có dây"
      ],
      correct: 0,
      explanation: "Thiết bị kỹ thuật không thể phân biệt được một yêu cầu đăng nhập là do người dùng bị lừa cung cấp mật khẩu hay do chính họ chủ động sử dụng hợp lệ.",
      optionExplanations: [
        "ĐÚNG: Khi người dùng bị thuyết phục tự cung cấp thông tin hoặc cấp quyền, các lớp bảo vệ phần cứng/phần mềm bị vượt qua hợp pháp.",
        "SAI: Phần mềm bảo mật vẫn cài đặt bình thường trên máy văn phòng nhưng không vá được tâm lý con người.",
        "SAI: Kẻ tấn công SE thường chưa có quyền quản trị và dùng SE để chiếm quyền đó.",
        "SAI: Tường lửa kiểm soát cả mạng có dây và không dây, nhận định này sai về mặt kỹ thuật."
      ]
    },
    {
      id: "c4_q22",
      level: "medium",
      tag: "Tâm lý & Dấu hiệu",
      question: "Trong một cuộc gọi lạ, người gọi ban đầu tỏ ra rất thân thiện, khen ngợi nhân viên làm việc chuyên nghiệp nhưng lập tức trở nên cáu gắt và dọa báo cáo cấp trên khi nhân viên hỏi mã định danh để xác minh. Đây là sự kết hợp của hai dấu hiệu SE nào?",
      options: [
        "Đánh cắp danh tính và khai thác lỗ hổng phần mềm trình duyệt",
        "Bất ngờ khen tặng/ca ngợi và tỏ ra khó chịu, đe dọa khi bị chất vấn thẩm quyền",
        "Tấn công nghe lén đường truyền và gửi thư dây chuyền",
        "Phân loại thông tin sai mức và thiếu bản sao lưu dữ liệu"
      ],
      correct: 1,
      explanation: "Kẻ tấn công thường dùng lời khen để hạ cảnh giác; khi gặp kháng cự hoặc bị hỏi thẩm quyền, chúng chuyển sang đe dọa để ép nạn nhân khuất phục.",
      optionExplanations: [
        "SAI: Tình huống không đề cập đến lỗ hổng trình duyệt hay đánh cắp giấy tờ tùy thân.",
        "ĐÚNG: Đây đúng là 2 trong 5 dấu hiệu nhận diện SE được nhấn mạnh trong bài giảng.",
        "SAI: Không có yếu tố nghe lén đường truyền hay chuyển tiếp thư dây chuyền.",
        "SAI: Đây là thiếu sót về quản trị hệ thống, không phải dấu hiệu hành vi của kẻ gọi điện."
      ]
    },
    {
      id: "c4_q23",
      level: "medium",
      tag: "Quy trình tấn công",
      question: "Tại giai đoạn 2 (Lựa chọn nạn nhân) trong quy trình tấn công Social Engineering, đối tượng nào thường được kẻ tấn công ưu tiên nhắm tới để dễ dàng khai thác?",
      options: [
        "Những chuyên gia kiểm toán an ninh thông tin dày dạn kinh nghiệm",
        "Những lãnh đạo cấp cao tuyệt đối không sử dụng mạng xã hội",
        "Những nhân viên đang bất mãn hoặc không hài lòng với chính sách của công ty",
        "Những thiết bị máy chủ dự phòng đang ở trạng thái ngắt kết nối mạng"
      ],
      correct: 2,
      explanation: "Nhân viên không hài lòng với chính sách công ty dễ có tâm lý chia sẻ, phàn nàn hoặc hợp tác với người bên ngoài khi được đồng cảm.",
      optionExplanations: [
        "SAI: Chuyên gia kiểm toán có nhận thức cảnh giác cao nên ít khi là mục tiêu dễ dàng đầu tiên.",
        "SAI: Đối tượng ít lộ thông tin công khai sẽ khó thu thập dữ liệu để tiếp cận.",
        "ĐÚNG: Bài giảng nêu rõ giai đoạn lựa chọn nạn nhân tập trung xác định những nhân viên không hài lòng về chính sách trong công ty mục tiêu.",
        "SAI: Giai đoạn lựa chọn nạn nhân của SE nhắm vào con người chứ không phải thiết bị ngắt mạng."
      ]
    },
    {
      id: "c4_q24",
      level: "medium",
      tag: "Human-based",
      question: "Vì sao nhân viên tiếp tân, nhân viên bàn trợ giúp (Help Desk) và nhân viên văn phòng là những mục tiêu phổ biến hàng đầu của Social Engineering?",
      options: [
        "Vì họ không có quyền sử dụng điện thoại nội bộ hay hòm thư công ty",
        "Vì họ là những người duy nhất nắm giữ mã nguồn toàn bộ sản phẩm của doanh nghiệp",
        "Vì máy tính của họ không bao giờ được kết nối với hệ thống mạng nội bộ",
        "Vì tính chất công việc đòi hỏi họ phải nhiệt tình hỗ trợ, tiếp xúc rộng và xử lý nhiều yêu cầu thông tin"
      ],
      correct: 3,
      explanation: "Bản chất công việc của tiếp tân và bàn trợ giúp là giúp đỡ khách hàng/nhân viên nhanh chóng, khiến kẻ tấn công dễ lợi dụng thiện chí và áp lực dịch vụ.",
      optionExplanations: [
        "SAI: Ngược lại, họ sử dụng điện thoại và email liên tục để giao tiếp trong và ngoài tổ chức.",
        "SAI: Mã nguồn thường thuộc phạm vi quản lý của đội phát triển, không phải lễ tân.",
        "SAI: Máy tính của họ nằm trong mạng nội bộ và thường có quyền tra cứu thông tin nhân sự/hỗ trợ.",
        "ĐÚNG: Thiện chí giúp đỡ và vai trò đầu mối thông tin khiến họ trở thành mục tiêu hấp dẫn của kẻ mạo danh."
      ]
    },
    {
      id: "c4_q25",
      level: "medium",
      tag: "Human-based",
      question: "Sự khác biệt cốt lõi giữa 'Tailgating' và 'Piggybacking' theo trình bày trong giáo trình là gì?",
      options: [
        "Tailgating là kẻ xâm nhập tự đeo thẻ giả hoặc lẻn bám theo không được phép; Piggybacking có sự tiếp tay (vô tình hoặc được nhờ) của người có thẩm quyền giữ cửa mở",
        "Tailgating chỉ xảy ra trên mạng Internet còn Piggybacking chỉ xảy ra qua tin nhắn SMS",
        "Tailgating nhắm vào nhân viên kỹ thuật còn Piggybacking chỉ nhắm vào giám đốc tài chính",
        "Tailgating là biện pháp phòng thủ vật lý còn Piggybacking là một hình thức tấn công"
      ],
      correct: 0,
      explanation: "Cả hai đều là xâm nhập vật lý vào khu vực kiểm soát ra vào, nhưng Piggybacking nhấn mạnh việc người có thẩm quyền chủ động giữ cửa/mở cửa cho kẻ gian (ví dụ bị thuyết phục 'tôi quên thẻ ID ở nhà').",
      optionExplanations: [
        "ĐÚNG: Tailgating dùng thẻ giả/lẻn vào khu vực bảo mật, còn Piggybacking là trường hợp người có thẩm quyền cho phép kẻ trái phép đi qua bằng cách giữ cửa mở.",
        "SAI: Cả hai đều là kỹ thuật xâm nhập vật lý (Human-based), không phải tấn công trực tuyến qua SMS.",
        "SAI: Cả hai kỹ thuật có thể áp dụng tại mọi lối ra vào với bất kỳ nhân viên nào.",
        "SAI: Cả Tailgating và Piggybacking đều là kỹ thuật tấn công xâm nhập trái phép."
      ]
    },
    {
      id: "c4_q26",
      level: "medium",
      tag: "Human-based",
      question: "Kỹ thuật 'Reverse Social Engineering' (Kỹ nghệ xã hội đảo ngược) khác với tấn công SE thông thường ở điểm nào?",
      options: [
        "Kẻ tấn công chỉ sử dụng phần mềm tự động mà không giao tiếp với nạn nhân",
        "Kẻ tấn công tạo ra tình huống khiến nạn nhân chủ động tìm đến mình nhờ hỗ trợ và tự cung cấp thông tin",
        "Kẻ tấn công hoàn trả lại toàn bộ dữ liệu sau khi đã đánh cắp thành công",
        "Kẻ tấn công chỉ nhắm vào các thiết bị đã bị vứt bỏ ngoài bãi rác công cộng"
      ],
      correct: 1,
      explanation: "Reverse SE thường gồm 3 yếu tố: phá hoại (tạo sự cố), tiếp thị (quảng bá mình là người có thẩm quyền/hỗ trợ kỹ thuật) và hỗ trợ (nhận thông tin khi nạn nhân chủ động liên hệ).",
      optionExplanations: [
        "SAI: Reverse SE vẫn dựa trên tương tác và uy tín giả tạo với con người.",
        "ĐÚNG: Trong Reverse SE, nạn nhân bị dẫn dắt để tự tìm đến kẻ tấn công ở vị trí quyền lực/hỗ trợ và giao thông tin.",
        "SAI: 'Đảo ngược' chỉ chiều chủ động tiếp cận (nạn nhân tìm kẻ tấn công), không phải việc hoàn trả dữ liệu.",
        "SAI: Lục tìm đồ bỏ đi là Dumpster Diving, không phải Reverse SE."
      ]
    },
    {
      id: "c4_q27",
      level: "medium",
      tag: "Human-based",
      question: "Kẻ lạ gọi đến phòng kế toán và nói: 'Ông George – Giám đốc tài chính của chúng ta – vừa bảo tôi lấy gấp bản báo cáo tài chính quý này, anh gửi ngay giúp tôi nhé'. Đây là ví dụ của kỹ thuật nào?",
      options: [
        "Shoulder Surfing",
        "Dumpster Diving",
        "Bên ủy quyền thứ ba (Third-party authorization)",
        "Fake SMS Spying Tool"
      ],
      correct: 2,
      explanation: "Kỹ thuật bên ủy quyền thứ ba viện dẫn tên một lãnh đạo hoặc nhân vật có tầm ảnh hưởng trong tổ chức để tạo áp lực tuân thủ và thu thập thông tin.",
      optionExplanations: [
        "SAI: Shoulder Surfing là nhìn trộm qua vai để lấy mật khẩu/thông tin hiển thị.",
        "SAI: Dumpster Diving là lục tìm tài liệu trong thùng rác.",
        "ĐÚNG: Kẻ tấn công đề cập đến một nhân vật quan trọng trong tổ chức (Giám đốc tài chính) như người đã ủy quyền để lấy báo cáo.",
        "SAI: Đây là kỹ thuật dụ tải phần mềm giả mạo xem trộm tin nhắn."
      ]
    },
    {
      id: "c4_q28",
      level: "medium",
      tag: "Human-based",
      question: "Vì sao việc kẻ xâm nhập giả danh kỹ thuật viên bảo trì hệ thống HVAC (sưởi, thông gió và điều hòa) tại phòng máy chủ lại dễ tạo độ tin cậy cao?",
      options: [
        "Vì nhân viên HVAC luôn có sẵn quyền quản trị cơ sở dữ liệu khách hàng",
        "Vì phòng máy chủ không bao giờ lắp đặt hệ thống điều hòa nhiệt độ",
        "Vì quy định bảo mật cho phép mọi đơn vị chuyển phát nhanh tự do vào phòng máy chủ",
        "Vì thuật ngữ chuyên ngành HVAC và lý do 'phòng máy quá nóng' tạo cảm giác chuyên nghiệp và khẩn cấp về kỹ thuật"
      ],
      correct: 3,
      explanation: "Sự cố quá nhiệt phòng máy là mối lo có thật; việc sử dụng đúng thuật ngữ chuyên môn HVAC giúp kẻ mạo danh tăng độ thuyết phục để tiếp cận khu vực nhạy cảm.",
      optionExplanations: [
        "SAI: Kỹ thuật viên điều hòa không có quyền quản trị cơ sở dữ liệu; họ chỉ là vỏ bọc tiếp cận vật lý.",
        "SAI: Phòng máy chủ luôn cần hệ thống làm mát/HVAC hoạt động liên tục.",
        "SAI: Chính sách an ninh vật lý nghiêm cấm người ngoài vào phòng máy chủ khi chưa xác minh và không có người hộ tống.",
        "ĐÚNG: Dùng thuật ngữ kỹ thuật HVAC kèm bối cảnh phòng máy quá nóng tạo vỏ bọc đáng tin cậy và áp lực xử lý gấp."
      ]
    },
    {
      id: "c4_q29",
      level: "medium",
      tag: "Computer-based",
      question: "Khi người dùng bấm vào một cửa sổ Pop-up lừa đảo xuất hiện trong lúc lướt web, hai rủi ro chính nào thường xảy ra theo tài liệu?",
      options: [
        "Bị chuyển hướng tới trang web giả mạo đòi thông tin cá nhân hoặc bị tải mã độc như Keylogger, Trojan, Spyware",
        "Máy tính tự động nâng cấp lên hệ điều hành mới nhất và bật tường lửa",
        "Toàn bộ tài liệu giấy trên bàn làm việc bị đánh cắp ngay lập tức",
        "Hệ thống tự động khóa mọi tài khoản của kẻ tấn công trên mạng xã hội"
      ],
      correct: 0,
      explanation: "Pop-up lừa đảo thường giả làm cảnh báo hệ thống hoặc thông báo trúng thưởng để chuyển hướng sang trang phishing hoặc phát tán phần mềm gián điệp.",
      optionExplanations: [
        "ĐÚNG: Bài giảng nêu rõ click vào Pop-up lừa đảo có thể dẫn tới trang giả mạo thu thập thông tin hoặc tải Keyloggers, Trojan, phần mềm gián điệp.",
        "SAI: Pop-up lừa đảo không bao giờ thực hiện nâng cấp an toàn cho hệ thống.",
        "SAI: Tài liệu giấy thuộc rủi ro vật lý, không bị ảnh hưởng trực tiếp bởi Pop-up trình duyệt.",
        "SAI: Pop-up không có chức năng phản công hay khóa tài khoản kẻ xấu."
      ]
    },
    {
      id: "c4_q30",
      level: "medium",
      tag: "Computer-based",
      question: "Thủ đoạn 'Fake SMS Spying Tool' đánh vào tâm lý nào của người dùng và ẩn chứa nguy cơ gì?",
      options: [
        "Đánh vào mong muốn tiết kiệm pin điện thoại, dẫn đến làm hỏng màn hình cảm ứng",
        "Đánh vào sự tò mò muốn đọc trộm tin nhắn người khác, dụ tải các tệp thực thi độc hại",
        "Đánh vào nhu cầu sao lưu danh bạ, giúp bảo vệ thiết bị khỏi mã độc tống tiền",
        "Đánh vào mong muốn hủy đăng ký dịch vụ quảng cáo của nhà mạng viễn thông"
      ],
      correct: 1,
      explanation: "Kẻ tấn công dụ nạn nhân tải ứng dụng quảng cáo có thể xem trộm SMS người khác, nhưng thực chất chứa các tập tin độc hại (như ví dụ SMS.exe, freetraial.exe, smstrrap.exe trong giáo trình).",
      optionExplanations: [
        "SAI: Công cụ này không quảng cáo tiết kiệm pin và không gây hỏng màn hình vật lý.",
        "ĐÚNG: Kẻ xấu lợi dụng tâm lý tò mò muốn theo dõi tin nhắn của người khác để lừa nạn nhân tự cài tệp độc hại.",
        "SAI: Đây không phải công cụ sao lưu an toàn hay phòng chống ransomware.",
        "SAI: Thủ đoạn này không liên quan đến hủy tin nhắn quảng cáo nhà mạng."
      ]
    },
    {
      id: "c4_q31",
      level: "medium",
      tag: "Thực tiễn",
      question: "Trong ví dụ thực tế về tấn công SMS giả mạo bộ phận bảo mật ngân hàng (như trường hợp giả danh ngân hàng ACB trong tài liệu hoặc các vụ SMS Brandname giả tại Việt Nam), sai lầm lớn nhất của nạn nhân là gì?",
      options: [
        "Đã kiểm tra số dư tài khoản trực tiếp trên ứng dụng ngân hàng chính thức",
        "Đã gọi đến số tổng đài in ở mặt sau thẻ ngân hàng để xác minh",
        "Tin vào tính khẩn cấp của tin nhắn và gọi tới số điện thoại lạ trong SMS rồi đọc thông tin thẻ",
        "Đã bật thông báo biến động số dư qua ứng dụng di động thay vì SMS"
      ],
      correct: 2,
      explanation: "Tin nhắn giả mạo tạo cảm giác khẩn cấp để ép nạn nhân gọi vào số điện thoại do kẻ gian kiểm soát và cung cấp số thẻ tín dụng/thẻ ghi nợ.",
      optionExplanations: [
        "SAI: Kiểm tra trên ứng dụng chính thức là thói quen an toàn, không phải sai lầm.",
        "SAI: Gọi số tổng đài chính thức in trên thẻ là cách xác minh đúng đắn.",
        "ĐÚNG: Nạn nhân bị tâm lý lo lắng chi phối, gọi đúng số điện thoại mạo danh trong SMS và tiết lộ thông tin thẻ nhạy cảm.",
        "SAI: Dùng thông báo qua app chính thức an toàn hơn và giảm rủi ro SMS giả mạo."
      ]
    },
    {
      id: "c4_q32",
      level: "medium",
      tag: "Insider",
      question: "Tâm lý điển hình của nhóm 'nhân viên bất mãn' – nguồn gốc phổ biến của các vụ lạm dụng nội bộ (Insider) – thường bao gồm biểu hiện nào?",
      options: [
        "Luôn tuân thủ nghiêm ngặt quy trình kiểm toán và tích cực tham gia đào tạo ATTT",
        "Chủ động báo cáo các lỗ hổng bảo mật cho bộ phận công nghệ thông tin",
        "Thường xuyên đề xuất tăng cường phân quyền tối thiểu trong phòng ban",
        "Sống nội tâm, khó đối phó với căng thẳng hay xung đột và thất vọng kéo dài với công việc"
      ],
      correct: 3,
      explanation: "Nhân viên cảm thấy bị đối xử bất công, căng thẳng hoặc thất vọng dễ nảy sinh ý định trả thù hoặc bán bí mật công ty, sở hữu trí tuệ cho đối thủ.",
      optionExplanations: [
        "SAI: Đây là biểu hiện tích cực của nhân viên có ý thức bảo mật tốt.",
        "SAI: Báo cáo lỗ hổng là hành vi xây dựng, bảo vệ tổ chức.",
        "SAI: Đề xuất tối thiểu hóa đặc quyền giúp giảm rủi ro nội bộ.",
        "ĐÚNG: Tài liệu chỉ ra hầu hết các vụ lạm dụng nội bộ khởi nguồn từ cá nhân sống nội tâm, khó xử lý căng thẳng/xung đột và thất vọng với công việc."
      ]
    },
    {
      id: "c4_q33",
      level: "medium",
      tag: "Insider",
      question: "Vì sao nguyên tắc 'Tách biệt nhiệm vụ' (Separation of Duties) và 'Luân phiên nhiệm vụ' (Job Rotation) lại quan trọng trong việc ngăn chặn mối đe dọa nội bộ?",
      options: [
        "Giúp không một cá nhân đơn lẻ nào kiểm soát trọn vẹn quy trình nhạy cảm và dễ phát hiện sai phạm khi bàn giao",
        "Giúp giảm chi phí mua bản quyền phần mềm diệt virus cho toàn bộ máy chủ",
        "Giúp mọi nhân viên đều có toàn quyền quản trị hệ thống để hỗ trợ nhau nhanh hơn",
        "Giúp loại bỏ hoàn toàn nhu cầu ghi nhật ký truy cập và kiểm toán hệ thống"
      ],
      correct: 0,
      explanation: "Tách biệt nhiệm vụ ngăn gian lận đơn lẻ (ví dụ người duyệt chi khác người lập lệnh), còn luân phiên nhiệm vụ giúp người tiếp quản phát hiện bất thường trước đó.",
      optionExplanations: [
        "ĐÚNG: Hai biện pháp này phân tán quyền lực và tăng khả năng giám sát chéo, hạn chế nhân viên nội bộ che giấu hành vi gian lận lâu dài.",
        "SAI: Đây là kiểm soát quản trị nhân sự/quy trình, không nhằm giảm chi phí bản quyền phần mềm.",
        "SAI: Cấp toàn quyền cho mọi người vi phạm nguyên tắc tối thiểu đặc quyền và làm tăng rủi ro.",
        "SAI: Nhật ký và kiểm toán vẫn luôn cần thiết kết hợp song song."
      ]
    },
    {
      id: "c4_q34",
      level: "medium",
      tag: "Phòng chống",
      question: "Theo bảng chiến lược phòng chống các chiến thuật xâm nhập phổ biến, biện pháp đặc thù để chống mạo danh cuộc gọi đến bàn trợ giúp (Help Desk) là gì?",
      options: [
        "Cho phép nhân viên hỗ trợ đặt lại mật khẩu ngay nếu người gọi biết tên giám đốc",
        "Đào tạo nhân viên không tiết lộ mật khẩu qua điện thoại và gán mã PIN xác thực cho nhân viên hỗ trợ",
        "Chuyển toàn bộ yêu cầu hỗ trợ kỹ thuật sang nhóm công khai trên mạng xã hội",
        "Tắt toàn bộ hệ thống điện thoại nội bộ trong giờ hành chính"
      ],
      correct: 1,
      explanation: "Bàn trợ giúp cần quy trình xác minh danh tính rõ ràng (như mã PIN định danh) và tuyệt đối không cấp mật khẩu bừa bãi qua điện thoại.",
      optionExplanations: [
        "SAI: Tên giám đốc là thông tin dễ tìm công khai, không thể dùng làm căn cứ xác thực đặt lại mật khẩu.",
        "ĐÚNG: Bảng phòng chống trong bài giảng yêu cầu đào tạo nhân viên bàn trợ giúp không tiết lộ mật khẩu qua điện thoại và áp dụng mã PIN xác thực.",
        "SAI: Xử lý hỗ trợ trên mạng xã hội công khai làm rò rỉ nghiêm trọng thông tin nội bộ.",
        "SAI: Tắt điện thoại làm tê liệt hoạt động kinh doanh thay vì quản trị rủi ro hợp lý."
      ]
    },
    {
      id: "c4_q35",
      level: "medium",
      tag: "Phòng chống",
      question: "Để phòng chống rủi ro kẻ tấn công lẻn vào khu vực văn phòng, phòng thư tín (Mail room) và phòng máy chủ, tổ chức cần áp dụng đồng bộ nhóm biện pháp vật lý nào?",
      options: [
        "Mở cửa phòng máy chủ để nhân viên dễ quan sát và không cần thẻ nhân viên",
        "Chỉ cài đặt phần mềm chống lừa đảo Netcraft trên máy tính của bảo vệ",
        "Hộ tống mọi khách đến thăm, khóa và giám sát Mail room, khóa phòng server và kiểm kê thiết bị thường xuyên",
        "Yêu cầu khách đến thăm tự ký tên vào sổ rồi tự do di chuyển giữa các tầng"
      ],
      correct: 2,
      explanation: "An ninh vật lý phải kết hợp kiểm soát ra vào (hộ tống khách), khóa các khu vực trọng yếu (Mail room, phòng máy) và kiểm kê thiết bị để phát hiện việc gắn thiết bị lạ hoặc mất cắp.",
      optionExplanations: [
        "SAI: Mở cửa phòng máy chủ và bỏ thẻ ID tạo điều kiện trực tiếp cho xâm nhập vật lý.",
        "SAI: Netcraft là công cụ trình duyệt chống phishing, không thay thế kiểm soát vật lý.",
        "ĐÚNG: Đây là các chiến lược phòng chống tương ứng cho văn phòng, Mail room và phòng máy trong bảng kiểm soát rủi ro.",
        "SAI: Để khách tự do đi lại là lỗ hổng lớn dẫn đến nghe lén, đánh cắp tài liệu hoặc thiết bị."
      ]
    },
    {
      id: "c4_q36",
      level: "medium",
      tag: "Mạng xã hội",
      question: "Kẻ tấn công thường tạo một nhóm giả mạo là 'nhân viên của công ty' trên mạng xã hội (như Facebook) nhằm mục đích chính là gì?",
      options: [
        "Hỗ trợ phòng nhân sự quảng bá thương hiệu tuyển dụng miễn phí",
        "Tăng tốc độ đường truyền truy cập mạng xã hội cho các thành viên",
        "Xóa bỏ toàn bộ dữ liệu trên máy chủ email nội bộ của doanh nghiệp",
        "Kết bạn và khai thác thông tin cá nhân, nghề nghiệp, kết nối của nhân viên để phục vụ các đòn tấn công SE hoặc xâm nhập vật lý"
      ],
      correct: 3,
      explanation: "Khi nhân viên tham gia nhóm giả, họ dễ chia sẻ ngày sinh, trường lớp, gia đình, bộ phận làm việc; kẻ tấn công dùng chi tiết đó để mạo danh rất thuyết phục.",
      optionExplanations: [
        "SAI: Kẻ tấn công không tạo nhóm giả vì mục đích tiếp thị cho doanh nghiệp.",
        "SAI: Nhóm trên mạng xã hội không ảnh hưởng đến tốc độ đường truyền mạng.",
        "SAI: Tạo nhóm giả không trực tiếp xóa được dữ liệu trên máy chủ nội bộ.",
        "ĐÚNG: Hồ sơ và nhóm giả giúp trích xuất thông tin cá nhân, tổ chức, nghề nghiệp và mạng lưới kết nối để tiến hành các bước tấn công tiếp theo."
      ]
    },
    {
      id: "c4_q37",
      level: "medium",
      tag: "Kinh tế - Xã hội",
      question: "Văn hóa 'chia sẻ quá mức' (oversharing) trên Facebook, TikTok như đăng ảnh thẻ nhân viên, vé máy bay có mã vạch, ảnh căn cước hoặc lịch trình đi du lịch dài ngày gây ra hệ lụy an ninh trực tiếp nào?",
      options: [
        "Cung cấp nguồn dữ liệu miễn phí cho kẻ xấu thực hiện trinh sát (footprinting), mạo danh và đánh cắp danh tính",
        "Giúp nền tảng mạng xã hội tự động kích hoạt chế độ bảo vệ tài khoản ngân hàng",
        "Làm giảm hoàn toàn khả năng kẻ xấu thực hiện các cuộc gọi lừa đảo",
        "Tăng cường mức độ mã hóa của hệ thống mạng nội bộ doanh nghiệp"
      ],
      correct: 0,
      explanation: "Thông tin tưởng chừng vô hại trên mạng xã hội (mẫu thẻ nhân viên, ngày sinh, nơi ở, thời điểm vắng nhà) lại là 'mỏ vàng' cho giai đoạn nghiên cứu của Social Engineering.",
      optionExplanations: [
        "ĐÚNG: Kẻ xấu thu thập ảnh thẻ để làm giả thẻ ID, lấy thông tin cá nhân để trả lời câu hỏi bảo mật hoặc lừa đảo nhắm mục tiêu.",
        "SAI: Đăng ảnh công khai không kích hoạt tính năng bảo vệ ngân hàng mà ngược lại làm tăng rủi ro.",
        "SAI: Lộ nhiều thông tin cá nhân khiến kịch bản gọi điện lừa đảo càng giống thật và dễ thành công hơn.",
        "SAI: Hành vi trên mạng xã hội không làm tăng cường mã hóa mạng doanh nghiệp."
      ]
    },
    {
      id: "c4_q38",
      level: "medium",
      tag: "Đánh cắp danh tính",
      question: "Trong kịch bản đánh cắp danh tính 3 bước kinh điển (ví dụ trường hợp Steven Charles trong bài giảng), kẻ gian đã sử dụng loại tài liệu nào thu được ở Bước 1 để xin cấp lại bằng lái xe mang ảnh của mình ở Bước 2?",
      options: [
        "Bản sao mã nguồn phần mềm kế toán của công ty nạn nhân",
        "Các hóa đơn tiện ích (điện, nước, điện thoại) bị đánh cắp qua Dumpster Diving hoặc trộm thư",
        "Bản ghi âm cuộc gọi quảng cáo từ các công ty viễn thông",
        "Mật khẩu Wi-Fi công cộng tại quán cà phê gần nhà nạn nhân"
      ],
      correct: 1,
      explanation: "Hóa đơn điện, nước, điện thoại thường được chấp nhận làm bằng chứng cư trú/danh tính ban đầu để làm thủ tục cấp đổi giấy tờ tùy thân có ảnh mới.",
      optionExplanations: [
        "SAI: Mã nguồn phần mềm không dùng làm bằng chứng cư trú tại cơ quan giao thông.",
        "ĐÚNG: Bước 1 kẻ gian lấy trộm hóa đơn điện thoại/điện/nước, sau đó dùng chúng làm bằng chứng danh tính xin cấp bằng lái thay thế với địa chỉ và ảnh mới.",
        "SAI: Cuộc gọi quảng cáo không có giá trị chứng minh danh tính.",
        "SAI: Mật khẩu Wi-Fi không thể dùng để xin cấp giấy phép lái xe."
      ]
    },
    {
      id: "c4_q39",
      level: "medium",
      tag: "Phòng chống",
      question: "Theo tài liệu, sau khi ban hành chính sách an ninh thông tin và tổ chức đào tạo cho nhân viên, bước ràng buộc trách nhiệm quan trọng tiếp theo doanh nghiệp nên thực hiện là gì?",
      options: [
        "Lưu giữ bản chính sách trong tủ khóa kín để nhân viên không sao chép",
        "Cho phép nhân viên tự quyết định có tuân thủ chính sách hay không tùy theo khối lượng việc",
        "Yêu cầu nhân viên ký một biên bản cam kết tuân thủ về an toàn thông tin",
        "Chỉ áp dụng chính sách cho bộ phận công nghệ thông tin, miễn trừ các phòng ban khác"
      ],
      correct: 2,
      explanation: "Chính sách tốt chỉ phát huy hiệu quả khi được phổ biến, đào tạo rõ ràng và có cam kết trách nhiệm bằng văn bản từ phía nhân viên.",
      optionExplanations: [
        "SAI: Chính sách không được phổ biến sẽ hoàn toàn vô nghĩa trong thực tế.",
        "SAI: Quy định an ninh phải mang tính bắt buộc thống nhất, không thể tùy chọn.",
        "ĐÚNG: Tài liệu nêu rõ sau khi được đào tạo, nhân viên phải ký biên bản cam kết về ATTT để nâng cao trách nhiệm thực thi.",
        "SAI: Social Engineering nhắm vào mọi phòng ban (lễ tân, kế toán, kinh doanh...), không riêng bộ phận IT."
      ]
    },
    {
      id: "c4_q40",
      level: "medium",
      tag: "Phòng chống",
      question: "Tại sao tài liệu khuyến nghị triển khai 'Xác thực hai thành phần' (2FA) đặc biệt cho các dịch vụ mạng có nguy cơ cao như VPN hoặc Modem Pool?",
      options: [
        "Vì 2FA giúp nhân viên không cần đặt mật khẩu phức tạp nữa",
        "Vì 2FA giúp máy tính chạy nhanh hơn khi truyền tải tệp tin dung lượng lớn",
        "Vì 2FA tự động phát hiện và ngăn chặn mọi hành vi lục thùng rác vật lý",
        "Vì ngay cả khi kẻ tấn công SE lừa lấy được mật khẩu cố định, chúng vẫn thiếu yếu tố xác thực thứ hai để xâm nhập"
      ],
      correct: 3,
      explanation: "Mật khẩu tĩnh dễ bị lộ qua Phishing, Shoulder Surfing hoặc gọi điện mạo danh; 2FA bổ sung thêm lớp rào cản quan trọng bảo vệ truy cập từ xa.",
      optionExplanations: [
        "SAI: 2FA là lớp bổ trợ, không thay thế yêu cầu đặt mật khẩu mạnh.",
        "SAI: 2FA là cơ chế xác thực bảo mật, không tăng tốc độ truyền dữ liệu.",
        "SAI: 2FA là kiểm soát kỹ thuật số, không ngăn chặn được Dumpster Diving vật lý.",
        "ĐÚNG: 2FA giảm thiểu thiệt hại khi mật khẩu cố định bị đánh cắp thông qua các thủ đoạn Social Engineering."
      ]
    },
    {
      id: "c4_q41",
      level: "medium",
      tag: "Phòng chống",
      question: "Dấu hiệu nào sau đây giúp người dùng nhận diện một Email giả mạo (Phishing Email)?",
      options: [
        "Sao chép logo tổ chức uy tín nhưng chứa liên kết dẫn tới trang lạ yêu cầu nhập mật khẩu hoặc gọi số điện thoại cung cấp số tài khoản",
        "Gửi từ tên miền chính thức nội bộ và nhắc nhân viên không bao giờ chia sẻ mật khẩu cho bất kỳ ai",
        "Thông báo lịch họp định kỳ hằng tuần của phòng ban không kèm liên kết đăng nhập lạ",
        "Biên lai xác nhận giao dịch đã ký số hợp lệ khớp với giao dịch người dùng vừa chủ động thực hiện"
      ],
      correct: 0,
      explanation: "Email phishing thường mạo danh ngân hàng, tổ chức tài chính hoặc người trong danh bạ, mượn logo thật để đánh lừa nạn nhân bấm liên kết giả hoặc gọi điện tiết lộ bí mật.",
      optionExplanations: [
        "ĐÚNG: Đây là tập hợp các dấu hiệu điển hình của email giả mạo được liệt kê trong bài giảng.",
        "SAI: Đây là thông báo nâng cao nhận thức an toàn thông tin hợp lệ.",
        "SAI: Email nội bộ thông thường không đòi hỏi thông tin mật hay chuyển hướng trang lạ.",
        "SAI: Xác nhận giao dịch khớp với thao tác chính chủ không mang dấu hiệu lừa đảo."
      ]
    },
    {
      id: "c4_q42",
      level: "medium",
      tag: "Thử nghiệm xâm nhập",
      question: "Trước khi tiến hành bất kỳ kịch bản thử nghiệm xâm nhập Social Engineering nào, điều kiện tiên quyết mang tính pháp lý và quản trị bắt buộc phải có là gì?",
      options: [
        "Mua sẵn phần mềm gián điệp thương mại để cài đặt lên toàn bộ máy nhân viên",
        "Có văn bản ủy quyền quản lý rõ ràng, chi tiết và xác định cụ thể phạm vi thử nghiệm",
        "Thông báo công khai trước ngày giờ tấn công giả lập trên trang chủ công ty",
        "Đăng ký tài khoản giả mạo mạo danh cơ quan nhà nước mà không cần xin phép"
      ],
      correct: 1,
      explanation: "Thử nghiệm SE liên quan trực tiếp đến quyền riêng tư và rủi ro pháp lý, nên bắt buộc phải có ủy quyền quản lý rõ ràng và giới hạn phạm vi cụ thể (phòng ban, nhân viên, mức độ xâm nhập vật lý).",
      optionExplanations: [
        "SAI: Cài phần mềm gián điệp bừa bãi là vi phạm đạo đức nghề nghiệp và pháp luật.",
        "ĐÚNG: Ủy quyền quản lý rõ ràng và phạm vi chi tiết là bước đầu tiên bắt buộc trong quy trình thử nghiệm SE.",
        "SAI: Thông báo rộng rãi làm mất tính khách quan của kiểm tra; chỉ ban lãnh đạo ủy quyền nắm thông tin.",
        "SAI: Mạo danh cơ quan nhà nước hoặc gửi phishing giả ngân hàng khi không được phép là hành vi vi phạm pháp luật."
      ]
    },
    {
      id: "c4_q43",
      level: "medium",
      tag: "Thử nghiệm xâm nhập",
      question: "Trong bài kiểm tra thử nghiệm SE qua Email, công cụ như 'ReadNotify' được đề cập trong tài liệu nhằm mục đích gì?",
      options: [
        "Mã hóa toàn bộ ổ cứng máy chủ để kiểm tra khả năng sao lưu của tổ chức",
        "Tự động chặn mọi thư điện tử gửi từ bên ngoài vào công ty",
        "Theo dõi phản ứng của mục tiêu (như việc mở email hoặc tương tác với tệp đính kèm thử nghiệm) để lập báo cáo",
        "Xóa dấu vết nhật ký đăng nhập trên máy chủ thư điện tử của doanh nghiệp"
      ],
      correct: 2,
      explanation: "Trong thử nghiệm SE có ủy quyền, người kiểm thử cần ghi nhận chính xác ai đã mở thư, mở tệp đính kèm hoặc phản hồi để đo lường mức độ nhận thức và đề xuất đào tạo.",
      optionExplanations: [
        "SAI: Mã hóa ổ cứng là hành vi của ransomware, không phải mục đích của ReadNotify trong thử nghiệm SE.",
        "SAI: Chặn email là chức năng của mail gateway/bộ lọc spam.",
        "ĐÚNG: ReadNotify hỗ trợ theo dõi việc người nhận mở email/tệp đính kèm thử nghiệm để tổng hợp số liệu đánh giá.",
        "SAI: Người thử nghiệm có ủy quyền phải lập báo cáo minh bạch, không xóa nhật ký hệ thống."
      ]
    },

    // ==================== MỨC 3: KHÓ (15 CÂU: c4_q44 - c4_q58) ====================
    {
      id: "c4_q44",
      level: "hard",
      tag: "Human-based",
      question: "Xét hai tình huống xâm nhập vật lý tại khu vực kiểm soát thẻ từ: (X) Kẻ lạ bê thùng tài liệu nặng, nhờ nhân viên quẹt thẻ giữ cửa mở với lý do 'quên thẻ ID ở nhà'; (Y) Kẻ lạ đeo thẻ giả và lặng lẽ bám sát đi qua cửa ngay trước khi khóa tự động đóng mà nhân viên phía trước không hay biết. Phân loại chính xác nhất theo giáo trình là gì?",
      options: [
        "(X) là Tailgating do có yếu tố giả mạo nhân viên nội bộ; (Y) là Piggybacking do bám sát ngay sau lưng người đi trước",
        "(X) là Reverse Social Engineering do nạn nhân chủ động mở cửa; (Y) là Tailgating do sử dụng thẻ định danh giả mạo",
        "(X) là Piggybacking do có sự tiếp tay giữ cửa của người có thẩm quyền; (Y) là Tailgating do lẻn vào không được phép",
        "(X) là Piggybacking do lợi dụng thẻ từ của khách vãng lai; (Y) là Eavesdropping do tiếp cận vật lý khu vực hạn chế"
      ],
      correct: 2,
      explanation: "Điểm phân biệt cốt lõi là sự đồng thuận/tiếp tay của người có thẩm quyền: Piggybacking có người hợp lệ giữ cửa mở cho kẻ gian, còn Tailgating là lẻn bám theo hoặc dùng thẻ giả mà không được cho phép.",
      optionExplanations: [
        "SAI: Đảo ngược bản chất hai khái niệm; tình huống có người giữ cửa giúp phải là Piggybacking.",
        "SAI: Reverse SE đòi hỏi chuỗi phá hoại – tiếp thị – hỗ trợ để nạn nhân tự tìm đến nhờ giúp đỡ.",
        "ĐÚNG: (X) có sự tiếp tay vô tình của người có thẩm quyền (Piggybacking), (Y) là lẻn vào trái phép (Tailgating).",
        "SAI: Eavesdropping là hành vi nghe lén hoặc chặn đọc hội thoại/kênh truyền, không phải lẻn qua cửa kiểm soát."
      ]
    },
    {
      id: "c4_q45",
      level: "hard",
      tag: "Human-based",
      question: "Xét các nhận định sau về Kỹ nghệ xã hội đảo ngược (Reverse Social Engineering) so với Mạo danh thông thường:\n(1) Kẻ tấn công chủ động tạo ra sự cố kỹ thuật (phá hoại) trước khi quảng bá mình là đơn vị hỗ trợ.\n(2) Chiều tiếp cận bị đảo ngược: nạn nhân tự tìm đến kẻ tấn công để nhờ xử lý và tự cung cấp thông tin.\n(3) Kẻ tấn công bắt buộc phải viện dẫn tên lãnh đạo cấp cao (bên ủy quyền thứ ba) để ép nạn nhân làm theo.\n(4) Quy trình chuẩn gồm 3 bước liên hoàn: Phá hoại (Sabotage), Tiếp thị (Marketing) và Hỗ trợ (Support).\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Các nhận định (1), (2) và (3)",
        "Các nhận định (1), (2) và (4)",
        "Các nhận định (2), (3) và (4)",
        "Các nhận định (1), (2), (3), (4)"
      ],
      correct: 1,
      explanation: "Reverse SE vận hành theo 3 bước Phá hoại → Tiếp thị → Hỗ trợ, khiến nạn nhân chủ động liên hệ kẻ tấn công mà không cần viện dẫn bên ủy quyền thứ ba.",
      optionExplanations: [
        "SAI: Nhận định (3) mô tả kỹ thuật Third-party authorization, không phải điều kiện bắt buộc của Reverse SE.",
        "ĐÚNG: Cả (1), (2) và (4) đều phản ánh chính xác bản chất và 3 giai đoạn của Reverse Social Engineering.",
        "SAI: Nhận định (3) sai vì Reverse SE dựa trên vị thế người hỗ trợ được nạn nhân tự tìm tới.",
        "SAI: Chứa nhận định sai (3) vì Reverse SE không yêu cầu viện dẫn bên ủy quyền thứ ba."
      ]
    },
    {
      id: "c4_q46",
      level: "hard",
      tag: "Human-based",
      question: "Nhận định nào sau đây SAI khi phân biệt cơ chế hoạt động và biện pháp phòng ngừa giữa Eavesdropping, Shoulder Surfing và Dumpster Diving?",
      options: [
        "Dumpster Diving đòi hỏi tiếp cận trực tiếp nạn nhân đang thao tác để quan sát mật khẩu hoặc mã PIN",
        "Shoulder Surfing có thể thực hiện từ xa bằng ống nhòm hoặc camera để nhìn trộm màn hình và bàn phím",
        "Eavesdropping bao gồm cả nghe lén hội thoại trực tiếp lẫn chặn đọc trái phép email, tin nhắn tức thời",
        "Cắt nhỏ tài liệu nhạy cảm trước khi hủy giải quyết trực tiếp rủi ro Dumpster Diving nhưng không ngăn Shoulder Surfing"
      ],
      correct: 0,
      explanation: "Dumpster Diving là lục tìm thông tin trong tài liệu đã bị vứt bỏ (thùng rác, thùng máy in), không phải quan sát trực tiếp nạn nhân đang nhập mật khẩu.",
      optionExplanations: [
        "ĐÚNG: Đây là nhận định SAI vì hành vi quan sát nạn nhân đang thao tác để lấy mật khẩu/PIN là Shoulder Surfing.",
        "SAI: Nhận định này đúng; Shoulder Surfing không chỉ đứng sát sau lưng mà còn có thể dùng thiết bị quang học từ xa.",
        "SAI: Nhận định này đúng; Eavesdropping bao phủ nghe trộm âm thanh, video, đường dây điện thoại và tin nhắn.",
        "SAI: Nhận định này đúng; máy hủy giấy chỉ bảo vệ tài liệu thải loại, còn Shoulder Surfing cần kính lọc nhìn trộm và ý thức che chắn."
      ]
    },
    {
      id: "c4_q47",
      level: "hard",
      tag: "Computer-based",
      question: "Xét 4 nhận định phân loại các kỹ thuật Computer-based Social Engineering:\n(1) Hoax là email cảnh báo giả về virus/trojan nhằm gây hoang mang và khiến người dùng làm theo hướng dẫn sai lệch.\n(2) Chain Letters hứa hẹn quà tặng miễn phí kèm điều kiện người nhận phải chuyển tiếp thư cho nhiều người khác.\n(3) Fake SMS Spying Tool lợi dụng sự tò mò muốn đọc trộm tin nhắn để dụ cài đặt tệp thực thi độc hại.\n(4) Smishing là kỹ thuật chèn cửa sổ Pop-up trên trình duyệt máy tính để ghi lại thao tác bàn phím.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Các nhận định (1), (2), (3), (4)",
        "Các nhận định (1), (3) và (4)",
        "Các nhận định (2), (3) và (4)",
        "Các nhận định (1), (2) và (3)"
      ],
      correct: 3,
      explanation: "Hoax, Chain Letters và Fake SMS Spying Tool được mô tả chính xác ở (1), (2), (3); còn Smishing là lừa đảo qua tin nhắn SMS, không phải Pop-up trình duyệt.",
      optionExplanations: [
        "SAI: Chứa nhận định sai (4) vì Smishing thực hiện qua tin nhắn SMS, không phải cửa sổ Pop-up trên trình duyệt.",
        "SAI: Thiếu (2) và chứa nhận định sai (4) về bản chất của Smishing.",
        "SAI: Thiếu (1) và chứa nhận định sai (4) khi đánh đồng Smishing với Pop-up.",
        "ĐÚNG: Ba nhận định (1), (2) và (3) phản ánh đúng đặc trưng kỹ thuật của từng dạng tấn công Computer-based."
      ]
    },
    {
      id: "c4_q48",
      level: "hard",
      tag: "Quy trình tấn công",
      question: "Trong một chiến dịch tấn công có mục tiêu, kẻ xấu thu thập sơ đồ nhân sự qua mạng xã hội (Hành động A), lọc ra một chuyên viên nhân sự hay phàn nàn về chế độ lương (Hành động B), trò chuyện đồng cảm suốt 3 tuần để tạo thân thiết (Hành động C), rồi khéo léo xin file danh sách tài khoản nội bộ (Hành động D). Nhận định nào sau đây mô tả đúng mối liên hệ giữa 4 hành động và 4 giai đoạn tấn công SE?",
      options: [
        "A thuộc Lựa chọn nạn nhân; B thuộc Nghiên cứu công ty mục tiêu; C thuộc Khai thác; D thuộc Phát triển mối quan hệ",
        "A thuộc Nghiên cứu công ty mục tiêu; B thuộc Lựa chọn nạn nhân; C thuộc Phát triển mối quan hệ; D thuộc Khai thác",
        "A thuộc Phát triển mối quan hệ; B thuộc Nghiên cứu công ty mục tiêu; C thuộc Lựa chọn nạn nhân; D thuộc Khai thác",
        "A thuộc Nghiên cứu công ty mục tiêu; B thuộc Phát triển mối quan hệ; C thuộc Lựa chọn nạn nhân; D thuộc Khai thác"
      ],
      correct: 1,
      explanation: "Quy trình 4 giai đoạn SE theo đúng trình tự: Nghiên cứu công ty mục tiêu (A) → Lựa chọn nạn nhân bất mãn (B) → Phát triển mối quan hệ tạo lòng tin (C) → Khai thác mối quan hệ (D).",
      optionExplanations: [
        "SAI: Đảo lộn thứ tự giữa hai bước đầu và hai bước cuối của quy trình SE.",
        "ĐÚNG: Khớp chính xác trình tự Nghiên cứu → Lựa chọn nạn nhân → Phát triển mối quan hệ → Khai thác.",
        "SAI: Không thể phát triển mối quan hệ trước khi nghiên cứu mục tiêu và chọn đối tượng cụ thể.",
        "SAI: Việc xác định nhân viên bất mãn là giai đoạn Lựa chọn nạn nhân, diễn ra trước khi Phát triển mối quan hệ."
      ]
    },
    {
      id: "c4_q49",
      level: "hard",
      tag: "Tâm lý & Dấu hiệu",
      question: "Nhân viên bàn trợ giúp (Help Desk) tiếp nhận một cuộc gọi yêu cầu đặt lại mật khẩu tài khoản quản trị. Hành vi nào sau đây của người gọi KHÔNG thuộc 5 dấu hiệu nhận diện tấn công Social Engineering kinh điển được nêu trong giáo trình?",
      options: [
        "Tạo áp lực thời gian khẩn cấp và yêu cầu bỏ qua bước xác minh thông thường để kịp buổi họp",
        "Đột ngột khen ngợi nhân viên hỗ trợ rất chuyên nghiệp nhằm hạ thấp sự cảnh giác trước khi xin thông tin",
        "Chủ động cung cấp số máy lẻ nội bộ chính thức để nhân viên hỗ trợ gọi lại xác minh qua tổng đài công ty",
        "Tỏ thái độ khó chịu, đe dọa báo cáo lãnh đạo cấp cao ngay khi nhân viên hỏi mã định danh để kiểm tra thẩm quyền"
      ],
      correct: 2,
      explanation: "5 dấu hiệu SE kinh điển gồm: tạo khẩn cấp, khen tặng bất ngờ, khó chịu/đe dọa khi bị hỏi thẩm quyền, yêu cầu phi chính thức và từ chối cung cấp số gọi lại.",
      optionExplanations: [
        "SAI: Tạo tình huống khẩn cấp và đưa yêu cầu phi chính thức là dấu hiệu SE điển hình.",
        "SAI: Khen tặng/ca ngợi bất ngờ là một trong 5 dấu hiệu SE nhằm thao túng cảm xúc nạn nhân.",
        "ĐÚNG: Chủ động cho số nội bộ chính thức để gọi lại xác minh là hành vi minh bạch, trái ngược với dấu hiệu né tránh số gọi lại của SE.",
        "SAI: Khó chịu hoặc đe dọa khi bị chất vấn thẩm quyền là dấu hiệu kinh điển của kẻ mạo danh."
      ]
    },
    {
      id: "c4_q50",
      level: "hard",
      tag: "Insider",
      question: "Một kế toán viên lâu năm đã âm thầm biển thủ ngân sách công ty trong suốt 2 năm mà không bị phát hiện vì người này vừa lập đề nghị thanh toán vừa tự phê duyệt chuyển khoản, đồng thời chưa từng bàn giao vị trí hay nghỉ phép dài ngày. Cặp biện pháp kiểm soát quản trị nào đánh trúng trực tiếp hai lỗ hổng gốc rễ này?",
      options: [
        "Tách biệt nhiệm vụ (Separation of Duties) và Luân phiên nhiệm vụ (Job Rotation)",
        "Phân loại thông tin (Data Classification) và Xác thực hai thành phần (2FA)",
        "Cắt nhỏ tài liệu giấy (Shredding) và Giám sát phòng thư tín (Mail Room)",
        "Lọc thư rác tại Mail Gateway và Kiểm tra liên kết bằng công cụ PhishTank"
      ],
      correct: 0,
      explanation: "Tách biệt nhiệm vụ ngăn một cá nhân vừa lập vừa duyệt lệnh chi; luân phiên nhiệm vụ buộc bàn giao định kỳ giúp người kế nhiệm sớm phát hiện sai phạm che giấu lâu dài.",
      optionExplanations: [
        "ĐÚNG: Hai biện pháp này phân tách quyền phê duyệt và tạo cơ chế kiểm tra chéo định kỳ, chặn đứng gian lận nội bộ kéo dài.",
        "SAI: Phân loại thông tin và 2FA không giải quyết việc một nhân viên hợp lệ nắm giữ cả hai khâu lập và duyệt chi.",
        "SAI: Đây là biện pháp an ninh vật lý chống Dumpster Diving và xâm nhập khu vực thư tín.",
        "SAI: Đây là lớp phòng thủ kỹ thuật chống Phishing từ bên ngoài, không xử lý lạm dụng quyền nội bộ."
      ]
    },
    {
      id: "c4_q51",
      level: "hard",
      tag: "Đánh cắp danh tính",
      question: "Trong quy trình đánh cắp danh tính 3 bước kinh điển (như trường hợp Steven Charles trong bài giảng), vì sao Bước 2 — sử dụng hóa đơn tiện ích đánh cắp để xin cấp lại bằng lái xe mang ảnh và địa chỉ mới của kẻ gian — được xem là mắt xích chuyển hóa nguy hiểm nhất?",
      options: [
        "Vì bằng lái xe giúp kẻ gian tự động vượt qua xác thực hai yếu tố để truy cập máy chủ ngân hàng",
        "Vì hóa đơn tiện ích chỉ còn hiệu lực chứng minh cư trú trong vòng 24 giờ sau khi lấy từ thùng rác",
        "Vì Bước 2 tự động xóa toàn bộ lịch sử tín dụng và hồ sơ cư trú hợp pháp của nạn nhân tại cơ quan nhà nước",
        "Vì nó biến thông tin cá nhân rời rạc thành giấy tờ có ảnh để mở thẻ tín dụng, vay tiền ở Bước 3"
      ],
      correct: 3,
      explanation: "Bước 1 chỉ thu thập dữ liệu cư trú rời rạc (hóa đơn); Bước 2 hợp thức hóa thành giấy tờ tùy thân có ảnh thật của kẻ gian, mở đường cho gian lận tài chính quy mô lớn ở Bước 3.",
      optionExplanations: [
        "SAI: Bằng lái xe là giấy tờ định danh cá nhân, không cấp quyền truy cập kỹ thuật vào máy chủ ngân hàng.",
        "SAI: Hóa đơn tiện ích không có giới hạn 24 giờ; vấn đề cốt lõi là vai trò hợp thức hóa danh tính của Bước 2.",
        "SAI: Hồ sơ gốc của nạn nhân không bị xóa, mà bị kẻ gian lợi dụng danh nghĩa để phát sinh nghĩa vụ nợ mới.",
        "ĐÚNG: Giấy tờ tùy thân có ảnh kẻ gian giúp vượt qua khâu đối chiếu danh tính trực tiếp khi mở thẻ tín dụng hoặc khoản vay."
      ]
    },
    {
      id: "c4_q52",
      level: "hard",
      tag: "Thử nghiệm xâm nhập",
      question: "Trong quy trình thử nghiệm xâm nhập Social Engineering (SE Penetration Testing) qua Email, Điện thoại và Trực tiếp (In Person), hành động nào sau đây VI PHẠM nguyên tắc pháp lý và quản trị bắt buộc của hoạt động kiểm thử?",
      options: [
        "Sử dụng công cụ theo dõi như ReadNotify trong kịch bản gửi email giả lập đã được phê duyệt để thống kê tỷ lệ mở thư",
        "Thực hiện cuộc gọi thử nghiệm đến bàn trợ giúp nhằm đánh giá quy trình xác minh mã PIN của nhân viên hỗ trợ",
        "Tự ý mở rộng kịch bản mạo danh cơ quan thuế và xâm nhập khu vực ngoài phạm vi văn bản ủy quyền để tăng độ chân thực",
        "Thử tiếp cận khu vực căng-tin và kiểm tra khả năng piggybacking tại lối ra vào thuộc phạm vi cho phép rồi lập báo cáo"
      ],
      correct: 2,
      explanation: "Mọi hoạt động thử nghiệm SE phải nằm tuyệt đối trong giới hạn văn bản ủy quyền quản lý và tuân thủ pháp luật; tự ý vượt phạm vi hoặc mạo danh cơ quan nhà nước trái phép là vi phạm nghiêm trọng.",
      optionExplanations: [
        "SAI: ReadNotify là công cụ hợp lệ được đề cập trong giáo trình để đo lường phản ứng email thử nghiệm.",
        "SAI: Kiểm tra bàn trợ giúp qua điện thoại là kịch bản thử nghiệm SE qua phone hợp lệ khi đã được ủy quyền.",
        "ĐÚNG: Vượt phạm vi ủy quyền và mạo danh cơ quan nhà nước trái phép vi phạm nghiêm trọng nguyên tắc pháp lý và đạo đức kiểm thử.",
        "SAI: Thử nghiệm In Person tại khu vực được phép kèm báo cáo minh bạch tuân thủ đúng quy trình chuẩn."
      ]
    },
    {
      id: "c4_q53",
      level: "hard",
      tag: "Phòng chống",
      question: "Xét các nhận định sau về tổ hợp biện pháp phòng chống Social Engineering trong doanh nghiệp:\n(1) Phòng thủ Anti-Phishing/Anti-Virus cần triển khai nhiều lớp tại cả Mail Gateway lẫn thiết bị đầu cuối (Endpoint).\n(2) Bảo vệ tổng đài PBX bao gồm kiểm soát cuộc gọi quốc tế/đường dài, lưu vết cuộc gọi và hạn chế chuyển cuộc gọi trái phép.\n(3) Gán mã PIN xác thực cho nhân viên hỗ trợ giúp tăng cường khả năng xác minh cho bàn trợ giúp (Help Desk).\n(4) Triển khai Netcraft và PhishTank trên trình duyệt giúp thay thế hoàn toàn nhu cầu hộ tống khách và khóa phòng máy chủ.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Các nhận định (1), (2), (3), (4)",
        "Các nhận định (1), (2) và (3)",
        "Các nhận định (2), (3) và (4)",
        "Các nhận định (1), (3) và (4)"
      ],
      correct: 1,
      explanation: "Các biện pháp (1), (2), (3) khớp chính xác bảng chiến lược phòng chống rủi ro trong giáo trình; còn (4) sai vì công cụ chống phishing không thể thay thế an ninh vật lý.",
      optionExplanations: [
        "SAI: Chứa nhận định sai (4) vì Netcraft/PhishTank chỉ chống web phishing, không ngăn được xâm nhập vật lý.",
        "ĐÚNG: Ba nhận định (1), (2) và (3) đều là chiến lược phòng thủ chuẩn cho Email, PBX và Help Desk.",
        "SAI: Chứa nhận định sai (4) và bỏ sót nguyên tắc phòng thủ nhiều lớp ở (1).",
        "SAI: Chứa nhận định sai (4) và bỏ sót biện pháp bảo vệ tổng đài PBX ở (2)."
      ]
    },
    {
      id: "c4_q54",
      level: "hard",
      tag: "Mạng xã hội",
      question: "Nhiều nhân viên tham gia một nhóm Facebook giả mạo 'Cộng đồng nhân sự công ty', vô tình chia sẻ ảnh thẻ nhân viên, sơ đồ phòng ban và tên phần mềm quản trị đang sử dụng. Nhóm 4 rủi ro trực tiếp nào đối với mạng doanh nghiệp trong giáo trình đang đồng thời hình thành từ tình huống này?",
      options: [
        "Ăn cắp dữ liệu, rò rỉ thông tin không cố ý, tạo tiền đề tấn công có mục tiêu và phơi bày lỗ hổng hệ thống mạng",
        "Đánh cắp danh tính qua hóa đơn rác, nghe lén tổng đài PBX, lỗi cấu hình tường lửa biên và quá tải băng thông LAN",
        "Phát tán thư dây chuyền Chain Letters, tấn công tràn bộ đệm máy chủ, hỏng hệ thống HVAC và mất bản sao lưu định kỳ",
        "Lạm dụng quyền quản trị của nhân viên nghỉ việc, giả mạo cửa sổ Pop-up, đánh tráo thiết bị mạng và mất tên miền chính"
      ],
      correct: 0,
      explanation: "Giáo trình chỉ rõ 4 rủi ro mạng xã hội đối với mạng công ty: ăn cắp dữ liệu, rò rỉ thông tin không cố ý, tấn công có mục tiêu (từ thăm dò sơ bộ) và lỗ hổng hệ thống mạng.",
      optionExplanations: [
        "ĐÚNG: Liệt kê chính xác 4 rủi ro đặc trưng mà việc sử dụng mạng xã hội thiếu kiểm soát gây ra cho mạng doanh nghiệp.",
        "SAI: Đánh cắp hóa đơn rác và nghe lén PBX không phải nhóm 4 rủi ro mạng xã hội trong tình huống này.",
        "SAI: Hỏng HVAC hay tràn bộ đệm máy chủ không phát sinh trực tiếp từ việc nhân viên chia sẻ trên nhóm Facebook giả.",
        "SAI: Không phản ánh đúng 4 nhóm rủi ro cốt lõi do oversharing trên mạng xã hội gây ra."
      ]
    },
    {
      id: "c4_q55",
      level: "hard",
      tag: "Thực tiễn",
      question: "Kẻ gian thu gom vỏ hộp giao hàng còn nguyên tem vận đơn (ghi họ tên, số điện thoại, địa chỉ, tên sản phẩm) tại thùng rác khu dân cư, sau đó gọi điện giả danh đơn vị vận chuyển đọc đúng thông tin đơn hàng để dụ nạn nhân bấm liên kết hoàn tiền và nhập mã OTP. Chuỗi kỹ thuật tấn công và biện pháp phòng ngừa tận gốc tương ứng là gì?",
      options: [
        "Shoulder Surfing kết hợp Hoax; phòng ngừa tận gốc bằng cách cài đặt bộ lọc Pop-up trên trình duyệt di động",
        "Piggybacking kết hợp Chain Letters; phòng ngừa tận gốc bằng cách đổi mật khẩu Wi-Fi gia đình định kỳ",
        "Eavesdropping kết hợp Fake SMS Spying Tool; phòng ngừa tận gốc bằng cách tắt thông báo tin nhắn trên màn hình khóa",
        "Dumpster Diving kết hợp Vishing/Phishing; phòng ngừa tận gốc bằng cách hủy bỏ tem vận đơn và xác minh qua kênh chính thức"
      ],
      correct: 3,
      explanation: "Thu thập vận đơn từ rác thải là Dumpster Diving; gọi điện mạo danh dẫn dụ bấm link là Vishing/Phishing. Phòng ngừa gốc rễ cần cắt/xóa thông tin trên vận đơn và không giao dịch qua link lạ.",
      optionExplanations: [
        "SAI: Không có hành vi nhìn trộm qua vai (Shoulder Surfing) hay email cảnh báo virus giả (Hoax).",
        "SAI: Piggybacking là xâm nhập vật lý qua cửa kiểm soát, còn Chain Letters là thư dây chuyền đòi chuyển tiếp.",
        "SAI: Dữ liệu lấy từ vỏ hộp rác chứ không phải nghe lén đường dây hay ứng dụng đọc trộm SMS giả.",
        "ĐÚNG: Xác định đúng chuỗi Dumpster Diving → Vishing/Phishing và biện pháp cắt đứt cả hai khâu."
      ]
    },
    {
      id: "c4_q56",
      level: "hard",
      tag: "Phòng chống",
      question: "Một doanh nghiệp áp dụng chính sách mật khẩu phức tạp và bật 2FA cho toàn bộ tài khoản email, nhưng nhân viên vẫn gửi nhầm tệp danh sách khách hàng độc quyền ra ngoài khi nhận được yêu cầu qua điện thoại từ người mạo danh đối tác. Lỗ hổng quản trị nào trong giáo trình giải thích chính xác thất bại này?",
      options: [
        "Doanh nghiệp chưa cài đặt tường lửa thế hệ mới và hệ thống phát hiện xâm nhập chuyên sâu tại cổng mạng biên",
        "Doanh nghiệp chưa nâng cấp phần mềm diệt virus trên máy chủ thư điện tử lên phiên bản thương mại có bản quyền",
        "Doanh nghiệp vẫn quản lý tài liệu kiểu ad-hoc tùy tiện và thiếu phân loại thông tin kèm xác minh",
        "Doanh nghiệp chưa triển khai công cụ ReadNotify để tự động rà soát và chặn các cuộc gọi điện thoại từ bên ngoài"
      ],
      correct: 2,
      explanation: "Khi quản lý tài liệu theo kiểu ad-hoc (tùy cơ ứng biến) và không phân loại mức độ nhạy cảm (tối mật, độc quyền, nội bộ, công cộng), nhân viên tự gửi dữ liệu hợp lệ ra ngoài khiến mật khẩu mạnh và 2FA trở nên vô hiệu.",
      optionExplanations: [
        "SAI: Tường lửa biên hay IDS không thể ngăn nhân viên dùng tài khoản hợp lệ chủ động gửi tệp đính kèm.",
        "SAI: Phần mềm diệt virus không nhận diện được việc chia sẻ tài liệu sạch nhưng sai đối tượng.",
        "ĐÚNG: Giáo trình nhấn mạnh phải thay thế quy trình ad-hoc bằng quản lý tài liệu có kiểm soát và phân loại thông tin rõ ràng.",
        "SAI: ReadNotify dùng theo dõi email trong thử nghiệm SE, không phải hệ thống chặn cuộc gọi điện thoại."
      ]
    },
    {
      id: "c4_q57",
      level: "hard",
      tag: "Insider",
      question: "Theo thống kê trong giáo trình, khoảng 60% các cuộc tấn công xảy ra từ phía sau tường lửa (Insider). Nhận định nào sau đây SAI về đặc điểm và biện pháp kiểm soát mối đe dọa nội bộ?",
      options: [
        "Nhân viên bị đình chỉ hoặc chấm dứt hợp đồng cần được thu hồi toàn bộ quyền truy cập hệ thống ngay lập tức",
        "Triển khai tường lửa biên hiện đại và mã hóa đường truyền Internet đủ để vô hiệu hóa phần lớn rủi ro nội bộ",
        "Các vụ lạm dụng nội bộ thường khởi nguồn từ cá nhân sống nội tâm, căng thẳng kéo dài và thất vọng với công việc",
        "Cần phối hợp đồng bộ quyền tối thiểu, kiểm toán định kỳ, sàng lọc tuyển dụng và tách biệt nhiệm vụ để giảm rủi ro"
      ],
      correct: 1,
      explanation: "Mối đe dọa nội bộ xuất phát từ phía sau tường lửa bởi người đã có quyền truy cập hợp pháp, nên tường lửa biên hay mã hóa đường truyền Internet không thể giải quyết gốc rễ vấn đề.",
      optionExplanations: [
        "SAI: Nhận định này đúng; chậm thu hồi tài khoản khi nhân sự nghỉ việc là lỗ hổng Insider rất phổ biến.",
        "ĐÚNG: Đây là nhận định SAI vì Insider hoạt động bên trong chu vi mạng bằng đặc quyền hợp lệ, vượt ngoài phạm vi ngăn chặn của tường lửa biên.",
        "SAI: Nhận định này đúng theo phân tích tâm lý nhóm nhân viên bất mãn trong giáo trình.",
        "SAI: Nhận định này đúng; không có giải pháp đơn lẻ nào chống được Insider mà cần kết hợp đa lớp."
      ]
    },
    {
      id: "c4_q58",
      level: "hard",
      tag: "Kinh tế - Xã hội",
      question: "Một doanh nghiệp chi 95% ngân sách ATTT cho tường lửa và hệ thống IDS, nhưng cắt bỏ hoàn toàn chi phí đào tạo nhận thức và diễn tập SE. Dưới góc độ kinh tế an ninh thông tin, đánh giá nào phản ánh chính xác nhất hệ quả của quyết định phân bổ ngân sách này?",
      options: [
        "Hiệu quả đầu tư (ROI) giảm mạnh vì một nhân viên bị lừa tiết lộ thông tin có thể vô hiệu hóa lớp hạ tầng đắt tiền",
        "Doanh nghiệp tối ưu hóa được chi phí vận hành dài hạn vì tường lửa thế hệ mới có thể tự động ngăn chặn mọi cuộc gọi Vishing",
        "Rủi ro sự cố chỉ tập trung ở bộ phận công nghệ thông tin, còn các phòng ban nghiệp vụ như kế toán và tiếp tân ít chịu ảnh hưởng",
        "Doanh nghiệp giảm được phần lớn nguy cơ tổn hại uy tín và kiện tụng pháp lý nhờ có bằng chứng đầu tư hạ tầng phần cứng lớn"
      ],
      correct: 0,
      explanation: "Con người là liên kết yếu nhất; đầu tư mất cân đối bỏ trống đào tạo nhận thức khiến toàn bộ khoản chi lớn cho thiết bị kỹ thuật dễ bị vượt qua hợp pháp bằng SE.",
      optionExplanations: [
        "ĐÚNG: Đào tạo nhận thức có chi phí nhỏ nhưng bảo vệ trực tiếp mắt xích yếu nhất, giúp phát huy giá trị của khoản đầu tư công nghệ.",
        "SAI: Tường lửa kỹ thuật không thể ngăn chặn hành vi thao túng tâm lý qua điện thoại (Vishing).",
        "SAI: Ngược lại, tiếp tân, kế toán và kinh doanh mới là những mục tiêu hàng đầu của tấn công SE.",
        "SAI: Mua sắm phần cứng đắt tiền không miễn trừ trách nhiệm pháp lý hay ngăn tổn hại uy tín khi rò rỉ dữ liệu xảy ra."
      ]
    },

    // ==================== MỨC 4: VẬN DỤNG CAO (7 CÂU: c4_q59 - c4_q65) ====================
    {
      id: "c4_q59",
      level: "expert",
      tag: "Thực tiễn",
      question: "Trong một vụ lừa đảo mạo danh email doanh nghiệp (BEC) gây thiệt hại 2 tỷ đồng: kẻ xấu theo dõi LinkedIn và lịch công tác trên Facebook của giám đốc, đăng ký tên miền gần giống đối tác rồi gửi email khẩn yêu cầu kế toán chuyển tiền sang tài khoản mới do 'tài khoản cũ đang kiểm toán'. Tổ hợp biện pháp nào phá vỡ đồng thời nhiều mắt xích nhất của chuỗi tấn công này?",
      options: [
        "Cài đặt công cụ ReadNotify trên máy kế toán, tắt toàn bộ mạng xã hội nội bộ và đổi mật khẩu Wi-Fi văn phòng hằng tuần",
        "Khóa chặt phòng thư tín vật lý, cắt nhỏ toàn bộ hóa đơn giấy và lắp kính chống nhìn trộm cho màn hình phòng kế toán",
        "Tăng băng thông tường lửa biên, yêu cầu nhân viên sử dụng mật khẩu dài 16 ký tự và kiểm kê thiết bị phòng máy chủ",
        "Hạn chế chia sẻ lịch trình công khai, lọc mạo danh tại Mail Gateway, bắt buộc xác minh đa kênh và tách biệt quyền duyệt chi"
      ],
      correct: 3,
      explanation: "Chuỗi BEC gồm 4 mắt xích: trinh sát mạng xã hội → gửi email tên miền giả → tạo áp lực đổi tài khoản → kế toán tự duyệt chuyển tiền. Tổ hợp biện pháp tương ứng chặn đứng ở từng khâu.",
      optionExplanations: [
        "SAI: ReadNotify dùng cho thử nghiệm SE, còn đổi mật khẩu Wi-Fi không ngăn được email tên miền giả từ bên ngoài.",
        "SAI: Đây là các kiểm soát vật lý chống Dumpster Diving và Shoulder Surfing, không đánh trúng chuỗi BEC qua email.",
        "SAI: Mật khẩu dài và kiểm kê phòng máy chủ không chặn được việc kế toán tự nguyện chuyển khoản theo email giả mạo.",
        "ĐÚNG: Phá vỡ trọn vẹn 4 mắt xích: giảm nguồn trinh sát, lọc email giả mạo, xác minh kênh độc lập và tách biệt phê duyệt."
      ]
    },
    {
      id: "c4_q60",
      level: "expert",
      tag: "Kinh tế - Xã hội",
      question: "Một kế toán trưởng nhận cuộc gọi video ngắn, hình ảnh hơi mờ và chập chờn từ tài khoản có khuôn mặt lẫn giọng nói giống hệt Tổng giám đốc (công nghệ Deepfake), yêu cầu chuyển gấp khoản đặt cọc bí mật trong 15 phút. Vì sao Deepfake nâng cấp mức độ nguy hiểm của SE và quy trình ứng phó chuẩn xác nhất là gì?",
      options: [
        "Vì Deepfake tự động vượt qua xác thực sinh trắc học ngân hàng; cần lập tức ngắt kết nối Internet của toàn bộ mạng nội bộ",
        "Vì Deepfake phá vỡ niềm tin trực giác qua hình ảnh/giọng nói; cần cúp máy, xác minh độc lập và tuân thủ quy trình duyệt chi",
        "Vì Deepfake ghi đè dữ liệu trên tổng đài PBX công ty; cần yêu cầu người gọi đọc lại số căn cước công dân ngay trên cuộc gọi đó",
        "Vì Deepfake khai thác lỗ hổng trình duyệt web; cần cài đặt tiện ích Netcraft và PhishTank trước khi thực hiện lệnh chuyển khoản"
      ],
      correct: 1,
      explanation: "Deepfake đánh sập cơ chế tin tưởng 'thấy mặt, nghe giọng' truyền thống; cách phòng thủ hiệu quả nhất là không xác minh trên chính kênh đáng ngờ mà phải gọi lại qua kênh độc lập và tuân thủ phê duyệt đa lớp.",
      optionExplanations: [
        "SAI: Deepfake không phá vỡ xác thực ngân hàng mà thao túng con người tự chuyển tiền; ngắt mạng nội bộ không đúng trọng tâm.",
        "ĐÚNG: Xác minh độc lập ngoài băng (out-of-band) và tuân thủ quy trình duyệt chi chuẩn hóa là hàng rào hữu hiệu trước Deepfake.",
        "SAI: Hỏi thêm thông tin ngay trong cuộc gọi giả vẫn dễ bị kẻ tấn công có dữ liệu trinh sát trả lời khớp.",
        "SAI: Netcraft và PhishTank dùng kiểm tra URL phishing trên trình duyệt, không phát hiện được cuộc gọi video Deepfake."
      ]
    },
    {
      id: "c4_q61",
      level: "expert",
      tag: "Thực tiễn",
      question: "Ban quản trị một doanh nghiệp khẳng định: 'Vì toàn bộ nhân viên đã bắt buộc sử dụng xác thực hai yếu tố (2FA bằng mã OTP qua SMS) cho VPN và Email, tổ chức đã loại bỏ hoàn toàn nguy cơ bị chiếm đoạt tài khoản qua Social Engineering'. Luận điểm phản biện kỹ thuật – hành vi nào dưới đây chính xác nhất?",
      options: [
        "SMS-OTP chỉ bảo vệ phiên đăng nhập qua mạng có dây nội bộ, còn khi truy cập từ mạng không dây công cộng hệ thống tự bỏ qua bước OTP",
        "Mã OTP gửi qua SMS có thể bị giải mã trực tiếp bằng phần mềm chống lừa đảo Netcraft nếu người dùng không đổi mật khẩu mỗi tuần",
        "Kẻ tấn công vẫn có thể lừa nạn nhân cung cấp OTP theo thời gian thực qua phishing/vishing hoặc đánh cắp danh tính chiếm SIM",
        "Cơ chế 2FA chỉ phát huy tác dụng khi doanh nghiệp đồng thời áp dụng kỹ thuật cắt nhỏ tài liệu giấy và giám sát phòng thư tín vật lý"
      ],
      correct: 2,
      explanation: "2FA giảm đáng kể rủi ro lộ mật khẩu tĩnh nhưng không miễn nhiễm tuyệt đối: tấn công Real-time Phishing/Vishing hoặc SIM-swapping qua đánh cắp danh tính vẫn vượt qua được SMS-OTP nếu con người mất cảnh giác.",
      optionExplanations: [
        "SAI: 2FA hoạt động độc lập với việc kết nối qua mạng có dây hay không dây.",
        "SAI: Netcraft là công cụ phòng chống phishing, không phải công cụ giải mã OTP.",
        "ĐÚNG: Phản ánh đúng giới hạn của 2FA qua SMS trước thao túng thời gian thực và đánh cắp danh tính chiếm SIM.",
        "SAI: Hiệu quả của 2FA không phụ thuộc vào việc cắt giấy hay khóa phòng thư tín, dù các biện pháp này bổ trợ nhau."
      ]
    },
    {
      id: "c4_q62",
      level: "expert",
      tag: "Insider",
      question: "Một tập đoàn sản xuất phát hiện bản vẽ thiết kế sản phẩm mới bị rò rỉ sang đối thủ. Điều tra kỹ thuật xác nhận không có dấu hiệu đột nhập từ bên ngoài, không có email phishing lọt qua Mail Gateway và không phát hiện mã độc trên Endpoint. Giả thuyết nguyên nhân và tổ hợp kiểm soát khắc phục nào phù hợp nhất với giáo trình?",
      options: [
        "Khả năng cao do nhân viên bất mãn hoặc gián điệp cài cắm qua tuyển dụng; cần phối hợp tối thiểu đặc quyền, tách biệt/luân phiên nhiệm vụ, kiểm toán và sàng lọc nhân sự",
        "Khả năng cao do lỗ hổng cửa sổ Pop-up trên trình duyệt kế toán; cần cập nhật trình duyệt, bật bộ chặn quảng cáo và tăng độ phức tạp mật khẩu Wi-Fi",
        "Khả năng cao do kẻ xấu thực hiện Dumpster Diving tại cổng bảo vệ; cần lắp đặt thêm hệ thống phát hiện xâm nhập IDS và tường lửa lớp ứng dụng",
        "Khả năng cao do tấn công Reverse Social Engineering vào tổng đài PBX; cần hạn chế cuộc gọi quốc tế, lưu vết cuộc gọi và gán mã PIN cho lễ tân"
      ],
      correct: 0,
      explanation: "Khi đã loại trừ xâm nhập kỹ thuật từ bên ngoài, khả năng cao nhất là Insider (nhân viên bất mãn hoặc nội gián tuyển dụng). Phòng chống Insider đòi hỏi phối hợp đa lớp từ nhân sự, phân quyền đến kiểm toán.",
      optionExplanations: [
        "ĐÚNG: Khớp hai kịch bản Insider điển hình trong giáo trình và nguyên tắc kết hợp đồng bộ nhiều lớp kiểm soát.",
        "SAI: Kết quả điều tra đã loại trừ mã độc Endpoint và xâm nhập từ bên ngoài.",
        "SAI: IDS và tường lửa lớp ứng dụng không phải biện pháp khắc phục lỗ hổng vứt tài liệu giấy ra thùng rác.",
        "SAI: Kiểm soát tổng đài PBX không ngăn được hành vi tuồn bản vẽ thiết kế nội bộ sang đối thủ."
      ]
    },
    {
      id: "c4_q63",
      level: "expert",
      tag: "Thử nghiệm xâm nhập",
      question: "Sau đợt diễn tập Phishing có ủy quyền với 500 nhân viên (theo dõi bằng ReadNotify), báo cáo ghi nhận 22% nhân viên mở liên kết và 8% nhập mật khẩu. Lãnh đạo đề xuất công khai danh sách 8% nhân viên này lên bảng tin toàn công ty kèm cắt thưởng để răn đe. Dưới góc độ quản trị rủi ro SE và Insider, phân tích nào sau đây chuẩn xác nhất?",
      options: [
        "Nên thực hiện đề xuất vì kỷ luật công khai là yêu cầu bắt buộc của quy trình thử nghiệm xâm nhập SE nhằm đảm bảo tính răn đe",
        "Nên công khai danh sách nhưng chỉ gửi riêng cho phòng tiếp tân và bàn trợ giúp để các bộ phận này rút kinh nghiệm trực tiếp",
        "Không nên tổ chức diễn tập Phishing nội bộ nữa vì tỷ lệ 22% cho thấy phương pháp thử nghiệm SE gây mất ổn định vận hành",
        "Không nên bêu tên vì mục tiêu thử nghiệm SE là đào tạo nhận thức; trừng phạt công khai dễ tạo nhân viên bất mãn và tâm lý giấu sự cố"
      ],
      correct: 3,
      explanation: "Thử nghiệm SE nhằm nâng cao nhận thức và gia cố kỹ thuật (như 2FA), không nhằm làm bẽ mặt nhân viên. Bêu tên công khai gây căng thẳng, làm tăng nguy cơ bất mãn (Insider) và khiến nhân viên giấu nhẹm khi bị lừa thật.",
      optionExplanations: [
        "SAI: Giáo trình nhấn mạnh bảo vệ quyền riêng tư và mục tiêu đào tạo tích cực, không yêu cầu bêu tên trừng phạt.",
        "SAI: Chia sẻ danh sách vi phạm cho phòng ban khác vẫn vi phạm nguyên tắc bảo mật danh tính và gây phản tác dụng.",
        "SAI: Tỷ lệ 22% chính là bằng chứng cho thấy doanh nghiệp rất cần duy trì diễn tập và đào tạo định kỳ.",
        "ĐÚNG: Bảo mật danh tính kết hợp đào tạo bổ sung và triển khai 2FA giúp xây dựng văn hóa báo cáo sự cố an toàn."
      ]
    },
    {
      id: "c4_q64",
      level: "expert",
      tag: "Kinh tế - Xã hội",
      question: "Xét các nhận định pháp lý và xã hội liên quan đến Social Engineering tại Việt Nam hiện nay:\n(1) Nếu nhân viên bị lừa SE làm lộ danh sách khách hàng, doanh nghiệp vẫn chịu trách nhiệm tuân thủ bảo vệ dữ liệu cá nhân (như Nghị định 13/2023/NĐ-CP) nếu thiếu kiểm soát kỹ thuật và tổ chức.\n(2) Cho thuê hoặc bán tài khoản ngân hàng, SIM chính chủ để lấy hoa hồng có thể đẩy chính chủ vào rủi ro bị đánh cắp danh tính và chịu trách nhiệm hành chính hoặc hình sự.\n(3) Doanh nghiệp chỉ cần chứng minh mình là nạn nhân của tội phạm lừa đảo bên ngoài thì mặc nhiên được miễn trừ mọi nghĩa vụ báo cáo sự cố dữ liệu.\n(4) Việc chia sẻ quá mức (oversharing) thông tin cá nhân lên mạng xã hội làm gia tăng trực tiếp hiệu quả của giai đoạn nghiên cứu trong tấn công SE.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Các nhận định (1), (2) và (3)",
        "Các nhận định (1), (2) và (4)",
        "Các nhận định (2), (3) và (4)",
        "Các nhận định (1), (2), (3), (4)"
      ],
      correct: 1,
      explanation: "Doanh nghiệp không được miễn trừ trách nhiệm nếu thiếu biện pháp bảo vệ dữ liệu tối thiểu (1); bán/cho thuê tài khoản tiếp tay rửa tiền lừa đảo gây hệ lụy pháp lý nặng (2); oversharing cung cấp dữ liệu trinh sát miễn phí (4).",
      optionExplanations: [
        "SAI: Nhận định (3) là bẫy tư duy sai lầm; tổ chức vẫn có nghĩa vụ báo cáo sự cố và chịu trách nhiệm nếu buông lỏng quản trị.",
        "ĐÚNG: Cả (1), (2) và (4) đều phản ánh chính xác khung pháp lý và thực tiễn rủi ro kinh tế – xã hội của SE.",
        "SAI: Chứa nhận định sai (3) và thiếu nhận định đúng (1) về trách nhiệm bảo vệ dữ liệu cá nhân.",
        "SAI: Chứa nhận định sai (3) vì doanh nghiệp không mặc nhiên được miễn trừ nghĩa vụ báo cáo và bảo vệ dữ liệu."
      ]
    },
    {
      id: "c4_q65",
      level: "expert",
      tag: "Kinh tế - Xã hội",
      question: "Vận dụng tư duy tổng thể của chuyên gia Bruce Schneier kết thúc bài giảng ('Công nghệ đơn lẻ không giải quyết được vấn đề bảo mật'), hãy chọn phương án ghép cặp ĐÚNG NHẤT giữa 3 nhóm rủi ro SE và 3 trụ cột phòng thủ tương ứng (Con người – Quy trình/Chính sách – Công nghệ):",
      options: [
        "Mạo danh Help Desk → Cắt nhỏ giấy tờ văn phòng; Phishing Email → Tách biệt nhiệm vụ; Nhân viên nghỉ việc → Công cụ Netcraft",
        "Tailgating vật lý → Triển khai 2FA cho VPN; Dumpster Diving → Lọc tại Mail Gateway; BEC → Bật chặn cửa sổ Pop-up trình duyệt",
        "Help Desk → Đào tạo & mã PIN; Phishing → Lọc Mail Gateway/Endpoint & 2FA; Insider → Quyền tối thiểu, tách biệt & kiểm toán",
        "Reverse SE → Bêu tên nhân viên vi phạm; Identity Theft → Đổi mật khẩu Wi-Fi nội bộ; Eavesdropping → Xóa toàn bộ nhật ký PBX"
      ],
      correct: 2,
      explanation: "Phòng thủ SE hiệu quả đòi hỏi đặt đúng trụ cột kiểm soát cho đúng bề mặt tấn công: quy trình/con người cho Help Desk, công nghệ nhiều lớp cho Phishing và quản trị phân quyền/kiểm toán cho Insider.",
      optionExplanations: [
        "SAI: Ghép sai hoàn toàn chức năng của từng lớp kiểm soát với bề mặt tấn công tương ứng.",
        "SAI: 2FA cho VPN không chặn Tailgating vật lý, Mail Gateway không ngăn lục thùng rác và Pop-up blocker không giải quyết BEC.",
        "ĐÚNG: Mọi cặp ghép đều khớp chặt chẽ giữa cơ chế tấn công và trụ cột Con người – Quy trình – Công nghệ.",
        "SAI: Bêu tên gây phản tác dụng, đổi Wi-Fi không ngăn đánh cắp danh tính và xóa nhật ký PBX làm mất dấu vết điều tra."
      ]
    }
  ]
});
