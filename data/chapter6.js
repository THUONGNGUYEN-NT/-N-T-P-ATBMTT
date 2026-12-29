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
      question: "Xét 4 nhận định sau về tiến trình nâng cấp từ giao thức chứng thực ap3.1 lên ap4.0:\n(1) Ở ap3.1, dù mật khẩu được mã hóa nhưng vẫn bị tấn công phát lại vì chuỗi bản mã không đổi qua các phiên.\n(2) Ở ap4.0, Bob gửi số Nonce R khác nhau mỗi phiên và Alice trả về KA-B(R) để chứng minh Alice đang trực tuyến.\n(3) Giao thức ap4.0 loại bỏ hoàn toàn nhu cầu chia sẻ trước khóa bí mật giữa Alice và Bob.\n(4) Ở ap4.0, nếu Trudy biết được số R gửi dạng rõ, hắn có thể tự tính KA-B(R) mà không cần khóa KA-B.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ gồm hai nhận định (1) và (2).",
        "Chỉ gồm hai nhận định (1) và (3).",
        "Chỉ gồm hai nhận định (2) và (4).",
        "Chỉ gồm ba nhận định (1), (2) và (3)."
      ],
      correct: 0,
      explanation: "ap3.1 vẫn dính Replay vì mật khẩu mã hóa mang tính tĩnh. ap4.0 dùng Nonce R tươi mới mỗi phiên để chống Replay và chứng minh tính sống (liveness), nhưng vẫn đòi hỏi hai bên chia sẻ trước khóa đối xứng KA-B.",
      optionExplanations: [
        "ĐÚNG: Cả (1) và (2) đều chính xác; (3) sai vì ap4.0 vẫn cần chia sẻ trước KA-B, (4) sai vì không có KA-B thì Trudy không thể mã hóa R.",
        "SAI: Nhận định (3) sai vì ap4.0 sử dụng khóa đối xứng chia sẻ sẵn KA-B giữa Alice và Bob.",
        "SAI: Nhận định (4) sai vì biết Nonce R dạng rõ không giúp tính được KA-B(R) nếu thiếu khóa bí mật KA-B.",
        "SAI: Nhận định (3) sai vì bài toán không cần chia sẻ trước khóa chỉ được giải quyết khi chuyển sang khóa công cộng ở ap5.0."
      ]
    },
    {
      id: "c6_q41",
      level: "hard",
      tag: "Chứng thực",
      question: "Trong giao thức chứng thực ap5.0 (dùng Nonce R kết hợp mã hóa khóa công cộng), Trudy thực hiện tấn công kẻ đứng giữa (MITM) giữa Alice và Bob. Cơ chế kỹ thuật nào giúp Trudy duy trì phiên liên lạc trơn tru mà cả Alice lẫn Bob đều khó phát hiện?",
      options: [
        "Trudy chặn gói chứa Nonce R từ Bob, giải mã ngược khóa riêng KA- của Alice rồi tự thiết lập kênh mã hóa đối xứng trực tiếp.",
        "Trudy sửa địa chỉ IP nguồn trên gói tin của Bob để ép Alice hạ cấp giao thức từ ap5.0 xuống ap3.0 rồi thu thập mật khẩu rõ.",
        "Trudy gửi khóa công cộng KT+ thay cho KA+ tới Bob, tự ký Nonce R bằng KT- rồi chuyển tiếp dữ liệu hai chiều giữa hai bên.",
        "Trudy sao chép bản mã KA-(R) từ một phiên kết nối cũ của Alice rồi phát lại liên tục để đánh lừa cơ chế kiểm tra của Bob."
      ],
      correct: 2,
      explanation: "Ở ap5.0, Bob không có chứng chỉ CA để xác minh chủ sở hữu khóa công cộng. Trudy tráo KT+ cho Bob, tự giải mã/mã hóa lại trung gian bằng KA+ cho Alice nên luồng trao đổi vẫn diễn ra bình thường.",
      optionExplanations: [
        "SAI: Trudy không thể suy ra khóa riêng KA- của Alice từ số Nonce R hay khóa công cộng KA+.",
        "SAI: Lỗi cốt lõi của ap5.0 là không xác thực được khóa công cộng nhận về, không phải lỗi hạ cấp xuống ap3.0.",
        "ĐÚNG: Trudy đóng vai Alice với Bob (dùng KT+/KT-) và đóng vai Bob với Alice (dùng KA+), trung chuyển thông điệp liên tục nên không gây gián đoạn.",
        "SAI: Phát lại KA-(R) cũ sẽ thất bại vì mỗi phiên ap5.0 đều dùng một giá trị Nonce R mới."
      ]
    },
    {
      id: "c6_q42",
      level: "hard",
      tag: "Toàn vẹn",
      question: "Khi so sánh tổng kiểm tra Internet Checksum 16-bit với các hàm băm mật mã như MD5 (128-bit) và SHA-1 (160-bit) trong ứng dụng ký số, nhận định nào sau đây là SAI?",
      options: [
        "Internet Checksum tạo ra chuỗi đầu ra cố định và ánh xạ nhiều-một tương tự hàm băm mật mã.",
        "Internet Checksum không kháng đụng độ nên dễ sửa \"IOU100.99BOB\" thành \"IOU900.19BOB\" giữ nguyên tổng.",
        "Hàm băm mật mã như MD5 hay SHA-1 có tính một chiều nên từ H(m) rất khó suy ngược lại bản gốc m.",
        "Internet Checksum có thể thay thế SHA-1 để ký số an toàn nếu tăng kích thước bản tin đầu vào m."
      ],
      correct: 3,
      explanation: "Internet Checksum chỉ phát hiện lỗi truyền dẫn ngẫu nhiên, không có tính kháng đụng độ mật mã. Tăng kích thước bản tin m không khắc phục được bản chất cộng tuyến tính dễ tạo xung đột của checksum 16-bit.",
      optionExplanations: [
        "SAI: Nhận định này đúng; cả Internet Checksum và hàm băm mật mã đều nén đầu vào tùy ý thành chuỗi độ dài cố định.",
        "SAI: Nhận định này đúng; phép cộng bù 1 của checksum cho phép tăng/giảm bù trừ các byte cùng vị trí mà tổng 16-bit không đổi.",
        "SAI: Nhận định này đúng; tính một chiều (preimage resistance) là yêu cầu nền tảng của hàm băm mật mã.",
        "ĐÚNG: Đây là nhận định sai; bản tin càng dài càng dễ điều chỉnh byte để tạo xung đột checksum, không thể dùng thay SHA-1 cho chữ ký số."
      ]
    },
    {
      id: "c6_q43",
      level: "hard",
      tag: "Phân phối khóa",
      question: "Xét 4 nhận định sau về hạ tầng tin cậy KDC và CA:\n(1) KDC chia sẻ khóa đối xứng riêng với từng người dùng (KA-KDC, KB-KDC) để cấp khóa phiên chung R1.\n(2) Chứng chỉ số do CA phát hành gồm số thứ tự, thông tin chủ thể và khóa công cộng, thông tin CA, thời hạn và chữ ký CA.\n(3) Khi Alice xác minh chứng chỉ của Bob bằng KCA+, Alice bắt buộc phải kết nối trực tuyến tới CA cho từng gói tin.\n(4) Chứng chỉ số của Bob chứa khóa riêng KB- đã được mã hóa bằng KCA- để Alice giải mã lấy khóa phiên.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ gồm hai nhận định (1) và (3).",
        "Chỉ gồm hai nhận định (1) và (2).",
        "Chỉ gồm hai nhận định (2) và (4).",
        "Chỉ gồm ba nhận định (1), (2) và (3)."
      ],
      correct: 1,
      explanation: "KDC giữ khóa đối xứng với từng thực thể để phân phối khóa phiên. CA phát hành chứng chỉ gồm 5 thành phần chuẩn chứa khóa công cộng (không bao giờ chứa khóa riêng), và Alice tự xác minh bằng KCA+ mà không cần hỏi CA theo từng gói tin.",
      optionExplanations: [
        "SAI: Nhận định (3) sai vì Alice dùng khóa công cộng KCA+ có sẵn để tự kiểm chứng chữ ký CA trên chứng chỉ của Bob.",
        "ĐÚNG: Cả (1) và (2) đều mô tả chính xác cơ chế hoạt động của KDC và cấu trúc 5 thành phần của chứng chỉ số CA.",
        "SAI: Nhận định (4) sai vì khóa riêng KB- được Bob giữ bí mật tuyệt đối, không bao giờ nằm trong chứng chỉ số.",
        "SAI: Nhận định (3) sai vì Alice không cần truy vấn trực tuyến tới CA cho từng gói tin gửi đi."
      ]
    },
    {
      id: "c6_q44",
      level: "hard",
      tag: "Toàn vẹn",
      question: "Bob gửi cho Alice thông điệp m kèm chữ ký số S = KB-(H(m)). Trên đường truyền, Trudy sửa 1 ký tự trong m thành m' rồi chuyển cặp (m', S) tới Alice. Điều gì xảy ra tại bước xác minh của Alice?",
      options: [
        "Alice dùng KB+ giải mã S khôi phục lại nguyên văn bản gốc m ban đầu rồi tự động thay thế cho bản tin m'.",
        "Alice dùng KA- giải mã S thu được H(m'), đối chiếu khớp với m' nên không phát hiện hành vi sửa đổi.",
        "Alice băm cặp (m', S) bằng thuật toán MD5 rồi gửi ngược về cho Bob để yêu cầu cấp lại khóa công cộng KB+.",
        "Alice dùng KB+ giải mã S lấy H(m), đối chiếu với H(m') tự tính thấy sai khác nên loại bỏ thông điệp."
      ],
      correct: 3,
      explanation: "Alice tính H(m') từ thông điệp nhận được và dùng KB+ giải mã S để lấy H(m). Do hàm băm thay đổi mạnh khi sửa 1 ký tự, H(m') khác H(m) nên Alice phát hiện ngay vi phạm toàn vẹn.",
      optionExplanations: [
        "SAI: Hàm băm H(m) có tính một chiều nên từ H(m) không thể khôi phục lại nội dung văn bản gốc m.",
        "SAI: Chữ ký do Bob tạo bằng KB- nên phải xác minh bằng KB+ của Bob, không dùng KA- của Alice.",
        "SAI: Quy trình xác minh chữ ký số được Alice thực hiện độc lập tại chỗ bằng KB+ mà không cần gửi ngược về Bob.",
        "ĐÚNG: So sánh giá trị băm tự tính H(m') với giá trị băm trích xuất từ chữ ký KB+(S) = H(m) sẽ phát hiện sai lệch ngay lập tức."
      ]
    },
    {
      id: "c6_q45",
      level: "hard",
      tag: "Phân phối khóa",
      question: "Giả sử khóa riêng KCA- của một tổ chức CA công cộng được cài sẵn trong trình duyệt bị tin tặc đánh cắp. Tác động kỹ thuật trực tiếp và nguy hiểm nhất xảy ra đối với giao thức HTTPS là gì?",
      options: [
        "Kẻ tấn công ký được chứng chỉ số giả cho bất kỳ tên miền nào mà trình duyệt vẫn tin cậy hợp lệ khi MITM.",
        "Kẻ tấn công giải mã được ngay mọi phiên AES-256 cũ đã lưu lại mà không cần can thiệp vào luồng mạng.",
        "Kẻ tấn công suy ra được toàn bộ khóa riêng K_server- của các máy chủ ngân hàng từng mua chứng chỉ tại CA.",
        "Kẻ tấn công tự động xóa bỏ các bản ghi phân giải tên miền DNS của ngân hàng trên hệ thống máy chủ gốc."
      ],
      correct: 0,
      explanation: "Có KCA-, tin tặc có thể tự ký chứng chỉ giả gắn tên miền bất kỳ với cặp khóa công khai do hắn tạo ra. Trình duyệt dùng KCA+ kiểm tra sẽ thấy chữ ký hợp lệ và không cảnh báo khi MITM.",
      optionExplanations: [
        "ĐÚNG: Lộ KCA- cho phép kẻ tấn công phát hành chứng chỉ giả hợp lệ về mặt toán học cho mọi tên miền để thực hiện MITM qua mặt trình duyệt.",
        "SAI: Lộ khóa riêng của CA không làm suy yếu thuật toán đối xứng AES-256 hay tự động giải mã lưu lượng thụ động đã ghi trước đó.",
        "SAI: CA không nắm giữ khóa riêng K_server- của máy chủ khách hàng; lộ KCA- không làm lộ K_server-.",
        "SAI: Hạ tầng CA và hệ thống phân giải tên miền DNS hoạt động tách biệt nhau."
      ]
    },
    {
      id: "c6_q46",
      level: "hard",
      tag: "Tường lửa",
      question: "Một router tường lửa lọc gói tin áp dụng đồng thời hai quy tắc: (R1) Chặn gói có IP protocol = 17 và chặn gói có port nguồn/đích = 23; (R2) Chặn đoạn TCP đi từ ngoài vào có cờ ACK = 0. Kết quả kiểm soát lưu lượng nào sau đây là CHÍNH XÁC?",
      options: [
        "Chặn toàn bộ lưu lượng ICMP và SSH; đồng thời ngăn máy nội bộ mở kết nối TCP mới ra Internet.",
        "Chặn toàn bộ lưu lượng UDP và Telnet; đồng thời ngăn máy bên ngoài khởi tạo kết nối TCP vào mạng nội bộ.",
        "Chặn toàn bộ lưu lượng TCP và HTTP; đồng thời cho phép máy bên ngoài tự do gửi gói SYN vào máy chủ nội bộ.",
        "Chặn toàn bộ lưu lượng ESP và Telnet; đồng thời chặn cả các gói phản hồi SYN-ACK cho kết nối từ trong ra."
      ],
      correct: 1,
      explanation: "IP protocol = 17 là UDP, cổng 23 là Telnet. Gói TCP SYN khởi tạo kết nối đầu tiên có cờ ACK = 0; chặn gói đi vào có ACK = 0 ngăn bên ngoài mở kết nối vào trong, còn gói phản hồi (ACK = 1) cho kết nối từ trong ra vẫn qua được.",
      optionExplanations: [
        "SAI: ICMP có mã giao thức là 1, SSH dùng cổng 22, và quy tắc (R2) chỉ lọc chiều từ ngoài đi vào.",
        "ĐÚNG: Protocol 17 là UDP, cổng 23 là Telnet; chặn TCP chiều đi vào có ACK = 0 sẽ chặn gói SYN khởi tạo phiên từ bên ngoài.",
        "SAI: Protocol 17 là UDP (không phải TCP = 6), và chặn ACK = 0 là để ngăn gói SYN đầu tiên từ bên ngoài.",
        "SAI: ESP có mã giao thức là 50; gói phản hồi SYN-ACK có cờ ACK = 1 nên không bị quy tắc (R2) chặn."
      ]
    },
    {
      id: "c6_q47",
      level: "hard",
      tag: "Tường lửa",
      question: "Để triển khai Application Gateway cho phép chọn lọc một số tài khoản nội bộ sử dụng Telnet ra ngoài mà không bị nhân viên khác đi vòng vượt qua kiểm soát, kiến trúc phối hợp bắt buộc phải thiết lập như thế nào?",
      options: [
        "Người dùng Telnet thẳng tới đích qua Router, Router chuyển bản sao gói tin về Gateway để ghi nhật ký hậu kiểm.",
        "Router mở cổng 23 cho dải IP nội bộ, còn Gateway chạy độc lập ở chế độ nghe lén thụ động để gửi cảnh báo.",
        "Người dùng Telnet tới Gateway để xác thực, Gateway mở phiên thứ hai tới đích, Router chặn Telnet không từ Gateway.",
        "Gateway cấp khóa phiên đối xứng DES cho máy trạm nội bộ để tự mã hóa phiên Telnet đi thẳng qua Router biên."
      ],
      correct: 2,
      explanation: "Application Gateway hoạt động như điểm trung gian cắt đôi kết nối (xác thực user rồi mở kết nối thứ hai tới đích), đồng thời bắt buộc phải kết hợp Router lọc gói chặn mọi lưu lượng Telnet đi trực tiếp không qua Gateway.",
      optionExplanations: [
        "SAI: Nếu cho phép kết nối thẳng qua Router rồi mới hậu kiểm thì không ngăn chặn được người dùng trái phép.",
        "SAI: Chế độ nghe lén thụ động và cảnh báo là cơ chế của IDS, không phải kiến trúc chặn lọc của Application Gateway.",
        "ĐÚNG: Quy trình chuẩn gồm xác thực tại Gateway, Gateway mở kết nối thứ hai tới đích và Router chặn mọi kết nối Telnet không xuất phát từ Gateway.",
        "SAI: Application Gateway không cấp khóa DES để máy trạm kết nối thẳng ra ngoài vượt qua điểm kiểm soát trung gian."
      ]
    },
    {
      id: "c6_q48",
      level: "hard",
      tag: "Tường lửa",
      question: "Xét khả năng và giới hạn của tường lửa lọc gói tin (Packet Filtering Firewall) khi triển khai tại biên mạng doanh nghiệp, tình huống tấn công nào sau đây CÓ THỂ được tường lửa kiểm soát hiệu quả thay vì thuộc nhóm 4 điểm yếu cố hữu?",
      options: [
        "Nhân viên bị kẻ gian lừa qua điện thoại (Social Engineering) để tiết lộ mật khẩu đăng nhập hệ thống.",
        "Tin tặc khai thác lỗ hổng logic trong mã nguồn ứng dụng web chạy trên cổng HTTPS 443 đang được mở.",
        "Kẻ tấn công phát động SYN Flooding tạo hàng loạt kết nối TCP nửa mở từ Internet vào máy chủ biên.",
        "Người dùng tải về tệp đính kèm được nén và mã hóa chứa mã độc qua phiên kết nối mạng hợp lệ."
      ],
      correct: 2,
      explanation: "Bốn điểm yếu cố hữu của Firewall gồm: tấn công bỏ qua tường lửa (Social Engineering), lỗ hổng ứng dụng/hướng dữ liệu, mối đe dọa nội bộ và mã độc ẩn trong tệp nén/mã hóa. Ngược lại, kiểm soát và giảm thiểu SYN Flooding ở tầng TCP là mục tiêu tường lửa có thể xử lý.",
      optionExplanations: [
        "SAI: Social Engineering không đi qua cơ chế lọc gói mạng nên thuộc điểm yếu cố hữu của tường lửa.",
        "SAI: Lưu lượng khai thác lỗ hổng ứng dụng nằm trong payload hợp lệ qua cổng 443 mở nên bộ lọc gói không chặn được.",
        "ĐÚNG: Tường lửa có khả năng giám sát và giới hạn các kết nối TCP nửa mở (SYN Flooding) tại biên mạng.",
        "SAI: Tệp nén/mã hóa chứa mã độc đi qua kênh được phép nằm trong 4 điểm yếu kinh điển của tường lửa."
      ]
    },
    {
      id: "c6_q49",
      level: "hard",
      tag: "IDS/IPS",
      question: "Xét 4 nhận định sau về hệ thống phát hiện và ngăn chặn xâm nhập IDS/IPS:\n(1) Phân loại NIDS và HIDS dựa trên nguồn dữ liệu thu thập (lưu lượng mạng so với nhật ký/hành vi trên máy chủ).\n(2) Phương pháp Anomaly-based đối chiếu sai lệch so với mức chuẩn bình thường nên có khả năng phát hiện tấn công mới.\n(3) Phương pháp Signature-based có tỷ lệ cảnh báo giả rất cao và luôn phát hiện tốt hơn Anomaly-based với tấn công zero-day.\n(4) Điểm khác biệt cốt lõi của IPS so với IDS là khả năng chủ động can thiệp ngăn chặn hoặc dừng luồng tấn công.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ gồm ba nhận định (1), (2) và (3).",
        "Chỉ gồm ba nhận định (1), (3) và (4).",
        "Chỉ gồm ba nhận định (1), (2) và (4).",
        "Gồm cả bốn nhận định (1), (2), (3) và (4)."
      ],
      correct: 2,
      explanation: "NIDS/HIDS phân theo nguồn dữ liệu; Anomaly-based phát hiện được tấn công mới nhờ so với ngưỡng chuẩn nhưng dễ có cảnh báo giả; Signature-based chính xác với mẫu đã biết nhưng kém với zero-day; IPS chủ động chặn tấn công.",
      optionExplanations: [
        "SAI: Nhận định (3) sai vì Signature-based ít cảnh báo giả với mẫu đã biết nhưng không phát hiện tốt tấn công zero-day chưa có mẫu.",
        "SAI: Nhận định (3) sai do đảo ngược ưu và nhược điểm giữa Signature-based và Anomaly-based.",
        "ĐÚNG: Các nhận định (1), (2) và (4) đều chính xác; riêng (3) sai về bản chất của Signature-based.",
        "SAI: Nhận định (3) sai vì Signature-based phụ thuộc vào cơ sở dữ liệu mẫu tấn công đã biết nên không vượt trội với zero-day."
      ]
    },
    {
      id: "c6_q50",
      level: "hard",
      tag: "Email & PGP",
      question: "Alice dùng PGP gửi email m cho Bob đáp ứng đồng thời Bí mật, Toàn vẹn và Xác thực nguồn gửi bằng cách truyền cặp gói: KS(m || KA-(H(m))) và KB+(KS). Khi nhận được gói tin, Bob phải áp dụng 3 khóa theo đúng trình tự nào?",
      options: [
        "Dùng KA+ giải mã lấy khóa phiên KS, dùng KS giải mã gói tin, rồi dùng KB- xác minh chữ ký H(m).",
        "Dùng KB- giải mã lấy khóa phiên KS, dùng KS giải mã lấy m và chữ ký, rồi dùng KA+ xác minh H(m).",
        "Dùng KB+ giải mã lấy khóa phiên KS, dùng KA- giải mã lấy chữ ký, rồi dùng KS đối chiếu H(m).",
        "Dùng KS giải mã trực tiếp gói tin nhận được, dùng KB- băm lại m, rồi dùng KA+ giải mã khóa phiên."
      ],
      correct: 1,
      explanation: "Phía nhận phải tháo lớp mật mã theo thứ tự ngược lại với phía gửi: dùng khóa riêng KB- mở khóa phiên KS, dùng KS giải mã lấy (m, chữ ký), sau đó dùng KA+ giải mã chữ ký để đối chiếu với H(m) tự tính.",
      optionExplanations: [
        "SAI: Khóa phiên KS được mã hóa bằng KB+ của Bob nên KA+ không thể giải mã lấy KS.",
        "ĐÚNG: Thứ tự mở lớp chính xác tại Bob là KB- (lấy KS) → KS (lấy m và chữ ký) → KA+ (xác minh chữ ký trên H(m)).",
        "SAI: Không thể dùng KB+ để giải mã bản mã tạo bởi KB+, và Bob không sở hữu khóa riêng KA- của Alice.",
        "SAI: Bob chưa có KS ở dạng rõ trước khi dùng KB- giải mã thành phần KB+(KS)."
      ]
    },
    {
      id: "c6_q51",
      level: "hard",
      tag: "SSL/TLS",
      question: "Khi khách hàng truy cập trang thanh toán HTTPS chạy trên SSL/TLS, trình duyệt chặn kết nối và báo lỗi chứng chỉ không hợp lệ. Nguyên nhân kỹ thuật nào sau đây KHÔNG phải là lý do gây ra cảnh báo chứng chỉ này?",
      options: [
        "Thời hạn hiệu lực ghi trong chứng chỉ số của máy chủ thanh toán đã quá ngày hết hạn.",
        "Tên miền trang web đang truy cập không trùng khớp với định danh chủ thể trong chứng chỉ số.",
        "Chứng chỉ số do một CA không nằm trong danh sách CA tin cậy của trình duyệt ký phát hành.",
        "Đường truyền Wi-Fi của khách hàng có băng thông thấp và độ trễ gói tin TCP tăng cao."
      ],
      correct: 3,
      explanation: "Cảnh báo chứng chỉ SSL/TLS xuất phát từ việc kiểm tra tính hợp lệ mật mã và thông tin trong chứng chỉ (hết hạn, sai tên miền, CA không tin cậy). Mạng chậm chỉ gây trễ hoặc timeout, không gây lỗi chứng chỉ.",
      optionExplanations: [
        "SAI: Chứng chỉ hết hạn là một trong các lỗi phổ biến khiến trình duyệt từ chối xác thực SSL/TLS.",
        "SAI: Sai lệch tên miền giữa URL truy cập và chứng chỉ là dấu hiệu bất thường khiến trình duyệt cảnh báo.",
        "SAI: Nếu CA phát hành không có trong kho tin cậy của trình duyệt, chuỗi xác minh KCA+ sẽ thất bại.",
        "ĐÚNG: Băng thông thấp hoặc độ trễ cao chỉ ảnh hưởng tốc độ tải trang, không làm sai lệch tính hợp lệ của chứng chỉ số."
      ]
    },
    {
      id: "c6_q52",
      level: "hard",
      tag: "IPsec",
      question: "Một doanh nghiệp thiết lập kết nối VPN hai chiều giữa Trụ sở chính và Chi nhánh bằng giao thức IPsec ESP (Protocol = 50). Phát biểu nào sau đây đúng về số lượng Security Association (SA) tối thiểu và phạm vi bảo vệ của gói tin ESP?",
      options: [
        "Cần tối thiểu 2 SA (mỗi chiều 1 SA); ESP mã hóa phần dữ liệu kèm ESP trailer và xác thực từ ESP header đến hết ESP trailer.",
        "Cần tối thiểu 1 SA dùng chung hai chiều; ESP mã hóa toàn bộ cả IP header ngoài cùng lẫn dữ liệu để ẩn địa chỉ định tuyến.",
        "Cần tối thiểu 2 SA (mỗi chiều 1 SA); ESP chỉ xác thực phần tiêu đề IP và dữ liệu nhưng giữ nguyên payload ở dạng văn bản rõ.",
        "Cần tối thiểu 4 SA (2 cho AH và 2 cho ESP); ESP chạy trên nền TCP nên chỉ bảo vệ được lưu lượng HTTP và HTTPS."
      ],
      correct: 0,
      explanation: "Mỗi SA trong IPsec là kênh logic đơn hướng (xác định bởi giao thức, IP nguồn, ID 32-bit), nên giao tiếp hai chiều cần tối thiểu 2 SA. ESP mã hóa TCP/UDP payload + ESP trailer và xác thực từ ESP header đến hết ESP trailer.",
      optionExplanations: [
        "ĐÚNG: Giao tiếp hai chiều cần ít nhất 2 SA đơn hướng; ESP mã hóa payload + ESP trailer và xác thực từ ESP header tới hết ESP trailer.",
        "SAI: Mỗi SA chỉ hoạt động một chiều, và IP header ngoài cùng phải để rõ để các router trên Internet định tuyến được gói tin.",
        "SAI: Giữ nguyên payload ở dạng rõ (không mã hóa) là đặc điểm của giao thức AH (Protocol = 51), không phải ESP.",
        "SAI: IPsec ESP hoạt động độc lập ở tầng Network (không cần AH đi kèm) và bảo vệ cả TCP, UDP, ICMP."
      ]
    },
    {
      id: "c6_q53",
      level: "hard",
      tag: "Wi-Fi 802.11",
      question: "Trong quy trình 4 giai đoạn của chuẩn bảo mật mạng không dây IEEE 802.11i, chuỗi dẫn xuất khóa và vai trò giao tiếp ở giai đoạn chứng thực giữa trạm di động (STA), điểm truy cập (AP) và máy chủ chứng thực (AS) diễn ra như thế nào?",
      options: [
        "Dẫn xuất theo thứ tự PMK → MK → TK; AP tự xác thực STA qua EAPoL mà không cần chuyển tiếp tới máy chủ AS.",
        "Dẫn xuất theo thứ tự TK → PMK → MK; AP sinh khóa phiên TK trước rồi gửi lên máy chủ AS qua giao thức ICMP.",
        "Dẫn xuất theo thứ tự MK → PMK → TK; STA và AS chứng thực nhau tạo MK qua EAPoL/RADIUS còn AP chỉ chuyển tiếp.",
        "Dẫn xuất theo thứ tự MK → TK → PMK; STA kết nối trực tiếp tới AS bằng giao thức RADIUS rồi cấp khóa cho AP."
      ],
      correct: 2,
      explanation: "Chuỗi phân cấp khóa 802.11i là MK (giai đoạn 2, STA và AS chứng thực lẫn nhau, AP làm pass-through qua EAPoL và RADIUS) → PMK (giai đoạn 3, AS gửi PMK cho AP) → TK (giai đoạn 4, STA và AP sinh khóa tạm mã hóa khung).",
      optionExplanations: [
        "SAI: Sai thứ tự khóa (MK có trước PMK) và sai vai trò của AP (chứng thực được chuyển về máy chủ AS).",
        "SAI: Thứ tự khóa bị đảo ngược hoàn toàn và chặng AP–AS dùng RADIUS trên UDP/IP, không dùng ICMP.",
        "ĐÚNG: Khóa dẫn xuất theo đúng thứ tự MK → PMK → TK; ở giai đoạn 2, STA và AS xác thực tạo MK còn AP chỉ đóng vai trò chuyển tiếp (pass-through).",
        "SAI: PMK được dẫn xuất từ MK trước rồi mới dùng để sinh TK ở giai đoạn 4; chặng STA–AP dùng EAPoL chứ không dùng RADIUS trực tiếp."
      ]
    },
    {
      id: "c6_q54",
      level: "hard",
      tag: "Wi-Fi 802.11",
      question: "Chuẩn WEP mã hóa từng byte dữ liệu theo công thức ci = di XOR k_IV^i với khóa bán cố định 40-bit và vector khởi tạo IV 24-bit gửi dạng rõ. Vì sao cơ chế này nhanh chóng bị phá vỡ trên một mạng Wi-Fi có lưu lượng cao?",
      options: [
        "Không gian 2^24 giá trị IV quá nhỏ nên sớm bị lặp lại; khi biết một cặp (di, ci), kẻ nghe lén suy ra k_IV^i để giải mã các khung trùng IV.",
        "Phép toán XOR trên khóa 40-bit làm tăng gấp đôi kích thước khung 802.11 khiến Access Point buộc phải tắt mã hóa khi nghẽn.",
        "Vector IV 24-bit được mã hóa bằng RSA-1024 trong mỗi khung tin nên trạm di động hết tài nguyên CPU và phải gửi bản rõ.",
        "Thuật toán WEP dùng hàm băm SHA-1 để tạo chuỗi khóa nên mọi khung tin có cùng độ dài byte đều sinh ra bản mã giống hệt nhau."
      ],
      correct: 0,
      explanation: "Không gian 2^24 (~16,7 triệu) rất nhỏ so với lưu lượng Wi-Fi liên tục nên IV chắc chắn lặp lại. Do IV truyền rõ, kẻ nghe lén nhận diện ngay khung trùng IV và dùng chuỗi khóa k_IV^i = di XOR ci đã suy ra để giải mã.",
      optionExplanations: [
        "ĐÚNG: Lặp IV 24-bit kết hợp với việc truyền IV dạng rõ và khóa 40-bit tĩnh cho phép tái sử dụng dòng khóa k_IV^i đã biết để giải mã khung khác.",
        "SAI: Phép XOR giữ nguyên độ dài dữ liệu (1 byte ra 1 byte) và không buộc AP tắt mã hóa khi nghẽn mạng.",
        "SAI: WEP không sử dụng RSA-1024 và IV 24-bit được truyền trực tiếp dưới dạng văn bản rõ trong tiêu đề khung.",
        "SAI: WEP sử dụng bộ sinh dòng khóa kết hợp khóa 40-bit + IV 24-bit (RC4) và mã kiểm tra CRC, không dùng SHA-1."
      ]
    },

    // ==================== NHÓM 4: EXPERT (6 câu: c6_q55 -> c6_q60) ====================
    {
      id: "c6_q55",
      level: "expert",
      tag: "Chứng thực & Mật mã",
      question: "Xét 4 nhận định tổng kết về tiến trình thiết kế giao thức chứng thực từ ap1.0 đến ap5.0 kết hợp CA:\n(1) ap2.0 dùng địa chỉ IP nguồn để xác thực nên dễ bị vượt qua bằng kỹ thuật giả mạo IP (IP spoofing).\n(2) ap3.1 mã hóa mật khẩu trước khi truyền nên khắc phục triệt để tấn công phát lại (Replay Attack).\n(3) ap4.0 đưa Nonce R vào quy trình thách thức – phản hồi giúp chống phát lại nhưng vẫn đòi hỏi chia sẻ trước khóa đối xứng.\n(4) ap5.0 dùng khóa công cộng bỏ yêu cầu chia sẻ trước khóa nhưng cần bổ sung chứng chỉ CA để ngăn tấn công MITM.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ gồm ba nhận định (1), (2) và (3).",
        "Chỉ gồm ba nhận định (1), (2) và (4).",
        "Chỉ gồm ba nhận định (1), (3) và (4).",
        "Gồm cả bốn nhận định (1), (2), (3) và (4)."
      ],
      correct: 2,
      explanation: "Tiến trình chuẩn: ap2.0 dính IP spoofing; ap3.1 vẫn dính Replay vì mật khẩu mã hóa không đổi; ap4.0 chống Replay nhờ Nonce R nhưng cần khóa đối xứng chia sẻ sẵn; ap5.0 bỏ khóa chia sẻ sẵn nhưng dính MITM cho đến khi có CA.",
      optionExplanations: [
        "SAI: Nhận định (2) sai vì ở ap3.1 kẻ tấn công vẫn có thể ghi nhớ và phát lại nguyên gói mật khẩu đã mã hóa.",
        "SAI: Nhận định (2) sai; mã hóa mật khẩu tĩnh không chống được tấn công phát lại.",
        "ĐÚNG: Cả (1), (3) và (4) đều phản ánh chính xác lỗ hổng và bước tiến hóa từ ap2.0 đến ap5.0 + CA; riêng (2) sai.",
        "SAI: Nhận định (2) sai vì Replay Attack chỉ được khắc phục từ phiên bản ap4.0 khi có số Nonce R."
      ]
    },
    {
      id: "c6_q56",
      level: "expert",
      tag: "Kinh tế - Xã hội",
      question: "Một ngân hàng số cần thiết kế kiến trúc bảo mật cho 4 hạng mục: (a) Mạng Wi-Fi văn phòng nội bộ; (b) Cổng giao dịch web cho khách hàng; (c) Đường hầm VPN kết nối chi nhánh; (d) Trao đổi hợp đồng email đầu-cuối. Tổ hợp ánh xạ công nghệ chuẩn xác nhất tương ứng (a) – (b) – (c) – (d) là:",
      options: [
        "(a) WEP 40-bit; (b) SSL/TLS kết hợp DES; (c) IPsec AH; (d) Chữ ký Internet Checksum.",
        "(a) 802.11i/RADIUS; (b) SSL/TLS với CA và AES; (c) IPsec ESP; (d) PGP dùng 3 khóa.",
        "(a) 802.11i/RADIUS; (b) Giao thức ap4.0; (c) IPsec AH; (d) Mã hóa đối xứng 3-DES.",
        "(a) IPsec ESP; (b) Chứng chỉ KDC; (c) Giao thức EAPoL; (d) SSL/TLS chạy trên UDP."
      ],
      correct: 1,
      explanation: "Ánh xạ đúng từng lớp ứng dụng: 802.11i/RADIUS cho Wi-Fi doanh nghiệp; SSL/TLS (CA + khóa phiên AES) cho web khách hàng; IPsec ESP (có mã hóa bí mật) cho VPN; PGP (3 khóa KA-, KS, KB+) cho email đầu-cuối.",
      optionExplanations: [
        "SAI: WEP, DES đã yếu; IPsec AH không mã hóa bí mật dữ liệu; Internet Checksum không phải cơ chế ký số mật mã.",
        "ĐÚNG: Mỗi công nghệ khớp chính xác với tầng mạng, yêu cầu hiệu năng và mục tiêu bảo mật của từng hạng mục trong ngân hàng số.",
        "SAI: Khách hàng web đại chúng không thể chia sẻ trước khóa đối xứng kiểu ap4.0, và IPsec AH thiếu tính bí mật cho VPN.",
        "SAI: KDC không phát hành chứng chỉ công khai cho web, EAPoL là giao thức Wi-Fi không phải VPN, và SSL/TLS chạy trên TCP."
      ]
    },
    {
      id: "c6_q57",
      level: "expert",
      tag: "Bảo mật nhiều lớp",
      question: "Khi đối chiếu phạm vi bảo vệ theo tầng kiến trúc mạng giữa PGP (Application), SSL/TLS (Transport), IPsec ESP (Network) và 802.11i (Link), nhận định nào sau đây là SAI?",
      options: [
        "802.11i chỉ mã hóa và bảo vệ khung dữ liệu trên chặng vô tuyến giữa trạm di động STA và điểm truy cập AP.",
        "IPsec ESP bảo vệ mọi gói tin ở tầng mạng (bao gồm TCP, UDP, ICMP) giữa hai điểm cuối thiết lập SA.",
        "PGP bảo vệ nội dung email đầu-cuối ngay cả khi thư nằm lưu trữ tạm thời trên các máy chủ trung gian.",
        "SSL/TLS hoạt động ở tầng vận chuyển nên bảo vệ trực tiếp được cả thông điệp ICMP và gói UDP thuần."
      ],
      correct: 3,
      explanation: "SSL/TLS được thiết kế chạy trên nền giao thức TCP tin cậy để bảo vệ phiên ứng dụng, do đó không bảo vệ trực tiếp lưu lượng tầng mạng như ICMP hay gói UDP thuần (đó là phạm vi của IPsec).",
      optionExplanations: [
        "SAI: Nhận định này đúng; sau khi rời AP đi vào mạng có dây/Internet, dữ liệu không còn nằm trong phạm vi mã hóa của 802.11i.",
        "SAI: Nhận định này đúng; vì nằm ở tầng Network, IPsec ESP đóng gói và bảo vệ toàn bộ phần tải tầng trên như TCP, UDP, ICMP.",
        "SAI: Nhận định này đúng; ưu thế của PGP ở tầng ứng dụng là bảo vệ dữ liệu nghỉ trên mail server trung gian.",
        "ĐÚNG: Đây là nhận định sai; SSL/TLS chạy trên TCP nên không bảo vệ trực tiếp gói ICMP (tầng Network) hay lưu lượng UDP thuần."
      ]
    },
    {
      id: "c6_q58",
      level: "expert",
      tag: "Kinh tế - Xã hội",
      question: "Xét 4 nhận định về điểm mù của từng lớp bảo vệ trong mô hình làm việc từ xa (WFH), lý giải vì sao doanh nghiệp cần chiến lược Phòng thủ theo chiều sâu (Defense-in-Depth):\n(1) IPsec ESP mã hóa đường truyền VPN nhưng không tự ngăn được mã độc đi bên trong đường hầm hợp lệ.\n(2) Packet Filtering Firewall kiểm soát cổng và hướng nhưng không phân tích sâu lỗ hổng bên trong payload HTTPS.\n(3) Application Gateway kiểm tra dữ liệu tầng ứng dụng nhưng vẫn cần Router biên chặn các kết nối đi vòng.\n(4) Cài đặt đồng thời NIDS và HIDS sẽ loại bỏ nhu cầu sử dụng tường lửa biên và mã hóa kênh truyền.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ gồm ba nhận định (1), (2) và (3).",
        "Chỉ gồm ba nhận định (1), (2) và (4).",
        "Chỉ gồm ba nhận định (1), (3) và (4).",
        "Gồm cả bốn nhận định (1), (2), (3) và (4)."
      ],
      correct: 0,
      explanation: "Mỗi lớp công cụ có một giới hạn riêng nên phải bổ trợ lẫn nhau: VPN mã hóa kênh, Firewall lọc biên, Application Gateway lọc ứng dụng, còn IDS/IPS giám sát phát hiện – không công cụ nào thay thế được hoàn toàn lớp khác.",
      optionExplanations: [
        "ĐÚNG: Cả (1), (2) và (3) đều chỉ đúng điểm mù kỹ thuật của từng lớp; riêng (4) sai vì IDS không thay thế tường lửa hay mã hóa.",
        "SAI: Nhận định (4) sai vì NIDS/HIDS tập trung phát hiện/cảnh báo, không mã hóa dữ liệu truyền và không thay thế tường lửa biên.",
        "SAI: Nhận định (4) sai; phòng thủ chiều sâu yêu cầu kết hợp bổ trợ chứ không loại bỏ tường lửa và mã hóa.",
        "SAI: Nhận định (4) sai vì thiếu mã hóa kênh truyền và lọc biên sẽ để lộ toàn bộ dữ liệu WFH trên Internet."
      ]
    },
    {
      id: "c6_q59",
      level: "expert",
      tag: "Mật mã & Tư duy",
      question: "Giả sử Alice và Bob đã xác thực chắc chắn khóa công cộng hợp lệ của nhau (KA+, KB+). Xét hai tình huống gửi bản tin độc lập: (I) Alice gửi KA-(m) cho Bob; (II) Alice gửi KB+(m) cho Bob. Đánh giá nào sau đây chính xác về các mục tiêu bảo mật đạt được?",
      options: [
        "(I) đạt Bí mật nhưng thiếu Xác thực nguồn gửi; (II) đạt Xác thực nguồn gửi nhưng thiếu Bí mật.",
        "(I) đạt Xác thực nguồn gửi & Toàn vẹn nhưng thiếu Bí mật; (II) đạt Bí mật nhưng thiếu Xác thực nguồn gửi.",
        "(I) đạt cả Bí mật lẫn Xác thực nguồn gửi; (II) đạt cả Toàn vẹn lẫn tính Không thể chối bỏ.",
        "(I) chỉ đạt Toàn vẹn vì ai cũng tạo được KA-(m); (II) chỉ đạt Xác thực vì chỉ Bob biết KB+."
      ],
      correct: 1,
      explanation: "Mã hóa bằng khóa riêng người gửi KA- chứng minh nguồn gốc và toàn vẹn nhưng ai có KA+ cũng giải mã đọc được (không bí mật). Mã hóa bằng khóa công cộng người nhận KB+ giữ bí mật cho Bob nhưng bất kỳ ai cũng có KB+ để gửi gói giả (không xác thực nguồn).",
      optionExplanations: [
        "SAI: Đảo ngược hoàn toàn bản chất công dụng của khóa riêng người gửi (KA-) và khóa công cộng người nhận (KB+).",
        "ĐÚNG: KA-(m) đảm bảo xác thực & toàn vẹn nhưng lộ nội dung qua KA+; KB+(m) đảm bảo bí mật với Bob nhưng Trudy cũng có KB+ để giả mạo người gửi.",
        "SAI: Không có tình huống đơn lẻ nào đạt đồng thời cả Bí mật và Xác thực nguồn gửi.",
        "SAI: Chỉ Alice giữ KA- nên không ai khác tạo được KA-(m), và KB+ là khóa công khai nên mọi người đều biết."
      ]
    },
    {
      id: "c6_q60",
      level: "expert",
      tag: "Kinh tế - Xã hội",
      question: "Khi xảy ra sự cố kép: khóa riêng KCA- của một CA trung gian bị lộ đồng thời tin tặc dựng trạm Wi-Fi giả mạo để thực hiện MITM nhắm vào giao dịch thanh toán số, tổ hợp hành động ứng phó nào phản ánh đúng cách tiếp cận toàn diện theo định nghĩa bảo mật mạng của ITU?",
      options: [
        "Tạm giữ kín sự cố để chờ chứng chỉ tự hết hạn, chỉ nâng cấp tốc độ đường truyền và tắt cảnh báo trình duyệt.",
        "Thay toàn bộ giao thức HTTPS bằng ap3.1, chuyển VPN từ IPsec ESP sang AH và mở rộng vùng phủ Wi-Fi công cộng.",
        "Ngắt kết nối Internet toàn bộ hệ thống thanh toán dài hạn và chuyển sang xác thực thủ công bằng địa chỉ IP nguồn.",
        "Thu hồi ngay chứng chỉ CA bị lộ, củng cố xác thực ứng dụng, giám sát SOC/IDS-IPS và đào tạo cảnh báo người dùng."
      ],
      correct: 3,
      explanation: "Theo định nghĩa ITU, bảo mật mạng đòi hỏi kết hợp đồng bộ kỹ thuật (thu hồi chứng chỉ CA bị xâm nhập, tăng cường xác thực, giám sát SOC/IDS-IPS) với chính sách phản ứng sự cố, quản lý rủi ro và đào tạo nhận thức người dùng.",
      optionExplanations: [
        "SAI: Che giấu sự cố và tắt cảnh báo sẽ tạo điều kiện cho kẻ tấn công tiếp tục MITM trên diện rộng.",
        "SAI: ap3.1 dễ bị Replay, IPsec AH không mã hóa dữ liệu, và mở rộng Wi-Fi công cộng không giải quyết sự cố lộ khóa CA.",
        "SAI: Ngắt dịch vụ dài hạn gây thiệt hại kinh tế nghiêm trọng, còn xác thực theo IP nguồn (ap2.0) rất dễ bị giả mạo.",
        "ĐÚNG: Kết hợp xử lý kỹ thuật khẩn cấp (thu hồi CA, tăng cường xác thực, giám sát SOC) với quản trị rủi ro và đào tạo người dùng là phản ứng toàn diện chuẩn ITU."
      ]
    }
  ]
});
