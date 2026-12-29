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
      tag: "Thực tiễn",
      question: "Một nhân viên bàn trợ giúp nhận được cuộc gọi từ người tự xưng thuộc phòng marketing: 'Tôi sắp thuyết trình dự án quảng cáo lớn, quên mật khẩu rồi, nếu không vào kịp sếp sẽ đuổi việc tôi mất, làm ơn đặt lại giúp ngay!'. Phân tích tình huống này, kẻ gọi điện đang khai thác cơ chế tâm lý nào và rủi ro gì sẽ xảy ra nếu nhân viên đồng ý?",
      options: [
        "Khai thác lòng thương cảm và sự khẩn cấp; hậu quả là vô tình mở lối truy cập trái phép vào mạng nội bộ doanh nghiệp",
        "Khai thác lỗi cấu hình định tuyến BGP; hậu quả là sập trang web thương mại điện tử",
        "Khai thác lỗ hổng phần cứng bàn phím; hậu quả là hỏng thiết bị đầu cuối",
        "Khai thác sai sót trong hợp đồng lao động; hậu quả là giảm năng suất làm việc của phòng marketing"
      ],
      correct: 0,
      explanation: "Tình huống lấy từ ví dụ kinh điển trong tài liệu: kẻ tấn công viện lý do bị đuổi việc để đánh vào lòng trắc ẩn và áp lực thời gian, khiến nhân viên bàn trợ giúp bỏ qua quy trình xác minh danh tính.",
      optionExplanations: [
        "ĐÚNG: Kẻ tấn công dùng cảm xúc tội nghiệp kết hợp áp lực khẩn cấp để khiến Help Desk đặt lại mật khẩu, tạo lối vào mạng nội bộ.",
        "SAI: Không có bất kỳ thao tác kỹ thuật nào lên giao thức định tuyến BGP trong tình huống này.",
        "SAI: Tình huống không liên quan đến lỗi phần cứng thiết bị.",
        "SAI: Hậu quả cốt lõi ở đây là lộ lọt quyền truy cập hệ thống thông tin, không phải vấn đề hợp đồng lao động."
      ]
    },
    {
      id: "c4_q45",
      level: "hard",
      tag: "Kinh tế - Xã hội",
      question: "Trong làn sóng lừa đảo 'việc nhẹ lương cao' (tuyển cộng tác viên chốt đơn thương mại điện tử, nghe nhạc nhận hoa hồng) tại Việt Nam, thủ đoạn tâm lý nào tương đồng trực tiếp với các hành vi dễ bị tấn công trong lý thuyết Social Engineering?",
      options: [
        "Đe dọa cắt nguồn điện và đường truyền Internet của doanh nghiệp nếu không hợp tác",
        "Thu hút nạn nhân bằng lợi ích đầy hứa hẹn ban đầu, xây dựng lòng tin bằng khoản thưởng nhỏ rồi khai thác số tiền lớn",
        "Sử dụng kỹ thuật nghe lén vật lý tại trụ sở ngân hàng để lấy mã xác thực",
        "Khai thác lỗi tràn bộ đệm trong ứng dụng ngân hàng di động của nạn nhân"
      ],
      correct: 1,
      explanation: "Kẻ lừa đảo vận dụng đúng chu trình SE: nghiên cứu nhu cầu tìm thêm thu nhập -> tạo hứa hẹn hấp dẫn -> phát triển lòng tin (trả hoa hồng thật vài lần đầu) -> khai thác tài chính quy mô lớn.",
      optionExplanations: [
        "SAI: Lừa đảo cộng tác viên không dùng hình thức đe dọa cắt hạ tầng điện/mạng.",
        "ĐÚNG: Đây là sự vận dụng trực tiếp yếu tố 'thu hút bằng lời hứa hẹn' kết hợp giai đoạn 'phát triển mối quan hệ rồi khai thác'.",
        "SAI: Thủ đoạn diễn ra trên không gian mạng/nhóm chat, không phải nghe lén vật lý tại ngân hàng.",
        "SAI: Nạn nhân tự nguyện chuyển khoản do bị thao túng tâm lý chứ không phải bị khai thác lỗi phần mềm."
      ]
    },
    {
      id: "c4_q46",
      level: "hard",
      tag: "Kinh tế - Xã hội",
      question: "Tội phạm mạng gần đây kết hợp công nghệ Deepfake (giả giọng nói, khuôn mặt qua cuộc gọi video ngắn mờ, chập chờn) để mạo danh người thân hoặc giám đốc yêu cầu chuyển tiền gấp. Tại sao hình thức này làm tăng mạnh tỷ lệ thành công của Social Engineering?",
      options: [
        "Vì Deepfake có thể tự động vượt qua tường lửa và giải mã giao dịch ngân hàng",
        "Vì cuộc gọi video khiến ngân hàng tự động bỏ qua bước xác thực sinh trắc học",
        "Vì nó phá vỡ cơ chế kiểm chứng trực giác bằng hình ảnh/âm thanh quen thuộc, khuếch đại niềm tin và áp lực khẩn cấp",
        "Vì người dùng không thể ngắt cuộc gọi video một khi kẻ xấu đã kết nối"
      ],
      correct: 2,
      explanation: "Trước đây người dùng tin rằng 'nhìn thấy mặt, nghe thấy giọng' là đủ xác thực; Deepfake vô hiệu hóa niềm tin trực giác đó, đòi hỏi phải xác minh lại bằng kênh độc lập hoặc câu hỏi bí mật.",
      optionExplanations: [
        "SAI: Deepfake là công nghệ tổng hợp nội dung truyền thông, không giải mã được giao dịch ngân hàng.",
        "SAI: Ngân hàng vẫn giữ nguyên cơ chế xác thực; chính nạn nhân tự thực hiện chuyển tiền.",
        "ĐÚNG: Deepfake đánh trực diện vào cảm giác tin cậy từ khuôn mặt/giọng nói quen thuộc, kết hợp kịch bản khẩn cấp khiến nạn nhân mất cảnh giác.",
        "SAI: Người dùng hoàn toàn có thể cúp máy và gọi lại qua số điện thoại chính thức để kiểm chứng."
      ]
    },
    {
      id: "c4_q47",
      level: "hard",
      tag: "Human-based",
      question: "Một đối tượng cố tình làm hỏng nhẹ máy in mạng của một phòng ban, sau đó gửi danh thiếp quảng cáo dịch vụ sửa chữa nội bộ giá ưu đãi/hỗ trợ nhanh. Khi nhân viên phòng ban tự gọi điện nhờ khắc phục và cung cấp thông tin đăng nhập máy tính theo yêu cầu 'kiểm tra cấu hình', đối tượng đã thực hiện trọn vẹn 3 bước của kỹ thuật nào?",
      options: [
        "Tailgating (Bám đuôi vật lý)",
        "Dumpster Diving (Lục tìm rác thải)",
        "Chain Letters (Thư dây chuyền)",
        "Reverse Social Engineering (Phá hoại → Tiếp thị → Hỗ trợ)"
      ],
      correct: 3,
      explanation: "Đây là mô hình 3 bước chuẩn của Reverse Social Engineering: chủ động gây sự cố (phá hoại), quảng bá mình là người giải quyết (tiếp thị) và thu thập thông tin khi nạn nhân tự tìm đến (hỗ trợ).",
      optionExplanations: [
        "SAI: Tailgating là lẻn qua cửa kiểm soát vật lý, không gồm chuỗi phá hoại – tiếp thị – hỗ trợ.",
        "SAI: Dumpster Diving là tìm thông tin trong thùng rác.",
        "SAI: Chain Letters là email yêu cầu chuyển tiếp để nhận quà.",
        "ĐÚNG: Tình huống phản ánh đầy đủ ba yếu tố của Reverse Social Engineering là phá hoại, tiếp thị và hỗ trợ công nghệ."
      ]
    },
    {
      id: "c4_q48",
      level: "hard",
      tag: "Mạng xã hội",
      question: "Một doanh nghiệp không ban hành quy định sử dụng mạng xã hội cho nhân viên. Nhân viên thường xuyên đăng ảnh góc làm việc (lộ giấy nhớ dán màn hình), chia sẻ tên phần mềm quản trị đang dùng và kết bạn với tài khoản lạ tự xưng là 'đồng nghiệp chi nhánh mới'. Bốn rủi ro mạng xã hội nào đối với mạng doanh nghiệp trong tài liệu đang đồng thời xuất hiện?",
      options: [
        "Ăn cắp dữ liệu, vô tình rò rỉ thông tin nhạy cảm, bị thăm dò phục vụ tấn công có mục tiêu và phơi bày lỗ hổng hệ thống",
        "Mất điện lưới văn phòng, hỏng ổ cứng máy chủ, chậm mạng LAN và hết dung lượng lưu trữ",
        "Vi phạm bản quyền phông chữ, tăng chi phí in ấn, giảm tương tác tiếp thị và lỗi hiển thị web",
        "Đóng băng tài khoản ngân hàng, mất quyền sử dụng tên miền, lỗi phần mềm kế toán và hỏng máy in"
      ],
      correct: 0,
      explanation: "Tài liệu chỉ ra 4 rủi ro chính của mạng xã hội đối với mạng công ty: ăn cắp dữ liệu, rò rỉ thông tin không cố ý, tấn công có mục tiêu (từ dữ liệu thăm dò sơ bộ) và lỗ hổng hệ thống mạng.",
      optionExplanations: [
        "ĐÚNG: Hành vi chia sẻ thiếu kiểm soát hội tụ đủ 4 rủi ro cốt lõi mà mạng xã hội gây ra cho mạng doanh nghiệp.",
        "SAI: Các sự cố hạ tầng vật lý này không xuất phát từ việc nhân viên dùng mạng xã hội.",
        "SAI: Đây là các vấn đề vận hành văn phòng, không phải 4 rủi ro bảo mật của mạng xã hội.",
        "SAI: Không phải nhóm rủi ro đặc trưng được phân tích trong mục rủi ro mạng xã hội."
      ]
    },
    {
      id: "c4_q49",
      level: "hard",
      tag: "Thực tiễn",
      question: "Một nhân viên kinh doanh vừa nhận thông báo chấm dứt hợp đồng do xung đột với quản lý, nhưng tài khoản truy cập hệ thống CRM chứa dữ liệu khách hàng vẫn chưa bị thu hồi trong 5 ngày tiếp theo. Lỗ hổng quản trị nào trong các biện pháp phòng chống Social Engineering & Insider đã xảy ra?",
      options: [
        "Thiếu công cụ chống lừa đảo PhishTank trên trình duyệt",
        "Thiếu quy trình xử lý đình chỉ/thôi việc đúng đắn và kiểm soát đặc quyền truy cập kịp thời",
        "Thiếu bộ lọc cửa sổ Pop-up trên mạng không dây công cộng",
        "Thiếu hệ thống điều hòa HVAC dự phòng tại phòng máy chủ"
      ],
      correct: 1,
      explanation: "Tài liệu nhấn mạnh nhân viên bị thôi việc/đình chỉ là nhóm tiềm ẩn nguy cơ rò rỉ hoặc bán thông tin rất cao, do đó phải có quy trình thu hồi quyền truy cập ngay lập tức khi chấm dứt công việc.",
      optionExplanations: [
        "SAI: PhishTank dùng để phát hiện URL phishing, không quản lý vòng đời tài khoản nhân viên nghỉ việc.",
        "ĐÚNG: Không thu hồi quyền ngay khi đình chỉ/thôi việc tạo cơ hội cho nhân viên bất mãn đánh cắp dữ liệu CRM.",
        "SAI: Chặn Pop-up không giải quyết quyền truy cập hợp lệ vẫn còn hiệu lực của nhân viên cũ.",
        "SAI: Hệ thống HVAC thuộc hạ tầng môi trường vật lý, không liên quan đến quản trị tài khoản."
      ]
    },
    {
      id: "c4_q50",
      level: "hard",
      tag: "Kinh tế - Xã hội",
      question: "Xét về tác động kinh tế - xã hội, tại sao một sự cố Social Engineering dẫn đến rò rỉ dữ liệu khách hàng ở ngân hàng hoặc sàn thương mại điện tử thường gây thiệt hại lớn hơn nhiều so với giá trị tiền bị đánh cắp trực tiếp?",
      options: [
        "Vì ngân hàng buộc phải thay mới toàn bộ máy tính cá nhân của mọi khách hàng",
        "Vì nhân viên công nghệ thông tin sẽ không thể sử dụng lại ngôn ngữ lập trình cũ",
        "Vì tổ chức còn đối mặt với tổn hại uy tín, mất niềm tin thị trường, kiện tụng pháp lý, xử phạt hành chính và nguy cơ đóng cửa",
        "Vì toàn bộ hạ tầng cáp quang quốc tế của quốc gia sẽ bị gián đoạn hoạt động"
      ],
      correct: 2,
      explanation: "Tài liệu liệt kê 6 nhóm tác động lên tổ chức: mất mát kinh tế, mất quyền riêng tư, nguy cơ phá hoại/khủng bố, kiện tụng và thủ tục pháp lý, tổn hại uy tín, và nguy cơ đóng cửa tạm thời hoặc vĩnh viễn.",
      optionExplanations: [
        "SAI: Doanh nghiệp không phải thay máy tính cho toàn bộ khách hàng khi xảy ra rò rỉ dữ liệu.",
        "SAI: Ngôn ngữ lập trình không bị vô hiệu hóa sau sự cố SE.",
        "ĐÚNG: Thiệt hại gián tiếp về uy tín, khách hàng rời bỏ, chi phí pháp lý/bồi thường và nguy cơ ngừng hoạt động thường vượt xa tổn thất tài chính ban đầu.",
        "SAI: Sự cố rò rỉ dữ liệu của một tổ chức không làm đứt cáp quang quốc tế."
      ]
    },
    {
      id: "c4_q51",
      level: "hard",
      tag: "Phòng chống",
      question: "Một doanh nghiệp chỉ triển khai chính sách mật khẩu mạnh (đổi định kỳ, phức tạp, khóa sau nhiều lần nhập sai) nhưng lại bỏ qua kiểm soát 'Thay đổi công tác quản lý tài liệu' (vẫn xử lý kiểu ad-hoc tùy tiện) và không phân loại thông tin. Điểm yếu nào vẫn còn tồn tại?",
      options: [
        "Kẻ tấn công sẽ dễ dàng bẻ khóa thuật toán mã hóa SSL bằng siêu máy tính",
        "Máy chủ thư điện tử sẽ không thể gửi email ra bên ngoài doanh nghiệp",
        "Hệ thống xác thực hai yếu tố sẽ tự động vô hiệu hóa sau 30 ngày",
        "Nhân viên vẫn dễ bị thuyết phục chia sẻ tài liệu mật qua email, điện thoại hoặc bản in vì không có quy trình chuẩn và mức phân loại rõ ràng"
      ],
      correct: 3,
      explanation: "Quy trình quản lý ad-hoc (tùy cơ ứng biến, không chuẩn hóa) khiến kẻ tấn công SE dễ dàng chèn yêu cầu phi chính thức; còn thiếu phân loại thông tin khiến nhân viên không biết dữ liệu nào bị cấm tiết lộ.",
      optionExplanations: [
        "SAI: Quản lý tài liệu nội bộ không làm suy yếu thuật toán mã hóa SSL.",
        "SAI: Thiếu phân loại thông tin không làm tắc nghẽn chức năng gửi email.",
        "SAI: 2FA không tự động tắt chỉ vì thiếu phân loại tài liệu.",
        "ĐÚNG: Tài liệu nhấn mạnh chuyển từ quy trình ad-hoc sang quản lý tài liệu có kiểm soát và phân loại thông tin là yếu tố then chốt chống SE."
      ]
    },
    {
      id: "c4_q52",
      level: "hard",
      tag: "Phòng chống",
      question: "Khi nhận được email có đầy đủ logo ngân hàng, tên người gửi trông giống địa chỉ quen thuộc và yêu cầu bấm vào liên kết 'Xác minh tài khoản trong 2 giờ để tránh bị khóa', quy trình phản ứng an toàn nhất của người dùng là gì?",
      options: [
        "Không bấm liên kết trong email; tự mở trình duyệt/ứng dụng chính thức hoặc gọi số tổng đài xác thực độc lập và kiểm tra URL qua công cụ như Netcraft/PhishTank nếu cần",
        "Bấm vào liên kết để xem giao diện có đẹp và giống trang thật hay không rồi mới quyết định",
        "Trả lời trực tiếp lại email đó để hỏi người gửi xem đây có phải email lừa đảo không",
        "Chuyển tiếp email cho tất cả đồng nghiệp trong công ty để mọi người cùng bấm kiểm tra"
      ],
      correct: 0,
      explanation: "Nguyên tắc vàng chống Phishing là tuyệt đối không tin vào liên kết hay số điện thoại nằm ngay trong thông điệp đáng ngờ, mà phải kiểm chứng qua kênh độc lập chính thức.",
      optionExplanations: [
        "ĐÚNG: Xác minh độc lập qua kênh chính thức và không tương tác trực tiếp với liên kết đáng ngờ giúp loại bỏ nguy cơ bị dẫn dụ và nhiễm mã độc.",
        "SAI: Chỉ riêng việc bấm mở liên kết đã có thể kích hoạt tải mã độc hoặc xác nhận email đang hoạt động.",
        "SAI: Trả lời email lừa đảo chỉ giúp kẻ tấn công có thêm cơ hội thuyết phục nạn nhân.",
        "SAI: Chuyển tiếp rộng rãi có thể vô tình khiến nhiều đồng nghiệp khác sập bẫy."
      ]
    },
    {
      id: "c4_q53",
      level: "hard",
      tag: "Thực tiễn",
      question: "Một cá nhân phát hiện trong bản sao kê thẻ tín dụng hằng tháng có nhiều giao dịch mua sắm giá trị lớn mà mình không hề thực hiện, đồng thời gần đây bị mất một số thư hóa đơn điện nước gửi về hộp thư trước cửa nhà. Dựa trên quy trình đánh cắp danh tính trong tài liệu, hành động ứng phó khẩn cấp hợp lý nhất là gì?",
      options: [
        "Bỏ qua vì nghĩ ngân hàng sẽ tự hoàn tiền sau vài tháng mà không cần báo",
        "Liên hệ ngay ngân hàng khóa thẻ/tra soát gian lận, kiểm tra các tài khoản tín dụng khác, báo cơ quan chức năng và siết chặt bảo mật hộp thư/hủy tài liệu",
        "Đăng toàn bộ ảnh chụp bản sao kê kèm số thẻ lên mạng xã hội để nhờ cộng đồng tìm thủ phạm",
        "Đợi đến kỳ sao kê tháng sau xem kẻ gian có tiếp tục chi tiêu hay không rồi mới xử lý"
      ],
      correct: 1,
      explanation: "Kiểm tra sao kê thường xuyên giúp phát hiện sớm dấu hiệu đánh cắp danh tính; khi thấy giao dịch bất thường cần khóa kênh gian lận ngay lập tức trước khi kẻ xấu mở thêm khoản vay hay giấy tờ mới.",
      optionExplanations: [
        "SAI: Nếu không thông báo kịp thời, thiệt hại tài chính và các khoản vay gian lận đứng tên nạn nhân sẽ tiếp tục mở rộng.",
        "ĐÚNG: Khóa thẻ, tra soát, rà soát các tài khoản liên quan và khắc phục lỗ hổng hộp thư là phản ứng đúng chuẩn để chặn đứng chuỗi đánh cắp danh tính.",
        "SAI: Đăng ảnh sao kê và số thẻ lên mạng xã hội làm lộ thêm thông tin nhạy cảm cho nhiều kẻ xấu khác.",
        "SAI: Chần chừ tạo thêm thời gian cho kẻ gian mở thẻ tín dụng mới, vay tiền hoặc làm giả giấy tờ."
      ]
    },
    {
      id: "c4_q54",
      level: "hard",
      tag: "Thực tiễn",
      question: "Trong thương mại điện tử và dịch vụ giao hàng tại Việt Nam, tình trạng nhiều người vứt vỏ hộp hàng còn nguyên tem vận đơn (ghi rõ họ tên, số điện thoại, địa chỉ nhà, món hàng đã mua) ra thùng rác công cộng tương ứng với lỗ hổng nào và dẫn đến rủi ro gì?",
      options: [
        "Lỗ hổng Shoulder Surfing, dẫn đến bị nhìn trộm mã PIN thẻ ATM",
        "Lỗ hổng hệ thống PBX, dẫn đến bị thực hiện cuộc gọi quốc tế trái phép",
        "Lỗ hổng chống Dumpster Diving, giúp kẻ gian thu thập dữ liệu cá nhân để dựng kịch bản gọi điện mạo danh shipper hoặc đơn vị bán hàng",
        "Lỗ hổng xác thực hai yếu tố, dẫn đến bị chiếm quyền điều khiển tổng đài nhà mạng"
      ],
      correct: 2,
      explanation: "Vận đơn chứa thông tin định danh và lịch sử mua sắm thật; kẻ xấu thu thập từ rác thải (Dumpster Diving) có thể gọi điện giả shipper thông báo giao hàng/hoàn tiền cực kỳ thuyết phục.",
      optionExplanations: [
        "SAI: Shoulder Surfing là nhìn trộm trực tiếp màn hình/bàn phím khi nạn nhân đang thao tác.",
        "SAI: PBX là hệ thống tổng đài điện thoại doanh nghiệp, không liên quan đến vỏ hộp vận đơn.",
        "ĐÚNG: Không xé/che thông tin trên vận đơn trước khi vứt bỏ tạo điều kiện cho Dumpster Diving và các cuộc gọi lừa đảo nhắm mục tiêu.",
        "SAI: Vận đơn giấy không tác động vào cơ chế xác thực hai yếu tố của nhà mạng."
      ]
    },
    {
      id: "c4_q55",
      level: "hard",
      tag: "Thử nghiệm xâm nhập",
      question: "Trong một đợt thử nghiệm Social Engineering trực tiếp (In Person) được ban giám đốc ủy quyền, chuyên gia thử nghiệm không thể thực hiện hành động nào dưới đây vì vi phạm nguyên tắc đạo đức, phạm vi và pháp lý?",
      options: [
        "Trò chuyện thân thiện với nhân viên ở căng-tin để kiểm tra mức độ cảnh giác khi được hỏi thông tin nội bộ",
        "Thử đi theo nhân viên qua cửa kiểm soát (piggybacking) trong khu vực nằm trong phạm vi cho phép",
        "Ghi chép lại các sơ hở quan sát được để tổng hợp vào báo cáo gửi ban lãnh đạo",
        "Bẻ khóa phá hỏng cửa vật lý ngoài phạm vi ủy quyền và sao chép dữ liệu riêng tư của nhân viên mang ra ngoài"
      ],
      correct: 3,
      explanation: "Người thử nghiệm SE phải chuyên nghiệp, tuân thủ nghiêm phạm vi ủy quyền, không gây thiệt hại tài sản hay xâm phạm bất hợp pháp quyền riêng tư cá nhân.",
      optionExplanations: [
        "SAI: Đây là kịch bản In Person hợp lệ được nêu trong bài giảng khi nằm trong phạm vi ủy quyền.",
        "SAI: Kiểm tra piggybacking trong khu vực được phép là một phần của bài thử nghiệm In Person.",
        "SAI: Lập báo cáo đầy đủ các phát hiện là nghĩa vụ bắt buộc của quá trình thử nghiệm.",
        "ĐÚNG: Phá hoại tài sản ngoài phạm vi và chiếm đoạt dữ liệu riêng tư vi phạm nghiêm trọng pháp luật và đạo đức kiểm thử."
      ]
    },
    {
      id: "c4_q56",
      level: "hard",
      tag: "Phòng chống",
      question: "Một doanh nghiệp triển khai phòng thủ 'Anti-Virus / Anti-Phishing nhiều lớp' theo khuyến nghị của giáo trình nên đặt các lớp kiểm soát này ở những vị trí trọng yếu nào?",
      options: [
        "Kết hợp cả ở cổng thư điện tử (Mail Gateway) lẫn trên thiết bị người dùng đầu cuối (Endpoint)",
        "Chỉ cài đặt duy nhất trên máy tính cá nhân của Giám đốc điều hành",
        "Chỉ đặt tại phòng tiếp tân mà không cần triển khai trên máy chủ email",
        "Chỉ kiểm tra định kỳ mỗi năm một lần vào dịp tổng kết tài chính"
      ],
      correct: 0,
      explanation: "Phòng thủ nhiều lớp (defense in depth) tại cả Mail Gateway (chặn sớm email độc hại/lừa đảo trước khi đến hộp thư) và Endpoint (bảo vệ nếu có mối đe dọa lọt qua) giúp giảm thiểu đáng kể tấn công Computer-based SE.",
      optionExplanations: [
        "ĐÚNG: Bài giảng nêu rõ sử dụng nhiều lớp phòng chống như tại người dùng đầu cuối và mail gateway để giảm thiểu tấn công SE.",
        "SAI: Kẻ tấn công thường nhắm vào nhân viên văn phòng/tiếp tân làm bàn đạp, chỉ bảo vệ máy lãnh đạo là không đủ.",
        "SAI: Thiếu lọc ở mail gateway khiến email phishing tràn ngập hộp thư toàn công ty.",
        "SAI: Phòng chống virus/phishing phải hoạt động liên tục theo thời gian thực."
      ]
    },
    {
      id: "c4_q57",
      level: "hard",
      tag: "Phòng chống",
      question: "Để bảo vệ hệ thống điện thoại và tổng đài nội bộ (PBX) trước chiến thuật ăn cắp số điện thoại/lợi dụng đường dây của kẻ tấn công SE, doanh nghiệp nên áp dụng tổ hợp biện pháp nào?",
      options: [
        "Cho phép mọi cuộc gọi từ bên ngoài tự động chuyển tiếp ra số quốc tế không cần xác thực",
        "Kiểm soát cuộc gọi quốc tế và đường dài, lưu vết cuộc gọi và từ chối các yêu cầu chuyển cuộc gọi trái phép",
        "Ghi công khai danh sách số điện thoại nội bộ kèm mật khẩu hộp thư thoại trên website",
        "Loại bỏ hoàn toàn hệ thống ghi nhận lịch sử cuộc gọi để tiết kiệm bộ nhớ"
      ],
      correct: 1,
      explanation: "Kiểm soát cuộc gọi đường dài/quốc tế, theo dõi dấu vết cuộc gọi và hạn chế chuyển cuộc gọi ngăn chặn kẻ xấu lợi dụng PBX để mạo danh hoặc gây thiệt hại cước phí.",
      optionExplanations: [
        "SAI: Cho phép chuyển tiếp tự do ra số quốc tế là lỗ hổng nghiêm trọng dễ bị lạm dụng gian lận viễn thông.",
        "ĐÚNG: Đây là chiến lược phòng chống chính xác cho mục 'Điện thoại và hệ thống PBX' trong bảng kiểm soát rủi ro của bài giảng.",
        "SAI: Công khai mật khẩu hộp thư thoại trực tiếp tiếp tay cho kẻ tấn công.",
        "SAI: Xóa lịch sử cuộc gọi làm mất khả năng điều tra dấu vết khi có sự cố."
      ]
    },
    {
      id: "c4_q58",
      level: "hard",
      tag: "Kinh tế - Xã hội",
      question: "Trong quản trị doanh nghiệp tại Việt Nam hiện nay, một công ty đã chi hàng tỷ đồng mua tường lửa thế hệ mới và hệ thống phát hiện xâm nhập (IDS) nhưng cắt bỏ hoàn toàn ngân sách đào tạo nhận thức an toàn thông tin cho nhân viên. Dưới góc độ kinh tế an ninh thông tin, quyết định này mắc sai lầm cốt lõi nào?",
      options: [
        "Chi phí mua tường lửa quá thấp so với tiêu chuẩn của các công ty công nghệ",
        "Hệ thống IDS không thể hoạt động nếu công ty không tuyển nhân viên tiếp tân",
        "Phân bổ nguồn lực mất cân đối: bỏ qua mắt xích yếu nhất là con người khiến khoản đầu tư công nghệ đắt tiền dễ bị vô hiệu hóa chỉ bằng một email phishing hoặc cuộc gọi mạo danh",
        "Đào tạo nhận thức an toàn thông tin chỉ cần thiết cho cơ quan nhà nước, không áp dụng cho doanh nghiệp tư nhân"
      ],
      correct: 2,
      explanation: "Đầu tư đào tạo nhận thức nhân sự thường có chi phí nhỏ hơn nhiều so với hạ tầng phần cứng nhưng mang lại hiệu quả giảm thiểu rủi ro (ROI bảo mật) rất cao vì trực tiếp gia cố liên kết yếu nhất.",
      optionExplanations: [
        "SAI: Vấn đề không nằm ở việc tường lửa đắt hay rẻ, mà ở việc bỏ trống phòng tuyến con người.",
        "SAI: IDS vận hành độc lập với vị trí tiếp tân.",
        "ĐÚNG: Chỉ cần một nhân viên thiếu nhận thức tiết lộ mật khẩu hoặc mở tệp độc hại, toàn bộ lớp tường lửa đắt tiền có thể bị vượt qua.",
        "SAI: Mọi tổ chức xử lý dữ liệu và tài chính đều là mục tiêu của Social Engineering."
      ]
    },

    // ==================== MỨC 4: VẬN DỤNG CAO (7 CÂU: c4_q59 - c4_q65) ====================
    {
      id: "c4_q59",
      level: "expert",
      tag: "Kinh tế - Xã hội",
      question: "Câu trích dẫn nổi tiếng kết thúc bài giảng (của chuyên gia bảo mật Bruce Schneier): 'Nếu bạn nghĩ rằng công nghệ có thể giải quyết các vấn đề bảo mật của bạn, thì bạn sẽ không hiểu gì về các vấn đề và bạn cũng không hiểu được công nghệ là gì' phản ánh tư duy quản trị an ninh thông tin nào?",
      options: [
        "Doanh nghiệp nên gỡ bỏ toàn bộ giải pháp công nghệ bảo mật vì chúng hoàn toàn vô tác dụng",
        "Công nghệ chỉ là một phần công cụ; bảo mật là bài toán tổng thể giữa Công nghệ – Chính sách/Quy trình – Con người và việc thực thi kỷ luật",
        "Chỉ cần thuê chuyên gia lập trình giỏi là có thể viết ra phần mềm vá được tâm lý chủ quan của con người",
        "Vấn đề bảo mật chỉ phát sinh ở các công ty sử dụng thiết bị phần cứng cũ kỹ"
      ],
      correct: 1,
      explanation: "An toàn thông tin không phải là một sản phẩm mua về là xong, mà là một quá trình kết hợp chặt chẽ giữa công nghệ phù hợp, chính sách rõ ràng và nhận thức kỷ luật của con người.",
      optionExplanations: [
        "SAI: Câu nói không phủ nhận vai trò của công nghệ, mà cảnh báo sai lầm khi ỷ lại tuyệt đối vào công nghệ.",
        "ĐÚNG: Phòng thủ thành công đòi hỏi kết hợp hài hòa giữa công nghệ, chính sách tốt và việc giáo dục, thi hành kỷ luật đối với yếu tố con người.",
        "SAI: Không có bản vá phần mềm nào giải quyết triệt để sự bất cẩn hay tâm lý cả tin của con người.",
        "SAI: Ngay cả hệ thống phần cứng hiện đại nhất vẫn bị xuyên thủng bởi tấn công Social Engineering."
      ]
    },
    {
      id: "c4_q60",
      level: "expert",
      tag: "Thực tiễn",
      question: "Một công ty xuất nhập khẩu bị thiệt hại 2 tỷ đồng sau vụ lừa đảo mạo danh email đối tác nước ngoài (Business Email Compromise – BEC): kẻ xấu theo dõi LinkedIn của trưởng phòng kinh doanh, nghiên cứu lịch đi công tác trên Facebook, rồi gửi email từ tên miền gần giống tên miền thật yêu cầu kế toán chuyển gấp tiền thanh toán lô hàng sang tài khoản mới do 'tài khoản cũ đang kiểm toán'. Chuỗi sự cố này thể hiện sự kết hợp của những yếu tố nào trong chương học?",
      options: [
        "Thử nghiệm xâm nhập có ủy quyền bằng ReadNotify + Kiểm toán định kỳ + Phân loại thông tin công cộng",
        "Tấn công Dumpster Diving vật lý + Nghe lén tổng đài PBX + Cài phần mềm giả xem trộm SMS",
        "Tấn công Shoulder Surfing tại phòng máy chủ + Khai thác lỗ hổng điều hòa HVAC + Thư dây chuyền",
        "Thu thập thông tin mạng xã hội (Nghiên cứu) + Phishing mạo danh + Dấu hiệu khẩn cấp/phi chính thức + Lỗ hổng thiếu quy trình xác minh đa kênh và tách biệt phê duyệt"
      ],
      correct: 3,
      explanation: "BEC là đỉnh cao của tấn công Social Engineering có mục tiêu trong thương mại hiện đại: kết hợp trinh sát mạng xã hội, giả mạo email, tạo áp lực khẩn cấp và lợi dụng quy trình duyệt chi thiếu xác minh độc lập.",
      optionExplanations: [
        "SAI: Đây là vụ tấn công lừa đảo tài chính thật gây thiệt hại 2 tỷ đồng, không phải thử nghiệm có ủy quyền.",
        "SAI: Tình huống không có hành vi lục thùng rác, nghe lén PBX hay cài ứng dụng SMS giả.",
        "SAI: Không xuất hiện các yếu tố xâm nhập phòng máy, HVAC hay thư dây chuyền.",
        "ĐÚNG: Sự cố hội tụ đủ giai đoạn nghiên cứu qua mạng xã hội, kỹ thuật email giả mạo, áp lực khẩn cấp và thiếu kiểm soát xác minh độc lập/tách biệt nhiệm vụ trong giao dịch tài chính."
      ]
    },
    {
      id: "c4_q61",
      level: "expert",
      tag: "Kinh tế - Xã hội",
      question: "Nhiều sinh viên và người lao động trẻ bị dụ dỗ cho thuê hoặc bán tài khoản ngân hàng, SIM điện thoại chính chủ để lấy vài triệu đồng tiền hoa hồng, sau đó các tài khoản này được tội phạm mạng dùng làm trung gian nhận tiền từ nạn nhân bị lừa đảo Social Engineering. Phân tích hệ lụy đa chiều của hiện tượng này, nhận định nào chính xác nhất?",
      options: [
        "Đây chỉ là giao dịch dân sự bình thường, người bán tài khoản hoàn toàn không chịu trách nhiệm pháp lý vì không trực tiếp gọi điện lừa đảo",
        "Người bán tài khoản chỉ gặp rủi ro mất phí duy trì tài khoản ngân hàng hằng tháng",
        "Việc cho thuê tài khoản giúp hệ thống ngân hàng dễ dàng phát hiện và ngăn chặn ngay lập tức các cuộc gọi lừa đảo",
        "Hành vi này tiếp tay rửa dòng tiền lừa đảo, khiến chính chủ đối mặt rủi ro bị đánh cắp danh tính, bị đưa vào danh sách cảnh báo tín dụng và chịu trách nhiệm hành chính hoặc hình sự"
      ],
      correct: 3,
      explanation: "Cho thuê/bán tài khoản ngân hàng và SIM chính chủ làm đứt gãy khả năng truy vết tội phạm, trực tiếp vi phạm quy định pháp luật về tài khoản thanh toán và đẩy người bán vào vòng lao lý lẫn rủi ro đánh cắp danh tính.",
      optionExplanations: [
        "SAI: Mua bán, cho thuê tài khoản ngân hàng là hành vi bị cấm và có thể bị xử phạt nặng hoặc truy cứu trách nhiệm hình sự nếu tiếp tay tội phạm.",
        "SAI: Hệ lụy nghiêm trọng hơn rất nhiều so với phí duy trì tài khoản thông thường.",
        "SAI: Trái lại, việc sử dụng tài khoản 'rác' mượn danh khiến cơ quan chức năng khó truy vết kẻ cầm đầu hơn.",
        "ĐÚNG: Đây là mắt xích tiếp tay cho hệ sinh thái lừa đảo SE, gây hệ quả nặng nề cả về pháp lý, danh tính cá nhân và trật tự an toàn tài chính xã hội."
      ]
    },
    {
      id: "c4_q62",
      level: "expert",
      tag: "Insider",
      question: "Một tập đoàn công nghệ phát hiện rò rỉ tài liệu thiết kế sản phẩm mới sang đối thủ cạnh tranh. Điều tra cho thấy không có dấu hiệu đột nhập mạng từ bên ngoài hay email phishing. Giả thuyết nào dưới đây phù hợp nhất với kiến thức về mối đe dọa nội bộ (Insider) và đòi hỏi nhóm kiểm soát tổng hợp nào để ngăn chặn tái diễn?",
      options: [
        "Do lỗ hổng trình duyệt web chưa cài thanh công cụ Netcraft; chỉ cần cập nhật trình duyệt là xử lý triệt để",
        "Do kẻ tấn công dùng cửa sổ Pop-up trên mạng xã hội; chỉ cần chặn quảng cáo trình duyệt",
        "Do thiết bị định tuyến bị lỗi phần cứng; chỉ cần thay thiết bị mạng mới",
        "Khả năng cao do nhân viên bất mãn hoặc gián điệp đối thủ cài vào qua tuyển dụng; cần phối hợp tối thiểu đặc quyền, tách biệt/luân phiên nhiệm vụ, phân loại thông tin, ghi nhật ký kiểm toán và sàng lọc nhân sự"
      ],
      correct: 3,
      explanation: "Bài giảng nhấn mạnh hai kịch bản Insider điển hình là đối thủ cài người qua vòng phỏng vấn và nhân viên bất mãn trả thù, đồng thời khẳng định 'không có bất kỳ giải pháp đơn lẻ duy nhất nào' ngăn chặn được mối đe dọa nội bộ mà phải phối hợp đa lớp.",
      optionExplanations: [
        "SAI: Netcraft chống phishing từ bên ngoài, không ngăn được nhân viên có quyền hợp lệ tuồn bí mật kinh doanh.",
        "SAI: Điều tra đã loại trừ xâm nhập mạng từ bên ngoài hay phishing.",
        "SAI: Lỗi phần cứng router không tự gửi tài liệu thiết kế sang đối thủ.",
        "ĐÚNG: Phù hợp với mô hình tấn công Insider trong bài giảng và nguyên tắc kết hợp đồng bộ các biện pháp quản trị, kỹ thuật, nhân sự và pháp lý."
      ]
    },
    {
      id: "c4_q63",
      level: "expert",
      tag: "Thử nghiệm xâm nhập",
      question: "Sau khi tiến hành đợt diễn tập gửi email phishing giả lập (có ủy quyền) cho 500 nhân viên, kết quả cho thấy 22% nhân viên đã nhấp vào liên kết và 8% đã nhập mật khẩu. Ban lãnh đạo đang cân nhắc hai phương án: (1) Công khai danh sách 8% nhân viên vi phạm lên bảng tin toàn công ty để răn đe và cắt thưởng; (2) Bảo mật danh tính cá nhân, tổ chức đào tạo bổ sung nhắm đúng điểm yếu, rà soát triển khai 2FA và diễn tập định kỳ. Đánh giá hai phương án theo mục tiêu thử nghiệm SE và văn hóa an toàn thông tin, nhận định nào đúng nhất?",
      options: [
        "Phương án 1 ưu việt hơn vì sự xấu hổ sẽ khiến nhân viên không bao giờ mắc lỗi nữa",
        "Phương án 2 đúng đắn hơn vì thử nghiệm SE nhằm nâng cao nhận thức và gia cố hệ thống; bêu tên trừng phạt dễ gây tâm lý bất mãn (tạo rủi ro Insider) và khiến nhân viên giấu giếm khi gặp sự cố thật",
        "Cả hai phương án đều sai vì doanh nghiệp không nên tiến hành thử nghiệm SE với nhân viên nội bộ",
        "Phương án 1 bắt buộc phải áp dụng để tuân thủ tiêu chuẩn kỹ thuật của công cụ ReadNotify"
      ],
      correct: 1,
      explanation: "Mục tiêu của thử nghiệm SE là xây dựng văn hóa cảnh giác và cải thiện lớp phòng thủ (như bổ sung 2FA, đào tạo). Bêu riếu cá nhân gây lúng túng, vi phạm tinh thần quyền riêng tư và phản tác dụng vì khiến nhân viên sợ hãi che giấu sự cố thật.",
      optionExplanations: [
        "SAI: Trừng phạt công khai gây căng thẳng, làm tăng nguy cơ bất mãn nội bộ và khiến nhân viên ngại báo cáo khi bị lừa thật.",
        "ĐÚNG: Kết hợp đào tạo tích cực, bảo vệ quyền riêng tư và gia cố kỹ thuật (2FA) giúp chuyển hóa kết quả thử nghiệm thành năng lực phòng thủ bền vững.",
        "SAI: Thử nghiệm SE có ủy quyền là phương pháp đánh giá rất hữu ích để đo lường sức mạnh yếu tố con người.",
        "SAI: ReadNotify chỉ là công cụ theo dõi phản hồi kỹ thuật, không có quy định bắt buộc công khai bêu tên nhân viên."
      ]
    },
    {
      id: "c4_q64",
      level: "expert",
      tag: "Kinh tế - Xã hội",
      question: "Trong bối cảnh chuyển đổi số và thực thi quy định bảo vệ dữ liệu cá nhân (như Nghị định 13/2023/NĐ-CP tại Việt Nam), nếu một doanh nghiệp vô tình để nhân viên bị lừa qua Social Engineering và xuất toàn bộ tệp danh sách khách hàng gửi ra ngoài, phát biểu nào phản ánh ĐÚNG nhất bản chất 'bẫy tư duy' mà nhiều quản lý thường mắc phải?",
      options: [
        "Cho rằng vì lỗi xuất phát từ thủ đoạn lừa đảo tinh vi của bên thứ ba nên doanh nghiệp hoàn toàn miễn trách nhiệm tuân thủ bảo vệ dữ liệu cá nhân",
        "Cho rằng cần rà soát lại phân quyền truy cập (tối thiểu đặc quyền) để nhân viên không thể xuất hàng loạt dữ liệu ngoài phạm vi công việc",
        "Cho rằng phải kết hợp báo cáo sự cố kịp thời theo quy định pháp luật với việc đào tạo lại nhận thức nhân sự",
        "Cho rằng cần chuẩn hóa quy trình phê duyệt bằng văn bản thay vì xử lý yêu cầu xuất dữ liệu theo kiểu ad-hoc"
      ],
      correct: 0,
      explanation: "Nhiều nhà quản lý lầm tưởng bị lừa đảo SE là 'bất khả kháng' nên miễn trách nhiệm; thực tế doanh nghiệp vẫn có nghĩa vụ áp dụng biện pháp kỹ thuật và tổ chức phù hợp để bảo vệ dữ liệu cá nhân (như giới hạn quyền xuất dữ liệu và đào tạo nhân sự).",
      optionExplanations: [
        "ĐÚNG: Đây là 'bẫy tư duy' nguy hiểm; doanh nghiệp không được miễn trách nhiệm nếu thiếu biện pháp bảo vệ dữ liệu tối thiểu, thiếu đào tạo và cấp đặc quyền xuất dữ liệu quá mức.",
        "SAI: Đây là tư duy quản trị đúng đắn theo nguyên tắc tối thiểu đặc quyền, không phải bẫy tư duy.",
        "SAI: Đây là hành động ứng phó sự cố đúng quy định pháp luật và thực tiễn quản trị rủi ro.",
        "SAI: Thay thế quy trình ad-hoc bằng quy trình phê duyệt chặt chẽ là biện pháp phòng chống SE được khuyến nghị."
      ]
    },
    {
      id: "c4_q65",
      level: "expert",
      tag: "Thực tiễn",
      question: "Hãy đánh giá phát biểu mang tính 'bẫy tư duy' sau đây: 'Một tổ chức đã áp dụng xác thực hai yếu tố (2FA bằng mã OTP gửi qua SMS) cho toàn bộ nhân viên, vì vậy tổ chức đó đã miễn nhiễm hoàn toàn với mọi cuộc tấn công Social Engineering đánh cắp tài khoản'. Nhận định phản biện nào dưới đây là sắc bén và chính xác nhất?",
      options: [
        "Phát biểu trên hoàn toàn đúng vì mã OTP chỉ dùng một lần nên kẻ tấn công SE không có cách nào thu thập được",
        "Phát biểu trên chỉ sai nếu tổ chức sử dụng hệ thống mạng có dây thay vì mạng không dây",
        "Phát biểu trên sai vì 2FA qua SMS chỉ nâng cao rào cản chứ không miễn nhiễm tuyệt đối: kẻ tấn công SE vẫn có thể lừa nạn nhân đọc trực tiếp mã OTP theo thời gian thực qua điện thoại/trang phishing giả hoặc dùng kỹ thuật đánh cắp danh tính để chiếm quyền SIM",
        "Phát biểu trên sai vì 2FA chỉ dùng để ngăn chặn tấn công Dumpster Diving chứ không bảo vệ tài khoản đăng nhập"
      ],
      correct: 2,
      explanation: "Bài giảng nhấn mạnh 'không có phương pháp chắc chắn nào đảm bảo an ninh tuyệt đối trước SE'. Dù 2FA rất quan trọng, kẻ tấn công vẫn có thể lừa nạn nhân cung cấp mã OTP ngay khi đăng nhập (real-time phishing/vishing) nếu con người thiếu cảnh giác.",
      optionExplanations: [
        "SAI: Kẻ tấn công có thể gọi điện hoặc dựng trang phishing theo thời gian thực để lừa nạn nhân tự nhập/đọc mã OTP ngay lập tức.",
        "SAI: Nguy cơ bị lừa cung cấp OTP không phụ thuộc vào việc dùng mạng có dây hay không dây.",
        "ĐÚNG: 2FA giảm mạnh rủi ro nhưng không thay thế được nhận thức con người, vì kẻ tấn công SE vẫn có thể thao túng nạn nhân chia sẻ mã OTP hoặc mạo danh chiếm quyền SIM.",
        "SAI: 2FA phục vụ bảo vệ xác thực tài khoản số, không liên quan đến Dumpster Diving."
      ]
    }
  ]
});
