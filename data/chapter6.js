window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  id: 6,
  code: "Chương 6",
  title: "Bảo mật mạng máy tính",
  subtitle: "Chứng thực ap1.0–ap5.0, KDC/CA, Firewall, IDS/IPS, PGP, SSL/TLS, IPsec & Wi-Fi 802.11i",
  sourceFile: "chuong_3_-_extra_-_mmt_bao_mat_mang.pdf",
  icon: "🌐",
  questions: [
    // ==================== NHÓM 1: EASY (18 câu: c6_q01 -> c6_q18) ====================
    {
      id: "c6_q01",
      level: "easy",
      tag: "Lý thuyết",
      question: "Theo định nghĩa của Liên minh Viễn thông Quốc tế (ITU), bảo mật mạng được hiểu đầy đủ nhất là gì?",
      options: [
        "Chỉ là việc cài đặt phần mềm diệt virus và tường lửa phần cứng tại các nút biên của mạng doanh nghiệp.",
        "Tập hợp các công cụ, chính sách, khái niệm bảo mật, hướng dẫn, quản lý rủi ro, phản ứng, đào tạo, diễn tập, thiết bị và công nghệ để bảo vệ hệ thống mạng và tài sản.",
        "Quá trình mã hóa toàn bộ lưu lượng truyền tải trên Internet bằng các thuật toán khóa công khai để chống nghe lén.",
        "Quy trình cấp phát địa chỉ IP nội bộ và phân chia mạng con nhằm tách biệt thiết bị người dùng với máy chủ."
      ],
      correct: 1,
      explanation: "ITU định nghĩa bảo mật mạng theo cách tiếp cận toàn diện, kết hợp cả yếu tố công nghệ, chính sách, quy trình quản lý rủi ro và yếu tố con người (đào tạo, diễn tập).",
      optionExplanations: [
        "SAI: Tường lửa và phần mềm diệt virus chỉ là một phần công cụ kỹ thuật, chưa bao gồm chính sách, quản lý rủi ro hay đào tạo.",
        "ĐÚNG: Đây là định nghĩa đầy đủ của ITU, nhấn mạnh sự kết hợp giữa công cụ, chính sách, quản lý rủi ro, phản ứng, đào tạo, diễn tập, thiết bị và công nghệ.",
        "SAI: Mã hóa dữ liệu chỉ phục vụ một khía cạnh (tính bí mật), không đại diện cho toàn bộ khái niệm bảo mật mạng.",
        "SAI: Cấp phát IP và chia mạng con thuộc quản trị kiến trúc mạng cơ bản, không phải định nghĩa bảo mật mạng của ITU."
      ]
    },
    {
      id: "c6_q02",
      level: "easy",
      tag: "Lý thuyết",
      question: "Bốn mục tiêu cốt lõi của bảo mật mạng được trình bày trong tài liệu bao gồm những yếu tố nào?",
      options: [
        "Tốc độ truyền tải, độ trễ thấp, khả năng mở rộng và tối ưu băng thông.",
        "Nén dữ liệu, sửa lỗi bit, định tuyến tối ưu và cân bằng tải máy chủ.",
        "Sự bảo mật (bí mật), chứng thực, sự toàn vẹn thông điệp, truy cập và tính sẵn sàng.",
        "Lưu trữ đám mây, sao lưu định kỳ, ảo hóa hạ tầng và phân quyền tệp tin."
      ],
      correct: 2,
      explanation: "Một hệ thống truyền thông mạng an toàn cần đáp ứng 4 mục tiêu nền tảng: Bảo mật nội dung (Confidentiality), Chứng thực danh tính (Authentication), Toàn vẹn thông điệp (Integrity), và Truy cập & Tính sẵn sàng (Availability).",
      optionExplanations: [
        "SAI: Đây là các chỉ tiêu đánh giá hiệu năng và chất lượng dịch vụ (QoS) của mạng máy tính.",
        "SAI: Đây là các kỹ thuật xử lý truyền dẫn và tối ưu lưu lượng mạng, không phải 4 mục tiêu bảo mật.",
        "ĐÚNG: Bốn mục tiêu cốt lõi của bảo mật mạng gồm: sự bảo mật (chỉ người gửi và nhận hiểu nội dung), chứng thực, toàn vẹn thông điệp, và truy cập/tính sẵn sàng.",
        "SAI: Đây là các giải pháp quản trị hạ tầng CNTT và vận hành hệ thống lưu trữ."
      ]
    },
    {
      id: "c6_q03",
      level: "easy",
      tag: "Thực tiễn",
      question: "Trong thực tế vận hành Internet và kinh tế số, hai thực thể giao tiếp \"Alice\" và \"Bob\" trong mô hình bảo mật mạng thường đại diện cho cặp đối tượng nào sau đây?",
      options: [
        "Trình duyệt web và máy chủ thương mại điện tử, máy khách và máy chủ ngân hàng trực tuyến, các máy chủ DNS hoặc các router trao đổi bảng định tuyến.",
        "Chỉ áp dụng cho hai cá nhân gửi tin nhắn văn bản riêng tư qua mạng xã hội mà không áp dụng cho thiết bị mạng.",
        "Chỉ đại diện cho hai nhân viên quản trị hệ thống ngồi làm việc trực tiếp trên cùng một máy tính ngoại tuyến.",
        "Chỉ mô tả mối quan hệ giữa nhà cung cấp dịch vụ Internet (ISP) và cơ quan quản lý viễn thông quốc gia."
      ],
      correct: 0,
      explanation: "Alice và Bob là mô hình ẩn dụ kinh điển đại diện cho hai thực thể hợp pháp bất kỳ muốn truyền thông an toàn qua mạng, từ người dùng mua sắm online, giao dịch ngân hàng đến các router hay máy chủ DNS.",
      optionExplanations: [
        "ĐÚNG: Trong thực tế, Alice và Bob có thể là trình duyệt/server thương mại điện tử, client/server ngân hàng trực tuyến, DNS server, hoặc các router cập nhật định tuyến.",
        "SAI: Mô hình không giới hạn ở con người nhắn tin mà bao trùm cả giao tiếp máy-máy như router hay máy chủ DNS.",
        "SAI: Nếu làm việc ngoại tuyến trên cùng một máy tính thì không phát sinh bài toán truyền thông mạng qua kênh không tin cậy.",
        "SAI: Mô hình Alice-Bob mang tính tổng quát cho mọi thực thể giao tiếp mạng, không riêng quan hệ quản lý hành chính."
      ]
    },
    {
      id: "c6_q04",
      level: "easy",
      tag: "Lý thuyết",
      question: "Trong mô hình Alice – Bob – Trudy, hành vi kẻ thù \"tiếp tục\" một kết nối đang diễn ra nhưng thay thế người gửi hoặc người nhận hợp pháp bằng chính mình được gọi là gì?",
      options: [
        "Nghe lén thụ động (Eavesdropping).",
        "Tấn công từ chối dịch vụ (Denial of Service).",
        "Phân mảnh gói tin (IP Fragmentation).",
        "Cướp kết nối (Hijacking)."
      ],
      correct: 3,
      explanation: "Tài liệu liệt kê các hành vi điển hình của kẻ thù Trudy gồm: nghe lén, chèn thông điệp, giả danh, cướp kết nối (hijacking) và từ chối dịch vụ (DoS).",
      optionExplanations: [
        "SAI: Nghe lén là hành vi chặn đọc thụ động các thông điệp mà không chiếm quyền điều khiển phiên giao tiếp.",
        "SAI: Từ chối dịch vụ là làm quá tải tài nguyên khiến dịch vụ không còn sẵn sàng cho người dùng hợp pháp.",
        "SAI: Phân mảnh gói tin là cơ chế kỹ thuật chia nhỏ gói tin ở tầng mạng theo kích thước MTU, không phải tên hành vi cướp phiên.",
        "ĐÚNG: Cướp kết nối (hijacking) là việc kẻ tấn công chen vào và tiếp quản một kết nối hiện hành bằng cách thay thế người gửi hoặc người nhận."
      ]
    },
    {
      id: "c6_q05",
      level: "easy",
      tag: "Mật mã",
      question: "Điểm khác biệt căn bản giữa mã hóa khóa đối xứng và mã hóa khóa công cộng (bất đối xứng) là gì?",
      options: [
        "Mã hóa khóa đối xứng chỉ chạy được trên mạng Wi-Fi, còn khóa công cộng chỉ chạy trên mạng cáp quang.",
        "Mã hóa khóa đối xứng không cần dùng khóa khi giải mã, còn mã hóa khóa công cộng phải dùng hai khóa giống nhau.",
        "Mã hóa khóa đối xứng dùng chung một khóa bí mật cho cả mã hóa và giải mã, còn mã hóa khóa công cộng dùng cặp khóa công khai để mã hóa và khóa riêng bí mật để giải mã.",
        "Mã hóa khóa đối xứng chỉ bảo vệ tiêu đề gói tin IP, còn mã hóa khóa công cộng chỉ bảo vệ phần dữ liệu email."
      ],
      correct: 2,
      explanation: "Trong hệ mã đối xứng, Alice và Bob chia sẻ chung khóa K. Trong hệ mã khóa công cộng, khóa mã hóa được công bố rộng rãi, còn khóa giải mã chỉ người nhận nắm giữ.",
      optionExplanations: [
        "SAI: Cả hai phương pháp mã hóa đều độc lập với môi trường truyền dẫn vật lý (Wi-Fi hay cáp quang).",
        "SAI: Mã hóa đối xứng bắt buộc phải có khóa bí mật chung để giải mã; còn mã hóa công cộng sử dụng hai khóa khác nhau có liên hệ toán học.",
        "ĐÚNG: Khóa đối xứng chia sẻ chung một khóa bí mật cho hai bên, trong khi khóa công cộng tách riêng khóa mã hóa công khai và khóa giải mã bí mật.",
        "SAI: Cả hai cơ chế mật mã đều có thể ứng dụng linh hoạt ở nhiều tầng và nhiều loại dữ liệu khác nhau."
      ]
    },
    {
      id: "c6_q06",
      level: "easy",
      tag: "Mật mã",
      question: "Chuẩn mã hóa đối xứng DES (Data Encryption Standard – NIST 1993) sử dụng kích thước khóa và khối dữ liệu đầu vào lần lượt là bao nhiêu?",
      options: [
        "Khóa đối xứng 56-bit và khối văn bản gốc 64-bit.",
        "Khóa đối xứng 128-bit và khối văn bản gốc 128-bit.",
        "Khóa đối xứng 40-bit và khối văn bản gốc 24-bit.",
        "Khóa đối xứng 256-bit và khối văn bản gốc 512-bit."
      ],
      correct: 0,
      explanation: "DES là chuẩn mã hóa khối cổ điển của Hoa Kỳ, xử lý dữ liệu theo từng khối 64-bit với độ dài khóa hiệu dụng 56-bit.",
      optionExplanations: [
        "ĐÚNG: DES sử dụng khóa đối xứng 56-bit để mã hóa từng khối văn bản gốc 64-bit.",
        "SAI: Khối 128-bit và khóa 128-bit là thông số đặc trưng của chuẩn AES thay thế DES sau này.",
        "SAI: 40-bit khóa và 24-bit IV là cấu trúc của giao thức WEP trong Wi-Fi 802.11 đời đầu.",
        "SAI: DES không hỗ trợ khóa 256-bit hay kích thước khối 512-bit."
      ]
    },
    {
      id: "c6_q07",
      level: "easy",
      tag: "Mật mã",
      question: "Chuẩn mã hóa nâng cao AES (Advanced Encryption Standard – NIST công bố tháng 11/2001) xử lý dữ liệu theo kích thước khối và hỗ trợ độ dài khóa nào?",
      options: [
        "Khối dữ liệu 64-bit; hỗ trợ khóa 56-bit hoặc 112-bit.",
        "Khối dữ liệu 128-bit; hỗ trợ các khóa 128-bit, 192-bit hoặc 256-bit.",
        "Khối dữ liệu 160-bit; chỉ hỗ trợ duy nhất khóa 160-bit.",
        "Khối dữ liệu 256-bit; hỗ trợ khóa 40-bit hoặc 64-bit."
      ],
      correct: 1,
      explanation: "AES ra đời nhằm thay thế DES, có kích thước khối cố định 128-bit và 3 tùy chọn độ dài khóa là 128, 192 và 256-bit.",
      optionExplanations: [
        "SAI: Khối 64-bit và khóa 56-bit thuộc về DES, không phải AES.",
        "ĐÚNG: Theo chuẩn NIST năm 2001, AES xử lý khối dữ liệu 128-bit với ba mức độ dài khóa là 128, 192 hoặc 256-bit.",
        "SAI: 160-bit là độ dài đầu ra của hàm băm SHA-1, không phải kích thước khối hay khóa của AES.",
        "SAI: AES không dùng khối 256-bit hay các khóa ngắn 40/64-bit."
      ]
    },
    {
      id: "c6_q08",
      level: "easy",
      tag: "Chứng thực",
      question: "Trong giao thức chứng thực đơn giản nhất ap1.0 (Alice chỉ gửi thông điệp \"Tôi là Alice\" tới Bob), nguyên nhân thất bại cốt lõi là gì?",
      options: [
        "Thuật toán mã hóa của ap1.0 quá chậm khiến gói tin bị quá thời gian chờ.",
        "Địa chỉ IP của Alice bị thay đổi liên tục qua bộ định tuyến NAT.",
        "Gói tin không có mã kiểm tra lỗi CRC nên bị hư hại trên đường truyền.",
        "Bob không \"nhìn thấy\" Alice trên mạng nên Trudy có thể dễ dàng tự xưng mình là Alice."
      ],
      correct: 3,
      explanation: "Ở ap1.0 hoàn toàn không có cơ chế xác minh danh tính nào ngoài lời tự khai, nên bất kỳ kẻ xâm nhập nào cũng có thể mạo danh Alice.",
      optionExplanations: [
        "SAI: Giao thức ap1.0 không hề sử dụng thuật toán mã hóa nào.",
        "SAI: Vấn đề của ap1.0 nằm ở việc thiếu xác thực danh tính, không phải lỗi định tuyến hay NAT.",
        "SAI: Ngay cả khi đường truyền không lỗi bit, ap1.0 vẫn thất bại hoàn toàn về mặt bảo mật.",
        "ĐÚNG: Trong môi trường mạng từ xa, Bob không thấy trực tiếp Alice nên Trudy chỉ cần gửi thông điệp \"Tôi là Alice\" để giả danh."
      ]
    },
    {
      id: "c6_q09",
      level: "easy",
      tag: "Toàn vẹn",
      question: "Chữ ký số (Digital Signature) được xây dựng nhằm đảm bảo các tính chất tương tự chữ ký tay nào sau đây?",
      options: [
        "Có thể kiểm tra được, không thể làm giả và chứng minh duy nhất chủ sở hữu khóa riêng đã ký tài liệu đó.",
        "Tự động nén dung lượng tài liệu giảm đi một nửa và tăng tốc độ truyền qua mạng không dây.",
        "Ẩn hoàn toàn địa chỉ IP nguồn và đích của mọi gói tin đi qua tường lửa doanh nghiệp.",
        "Cho phép bất kỳ người nhận nào cũng có thể tự chỉnh sửa nội dung văn bản mà chữ ký vẫn giữ nguyên hiệu lực."
      ],
      correct: 0,
      explanation: "Chữ ký số gắn kết danh tính người ký với tài liệu điện tử: ai cũng có thể xác minh bằng khóa công khai, nhưng không ai (kể cả người nhận) làm giả được chữ ký của người gửi.",
      optionExplanations: [
        "ĐÚNG: Chữ ký số cho phép xác minh công khai, chống giả mạo và chứng minh chỉ chủ nhân khóa riêng mới có thể tạo ra chữ ký trên tài liệu đó.",
        "SAI: Chữ ký số làm tăng thêm một lượng dữ liệu chữ ký đính kèm chứ không có chức năng nén tệp.",
        "SAI: Việc ẩn địa chỉ IP thuộc về proxy, NAT hoặc đường hầm VPN, không phải chức năng của chữ ký số.",
        "SAI: Ngược lại, bất kỳ thay đổi nào dù nhỏ trên nội dung văn bản sẽ làm việc kiểm tra chữ ký số thất bại."
      ]
    },
    {
      id: "c6_q10",
      level: "easy",
      tag: "Toàn vẹn",
      question: "Độ dài giá trị băm (message digest / phân loại thông điệp) đầu ra của hai thuật toán MD5 và SHA-1 lần lượt là bao nhiêu bit?",
      options: [
        "MD5 tạo ra 64-bit và SHA-1 tạo ra 128-bit.",
        "MD5 tạo ra 56-bit và SHA-1 tạo ra 256-bit.",
        "MD5 tạo ra 128-bit và SHA-1 tạo ra 160-bit.",
        "MD5 tạo ra 160-bit và SHA-1 tạo ra 128-bit."
      ],
      correct: 2,
      explanation: "Theo tài liệu, MD5 (RFC 1321) sinh ra chuỗi băm cố định 128-bit qua tiến trình 4 bước, còn SHA-1 (NIST FIPS PUB 180-1) sinh ra chuỗi băm 160-bit.",
      optionExplanations: [
        "SAI: 64-bit không phải độ dài băm của MD5, và 128-bit là của MD5 chứ không phải SHA-1.",
        "SAI: 56-bit là độ dài khóa của DES, không phải độ dài hàm băm MD5.",
        "ĐÚNG: MD5 tạo phân loại thông điệp có độ dài cố định 128-bit, còn SHA-1 tạo phân loại thông điệp có độ dài 160-bit.",
        "SAI: Phương án này đảo ngược thông số độ dài đầu ra giữa MD5 và SHA-1."
      ]
    },
    {
      id: "c6_q11",
      level: "easy",
      tag: "Phân phối khóa",
      question: "Hai trung gian đáng tin cậy là KDC (Key Distribution Center) và CA (Certification Authority) lần lượt giải quyết bài toán cho hệ mật mã nào?",
      options: [
        "KDC dùng cho mã hóa khóa công cộng; CA dùng cho mã hóa khóa đối xứng.",
        "KDC dùng để hỗ trợ phân phối khóa đối xứng; CA dùng để cấp chứng chỉ xác thực khóa công cộng.",
        "Cả KDC và CA đều chỉ có nhiệm vụ cấp phát địa chỉ IP động cho các thiết bị Wi-Fi.",
        "KDC dùng để chặn thư rác trong email; CA dùng để lọc gói tin TCP tại tường lửa."
      ],
      correct: 1,
      explanation: "KDC làm trung gian phân phối khóa bí mật đối xứng giữa các thực thể đã đăng ký, trong khi CA chứng thực ràng buộc giữa danh tính một thực thể với khóa công cộng của thực thể đó.",
      optionExplanations: [
        "SAI: Phương án này hoán đổi ngược vai trò của KDC và CA.",
        "ĐÚNG: KDC giải quyết bài toán thiết lập khóa bí mật đối xứng, còn CA phát hành chứng chỉ số để chứng minh tính xác thực của khóa công cộng.",
        "SAI: Cấp phát IP động là chức năng của giao thức DHCP, không phải KDC hay CA.",
        "SAI: Lọc thư rác và lọc gói TCP là nhiệm vụ của bộ lọc email và tường lửa."
      ]
    },
    {
      id: "c6_q12",
      level: "easy",
      tag: "Thực tiễn",
      question: "Khi người tiêu dùng mua sắm trực tuyến trên sàn thương mại điện tử và thấy kết nối HTTPS chạy trên nền SSL/TLS, dịch vụ bảo mật nào sau đây KHÔNG phải là mục tiêu chính mà SSL/TLS cung cấp?",
      options: [
        "Chứng thực danh tính máy chủ web thông qua chứng chỉ số của CA tin cậy.",
        "Mã hóa toàn bộ dữ liệu trao đổi trên phiên TCP giữa trình duyệt và máy chủ.",
        "Hỗ trợ tùy chọn chứng thực máy khách (client) bằng chứng chỉ số phía client.",
        "Ngăn chặn tuyệt đối việc người bán đăng tải hàng giả hoặc giao hàng sai mô tả."
      ],
      correct: 3,
      explanation: "SSL/TLS bảo vệ kênh truyền ở tầng vận chuyển (chứng thực server, mã hóa dữ liệu, tùy chọn chứng thực client), nhưng không thể kiểm định chất lượng hàng hóa vật lý hay đạo đức kinh doanh của người bán.",
      optionExplanations: [
        "SAI: Chứng thực server thông qua chứng chỉ CA là dịch vụ cốt lõi đầu tiên của SSL/TLS.",
        "SAI: Mã hóa dữ liệu trên phiên làm việc bằng khóa phiên đối xứng là dịch vụ trọng tâm của SSL/TLS.",
        "SAI: SSL/TLS có hỗ trợ tùy chọn chứng thực client bằng chứng chỉ client khi hệ thống yêu cầu.",
        "ĐÚNG: SSL/TLS chỉ đảm bảo kênh truyền an toàn và đúng tên miền máy chủ, không thể đảm bảo uy tín hàng hóa hay ngăn gian lận thương mại ngoài đời thực."
      ]
    },
    {
      id: "c6_q13",
      level: "easy",
      tag: "Tường lửa",
      question: "Chức năng nền tảng của tường lửa (Firewall) khi đặt giữa mạng nội bộ tổ chức và mạng Internet công cộng là gì?",
      options: [
        "Tự động sửa lỗi lập trình trong mã nguồn của tất cả các ứng dụng web nội bộ.",
        "Tăng băng thông đường truyền cáp quang bằng cách nén tiêu đề gói tin IP.",
        "Cô lập mạng nội bộ với Internet, cho phép một số gói tin hợp lệ đi qua và ngăn chặn các gói tin khác theo chính sách.",
        "Thay thế hoàn toàn vai trò của tổ chức cấp chứng chỉ CA trong việc ký số trang web."
      ],
      correct: 2,
      explanation: "Firewall đóng vai trò chốt kiểm soát biên mạng, tách biệt mạng nội bộ được quản trị với Internet công cộng bằng cách lọc lưu lượng vào/ra.",
      optionExplanations: [
        "SAI: Firewall không có khả năng tự sửa mã nguồn phần mềm hay vá lỗi lập trình.",
        "SAI: Firewall kiểm tra gói tin theo luật bảo mật chứ không nhằm nén tiêu đề để tăng băng thông.",
        "ĐÚNG: Firewall cô lập mạng nội bộ với Internet công cộng, chỉ cho phép các lưu lượng phù hợp chính sách đi qua và chặn các gói tin trái phép.",
        "SAI: Việc ký số chứng chỉ thuộc thẩm quyền của CA, không phải chức năng của firewall."
      ]
    },
    {
      id: "c6_q14",
      level: "easy",
      tag: "IDS/IPS",
      question: "Điểm khác biệt trực tiếp nhất giữa hệ thống IDS (Intrusion Detection System) và IPS (Intrusion Prevention System) là gì?",
      options: [
        "IDS tập trung vào phát hiện, ghi nhật ký và cảnh báo xâm nhập; còn IPS bổ sung khả năng chủ động ngăn chặn hoặc dừng hành vi xâm nhập.",
        "IDS chỉ hoạt động trên mạng không dây 802.11, còn IPS chỉ hoạt động trên mạng có dây Ethernet.",
        "IDS dùng mã hóa đối xứng DES, còn IPS dùng mã hóa khóa công cộng RSA.",
        "IDS chỉ giám sát email của nhân viên, còn IPS chỉ giám sát hệ thống máy in nội bộ."
      ],
      correct: 0,
      explanation: "Cả IDS và IPS đều giám sát lưu lượng/hành vi mạng để nhận diện dấu hiệu tấn công, nhưng IDS chủ yếu phát hiện và cảnh báo, trong khi IPS có thể can thiệp chặn đứng luồng tấn công.",
      optionExplanations: [
        "ĐÚNG: IDS là hệ thống phát hiện xâm nhập (giám sát, ghi log, cảnh báo), còn IPS là hệ thống ngăn chặn xâm nhập có thể trực tiếp dừng hoặc chặn lưu lượng tấn công.",
        "SAI: Cả IDS và IPS đều triển khai phổ biến trên mạng có dây lẫn không dây.",
        "SAI: IDS và IPS là hệ thống giám sát/phát hiện/ngăn chặn xâm nhập, không phân biệt bằng thuật toán DES hay RSA.",
        "SAI: Phạm vi giám sát của IDS/IPS bao quát toàn bộ lưu lượng mạng hoặc hoạt động trên máy chủ/máy trạm."
      ]
    },
    {
      id: "c6_q15",
      level: "easy",
      tag: "Email & PGP",
      question: "Chuẩn thực tế phổ biến dùng để bảo mật email trên Internet (hỗ trợ cả tính bí mật, toàn vẹn và chứng thực người gửi) do Phil Zimmermann phát minh có tên là gì?",
      options: [
        "WEP (Wired Equivalent Privacy).",
        "RADIUS (Remote Authentication Dial-In User Service).",
        "ICMP (Internet Control Message Protocol).",
        "PGP (Pretty Good Privacy)."
      ],
      correct: 3,
      explanation: "PGP (Pretty Good Privacy) do Phil Zimmermann phát minh là lược đồ bảo mật email thực tế kết hợp mã hóa đối xứng, khóa công cộng, hàm băm và chữ ký số.",
      optionExplanations: [
        "SAI: WEP là chuẩn bảo mật đời đầu cho mạng không dây Wi-Fi 802.11.",
        "SAI: RADIUS là giao thức trao đổi thông tin chứng thực giữa AP và máy chủ AS trong 802.11i.",
        "SAI: ICMP là giao thức gửi thông điệp điều khiển và báo lỗi ở tầng mạng.",
        "ĐÚNG: Pretty Good Privacy (PGP) do Phil Zimmermann phát minh là chuẩn thực tế cho mã hóa và ký số email trên Internet."
      ]
    },
    {
      id: "c6_q16",
      level: "easy",
      tag: "IPsec",
      question: "Bộ giao thức IPsec cung cấp dịch vụ bảo mật ở tầng nào của kiến trúc mạng và gồm hai giao thức nền tảng nào?",
      options: [
        "Tầng ứng dụng (Application); gồm HTTP và SMTP.",
        "Tầng mạng (Network); gồm AH (Authentication Header) và ESP (Encapsulating Security Payload).",
        "Tầng vận chuyển (Transport); gồm TCP và UDP.",
        "Tầng vật lý (Physical); gồm EAPoL và RADIUS."
      ],
      correct: 1,
      explanation: "IPsec bảo vệ lưu lượng ở tầng Network (mã hóa và/hoặc chứng thực gói tin IP datagram) thông qua hai giao thức chính là AH và ESP.",
      optionExplanations: [
        "SAI: HTTP và SMTP là các giao thức tầng ứng dụng; bảo mật email ở tầng này thường dùng PGP.",
        "ĐÚNG: IPsec hoạt động ở tầng Network và bao gồm hai giao thức cơ bản là AH và ESP.",
        "SAI: Bảo mật tầng vận chuyển tiêu biểu là SSL/TLS chạy trên nền TCP.",
        "SAI: EAPoL và RADIUS liên quan đến chứng thực ở chuẩn Wi-Fi 802.11i (tầng liên kết và hạ tầng xác thực)."
      ]
    },
    {
      id: "c6_q17",
      level: "easy",
      tag: "Thực tiễn",
      question: "Theo số liệu khảo sát nêu trong tài liệu về mạng Wi-Fi 802.11 (khoảng 85% sử dụng không bật mã hóa/chứng thực thời kỳ đầu), rủi ro trực tiếp nhất khi khách hàng dùng Wi-Fi miễn phí không mã hóa tại quán cà phê hay sân bay là gì?",
      options: [
        "Lưu lượng mạng dễ dàng bị người xung quanh phát hiện, nghe lén và thực hiện các tấn công đánh cắp dữ liệu truyền đi dưới dạng rõ.",
        "Pin điện thoại bị hỏng vĩnh viễn do bộ phát Wi-Fi không sử dụng giao thức SSL.",
        "Máy tính không thể nhận được địa chỉ IP từ bộ định tuyến nếu không bật mã hóa WEP.",
        "Mọi tệp tin đang lưu ngoại tuyến trong ổ cứng tự động bị xóa ngay khi kết nối vào Wi-Fi."
      ],
      correct: 0,
      explanation: "Sóng vô tuyến Wi-Fi phát quảng bá trong không gian; nếu không có mã hóa ở tầng liên kết (và ứng dụng), bất kỳ ai trong vùng phủ sóng đều có thể thu bắt và đọc gói tin.",
      optionExplanations: [
        "ĐÚNG: Khi Wi-Fi không mã hóa/chứng thực, tín hiệu vô tuyến truyền trong không khí rất dễ bị nghe lén và bị tấn công xen giữa nếu người dùng truyền dữ liệu nhạy cảm.",
        "SAI: Thiếu mã hóa Wi-Fi gây rủi ro an ninh thông tin chứ không gây hỏng vật lý pin thiết bị.",
        "SAI: DHCP vẫn cấp địa chỉ IP bình thường trên mạng Wi-Fi mở không mã hóa.",
        "SAI: Việc kết nối Wi-Fi mở không tự động xóa tệp tin cục bộ trong ổ cứng."
      ]
    },
    {
      id: "c6_q18",
      level: "easy",
      tag: "Wi-Fi 802.11",
      question: "Trong chuẩn bảo mật Wi-Fi đời đầu WEP (Wired Equivalent Privacy), khóa đối xứng bán cố định và vector khởi tạo IV có độ dài lần lượt là bao nhiêu bit?",
      options: [
        "Khóa đối xứng 128-bit và IV 64-bit.",
        "Khóa đối xứng 56-bit và IV 16-bit.",
        "Khóa đối xứng 192-bit và IV 32-bit.",
        "Khóa đối xứng 40-bit và IV 24-bit (ghép lại thành khóa 64-bit cho mỗi frame)."
      ],
      correct: 3,
      explanation: "Trong WEP cơ bản, thiết bị và Access Point chia sẻ khóa đối xứng 40-bit, sau đó ghép thêm IV 24-bit theo từng frame để tạo khóa 64-bit sinh chuỗi khóa mã hóa.",
      optionExplanations: [
        "SAI: Đây không phải thông số của WEP cơ bản được trình bày trong giáo trình.",
        "SAI: 56-bit là độ dài khóa của DES, không phải WEP.",
        "SAI: 192-bit là một tùy chọn khóa của AES, không dùng trong WEP.",
        "ĐÚNG: WEP kết hợp khóa đối xứng 40-bit chia sẻ sẵn với vector khởi tạo IV 24-bit để tạo khóa 64-bit sinh dòng khóa mã hóa từng frame."
      ]
    },

    // ==================== NHÓM 2: MEDIUM (21 câu: c6_q19 -> c6_q39) ====================
    {
      id: "c6_q19",
      level: "medium",
      tag: "Mật mã",
      question: "Trong mật mã thay thế ký tự đơn (monoalphabetic substitution) như ví dụ chuyển \"bob. i love you. alice\" thành \"yly. f ilsb vlr\", vì sao lược đồ này vẫn rất dễ bị phá mã dù không gian hoán vị bảng chữ cái lên tới 26! ?",
      options: [
        "Vì mật mã thay thế chỉ mã hóa được các chữ số mà không mã hóa được chữ cái tiếng Anh.",
        "Vì cấu trúc thống kê và tần suất xuất hiện của các chữ cái, cặp chữ cái trong ngôn ngữ tự nhiên vẫn được giữ nguyên trong bản mã.",
        "Vì mỗi lần mã hóa hệ thống bắt buộc phải gửi kèm toàn bộ bảng ánh xạ khóa dạng rõ ở đầu bản tin.",
        "Vì thuật toán chỉ dùng được cho thông điệp dài tối đa 8 byte như trong chuẩn DES."
      ],
      correct: 1,
      explanation: "Mặc dù thử vét cạn 26! khóa rất lớn, mỗi ký tự gốc luôn ánh xạ cố định sang một ký tự mã duy nhất nên phân tích tần suất chữ cái (như e, t, a, o trong tiếng Anh) giúp bẻ khóa rất nhanh.",
      optionExplanations: [
        "SAI: Mật mã thay thế hoạt động trực tiếp trên bảng chữ cái (26 chữ cái tiếng Anh).",
        "ĐÚNG: Tính ánh xạ 1-1 bảo toàn tần suất xuất hiện của chữ cái và mẫu từ, khiến kẻ tấn công dễ dàng giải mã bằng phân tích thống kê mà không cần thử hết 26! khóa.",
        "SAI: Bảng ánh xạ là khóa bí mật hai bên thỏa thuận trước, không gửi kèm ở dạng rõ trong bản mã.",
        "SAI: Mật mã thay thế ký tự đơn áp dụng cho văn bản dài tùy ý, không giới hạn 8 byte."
      ]
    },
    {
      id: "c6_q20",
      level: "medium",
      tag: "Mật mã",
      question: "Nhằm tăng cường độ an toàn cho DES trước nguy cơ vét cạn (brute force), tài liệu đề cập hai kỹ thuật cải tiến chính nào?",
      options: [
        "Rút ngắn khóa xuống 40-bit và ghép thêm IV 24-bit gửi dạng rõ.",
        "Chuyển sang sử dụng Internet Checksum 16-bit thay cho hàm mã hóa khối.",
        "Sử dụng 3 khóa tuần tự trên mỗi khối dữ liệu (3-DES) và áp dụng cơ chế liên kết khối mã.",
        "Công khai khóa 56-bit cho mọi người dùng trên mạng thông qua máy chủ DNS."
      ],
      correct: 2,
      explanation: "Do khóa 56-bit của DES có thể bị vét cạn rất nhanh (tài liệu so sánh tốn 1 giây với DES so với 149 tỷ tỷ năm với AES), người ta cải tiến DES bằng 3-DES (áp dụng 3 khóa tuần tự) và chế độ liên kết khối mã (CBC).",
      optionExplanations: [
        "SAI: Khóa 40-bit + IV 24-bit là cơ chế yếu của WEP, không phải cách nâng cấp DES.",
        "SAI: Internet Checksum chỉ kiểm tra lỗi truyền dẫn, không có chức năng mã hóa bảo mật.",
        "ĐÚNG: Tài liệu chỉ rõ hai hướng làm DES bảo mật hơn là dùng 3 khóa tuần tự (3-DES) cho mỗi khối dữ liệu và dùng cơ chế liên kết khối mã.",
        "SAI: DES là mã hóa đối xứng; công khai khóa sẽ làm mất hoàn toàn tính bí mật."
      ]
    },
    {
      id: "c6_q21",
      level: "medium",
      tag: "Mật mã",
      question: "Khi Alice muốn gửi thông điệp bí mật m cho Bob bằng hệ mã hóa khóa công cộng (với cặp khóa của Bob là khóa công cộng KB+ và khóa riêng KB-), công thức mã hóa và giải mã đúng là gì?",
      options: [
        "Alice mã hóa bằng KB- tạo KB-(m); Bob giải mã bằng KB+ để thu lại m.",
        "Alice mã hóa bằng KA+ tạo KA+(m); Bob giải mã bằng KB- để thu lại m.",
        "Alice mã hóa bằng KA- tạo KA-(m); Bob giải mã bằng KA+ để thu lại m.",
        "Alice mã hóa bằng KB+ tạo KB+(m); Bob giải mã bằng KB- để thu lại m = KB-(KB+(m))."
      ],
      correct: 3,
      explanation: "Để đảm bảo chỉ Bob đọc được thông điệp m, Alice phải mã hóa bằng khóa công cộng KB+ của Bob. Khi đó chỉ duy nhất Bob có khóa riêng KB- mới giải mã được.",
      optionExplanations: [
        "SAI: Alice không sở hữu khóa riêng KB- của Bob; khóa riêng phải được Bob giữ bí mật tuyệt đối.",
        "SAI: Khóa KA+ của Alice không khớp cặp toán học với khóa riêng KB- của Bob nên Bob không thể giải mã.",
        "SAI: Dùng KA- để mã hóa thì bất kỳ ai có KA+ công khai đều giải mã đọc được nội dung, không đảm bảo tính bí mật.",
        "ĐÚNG: Alice dùng khóa công cộng KB+ của Bob để mã hóa, và chỉ Bob với khóa riêng KB- mới tính được m = KB-(KB+(m))."
      ]
    },
    {
      id: "c6_q22",
      level: "medium",
      tag: "Chứng thực",
      question: "So sánh hai bước cải tiến chứng thực ap2.0 (dựa vào địa chỉ IP nguồn) và ap3.0 (gửi kèm mật khẩu dạng rõ), lỗ hổng đặc trưng của từng giao thức lần lượt là gì?",
      options: [
        "ap2.0 bị tấn công phát lại mật khẩu mã hóa; ap3.0 bị tấn công kẻ đứng giữa tráo khóa công khai.",
        "ap2.0 dễ bị giả mạo địa chỉ IP nguồn (IP spoofing); ap3.0 dễ bị kẻ thù nghe lén mật khẩu dạng rõ rồi dùng lại để mạo danh.",
        "ap2.0 chỉ chạy trên UDP nên mất gói; ap3.0 tốn quá nhiều CPU vì phải tính hàm băm SHA-1.",
        "Cả ap2.0 và ap3.0 đều an toàn trước kẻ tấn công trên mạng, chỉ thất bại nếu máy chủ mất điện."
      ],
      correct: 1,
      explanation: "Trong ap2.0, Trudy có thể tự tạo gói tin mang địa chỉ IP nguồn của Alice. Sang ap3.0, dù thêm mật khẩu nhưng gửi ở dạng rõ nên Trudy nghe lén được mật khẩu và phát lại cho Bob.",
      optionExplanations: [
        "SAI: Mật khẩu mã hóa thuộc ap3.1, còn tráo khóa công khai (MITM) là lỗ hổng của ap5.0.",
        "ĐÚNG: ap2.0 thất bại vì Trudy giả mạo được địa chỉ IP nguồn trong gói tin, còn ap3.0 thất bại vì Trudy nghe lén gói chứa mật khẩu dạng rõ của Alice và gửi lại cho Bob.",
        "SAI: Lỗi bảo mật của ap2.0 và ap3.0 nằm ở thiết kế xác thực, không liên quan đến UDP hay chi phí SHA-1.",
        "SAI: Cả hai giao thức đều có lỗ hổng nghiêm trọng và dễ dàng bị kẻ tấn công qua mặt."
      ]
    },
    {
      id: "c6_q23",
      level: "medium",
      tag: "Chứng thực",
      question: "Trong giao thức ap3.1, Alice mã hóa mật khẩu bí mật của mình trước khi gửi tới Bob. Tại sao biện pháp mã hóa này VẪN không giải quyết triệt để bài toán chứng thực?",
      options: [
        "Vì Trudy không cần biết mật khẩu gốc mà chỉ cần ghi nhớ toàn bộ gói tin chứa mật khẩu đã mã hóa của Alice rồi phát lại (playback/replay) cho Bob.",
        "Vì Bob không có cách nào nhận gói tin có chứa trường địa chỉ IP của Alice.",
        "Vì bất kỳ mật khẩu nào sau khi mã hóa đều tự động bị chuyển thành văn bản rõ tại các router trung gian.",
        "Vì giao thức ap3.1 bắt buộc Alice phải công bố khóa riêng của mình trong tiêu đề gói tin."
      ],
      correct: 0,
      explanation: "Tấn công phát lại (replay attack) không cần giải mã nội dung mật khẩu: miễn là chuỗi byte \"mật khẩu đã mã hóa\" không đổi qua các phiên, Trudy chỉ cần sao chép và gửi lại cho Bob.",
      optionExplanations: [
        "ĐÚNG: Kẻ tấn công vẫn thực hiện được tấn công ghi nhớ và phát lại (replay) gói tin chứa mật khẩu đã mã hóa để vượt qua bước kiểm tra của Bob.",
        "SAI: Các gói IP luôn có trường địa chỉ IP nguồn và đích để truyền trên mạng.",
        "SAI: Router trung gian không giải mã dữ liệu tầng ứng dụng đã được mã hóa.",
        "SAI: ap3.1 không yêu cầu công bố khóa riêng; điểm yếu cốt lõi của nó là thông điệp xác thực tĩnh, không chống được phát lại."
      ]
    },
    {
      id: "c6_q24",
      level: "medium",
      tag: "Kinh tế - Xã hội",
      question: "Trong giao dịch hợp đồng điện tử và kê khai hóa đơn điện tử tại doanh nghiệp, khi bên nhận (Alice) kiểm tra chữ ký số của bên gửi (Bob) thỏa mãn KB+(KB-(m)) = m, tính chất pháp lý quan trọng nào được đảm bảo?",
      options: [
        "Tính ẩn danh tuyệt đối, giúp Bob có thể giao dịch mà cơ quan thuế không biết danh tính.",
        "Tính sẵn sàng của mạng, đảm bảo máy chủ kế toán không bao giờ bị nghẽn kết nối.",
        "Tính không thể bác bỏ (non-repudiation): Alice có bằng chứng xác thực chỉ Bob (người giữ KB-) đã ký m chứ không phải ai khác.",
        "Tính bảo mật tuyệt đối nội dung hợp đồng, đảm bảo không ai đọc được văn bản m nếu chặn bắt được trên mạng."
      ],
      correct: 2,
      explanation: "Chữ ký số tạo bằng khóa riêng KB- cho phép bất kỳ bên thứ ba nào (như tòa án, cơ quan thuế) kiểm chứng bằng KB+ rằng chỉ Bob đã ký đúng tài liệu m, nên Bob không thể chối bỏ.",
      optionExplanations: [
        "SAI: Chữ ký số gắn chặt danh tính người ký với tài liệu chứ không tạo tính ẩn danh.",
        "SAI: Chữ ký số không giải quyết bài toán nghẽn mạng hay tấn công từ chối dịch vụ.",
        "ĐÚNG: Vì chỉ Bob sở hữu khóa riêng KB-, việc xác minh thành công chứng minh Bob đã ký đúng m và không thể bác bỏ trách nhiệm pháp lý sau này.",
        "SAI: Chữ ký số bản chất nhằm xác thực và toàn vẹn, không nhằm giấu nội dung (ai có KB+ đều giải mã được chữ ký)."
      ]
    },
    {
      id: "c6_q25",
      level: "medium",
      tag: "Toàn vẹn",
      question: "Vì sao trong thực tế người ta ký số trên giá trị băm H(m) của thông điệp thay vì mã hóa khóa công cộng trực tiếp toàn bộ thông điệp lớn m?",
      options: [
        "Vì mã hóa khóa công cộng trực tiếp trên thông điệp dài tốn rất nhiều chi phí tính toán, trong khi H(m) tạo ra \"dấu tay số\" kích thước cố định nhỏ gọn và tính toán nhanh.",
        "Vì mã hóa khóa công cộng hoàn toàn không thể mã hóa được các tập tin lớn hơn 16 byte.",
        "Vì hàm băm H(m) có thể đảo ngược hoàn toàn về m ban đầu nên giúp tiết kiệm băng thông lưu trữ.",
        "Vì chữ ký số trên H(m) không cần sử dụng khóa riêng của người gửi."
      ],
      correct: 0,
      explanation: "Thuật toán khóa công cộng (như RSA) rất chậm khi xử lý dữ liệu lớn. Hàm băm mật mã rút gọn thông điệp m dài bất kỳ thành chuỗi cố định ngắn (128 hoặc 160 bit) rất nhanh để ký số.",
      optionExplanations: [
        "ĐÚNG: Tính toán mã hóa khóa công cộng trên thông điệp dài rất đắt về mặt hiệu năng; băm m thành dấu tay số kích thước cố định H(m) rồi ký giúp tăng tốc đáng kể mà vẫn đảm bảo toàn vẹn.",
        "SAI: Về nguyên lý vẫn có thể chia khối để mã hóa khóa công cộng, nhưng chi phí tính toán quá cao cho thực tế.",
        "SAI: Hàm băm mật mã là hàm một chiều (không thể đảo ngược từ H(m) về m).",
        "SAI: Ký số trên H(m) vẫn bắt buộc dùng khóa riêng của người gửi: KB-(H(m))."
      ]
    },
    {
      id: "c6_q26",
      level: "medium",
      tag: "Toàn vẹn",
      question: "Internet Checksum (tổng kiểm tra 16-bit) cũng sinh ra chuỗi độ dài cố định và có tính nhiều-một, nhưng tại sao nó KHÔNG phải là hàm băm mật mã an toàn cho chữ ký số?",
      options: [
        "Vì Internet Checksum không thể tính được trên dữ liệu mã hóa ASCII.",
        "Vì độ dài đầu ra của Internet Checksum quá lớn khiến gói tin vượt quá kích thước cho phép.",
        "Vì thuật toán Internet Checksum chỉ chạy được trên hệ điều hành Windows.",
        "Vì với một thông điệp và checksum cho trước, kẻ tấn công rất dễ tạo ra thông điệp khác có cùng giá trị checksum (như sửa \"IOU100.99BOB\" thành \"IOU900.19BOB\")."
      ],
      correct: 3,
      explanation: "Internet Checksum chỉ thiết kế để phát hiện lỗi bit ngẫu nhiên trên đường truyền, không có tính kháng đụng độ mật mã: chỉ cần tăng một chữ số và giảm tương ứng chữ số khác ở cùng vị trí byte là checksum vẫn giữ nguyên (B2 C1 D2 AC).",
      optionExplanations: [
        "SAI: Tài liệu minh họa tính Internet Checksum trực tiếp trên chuỗi văn bản ASCII.",
        "SAI: Internet Checksum chỉ dài 16-bit, rất nhỏ (thậm chí quá ngắn nên dễ đụng độ).",
        "SAI: Internet Checksum là chuẩn giao thức mạng TCP/IP chạy trên mọi hệ điều hành.",
        "ĐÚNG: Kẻ tấn công dễ dàng thay đổi nội dung có ý nghĩa (như số tiền từ 100.99 thành 900.19) mà vẫn giữ nguyên giá trị checksum 16-bit."
      ]
    },
    {
      id: "c6_q27",
      level: "medium",
      tag: "Phân phối khóa",
      question: "Một chứng chỉ số (Digital Certificate) do tổ chức CA phát hành thường chứa đầy đủ 5 nhóm thông tin cơ bản nào sau đây?",
      options: [
        "Địa chỉ MAC, mật khẩu đăng nhập hệ thống, lịch sử trình duyệt, khóa đối xứng DES và số cổng TCP.",
        "Số thứ tự duy nhất, thông tin người sở hữu chứng chỉ (gồm giải thuật và khóa công cộng), thông tin người phát hành (CA), thời hạn hợp lệ và chữ ký số của CA.",
        "Khóa riêng của người sở hữu, danh sách mật khẩu người dùng nội bộ, địa chỉ IP tĩnh và quy tắc tường lửa.",
        "Mã nguồn trang web, chuỗi giá trị IV 24-bit, khóa phiên SSL và tên nhà cung cấp dịch vụ Internet."
      ],
      correct: 1,
      explanation: "Theo cấu trúc chứng chỉ số trong tài liệu, chứng chỉ bao gồm số thứ tự duy nhất, thông tin chủ thể và khóa công cộng, thông tin CA phát hành, ngày hiệu lực và chữ ký số của CA.",
      optionExplanations: [
        "SAI: Địa chỉ MAC, mật khẩu hay lịch sử trình duyệt không bao giờ nằm trong chứng chỉ số công khai.",
        "ĐÚNG: Đây là 5 thành phần chuẩn của một chứng chỉ số giúp các bên kiểm chứng danh tính và khóa công cộng của thực thể sở hữu.",
        "SAI: Khóa riêng tuyệt đối không bao giờ được đưa vào chứng chỉ số công khai.",
        "SAI: Mã nguồn web hay IV 24-bit không thuộc cấu trúc chứng chỉ số X.509 do CA cấp."
      ]
    },
    {
      id: "c6_q28",
      level: "medium",
      tag: "Thực tiễn",
      question: "Một doanh nghiệp đã đầu tư tường lửa biên rất đắt tiền nhưng vẫn bị lộ dữ liệu do nhân viên bị lừa qua điện thoại cung cấp mật khẩu, hoặc mở tệp đính kèm nén có chứa mã độc. Điều này phản ánh điểm yếu nào của tường lửa?",
      options: [
        "Tường lửa không hỗ trợ giao thức IPv4 nên bỏ qua toàn bộ lưu lượng nội bộ.",
        "Tường lửa chỉ hoạt động vào ban đêm nên không lọc được các kết nối giờ hành chính.",
        "Tường lửa không thể chống các tấn công không đi qua nó (Social Engineering), mối đe dọa từ bên trong, lỗ hổng phần mềm hoặc tệp nhiễm mã độc dạng nén/mã hóa.",
        "Tường lửa chỉ lọc được dữ liệu văn bản thuần túy, không lọc được gói tin TCP."
      ],
      correct: 2,
      explanation: "Tài liệu nêu rõ 4 điểm yếu của Firewall: không chống được tấn công bỏ qua tường lửa (Social engineering, xâm nhập trực tiếp), tấn công hướng dữ liệu/lỗ hổng phần mềm, hiểm họa từ bên trong và tệp nhiễm virus/malware (đặc biệt khi nén hoặc mã hóa).",
      optionExplanations: [
        "SAI: Tường lửa hoạt động hoàn toàn bình thường trên giao thức IPv4.",
        "SAI: Tường lửa vận hành liên tục 24/7 theo bộ luật cấu hình, không phụ thuộc giờ hành chính.",
        "ĐÚNG: Đây chính là các điểm yếu cố hữu của tường lửa: không ngăn được Social engineering, người nội bộ xấu, lỗi ứng dụng và mã độc ẩn trong tệp nén/mã hóa.",
        "SAI: Lọc gói tin TCP là một trong những chức năng cơ bản nhất của tường lửa."
      ]
    },
    {
      id: "c6_q29",
      level: "medium",
      tag: "Tường lửa",
      question: "Một router tường lửa lọc gói tin (Packet Filtering Firewall) đưa ra quyết định chuyển tiếp hay loại bỏ từng gói tin dựa trên tập tiêu chí nào sau đây?",
      options: [
        "Nội dung tệp đính kèm Word/PDF, ngữ nghĩa câu tiếng Việt trong email và quyền hạn nhân sự của người gửi.",
        "Địa chỉ IP nguồn/đích, số hiệu cổng TCP/UDP nguồn/đích, kiểu thông điệp ICMP và các bit cờ TCP SYN, ACK.",
        "Chứng chỉ số SSL của trình duyệt, chuỗi khóa WEP 40-bit và số thứ tự của tổ chức CA.",
        "Tên phần mềm diệt virus trên máy trạm và dung lượng ổ cứng còn trống của máy chủ."
      ],
      correct: 1,
      explanation: "Firewall lọc gói tin kiểm tra các trường tiêu đề ở tầng Mạng và tầng Vận chuyển: IP nguồn/đích, Port TCP/UDP nguồn/đích, loại thông điệp ICMP, và các cờ TCP (SYN, ACK).",
      optionExplanations: [
        "SAI: Phân tích nội dung dữ liệu ứng dụng hay ngữ nghĩa email không thuộc khả năng của bộ lọc gói tin thuần túy.",
        "ĐÚNG: Router lọc gói tin căn cứ vào địa chỉ IP nguồn/đích, cổng TCP/UDP nguồn/đích, kiểu ICMP và bit TCP SYN/ACK.",
        "SAI: Chứng chỉ SSL và khóa WEP không phải tiêu chí lọc của Packet Filtering Firewall.",
        "SAI: Firewall mạng không đọc thông số dung lượng ổ cứng hay phần mềm cục bộ trên máy trạm."
      ]
    },
    {
      id: "c6_q30",
      level: "medium",
      tag: "Tường lửa",
      question: "Điểm vượt trội của Tường lửa mức ứng dụng (Application Gateway) so với Tường lửa lọc gói tin (Packet Filtering) là gì?",
      options: [
        "Có thể kiểm tra sâu dữ liệu ở tầng ứng dụng, xác thực người dùng cụ thể và đóng vai trò trung gian thiết lập hai kết nối tách biệt thay vì chỉ xem tiêu đề IP/TCP/UDP.",
        "Không cần sử dụng bất kỳ bộ định tuyến lọc gói nào mà vẫn chặn được mọi kết nối vật lý trái phép.",
        "Có tốc độ xử lý nhanh hơn nhiều lần vì bỏ qua hoàn toàn việc kiểm tra tiêu đề TCP và IP.",
        "Tự động cấp khóa đối xứng AES-256 cho mọi thiết bị Wi-Fi truy cập vào mạng."
      ],
      correct: 0,
      explanation: "Application Gateway không chỉ dựa vào các trường IP/TCP/UDP mà còn lọc trên dữ liệu ứng dụng và danh tính người dùng (như cho phép chọn lọc user nội bộ được telnet qua gateway).",
      optionExplanations: [
        "ĐÚNG: Application Gateway kiểm tra cả dữ liệu mức ứng dụng, xác thực người dùng và làm cầu nối chuyển tiếp giữa hai phiên tách biệt.",
        "SAI: Trong thực tế Application Gateway thường kết hợp với router lọc gói để chặn các kết nối đi vòng không qua gateway.",
        "SAI: Do phải phân tích sâu dữ liệu ứng dụng và tạo hai phiên kết nối, Application Gateway tốn tài nguyên và chậm hơn lọc gói đơn giản.",
        "SAI: Cấp khóa Wi-Fi là nhiệm vụ của hạ tầng 802.11i/AS, không phải Application Gateway."
      ]
    },
    {
      id: "c6_q31",
      level: "medium",
      tag: "Kinh tế - Xã hội",
      question: "Một công ty thương mại điện tử cấu hình tường lửa chỉ mở cổng HTTP (80) và HTTPS (443) cho máy chủ web bán hàng, đồng thời đóng toàn bộ các cổng dịch vụ khác. Thao tác này thuộc kỹ thuật kiểm soát truy cập nào của tường lửa?",
      options: [
        "Kiểm soát hành vi (Behavior Control).",
        "Kiểm soát người dùng (User Control).",
        "Kiểm soát hướng luồng dữ liệu (Direction Control).",
        "Kiểm soát dịch vụ (Service Control)."
      ],
      correct: 3,
      explanation: "Kiểm soát dịch vụ xác định dịch vụ mạng nào được phép truy cập thông qua việc đóng hoặc mở các cổng dịch vụ tương ứng (như mở 80/443 cho web và đóng các cổng còn lại).",
      optionExplanations: [
        "SAI: Kiểm soát hành vi tập trung vào cách dịch vụ được sử dụng (như lọc thư rác, giới hạn truy cập một phần dữ liệu máy chủ).",
        "SAI: Kiểm soát người dùng xác định tài khoản cá nhân nào được phép hoặc không được phép truy cập dịch vụ.",
        "SAI: Kiểm soát hướng quy định chiều lưu lượng đi ra (outgoing) hay đi vào (incoming).",
        "ĐÚNG: Đóng/mở cổng như HTTP 80 và HTTPS 443 để quy định dịch vụ nào được phép truy cập là ví dụ điển hình của kiểm soát dịch vụ."
      ]
    },
    {
      id: "c6_q32",
      level: "medium",
      tag: "IDS/IPS",
      question: "Khi phân loại IDS/IPS theo phương pháp phân tích dữ liệu, sự khác biệt chính giữa Signature-based (dựa trên chữ ký) và Anomaly-based (dựa trên bất thường) là gì?",
      options: [
        "Signature-based chỉ chạy trên máy chủ (HIDS), còn Anomaly-based chỉ chạy trên thiết bị mạng (NIDS).",
        "Signature-based dùng chữ ký số RSA để mã hóa gói tin, còn Anomaly-based dùng hàm băm MD5 để kiểm tra lỗi.",
        "Signature-based đối chiếu với các mẫu dấu hiệu tấn công đã biết; còn Anomaly-based phát hiện các hành vi sai lệch so với mức chuẩn thông thường (có khả năng nhận diện tấn công mới).",
        "Signature-based không ghi nhật ký hệ thống, còn Anomaly-based không gửi cảnh báo cho quản trị viên."
      ],
      correct: 2,
      explanation: "Phát hiện dựa trên chữ ký (misuse detection) rất chính xác với tấn công đã biết nhưng kém với tấn công mới (zero-day); ngược lại, phát hiện bất thường (anomaly) so sánh với hành vi bình thường để tìm dấu hiệu lạ.",
      optionExplanations: [
        "SAI: NIDS/HIDS là cách phân loại theo nguồn dữ liệu; cả NIDS và HIDS đều có thể áp dụng phương pháp chữ ký hoặc bất thường.",
        "SAI: \"Chữ ký\" (signature) trong IDS/IPS là mẫu đặc trưng hành vi tấn công, không phải chữ ký số mật mã RSA.",
        "ĐÚNG: Signature-based so khớp mẫu tấn công đã biết, trong khi Anomaly-based phát hiện sự sai lệch bất thường so với hoạt động chuẩn của hệ thống.",
        "SAI: Cả hai phương pháp đều thực hiện ghi logs và gửi cảnh báo cho người quản trị khi phát hiện mối đe dọa."
      ]
    },
    {
      id: "c6_q33",
      level: "medium",
      tag: "Email & PGP",
      question: "Để gửi một bức email m đảm bảo tính BÍ MẬT đến Bob với hiệu năng cao, Alice thực hiện cơ chế mã hóa lai (hybrid encryption) như thế nào?",
      options: [
        "Alice gửi trực tiếp khóa đối xứng KS ở dạng rõ cùng với văn bản mã hóa KS(m) cho Bob.",
        "Alice tạo khóa đối xứng ngẫu nhiên KS để mã hóa email thành KS(m), sau đó mã hóa KS bằng khóa riêng KA- của chính Alice.",
        "Alice dùng khóa công cộng KB+ của Bob để mã hóa toàn bộ email m dài hàng trăm megabyte mà không cần khóa đối xứng.",
        "Alice sinh khóa đối xứng ngẫu nhiên KS để mã hóa email thành KS(m), đồng thời mã hóa KS bằng khóa công cộng KB+ của Bob, rồi gửi cả KS(m) và KB+(KS) cho Bob."
      ],
      correct: 3,
      explanation: "Mã hóa lai kết hợp tốc độ nhanh của khóa đối xứng KS (cho nội dung email dài) với khả năng trao đổi khóa an toàn của khóa công cộng KB+ (chỉ mã hóa khóa KS ngắn).",
      optionExplanations: [
        "SAI: Nếu gửi KS dạng rõ thì bất kỳ kẻ nghe lén nào cũng lấy được KS để giải mã KS(m).",
        "SAI: Nếu mã hóa KS bằng KA-, bất kỳ ai có khóa công khai KA+ đều giải mã được KS và đọc trộm email.",
        "SAI: Mã hóa trực tiếp tệp lớn bằng khóa công cộng quá chậm và tốn tài nguyên, nên thực tế dùng khóa phiên đối xứng KS.",
        "ĐÚNG: Alice gửi cặp KS(m) và KB+(KS); chỉ Bob có KB- mới giải mã lấy KS rồi dùng KS giải mã đọc nội dung m."
      ]
    },
    {
      id: "c6_q34",
      level: "medium",
      tag: "Thực tiễn",
      question: "Trong thực tế doanh nghiệp dùng PGP gửi hồ sơ báo giá thầu qua email cần đồng thời 3 yếu tố: Bí mật, Toàn vẹn và Xác thực người gửi. Vì sao phía gửi (Alice) phải sử dụng đúng 3 loại khóa khác nhau?",
      options: [
        "Dùng khóa riêng KA- để ký số H(m) (toàn vẹn & xác thực), dùng khóa đối xứng phiên KS để mã hóa gói tin (bí mật hiệu năng cao), và dùng khóa công cộng KB+ của Bob để bảo vệ khóa KS.",
        "Dùng 3 khóa đối xứng DES tuần tự giống cơ chế 3-DES nên không cần dùng khóa công cộng.",
        "Dùng khóa riêng của Alice, khóa riêng của Bob và khóa riêng của máy chủ thư điện tử.",
        "Dùng một khóa cho tiêu đề email, một khóa cho chữ ký ảnh và một khóa cho địa chỉ người nhận."
      ],
      correct: 0,
      explanation: "Mỗi khóa trong 3 khóa của PGP đảm nhận một nhiệm vụ riêng biệt: KA- tạo chữ ký số xác thực và toàn vẹn; KS mã hóa nhanh dữ liệu bí mật; KB+ chuyển giao an toàn KS cho đúng Bob.",
      optionExplanations: [
        "ĐÚNG: Alice cần KA- (ký hàm băm), KS (mã hóa đối xứng thông điệp kèm chữ ký) và KB+ (mã hóa khóa phiên KS chỉ cho Bob giải mã).",
        "SAI: Chỉ dùng khóa đối xứng 3-DES không thể giải quyết bài toán trao đổi khóa công khai và tính không thể chối bỏ của chữ ký số.",
        "SAI: Alice tuyệt đối không thể biết khóa riêng của Bob hay của máy chủ email.",
        "SAI: Việc dùng 3 khóa dựa trên vai trò mật mã (ký, mã hóa dữ liệu, mã hóa khóa phiên), không phải chia theo từng phần giao diện email."
      ]
    },
    {
      id: "c6_q35",
      level: "medium",
      tag: "SSL/TLS",
      question: "Trong quy trình bắt tay thiết lập phiên SSL/TLS giữa trình duyệt web và máy chủ thương mại điện tử, trình duyệt làm thế nào để thu được khóa công cộng tin cậy của máy chủ và tạo khóa phiên mã hóa?",
      options: [
        "Trình duyệt hỏi mật khẩu quản trị viên máy chủ qua email, sau đó tự tính ra khóa riêng của máy chủ.",
        "Trình duyệt dùng khóa công cộng của CA (cài sẵn trong trình duyệt) kiểm tra chứng chỉ máy chủ để lấy khóa công cộng máy chủ, rồi sinh khóa phiên đối xứng, mã hóa bằng khóa công cộng máy chủ và gửi lên máy chủ.",
        "Máy chủ gửi khóa phiên đối xứng ở dạng văn bản rõ cho trình duyệt trước khi mở kết nối TCP.",
        "Trình duyệt dùng giao thức UDP để phát quảng bá yêu cầu các máy tính trong mạng LAN chia sẻ khóa phiên."
      ],
      correct: 1,
      explanation: "Trình duyệt tin cậy danh sách CA tích hợp sẵn để xác minh chứng chỉ server và lấy K_server+, sau đó sinh khóa phiên đối xứng mã hóa bằng K_server+ gửi cho server giải mã bằng K_server-.",
      optionExplanations: [
        "SAI: Trình duyệt không bao giờ biết khóa riêng của máy chủ hay xác thực qua email thủ công.",
        "ĐÚNG: Trình duyệt dùng K_CA+ kiểm tra chứng chỉ server để trích xuất K_server+, sinh khóa phiên đối xứng rồi mã hóa bằng K_server+ gửi về server.",
        "SAI: Gửi khóa phiên ở dạng rõ sẽ khiến kẻ nghe lén giải mã được toàn bộ phiên làm việc; đồng thời SSL/TLS chạy trên TCP sau khi thiết lập kết nối.",
        "SAI: SSL/TLS chạy trên TCP và không phát quảng bá xin khóa từ mạng LAN."
      ]
    },
    {
      id: "c6_q36",
      level: "medium",
      tag: "Kinh tế - Xã hội",
      question: "Trong mô hình làm việc từ xa (Work From Home – WFH) của nền kinh tế số, doanh nghiệp thường triển khai VPN dựa trên IPsec. Thực thể kênh logic Security Association (SA) trong IPsec có đặc điểm gì?",
      options: [
        "Là một kênh logic hai chiều duy nhất dùng chung cho mọi nhân viên mà không cần định danh kết nối.",
        "Là một kênh logic tầng ứng dụng chỉ bảo vệ duy nhất lưu lượng duyệt web HTTP.",
        "Là một kênh logic một chiều ở tầng mạng, được xác định duy nhất bởi: giao thức bảo mật (AH hoặc ESP), địa chỉ IP nguồn và ID kết nối 32-bit.",
        "Là một thiết bị phần cứng gắn trực tiếp vào máy tính nhân viên để thay thế hoàn toàn hệ điều hành."
      ],
      correct: 2,
      explanation: "Trong IPsec, trước khi truyền dữ liệu bảo vệ bằng AH hoặc ESP, hai đầu cuối thiết lập SA – một kênh logic 1 chiều ở tầng Network xác định duy nhất bởi bộ ba: (giao thức AH/ESP, IP nguồn, ID kết nối 32-bit).",
      optionExplanations: [
        "SAI: Mỗi SA trong IPsec chỉ hoạt động theo 1 chiều duy nhất và có định danh kết nối riêng.",
        "SAI: SA thuộc tầng Network (bảo vệ cả TCP, UDP, ICMP, SNMP), không giới hạn ở tầng ứng dụng HTTP.",
        "ĐÚNG: Theo tài liệu, mỗi SA là kênh logic 1 chiều ở tầng mạng, xác định duy nhất bởi giao thức bảo mật (AH/ESP), địa chỉ IP nguồn và ID kết nối 32-bit.",
        "SAI: SA là một trạng thái/kênh logic trong giao thức IPsec, không phải thiết bị phần cứng thay thế hệ điều hành."
      ]
    },
    {
      id: "c6_q37",
      level: "medium",
      tag: "IPsec",
      question: "So sánh hai giao thức của IPsec là AH (Authentication Header) và ESP (Encapsulating Security Payload), phát biểu nào sau đây chính xác?",
      options: [
        "AH có số hiệu giao thức là 50 và mã hóa toàn bộ dữ liệu; ESP có số hiệu giao thức là 51 và không mã hóa dữ liệu.",
        "AH (Protocol = 51) cung cấp chứng thực nguồn và toàn vẹn dữ liệu nhưng KHÔNG cung cấp tính bí mật; còn ESP (Protocol = 50) cung cấp cả toàn vẹn, chứng thực host và tính bí mật (mã hóa dữ liệu).",
        "Cả AH và ESP đều chỉ mã hóa địa chỉ IP nguồn mà giữ nguyên phần dữ liệu TCP/UDP ở dạng rõ.",
        "AH chỉ dùng cho mạng Wi-Fi 802.11i, còn ESP chỉ dùng cho giao thức gửi email SMTP."
      ],
      correct: 1,
      explanation: "AH (protocol 51) chèn phần chứng thực để đảm bảo nguồn gốc và toàn vẹn nhưng không mã hóa payload; ESP (protocol 50) cung cấp đầy đủ hơn nhờ mã hóa dữ liệu cùng ESP trailer bên cạnh khả năng chứng thực và toàn vẹn.",
      optionExplanations: [
        "SAI: Đảo ngược cả số hiệu giao thức (AH là 51, ESP là 50) lẫn chức năng mã hóa.",
        "ĐÚNG: AH (Protocol 51) hỗ trợ chứng thực nguồn và toàn vẹn nhưng không mã hóa bí mật; ESP (Protocol 50) hỗ trợ toàn vẹn, chứng thực host và tính bí mật.",
        "SAI: Thực tế phần tiêu đề IP ngoài vẫn cần giữ rõ để các router trung gian định tuyến gói tin, còn ESP mã hóa phần dữ liệu (TCP/UDP segment + ESP trailer).",
        "SAI: Cả AH và ESP đều là giao thức tầng Network thuộc IPsec, không giới hạn cho Wi-Fi hay SMTP."
      ]
    },
    {
      id: "c6_q38",
      level: "medium",
      tag: "Wi-Fi 802.11",
      question: "Cơ chế chứng thực thiết bị (host) với Access Point (AP) trong chuẩn WEP cũ hoạt động giống giao thức nào và tồn tại hạn chế lớn nào về quản lý khóa?",
      options: [
        "Hoạt động giống ap1.0 (chỉ gửi tên thiết bị dạng rõ) và bắt buộc có máy chủ RADIUS đi kèm.",
        "Hoạt động giống ap5.0 dùng chứng chỉ số CA công cộng cho từng điện thoại kết nối.",
        "Hoạt động giống ap4.0 (AP gửi chuỗi thách thức 128-bit để host mã hóa bằng khóa đối xứng chia sẻ) nhưng KHÔNG có cơ chế phân phối khóa tự động.",
        "Hoạt động giống IPsec AH bằng cách gán mã giao thức 51 vào mọi khung Ethernet."
      ],
      correct: 2,
      explanation: "WEP dùng quy trình thách thức – phản hồi kiểu ap4.0 (AP gửi 128-bit ngẫu nhiên, host mã hóa bằng khóa chia sẻ), nhưng thiếu hẳn cơ chế phân phối khóa nên khóa thường phải cấu hình tĩnh thủ công và dùng chung cho nhiều máy.",
      optionExplanations: [
        "SAI: WEP có dùng bước thách thức 128-bit kiểu ap4.0 chứ không phải ap1.0, và không có máy chủ RADIUS như 802.11i.",
        "SAI: WEP dùng khóa đối xứng chia sẻ sẵn, không dùng hệ thống khóa công khai hay CA.",
        "ĐÚNG: WEP chứng thực theo mô hình ap4.0 với thách thức 128-bit và có nhược điểm lớn là không có cơ chế phân phối khóa.",
        "SAI: WEP hoạt động ở tầng liên kết 802.11, không liên quan đến IPsec AH (protocol 51)."
      ]
    },
    {
      id: "c6_q39",
      level: "medium",
      tag: "Wi-Fi 802.11",
      question: "Trong kiến trúc bảo mật mạng không dây IEEE 802.11i, giao thức chứng thực mở rộng EAP được truyền qua hai chặng riêng biệt (STA đến AP và AP đến máy chủ chứng thực AS) thông qua những giao thức nào?",
      options: [
        "Từ STA đến AP dùng EAPoL (EAP over LAN trên 802.11); từ AP đến máy chủ AS dùng giao thức RADIUS trên nền UDP/IP.",
        "Từ STA đến AP dùng IPsec ESP; từ AP đến máy chủ AS dùng giao thức PGP.",
        "Từ STA đến AP dùng giao thức FTP; từ AP đến máy chủ AS dùng giao thức ICMP.",
        "Cả hai chặng đều chỉ sử dụng khóa WEP 40-bit truyền trực tiếp trên tầng vật lý."
      ],
      correct: 0,
      explanation: "IEEE 802.11i tách riêng máy chủ chứng thực AS khỏi AP. Giao thức EAP chạy qua EAPoL trên liên kết không dây giữa STA–AP, sau đó AP đóng gói chuyển tiếp tới AS qua giao thức RADIUS trên UDP/IP.",
      optionExplanations: [
        "ĐÚNG: Chặng di động–AP sử dụng EAP over LAN (EAPoL trên 802.11), còn chặng AP–AS sử dụng RADIUS chạy trên UDP/IP trong mạng có dây.",
        "SAI: IPsec ESP và PGP không phải các giao thức mang thông điệp EAP trong kiến trúc 802.11i.",
        "SAI: FTP là giao thức truyền tệp còn ICMP là giao thức điều khiển mạng, không dùng mang gói EAP.",
        "SAI: 802.11i được thiết kế để thay thế và khắc phục hoàn toàn các yếu điểm của WEP 40-bit."
      ]
    },

    // ==================== NHÓM 3: HARD (15 câu: c6_q40 -> c6_q54) ====================
    {
      id: "c6_q40",
      level: "hard",
      tag: "Chứng thực",
      question: "Trong giao thức chứng thực ap4.0, Bob gửi cho Alice một số ngẫu nhiên R (Nonce – chỉ dùng một lần) và yêu cầu Alice trả về KA-B(R). Cơ chế này khắc phục được nhược điểm của ap3.1 như thế nào, nhưng vẫn còn hạn chế gì trong thực tế quy mô lớn?",
      options: [
        "Chống được giả mạo IP nhưng vẫn bị tấn công phát lại vì R luôn cố định qua mọi phiên kết nối.",
        "Không cần chia sẻ trước khóa bí mật nhưng đòi hỏi mọi người dùng phải có chứng chỉ số từ CA.",
        "Chống được tấn công nghe lén thụ động nhưng không chứng minh được Alice đang \"sống\" ở thời điểm xác thực.",
        "Chứng minh Alice đang \"sống\" và chống tấn công phát lại vì mỗi phiên có R mới khác nhau; tuy nhiên vẫn đòi hỏi Alice và Bob phải chia sẻ trước khóa đối xứng KA-B."
      ],
      correct: 3,
      explanation: "Vì R là số dùng 1 lần duy nhất do Bob sinh ngẫu nhiên mỗi phiên, gói KA-B(R) cũ không còn giá trị cho phiên mới (chống replay và chứng minh Alice đang trực tuyến). Hạn chế của ap4.0 là yêu cầu hai bên phải thiết lập sẵn khóa bí mật đối xứng trước đó.",
      optionExplanations: [
        "SAI: Nonce R thay đổi ở mỗi phiên (chỉ dùng một lần trong suốt vòng đời), nhờ đó chặn đứng tấn công phát lại.",
        "SAI: ap4.0 dùng khóa đối xứng chia sẻ sẵn KA-B, không dùng CA hay khóa công khai.",
        "SAI: Mục đích cốt lõi của việc Alice mã hóa đúng số R mới do Bob vừa gửi chính là chứng minh Alice đang \"sống\" (liveness) ngay lúc đó.",
        "ĐÚNG: Nonce R chống replay và chứng minh Alice đang hoạt động, nhưng nhược điểm là đòi hỏi chia sẻ trước khóa bí mật đối xứng KA-B – rất khó mở rộng với người chưa từng gặp nhau."
      ]
    },
    {
      id: "c6_q41",
      level: "hard",
      tag: "Chứng thực",
      question: "Trong giao thức ap5.0 (sử dụng Nonce R kết hợp mã hóa khóa công cộng), Trudy thực hiện tấn công kẻ đứng giữa (Man-in-the-Middle) bằng cách đóng giả Alice với Bob và giả Bob với Alice. Tại sao cả Alice và Bob đều rất khó phát hiện sự hiện diện của Trudy?",
      options: [
        "Vì Trudy chặn toàn bộ gói tin khiến kết nối bị ngắt ngay lập tức nên Bob tưởng mạng bị đứt cáp.",
        "Vì Trudy gửi khóa công cộng KT+ của mình cho Bob thay vì KA+, giải mã thông điệp từ Bob bằng KT- rồi mã hóa lại bằng KA+ gửi tiếp cho Alice, nên cả hai bên vẫn nhận đủ mọi thông điệp bình thường trong khi Trudy đọc được tất cả.",
        "Vì Trudy đã đánh cắp được khóa riêng KA- trực tiếp từ bộ nhớ máy tính của Alice thông qua số Nonce R.",
        "Vì giao thức ap5.0 mã hóa thông điệp bằng thuật toán DES 56-bit nên Trudy giải mã được trong 1 giây."
      ],
      correct: 1,
      explanation: "Ở ap5.0, Bob không có cách nào xác minh khóa công cộng nhận được có thực sự thuộc về Alice hay không. Trudy chen giữa tráo khóa KT+ của mình cho Bob, trung chuyển thông điệp trơn tru giữa hai bên nên không gây gián đoạn bất thường nào.",
      optionExplanations: [
        "SAI: Nếu kết nối bị ngắt hoàn toàn, hai bên sẽ phát hiện sự cố ngay; điểm nguy hiểm của MITM là kết nối vẫn diễn ra trôi chảy.",
        "ĐÚNG: Trudy tráo KT+ với Bob và dùng KA+ chuyển tiếp dữ liệu cho Alice; Bob và Alice vẫn nhận đủ mọi thứ của nhau nên khó phát hiện Trudy đang nghe lén toàn bộ.",
        "SAI: Trudy không cần và không thể suy ra khóa riêng KA- của Alice từ số Nonce R.",
        "SAI: Lỗ hổng của ap5.0 nằm ở việc thiếu cơ chế chứng thực chủ sở hữu khóa công cộng, không phải do dùng DES."
      ]
    },
    {
      id: "c6_q42",
      level: "hard",
      tag: "Thực tiễn",
      question: "Một hành khách kết nối Wi-Fi giả mạo tại sân bay để truy cập hệ thống giao dịch không kiểm tra chứng chỉ số CA (chỉ tin khóa công cộng máy chủ tự gửi về như mô hình ap5.0). Cơ chế nào trong thực tế giải quyết triệt để lỗ hổng tráo khóa công cộng này?",
      options: [
        "Yêu cầu máy chủ gửi khóa công cộng kèm chứng chỉ số do một tổ chức CA đáng tin cậy ký bằng khóa riêng KCA-, để thiết bị khách kiểm tra bằng khóa công cộng KCA+ đã tin cậy sẵn.",
        "Tăng độ dài số Nonce R từ 64-bit lên 512-bit trong khi vẫn nhận khóa công cộng trực tiếp từ mạng Wi-Fi.",
        "Chuyển từ giao thức ap5.0 quay ngược về sử dụng giao thức ap3.1 để giảm bớt bước trao đổi khóa.",
        "Yêu cầu máy chủ gửi địa chỉ IP nguồn vào tiêu đề gói tin giống giao thức ap2.0."
      ],
      correct: 0,
      explanation: "Tấn công MITM ở ap5.0 xảy ra vì thiếu sự ràng buộc tin cậy giữa danh tính và khóa công cộng. Chứng chỉ số do CA ký giải quyết triệt để vấn đề này vì kẻ giả mạo không có KCA- để làm giả chứng chỉ hợp lệ cho khóa KT+ của hắn.",
      optionExplanations: [
        "ĐÚNG: CA ký số ràng buộc danh tính máy chủ với khóa công cộng thật; phía khách dùng KCA+ xác minh nên phát hiện ngay nếu kẻ đứng giữa tráo khóa giả.",
        "SAI: Tăng độ dài Nonce R không ngăn được kẻ đứng giữa tráo khóa công cộng KT+ vì kẻ tấn công tự ký R bằng KT-.",
        "SAI: ap3.1 yếu hơn rất nhiều và dễ bị tấn công phát lại.",
        "SAI: Địa chỉ IP nguồn ở ap2.0 dễ dàng bị giả mạo (IP spoofing) ngay tại điểm truy cập Wi-Fi giả."
      ]
    },
    {
      id: "c6_q43",
      level: "hard",
      tag: "Phân phối khóa",
      question: "So sánh cơ chế tin cậy của KDC và CA khi Alice muốn thiết lập liên lạc an toàn với Bob, nhận định nào sau đây mô tả đúng bản chất kỹ thuật của hai mô hình?",
      options: [
        "Trong mô hình KDC, Alice phải chia sẻ sẵn khóa đối xứng riêng với mọi người dùng trên Internet; còn trong mô hình CA, Alice phải liên hệ trực tuyến với CA cho từng gói tin gửi đi.",
        "Cả KDC và CA đều tự động giải mã toàn bộ nội dung email của người dùng trước khi chuyển cho người nhận.",
        "Trong mô hình KDC, khóa KA-KDC được công khai cho tất cả mọi người; còn trong mô hình CA, khóa KCA+ được giữ bí mật tuyệt đối.",
        "Trong mô hình KDC, KDC chia sẻ khóa bí mật riêng với từng người dùng (KA-KDC, KB-KDC) để làm trung gian phân phối khóa phiên đối xứng; còn trong mô hình CA, Alice chỉ cần áp dụng khóa công cộng KCA+ lên chứng chỉ của Bob để trích xuất KB+ hợp lệ."
      ],
      correct: 3,
      explanation: "KDC giảm số khóa bí mật cần lưu từ O(N^2) xuống còn 1 khóa riêng giữa mỗi người dùng với KDC. Trong khi đó, CA ký chứng chỉ một lần, và Alice dùng KCA+ công khai để tự kiểm tra chứng chỉ của Bob mà không cần gọi CA mỗi lần mã hóa.",
      optionExplanations: [
        "SAI: KDC sinh ra chính là để tránh việc mỗi người phải chia sẻ sẵn khóa với mọi người dùng khác; còn CA không cần tham gia từng gói tin.",
        "SAI: KDC và CA là hạ tầng phân phối/chứng thực khóa, không đọc hay giải mã nội dung thông điệp riêng tư của Alice và Bob.",
        "SAI: Ngược lại hoàn toàn: KA-KDC phải giữ bí mật tuyệt đối, còn KCA+ được công khai rộng rãi trong các trình duyệt/hệ điều hành.",
        "ĐÚNG: KDC giữ khóa đối xứng riêng với từng người dùng để cấp khóa phiên chung, còn CA cấp chứng chỉ đã ký để Alice tự dùng KCA+ kiểm tra và lấy KB+."
      ]
    },
    {
      id: "c6_q44",
      level: "hard",
      tag: "Toàn vẹn",
      question: "Bob gửi cho Alice thông điệp gốc m kèm chữ ký số là KB-(H(m)). Nếu trên đường truyền, Trudy sửa đổi chỉ 1 ký tự trong thông điệp m thành m' rồi chuyển tiếp cặp (m', KB-(H(m))) tới Alice, quá trình kiểm tra của Alice sẽ diễn ra như thế nào?",
      options: [
        "Alice tính H(m') và giải mã chữ ký bằng KB+ thu được H(m); vì H(m') khác H(m) nên Alice phát hiện ngay thông điệp đã bị sửa đổi trái phép.",
        "Alice không thể phát hiện vì chữ ký KB-(H(m)) vẫn được tạo bởi đúng khóa riêng của Bob.",
        "Alice dùng KB+ giải mã chữ ký sẽ tự động khôi phục lại nội dung m gốc ban đầu bị mất.",
        "Trudy có thể dễ dàng tính lại chữ ký KB-(H(m')) mới khớp với m' chỉ bằng cách dùng hàm băm SHA-1."
      ],
      correct: 0,
      explanation: "Phía Alice thực hiện song song hai nhánh: băm thông điệp nhận được ra H(m') và dùng KB+ giải mã chữ ký ra H(m). Do đặc tính hàm băm mật mã, thay đổi 1 ký tự tạo ra giá trị băm khác hẳn, làm bước so sánh báo sai lệch ngay lập tức.",
      optionExplanations: [
        "ĐÚNG: So sánh giữa giá trị băm tự tính H(m') và giá trị băm giải mã từ chữ ký H(m) sẽ không khớp, giúp Alice phát hiện vi phạm toàn vẹn.",
        "SAI: Chữ ký hợp lệ cho m nhưng không khớp với giá trị băm H(m') của thông điệp đã bị sửa.",
        "SAI: Giải mã chữ ký chỉ thu lại chuỗi băm H(m) (một chiều), không thể đảo ngược để phục hồi văn bản gốc m.",
        "SAI: Trudy tính được H(m') nhưng không có khóa riêng KB- của Bob nên không thể tạo ra chữ ký số KB-(H(m'))."
      ]
    },
    {
      id: "c6_q45",
      level: "hard",
      tag: "Kinh tế - Xã hội",
      question: "Nếu một tổ chức CA công cộng được tích hợp sẵn trong các trình duyệt phổ biến bị tin tặc xâm nhập và đánh cắp khóa riêng KCA- (tương tự khủng hoảng DigiNotar trong lịch sử), hậu quả nghiêm trọng nhất đối với hệ sinh thái thương mại điện tử là gì?",
      options: [
        "Tất cả các thuật toán mã hóa đối xứng như AES-256 trên toàn cầu lập tức trở nên vô hiệu.",
        "Tin tặc có thể tự ký phát hành chứng chỉ số giả mạo cho bất kỳ tên miền ngân hàng hay sàn thương mại điện tử nào và được trình duyệt tin cậy hợp lệ, làm sụp đổ niềm tin xác thực HTTPS.",
        "Mọi máy chủ DNS sẽ tự động xóa tên miền của các doanh nghiệp thương mại điện tử.",
        "Các tường lửa lọc gói tin không còn đọc được địa chỉ IP nguồn của gói tin đến."
      ],
      correct: 1,
      explanation: "Mô hình tin cậy PKI/HTTPS phụ thuộc vào việc bảo vệ tuyệt đối khóa riêng của CA. Khi KCA- bị lộ, kẻ tấn công có thể tạo chứng chỉ giả hợp lệ về mặt toán học cho các website lớn để thực hiện MITM mà trình duyệt không cảnh báo.",
      optionExplanations: [
        "SAI: Lộ khóa riêng của một CA không làm suy yếu độ an toàn toán học của thuật toán AES-256.",
        "ĐÚNG: Với KCA- bị đánh cắp, kẻ tấn công ký được chứng chỉ giả cho bất kỳ tên miền nào, vượt qua bước kiểm tra của trình duyệt và gây khủng hoảng niềm tin diện rộng.",
        "SAI: DNS và CA là hai hệ thống khác nhau; lộ khóa CA không làm xóa bản ghi tên miền DNS.",
        "SAI: Tường lửa lọc gói tin dựa trên tiêu đề IP/TCP, không phụ thuộc vào khóa riêng của CA."
      ]
    },
    {
      id: "c6_q46",
      level: "hard",
      tag: "Tường lửa",
      question: "Xét hai quy tắc cấu hình trên một router tường lửa lọc gói tin: Quy tắc 1 chặn các gói tin có trường giao thức IP = 17 và cổng nguồn/đích = 23; Quy tắc 2 chặn các đoạn TCP đi từ ngoài vào có cờ ACK = 0. Ý nghĩa thực sự của hai quy tắc này là gì?",
      options: [
        "Quy tắc 1 chặn dịch vụ web HTTPS; Quy tắc 2 cho phép mọi máy bên ngoài tự do khởi tạo kết nối TCP vào mạng nội bộ.",
        "Quy tắc 1 chặn giao thức ICMP; Quy tắc 2 chặn toàn bộ lưu lượng email gửi đi từ mạng nội bộ.",
        "Quy tắc 1 chặn tất cả lưu lượng UDP (protocol 17) và kết nối Telnet (port 23); Quy tắc 2 ngăn máy bên ngoài khởi tạo kết nối TCP (gói SYN đầu tiên có ACK=0) vào trong nhưng vẫn cho phép máy nội bộ kết nối ra ngoài.",
        "Cả hai quy tắc đều chỉ dùng để ghi log thống kê băng thông chứ không chặn bất kỳ gói tin nào."
      ],
      correct: 2,
      explanation: "Trong IP, số hiệu giao thức 17 là UDP, cổng 23 là Telnet. Trong bắt tay 3 bước TCP, gói SYN khởi tạo kết nối đầu tiên có cờ ACK = 0; chặn gói vào có ACK = 0 giúp ngăn bên ngoài chủ động mở phiên TCP vào trong, còn gói trả về (SYN-ACK hay dữ liệu) cho kết nối do nội bộ mở đều có ACK = 1 nên vẫn qua được.",
      optionExplanations: [
        "SAI: HTTPS dùng TCP cổng 443; và chặn gói vào có ACK=0 là để ngăn (chứ không phải cho phép) bên ngoài khởi tạo kết nối TCP.",
        "SAI: ICMP có mã giao thức IP = 1 (không phải 17), và TCP ACK=0 liên quan đến khởi tạo kết nối TCP nói chung.",
        "ĐÚNG: IP protocol 17 tương ứng UDP, port 23 là Telnet; chặn đoạn TCP chiều đi vào có ACK=0 sẽ chặn gói SYN khởi tạo kết nối từ bên ngoài trong khi các kết nối từ nội bộ đi ra vẫn nhận được gói phản hồi (ACK=1).",
        "SAI: Hai quy tắc này là luật lọc chủ động (chặn/drop gói tin), không phải chỉ ghi log."
      ]
    },
    {
      id: "c6_q47",
      level: "hard",
      tag: "Tường lửa",
      question: "Để triển khai Application Gateway cho phép CHỈ một số người dùng nội bộ được cấp phép thực hiện phiên Telnet ra máy chủ bên ngoài, kiến trúc phối hợp 3 bước giữa Application Gateway và Router lọc gói phải thiết lập như thế nào?",
      options: [
        "Mở toàn bộ cổng 23 trên router cho mọi máy nội bộ, sau đó cài phần mềm chống virus trên máy chủ bên ngoài.",
        "Yêu cầu người dùng kết nối Telnet tới Gateway; Gateway xác thực và mở kết nối thứ hai tới đích rồi chuyển tiếp dữ liệu; đồng thời Router lọc gói chặn MỌI kết nối Telnet không xuất phát từ địa chỉ của Gateway.",
        "Cho phép người dùng gửi trực tiếp mật khẩu lên Internet rồi dùng Gateway để mã hóa lại sau khi gói tin đã ra khỏi router.",
        "Tắt hoàn toàn router lọc gói và kết nối thẳng máy tính người dùng nội bộ vào mạng Internet công cộng."
      ],
      correct: 1,
      explanation: "Application Gateway chỉ phát huy hiệu lực nếu không có đường đi vòng qua nó. Vì vậy router biên bắt buộc phải chặn mọi lưu lượng Telnet trực tiếp từ các máy nội bộ khác và chỉ cho phép lưu lượng đi ra từ chính Application Gateway.",
      optionExplanations: [
        "SAI: Mở cổng 23 cho mọi máy sẽ khiến người dùng vượt qua Application Gateway dễ dàng.",
        "ĐÚNG: Quy trình 3 bước chuẩn gồm: user kết nối vào gateway → gateway xác thực và mở phiên thứ hai tiếp vận dữ liệu tới host đích → router chặn mọi kết nối telnet không xuất phát từ gateway.",
        "SAI: Nếu gói tin đã ra khỏi router thì Gateway không thể can thiệp kiểm soát hay mã hóa lại được nữa.",
        "SAI: Kết nối thẳng máy nội bộ ra Internet phá vỡ hoàn toàn mô hình cô lập của tường lửa."
      ]
    },
    {
      id: "c6_q48",
      level: "hard",
      tag: "Tường lửa",
      question: "Tường lửa giúp ngăn chặn tấn công từ chối dịch vụ SYN Flooding như thế nào, và vì sao một tường lửa lọc gói tin đơn thuần vẫn có thể bất lực trước tấn công khai thác lỗ hổng ứng dụng web chạy trên cổng 443?",
      options: [
        "Tường lửa lọc gói tin hoàn toàn không thể chặn được SYN Flooding mà chỉ chặn được lỗi chính tả trong email.",
        "Tường lửa ngăn SYN Flooding bằng cách đóng vĩnh viễn mọi cổng TCP, nhưng cổng 443 chạy trên UDP nên tường lửa không lọc được.",
        "Tường lửa ngăn SYN Flooding nhờ hàm băm MD5, nhưng không chặn được tấn công web vì máy chủ web không có địa chỉ IP.",
        "Tường lửa kiểm soát và giới hạn các kết nối TCP \"ảo\" chưa hoàn tất bắt tay; nhưng với cổng 443 được phép mở cho dịch vụ web, lưu lượng tấn công khai thác lỗ hổng ứng dụng nằm sâu trong dữ liệu HTTPS hợp lệ nên bộ lọc gói không phân biệt được."
      ],
      correct: 3,
      explanation: "Tấn công SYN Flooding làm cạn tài nguyên bằng hàng loạt kết nối TCP nửa mở (\"ảo\"). Tuy nhiên, khi doanh nghiệp buộc phải mở cổng 443 cho khách hàng truy cập web, tấn công nhắm vào lỗ hổng phần mềm ứng dụng (hướng dữ liệu) đi qua đúng cổng hợp lệ đó nên lọc gói đơn thuần không phát hiện được.",
      optionExplanations: [
        "SAI: Tài liệu nêu rõ ngăn chặn DoS như SYN Flooding là một trong những lý do chính phải dùng firewall.",
        "SAI: HTTPS truyền thống chạy trên TCP cổng 443 (không chỉ UDP), và tường lửa không đóng vĩnh viễn mọi cổng TCP.",
        "SAI: Phòng chống SYN Flooding không dùng MD5, và mọi máy chủ web trên Internet đều có địa chỉ IP.",
        "ĐÚNG: Firewall bảo vệ trước SYN Flooding (ngăn cạn tài nguyên vì kết nối TCP ảo), nhưng tấn công vào lỗ hổng phần mềm nằm trong payload hợp lệ qua cổng 443 được phép mở vượt quá phạm vi lọc tiêu đề gói tin."
      ]
    },
    {
      id: "c6_q49",
      level: "hard",
      tag: "Kinh tế - Xã hội",
      question: "Xét bài toán kinh tế – vận hành trung tâm giám sát an ninh mạng (SOC) với IDS/IPS giữa một doanh nghiệp vừa và nhỏ (SME) và một ngân hàng thương mại lớn, chiến lược triển khai nào sau đây hợp lý nhất?",
      options: [
        "Cả SME và ngân hàng đều chỉ cần dùng IDS phát hiện bất thường (Anomaly-based) không cần nhân sự giám sát vì công nghệ này không bao giờ có cảnh báo giả.",
        "Ngân hàng nên tắt hoàn toàn IPS để tránh ảnh hưởng tốc độ giao dịch, còn SME phải tự xây dựng SOC 24/7 với hàng chục kỹ sư.",
        "Doanh nghiệp SME có ngân sách hạn chế thường ưu tiên giải pháp tích hợp hoặc dịch vụ quản trị (MSSP) kết hợp Signature-based ít cảnh báo giả; còn ngân hàng lớn phải đầu tư chuyên sâu cả NIDS/HIDS và IPS kết hợp chữ ký lẫn bất thường cùng đội ngũ SOC 24/7 để giảm rủi ro tài chính và tuân thủ pháp lý.",
        "Ngân hàng chỉ cần cài HIDS trên máy tính giám đốc là đủ, không cần giám sát lưu lượng mạng NIDS tại vùng máy chủ giao dịch."
      ],
      correct: 2,
      explanation: "Anomaly-based mạnh trong phát hiện tấn công mới nhưng thường phát sinh nhiều cảnh báo giả đòi hỏi nhân lực SOC phân tích. Do đó tổ chức cần cân đối giữa mức độ rủi ro tài sản, yêu cầu tuân thủ và chi phí vận hành.",
      optionExplanations: [
        "SAI: Anomaly-based trên thực tế có tỷ lệ cảnh báo giả (false positive) cao, rất cần chuyên viên SOC rà soát và tinh chỉnh.",
        "SAI: Ngân hàng chịu rủi ro tổn thất tài chính và pháp lý rất lớn nên không thể tắt phòng vệ chủ động; còn SME khó đủ kinh phí nuôi đội SOC 24/7 nội bộ quy mô lớn.",
        "ĐÚNG: Đây là bài toán tối ưu chi phí – rủi ro phù hợp thực tiễn: SME tối ưu chi phí và giảm tải vận hành, còn ngân hàng triển khai phòng thủ đa lớp NIDS/HIDS/IPS kết hợp SOC 24/7.",
        "SAI: Hệ thống lõi và lưu lượng giao dịch của ngân hàng là mục tiêu hàng đầu, bắt buộc phải giám sát ở cả mức mạng (NIDS) và máy chủ (HIDS)."
      ]
    },
    {
      id: "c6_q50",
      level: "hard",
      tag: "Email & PGP",
      question: "Khi Alice gửi cho Bob một bức email PGP đảm bảo đồng thời 3 mục tiêu (bí mật, toàn vẹn, xác thực người gửi), Bob nhận được gói tin gồm phần mã hóa đối xứng KS(m || KA-(H(m))) và khóa phiên đã mã hóa KB+(KS). Trình tự thao tác chính xác Bob phải thực hiện là gì?",
      options: [
        "Bước 1: Dùng KA+ giải mã lấy KS → Bước 2: Dùng KS giải mã lấy chữ ký → Bước 3: Dùng KB- kiểm tra hàm băm.",
        "Bước 1: Dùng khóa riêng KB- giải mã KB+(KS) để thu lại KS → Bước 2: Dùng KS giải mã thu được thông điệp m và chữ ký KA-(H(m)) → Bước 3: Tính H(m) và dùng khóa công cộng KA+ giải mã chữ ký để so sánh đối chiếu.",
        "Bước 1: Băm toàn bộ bản mã nhận được bằng MD5 → Bước 2: Dùng KB+ giải mã nội dung m → Bước 3: Gửi lại khóa KS cho Alice xác nhận.",
        "Bước 1: Dùng khóa công cộng KB+ giải mã KB+(KS) → Bước 2: Dùng khóa riêng KA- của Alice để mở chữ ký số."
      ],
      correct: 1,
      explanation: "Phía nhận phải \"bóc lớp\" ngược lại hoàn toàn với phía gửi: mở lớp khóa công cộng bằng KB- lấy KS → mở lớp mã hóa đối xứng bằng KS lấy (m, chữ ký) → xác minh chữ ký bằng KA+ và đối chiếu với H(m).",
      optionExplanations: [
        "SAI: KS được mã hóa bằng KB+ của Bob nên KA+ không thể giải mã được KS.",
        "ĐÚNG: Bob lần lượt dùng KB- lấy khóa phiên KS, dùng KS giải mã lấy m và chữ ký, sau đó tự băm m và dùng KA+ giải mã chữ ký để xác thực toàn vẹn và nguồn gửi.",
        "SAI: Không thể băm bản mã để so với H(m) của bản rõ, và KB+ là khóa dùng để mã hóa chứ không dùng để giải mã.",
        "SAI: Không thể dùng KB+ để giải mã thứ đã mã hóa bằng KB+, và Bob không sở hữu khóa riêng KA- của Alice."
      ]
    },
    {
      id: "c6_q51",
      level: "hard",
      tag: "Thực tiễn",
      question: "Khi khách hàng truy cập cổng thanh toán trực tuyến, trình duyệt đột ngột chặn trang và hiển thị cảnh báo \"Kết nối của bạn không phải là kết nối riêng tư / Chứng chỉ không hợp lệ\". Xét theo cơ chế SSL/TLS, nguyên nhân kỹ thuật nào dưới đây KHÔNG hợp lý để giải thích cảnh báo này?",
      options: [
        "Chứng chỉ số của máy chủ thanh toán đã quá ngày hết hạn kiểm tra tính hợp lệ.",
        "Chứng chỉ do một tổ chức CA không nằm trong danh sách CA đáng tin cậy của trình duyệt phát hành (hoặc bị kẻ tấn công MITM giả mạo).",
        "Tên miền trang web khách hàng truy cập không khớp với thông tin chủ sở hữu ghi trong chứng chỉ số.",
        "Tốc độ mạng Wi-Fi của khách hàng đang chậm hơn 10 Mbps nên trình duyệt tự động vô hiệu hóa SSL/TLS."
      ],
      correct: 3,
      explanation: "Cảnh báo chứng chỉ SSL/TLS xuất phát từ việc kiểm tra tính hợp lệ của chứng chỉ số (hết hạn, không khớp tên miền, CA không tin cậy hoặc bị chỉnh sửa chữ ký), hoàn toàn không phụ thuộc vào băng thông mạng nhanh hay chậm.",
      optionExplanations: [
        "SAI: Chứng chỉ hết hạn là một nguyên nhân rất phổ biến khiến trình duyệt từ chối tin cậy.",
        "SAI: Nếu chứng chỉ tự ký hoặc do CA không tin cậy cấp (dấu hiệu có thể là MITM), trình duyệt sẽ lập tức cảnh báo.",
        "SAI: Sai lệch giữa tên miền truy cập và chủ thể trong chứng chỉ là lỗi xác thực danh tính nghiêm trọng.",
        "ĐÚNG: Băng thông mạng chậm chỉ làm tải trang lâu hoặc quá thời gian chờ (timeout), tuyệt đối không làm trình duyệt báo chứng chỉ không hợp lệ hay tắt bảo mật SSL/TLS."
      ]
    },
    {
      id: "c6_q52",
      level: "hard",
      tag: "IPsec",
      question: "Xét cấu trúc một gói tin IPsec ESP (Protocol = 50) truyền dữ liệu giữa hai chi nhánh doanh nghiệp. Phát biểu nào sau đây đúng về phạm vi bảo vệ và số lượng SA cần thiết cho kết nối VPN hai chiều?",
      options: [
        "ESP mã hóa phần dữ liệu (TCP/UDP segment) cùng ESP trailer (chứa trường header kế tiếp), đồng thời xác thực từ ESP header đến hết ESP trailer; và do mỗi SA là một chiều nên giao tiếp VPN hai chiều cần tối thiểu 2 SA.",
        "ESP mã hóa luôn cả IP header ngoài cùng nên các router trên Internet không cần biết địa chỉ IP đích vẫn chuyển tiếp được gói tin; chỉ cần 1 SA cho cả hai chiều.",
        "ESP chỉ xác thực phần IP header ngoài cùng và giữ nguyên phần TCP/UDP segment ở dạng rõ để tăng tốc độ truyền.",
        "ESP hoạt động bên trong giao thức HTTP nên chỉ cần thiết lập 1 SA duy nhất tại trình duyệt web."
      ],
      correct: 0,
      explanation: "Theo sơ đồ gói tin ESP trong tài liệu: phần được mã hóa gồm dữ liệu (TCP/UDP segment) và ESP trailer (chứa Next Header); phần được xác thực bao gồm ESP header + dữ liệu mã hóa + ESP trailer (kiểm chứng qua ESP authent.). Vì SA có tính đơn hướng, truyền thông hai chiều cần ít nhất 2 SA.",
      optionExplanations: [
        "ĐÚNG: Đây là mô tả chính xác cấu trúc bảo vệ của ESP (mã hóa payload + ESP trailer; xác thực từ ESP header đến hết ESP trailer) và tính đơn hướng của SA (cần 2 SA cho hai chiều).",
        "SAI: IP header ngoài cùng không bị mã hóa để router định tuyến được gói tin; ngoài ra mỗi SA chỉ có 1 chiều.",
        "SAI: Không mã hóa dữ liệu là đặc điểm của AH, còn ESP có mã hóa phần dữ liệu TCP/UDP segment và ESP trailer.",
        "SAI: IPsec ESP hoạt động ở tầng Network, độc lập và nằm dưới tầng TCP/HTTP."
      ]
    },
    {
      id: "c6_q53",
      level: "hard",
      tag: "Wi-Fi 802.11",
      question: "Trong quy trình 4 giai đoạn thiết lập bảo mật của chuẩn Wi-Fi IEEE 802.11i, chuỗi phân cấp khóa được sinh ra theo đúng thứ tự nào và Access Point (AP) đóng vai trò gì ở giai đoạn 2?",
      options: [
        "TK → PMK → MK; ở giai đoạn 2, AP tự tạo Master Key và gửi cho máy chủ AS phê duyệt.",
        "PMK → MK → TK; ở giai đoạn 2, AP ngắt kết nối với AS để tự chứng thực STA giống như WEP.",
        "MK (Master Key) → PMK (Pairwise Master Key) → TK (Temporal Key); ở giai đoạn 2, STA và AS chứng thực lẫn nhau tạo MK còn AP chỉ đóng vai trò trung chuyển (\"pass through\").",
        "IV 24-bit → Khóa 40-bit → Khóa 64-bit; ở giai đoạn 2, AP phát công khai khóa bí mật cho mọi trạm."
      ],
      correct: 2,
      explanation: "4 giai đoạn 802.11i: (1) Discovery khám phá năng lực bảo mật; (2) STA và AS chứng thực lẫn nhau tạo MK, AP chỉ làm \"pass through\"; (3) STA và AS cùng dẫn xuất PMK rồi AS gửi PMK cho AP; (4) STA và AP dùng PMK sinh TK để mã hóa và bảo vệ toàn vẹn khung tin.",
      optionExplanations: [
        "SAI: Thứ tự phân cấp khóa bị đảo ngược (MK là khóa gốc tạo trước, TK là khóa phiên tạm tạo cuối cùng).",
        "SAI: Sai cả thứ tự khóa lẫn vai trò của AP; 802.11i tách hẳn chứng thực về AS.",
        "ĐÚNG: Chuỗi dẫn xuất khóa là MK → PMK → TK, trong đó ở giai đoạn 2 STA và AS chứng thực nhau tạo MK còn AP chỉ chuyển tiếp thông điệp (pass through).",
        "SAI: Khóa 40-bit và IV 24-bit thuộc chuẩn WEP cũ đã lỗi thời, không phải 802.11i."
      ]
    },
    {
      id: "c6_q54",
      level: "hard",
      tag: "Thực tiễn",
      question: "Một chuỗi cửa hàng bán lẻ vẫn dùng chuẩn WEP cũ cho hệ thống máy quét mã vạch và máy POS kết nối Wi-Fi. Với cơ chế mã hóa từng byte ci = di XOR k_IV^i, nguyên nhân toán học cốt lõi khiến kẻ nghe lén có thể giải mã được lưu lượng giao dịch là gì?",
      options: [
        "Phép toán XOR không có tính thuận nghịch nên máy POS phải gửi kèm bản rõ di bên trong mỗi khung tin.",
        "Khóa đối xứng 40-bit của WEP tự động thay đổi sau mỗi mili-giây khiến máy POS mất đồng bộ với AP.",
        "Hàm băm SHA-1 trong WEP bị lỗi tràn bộ nhớ khi gặp dữ liệu hóa đơn tiếng Việt.",
        "Vector khởi tạo IV chỉ dài 24-bit nên sớm bị lặp lại trên mạng bận rộn, lại được truyền dưới dạng văn bản rõ; nếu kẻ tấn công biết một cặp (di, ci) sẽ suy ra dòng khóa k_IV^i và giải mã mọi khung tin sau này dùng lại đúng IV đó."
      ],
      correct: 3,
      explanation: "Vì 2^24 (~16,7 triệu) không gian IV là quá nhỏ với lưu lượng mạng liên tục, IV chắc chắn lặp lại. Do IV gửi rõ, kẻ tấn công dễ dàng nhận biết thời điểm lặp IV; khi đã biết k_IV^i = di XOR ci từ một bản rõ đã biết (ví dụ tiêu đề gói tin chuẩn), hắn giải mã được các frame khác cùng IV.",
      optionExplanations: [
        "SAI: Phép XOR có tính thuận nghịch hoàn hảo (a XOR b XOR b = a), và máy POS không gửi kèm bản rõ di.",
        "SAI: Ngược lại, khóa 40-bit của WEP mang tính bán cố định (ít thay đổi) mới càng làm trầm trọng lỗi lặp IV.",
        "SAI: WEP dùng mã kiểm tra CRC (không dùng SHA-1) và lỗ hổng không liên quan đến tiếng Việt.",
        "ĐÚNG: Không gian IV 24-bit nhỏ dẫn đến tái sử dụng IV, lại truyền dạng rõ giúp kẻ nghe lén phát hiện ngay việc lặp IV và khai thác lại chuỗi khóa k_IV^i đã suy ra."
      ]
    },

    // ==================== NHÓM 4: EXPERT (6 câu: c6_q55 -> c6_q60) ====================
    {
      id: "c6_q55",
      level: "expert",
      tag: "Chứng thực & Mật mã",
      question: "Tổng hợp toàn bộ tiến trình phát triển giao thức chứng thực từ ap1.0 đến ap5.0 kết hợp CA, chuỗi nhận định nào sau đây phản ánh CHÍNH XÁC quy luật \"vá lỗ hổng trước – nảy sinh/lộ thách thức sau\"?",
      options: [
        "ap2.0 khắc phục giả mạo danh tính bằng IP nhưng bị IP spoofing → ap3.0/ap3.1 thêm mật khẩu (rõ/mã hóa) nhưng bị replay → ap4.0 thêm Nonce R chống replay nhưng cần chia sẻ trước khóa đối xứng → ap5.0 dùng khóa công cộng bỏ yêu cầu chia sẻ trước khóa nhưng bị MITM → CA giải quyết MITM bằng chứng chỉ số ràng buộc danh tính với khóa công cộng.",
        "ap2.0 khắc phục replay bằng Nonce R → ap3.0 thêm chứng chỉ CA → ap4.0 chuyển sang mật khẩu dạng rõ để tăng tốc → ap5.0 quay lại dùng khóa đối xứng WEP 40-bit.",
        "ap1.0 đến ap3.1 đều an toàn trước replay nhưng yếu trước MITM → ap4.0 giải quyết MITM bằng tường lửa → ap5.0 giải quyết IP spoofing bằng hàm băm MD5.",
        "ap2.0 giải quyết hoàn toàn giả mạo IP → ap3.1 giải quyết hoàn toàn replay nhờ mã hóa mật khẩu → ap4.0 và ap5.0 chỉ khác nhau ở độ dài gói tin TCP."
      ],
      correct: 0,
      explanation: "Tiến trình ap1.0 → ap2.0 → ap3.0 → ap3.1 → ap4.0 → ap5.0 → ap5.0 + CA là bài học kinh điển về thiết kế giao thức mật mã: mỗi bước giải quyết một lớp lỗ hổng cụ thể nhưng chỉ thực sự vững chắc khi có đầy đủ tính tươi mới (Nonce), mật mã phù hợp và gốc tin cậy (CA).",
      optionExplanations: [
        "ĐÚNG: Chuỗi phân tích này tóm lược chính xác tuyệt đối nguyên lý tiến hóa của từng phiên bản từ ap1.0 đến ap5.0 và vai trò hoàn thiện của CA.",
        "SAI: Trình tự kỹ thuật và mục tiêu của từng phiên bản bị đảo lộn hoàn toàn so với thực tế thiết kế giao thức.",
        "SAI: ap1.0–ap3.1 đều dễ bị tấn công phát lại hoặc giả mạo, và ap4.0 không dùng tường lửa để giải quyết MITM.",
        "SAI: ap2.0 vẫn bị IP spoofing, còn ap3.1 vẫn bị tấn công phát lại dù mật khẩu đã mã hóa."
      ]
    },
    {
      id: "c6_q56",
      level: "expert",
      tag: "Kinh tế - Xã hội",
      question: "Một ngân hàng số tại Việt Nam thiết kế hạ tầng kết nối cho nhân viên văn phòng và khách hàng giao dịch trực tuyến nhằm vừa đáp ứng tuân thủ bảo vệ dữ liệu cá nhân, vừa tối ưu chi phí – hiệu năng. Phương án kiến trúc kết hợp nào sau đây thể hiện tư duy thiết kế chuẩn xác nhất?",
      options: [
        "Dùng WEP cho Wi-Fi nội bộ để tiết kiệm chi phí đầu tư máy chủ RADIUS, dùng DES 56-bit cho giao dịch khách hàng để giảm tải CPU và chỉ dùng IPsec AH cho VPN vì không cần mã hóa dữ liệu.",
        "Dùng khóa công cộng RSA trực tiếp để mã hóa toàn bộ cơ sở dữ liệu hàng terabyte và bỏ tường lửa biên vì đã có HTTPS.",
        "Triển khai 802.11i kết hợp AS/RADIUS cho Wi-Fi nội bộ, dùng SSL/TLS (CA tin cậy + khóa phiên đối xứng AES) cho giao dịch khách hàng để cân bằng bảo mật và tốc độ, và dùng VPN IPsec ESP cho kết nối chi nhánh/WFH.",
        "Yêu cầu mọi khách hàng cá nhân tự thiết lập KDC cục bộ tại nhà và gửi mật khẩu dạng rõ theo giao thức ap3.0 để đơn giản hóa trải nghiệm."
      ],
      correct: 2,
      explanation: "Thiết kế thực tế phải khớp đúng công nghệ với từng lớp bài toán: 802.11i/RADIUS bảo vệ tầng liên kết không dây doanh nghiệp, SSL/TLS với AES cân bằng hiệu năng – bảo mật cho hàng triệu khách hàng web/app, và IPsec ESP bảo vệ đường hầm mạng VPN.",
      optionExplanations: [
        "SAI: WEP, DES 56-bit đều đã lỗi thời và dễ bị bẻ khóa; còn IPsec AH không mã hóa dữ liệu nên vi phạm nghiêm trọng yêu cầu bảo mật dữ liệu khách hàng.",
        "SAI: Mã hóa dữ liệu lớn bằng RSA trực tiếp bất khả thi về hiệu năng; và HTTPS không thể thay thế tường lửa biên bảo vệ hạ tầng mạng.",
        "ĐÚNG: Sự phối hợp 802.11i/RADIUS, SSL/TLS (CA + AES) và IPsec ESP tối ưu hóa đồng thời bảo mật đa tầng, hiệu năng giao dịch cao và tính tuân thủ pháp lý.",
        "SAI: Khách hàng đại chúng không thể tự vận hành KDC, và giao thức ap3.0 gửi mật khẩu rõ cực kỳ mất an toàn."
      ]
    },
    {
      id: "c6_q57",
      level: "expert",
      tag: "Bảo mật nhiều lớp",
      question: "Xét phạm vi bảo vệ theo các tầng kiến trúc mạng giữa PGP (Application), SSL/TLS (Transport), IPsec ESP (Network) và 802.11i (Link), nhận định phân tích sâu nào sau đây là CHÍNH XÁC?",
      options: [
        "Bật 802.11i trên mạng Wi-Fi đã đủ bảo vệ toàn bộ dữ liệu đi qua Internet tới máy chủ đích nên không cần dùng SSL/TLS hay PGP nữa.",
        "SSL/TLS bảo vệ được cả lưu lượng UDP (như truy vấn DNS thông thường) và thông điệp ICMP tốt hơn IPsec.",
        "IPsec ESP bảo vệ mọi lưu lượng tầng mạng (TCP, UDP, ICMP, SNMP) giữa hai điểm cuối mạng; SSL/TLS bảo vệ phiên chạy trên TCP giữa hai ứng dụng; PGP bảo vệ dữ liệu email đầu-cuối ngay cả khi thư nằm lưu trữ trên máy chủ trung gian; còn 802.11i chỉ bảo vệ chặng vô tuyến giữa STA và AP.",
        "PGP hoạt động ở tầng liên kết nên tự động mã hóa cả tiêu đề địa chỉ IP và khung Wi-Fi 802.11."
      ],
      correct: 2,
      explanation: "Mỗi giao thức có biên giới bảo vệ riêng: 802.11i chỉ bảo vệ chặng không dây STA–AP; IPsec bảo vệ toàn bộ IP datagram giữa các nút mạng/cổng VPN; SSL/TLS bảo vệ luồng TCP ứng dụng; PGP bảo vệ nội dung email ngay cả khi lưu trữ nghỉ trên mail server.",
      optionExplanations: [
        "SAI: 802.11i chỉ mã hóa đoạn vô tuyến từ thiết bị đến AP; sau AP dữ liệu đi trên mạng có dây/Internet không còn được 802.11i bảo vệ.",
        "SAI: SSL/TLS chạy trên nền TCP nên không bảo vệ trực tiếp các gói UDP thuần hay ICMP như IPsec.",
        "ĐÚNG: Nhận định này phân định chính xác phạm vi, đối tượng lưu lượng và ưu thế đặc thù của cả 4 cơ chế bảo mật ở 4 tầng mạng.",
        "SAI: PGP thuộc tầng ứng dụng (bảo vệ nội dung email), không mã hóa tiêu đề IP hay khung tầng liên kết 802.11."
      ]
    },
    {
      id: "c6_q58",
      level: "expert",
      tag: "Kinh tế - Xã hội",
      question: "Một doanh nghiệp logistics – thương mại điện tử có 500 nhân viên làm việc phân tán từ xa (WFH) thường xuyên truy cập hệ thống quản trị đơn hàng nội bộ. Vì sao chiến lược \"phòng thủ theo chiều sâu\" (Defense-in-Depth) bắt buộc phải kết hợp đồng thời Firewall, Application Gateway, IDS/IPS và VPN IPsec ESP thay vì chỉ chọn một công cụ mạnh nhất?",
      options: [
        "Vì mỗi lớp có điểm mù riêng: IPsec ESP mã hóa đường truyền từ xa nhưng không ngăn mã độc đi trong đường hầm; Firewall kiểm soát cổng/hướng nhưng yếu trước lỗ hổng ứng dụng và hiểm họa nội bộ; Application Gateway kiểm tra dữ liệu ứng dụng; còn IDS/IPS giám sát, phát hiện và ngăn chặn hành vi xâm nhập bất thường xuyên suốt hệ thống.",
        "Vì các hãng thiết bị mạng bắt buộc doanh nghiệp mua trọn gói cả 4 sản phẩm mới cấp phép sử dụng địa chỉ IP trên Internet.",
        "Vì nếu thiếu một trong 4 công cụ trên, trình duyệt web sẽ không thể hiển thị ngôn ngữ HTML và hình ảnh sản phẩm.",
        "Vì Firewall chỉ chạy được khi có IPsec AH đi kèm, còn IDS chỉ hoạt động khi có chứng chỉ PGP."
      ],
      correct: 0,
      explanation: "Không có giải pháp \"viên đạn bạc\" nào giải quyết hết mọi nguy cơ. Phòng thủ theo chiều sâu bù đắp điểm yếu của lớp này bằng thế mạnh của lớp khác: mã hóa đường truyền (IPsec ESP) + kiểm soát biên & ứng dụng (Firewall/Gateway) + giám sát phản ứng (IDS/IPS).",
      optionExplanations: [
        "ĐÚNG: Đây là lập luận cốt lõi của chiến lược phòng thủ theo chiều sâu, cho thấy cách các lớp bù trừ trực tiếp điểm yếu cố hữu của nhau trong môi trường doanh nghiệp số.",
        "SAI: Việc cấp phép địa chỉ IP không ràng buộc doanh nghiệp phải mua cả 4 công cụ bảo mật.",
        "SAI: Trình duyệt vẫn hiển thị HTML bình thường kể cả khi không triển khai các lớp bảo mật này.",
        "SAI: Firewall và IDS hoạt động độc lập, không có điều kiện kỹ thuật ràng buộc phải đi kèm IPsec AH hay PGP."
      ]
    },
    {
      id: "c6_q59",
      level: "expert",
      tag: "Mật mã & Tư duy",
      question: "(Câu hỏi bẫy tư duy) Giả sử Alice và Bob đã biết chắc chắn khóa công cộng hợp lệ của nhau (KA+, KB+). Xét hai tình huống độc lập: (1) Alice chỉ gửi KA-(m) cho Bob; (2) Alice chỉ gửi KB+(m) cho Bob. Mục tiêu bảo mật nào ĐẠT được và KHÔNG ĐẠT được ở từng tình huống?",
      options: [
        "Tình huống (1) đạt cả Bí mật và Xác thực; Tình huống (2) không đạt mục tiêu nào vì ai cũng có KB+.",
        "Tình huống (1) đạt Xác thực nguồn gửi & Toàn vẹn (vì chỉ Alice có KA-) nhưng KHÔNG đạt Bí mật (vì ai cũng dùng KA+ mở đọc được); Tình huống (2) đạt Bí mật (vì chỉ Bob có KB- mở được) nhưng KHÔNG đạt Xác thực nguồn gửi (vì bất kỳ ai, kể cả Trudy, đều có KB+ để tự mã hóa một thông điệp giả gửi Bob).",
        "Cả hai tình huống đều đạt tuyệt đối 3 mục tiêu Bí mật, Toàn vẹn và Xác thực mà không cần dùng thêm hàm băm hay khóa phiên.",
        "Tình huống (1) chỉ đạt Bí mật; Tình huống (2) chỉ đạt Xác thực nguồn gửi và tính Không thể chối bỏ."
      ],
      correct: 1,
      explanation: "Đây là bẫy kinh điển khi học mật mã khóa công cộng: mã hóa bằng khóa riêng người gửi (KA-) tạo chữ ký/xác thực nhưng không giữ bí mật; mã hóa bằng khóa công cộng người nhận (KB+) giữ bí mật nhưng không chứng minh ai là người gửi.",
      optionExplanations: [
        "SAI: KA-(m) không hề bí mật vì KA+ công khai cho mọi người; còn KB+(m) vẫn đạt tính bí mật rất tốt với người nhận Bob.",
        "ĐÚNG: Tình huống (1) cung cấp xác thực/toàn vẹn nhưng lộ nội dung; Tình huống (2) bảo vệ bí mật nội dung nhưng không xác thực được ai là người gửi thực sự.",
        "SAI: Mỗi tình huống đơn lẻ đều thiếu ít nhất một mục tiêu quan trọng, đó là lý do thực tế (như PGP) phải kết hợp cả hai cơ chế.",
        "SAI: Đảo ngược hoàn toàn bản chất công dụng của việc dùng khóa riêng người gửi so với khóa công cộng người nhận."
      ]
    },
    {
      id: "c6_q60",
      level: "expert",
      tag: "Kinh tế - Xã hội",
      question: "Trong kịch bản khủng hoảng an ninh mạng cấp quốc gia: một CA trung gian bị xâm nhập lộ khóa riêng, đồng thời kẻ tấn công dựng các trạm Wi-Fi giả mạo tại khu vực đông người để thực hiện MITM nhắm vào giao dịch thanh toán số. Giải pháp tổng thể nào (kết hợp kỹ thuật, vận hành và quản trị rủi ro theo tinh thần định nghĩa ITU) giúp giảm thiểu thiệt hại và bảo vệ niềm tin kinh tế số bền vững nhất?",
      options: [
        "Ngưng toàn bộ hoạt động thương mại điện tử và quay lại thanh toán tiền mặt vĩnh viễn để loại bỏ hoàn toàn rủi ro mạng.",
        "Chỉ yêu cầu các ngân hàng nâng độ dài khóa DES lên 64-bit và tắt tính năng kiểm tra chứng chỉ trên ứng dụng di động.",
        "Giữ bí mật hoàn toàn sự cố lộ khóa CA để tránh gây hoang mang dư luận và chờ đến khi chứng chỉ tự hết hạn sau nhiều năm.",
        "Thu hồi ngay chứng chỉ của CA bị xâm nhập trên trình duyệt/hệ điều hành; áp dụng cơ chế ghim chứng chỉ/kiểm tra trạng thái thu hồi, xác thực đa yếu tố trên ứng dụng ngân hàng; giám sát bất thường qua SOC/IDS-IPS; đồng thời kết hợp truyền thông cảnh báo, đào tạo người dùng tránh giao dịch nhạy cảm trên Wi-Fi không tin cậy."
      ],
      correct: 3,
      explanation: "Đúng theo tinh thần định nghĩa bảo mật mạng của ITU, ứng phó khủng hoảng niềm tin hạ tầng PKI đòi hỏi phản ứng đồng bộ: kỹ thuật (thu hồi chứng chỉ CA, củng cố xác thực ứng dụng, giám sát SOC/IDS-IPS), chính sách quản lý rủi ro minh bạch và đào tạo nhận thức người dùng.",
      optionExplanations: [
        "SAI: Đóng cửa kinh tế số gây thiệt hại kinh tế – xã hội cực lớn và không phải giải pháp quản trị rủi ro hiện đại.",
        "SAI: DES đã lỗi thời và việc tắt kiểm tra chứng chỉ càng mở rộng cánh cửa cho tấn công MITM.",
        "SAI: Che giấu sự cố lộ khóa CA sẽ tạo điều kiện cho kẻ tấn công tiếp tục trục lợi trên diện rộng và làm sụp đổ hoàn toàn uy tín hệ thống tài chính.",
        "ĐÚNG: Kết hợp xử lý kỹ thuật khẩn cấp (thu hồi CA bị xâm nhập, tăng cường xác thực, giám sát SOC) với quản trị rủi ro và đào tạo người dùng là giải pháp toàn diện, bền vững nhất."
      ]
    }
  ]
});
