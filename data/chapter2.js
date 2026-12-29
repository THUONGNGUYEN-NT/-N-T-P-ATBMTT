window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": 2,
  "code": "Chương 2",
  "title": "Kỹ thuật tấn công Hệ thống thông tin",
  "subtitle": "Tội phạm mạng, Công cụ dò quét, Tấn công mật khẩu/MITM/Phishing & 5 giai đoạn tấn công",
  "sourceFile": "bai_2_-_1._khai_quat_ky_thuat_tan_cong_he_thong_thong_tin.pdf",
  "icon": "⚔️",
  "questions": [
    {
      "id": "c2_q01",
      "level": "easy",
      "tag": "Lý thuyết",
      "question": "Theo tài liệu Chương 2, nhóm nào sau đây liệt kê đúng các loại nguy cơ cơ bản đối với hệ thống thông tin?",
      "options": [
        "Chi phí bản quyền phần mềm, biến động tỷ giá ngoại tệ, lỗi đường truyền và phần mềm mở",
        "Thiếu băng thông mạng, thiếu nhân sự thiết kế đồ họa, lỗi phông chữ và cắt điện định kỳ",
        "Phần mềm độc hại, lỗi thiết bị, lỗi ứng dụng, thảm họa tự nhiên và hacker xâm nhập",
        "Tăng trưởng lượng người dùng, thay đổi giao diện web, nâng cấp phần cứng và cập nhật hệ điều hành"
      ],
      "correct": 2,
      "explanation": "Tài liệu xác định 5 nhóm nguy cơ chính gồm phần mềm độc hại, lỗi thiết bị, lỗi ứng dụng, thảm họa tự nhiên và hành vi xâm nhập của hacker.",
      "optionExplanations": [
        "SAI: Chi phí bản quyền hay tỷ giá là yếu tố tài chính - kinh doanh, không phải nhóm nguy cơ kỹ thuật của hệ thống.",
        "SAI: Các yếu tố này thuộc về vận hành thông thường hoặc trình bày, không phải phân loại nguy cơ an toàn thông tin.",
        "ĐÚNG: Đây là đầy đủ 5 nhóm nguy cơ cơ bản đe dọa an toàn hệ thống thông tin được nêu trong bài học.",
        "SAI: Việc nâng cấp phần cứng hay cập nhật hệ điều hành là hoạt động bảo trì, thậm chí giúp giảm rủi ro bảo mật."
      ]
    },
    {
      "id": "c2_q02",
      "level": "easy",
      "tag": "Lý thuyết",
      "question": "Trong các thách thức về an ninh thông tin hiện nay, xu hướng thiết kế công nghệ nào vô tình làm gia tăng bề mặt rủi ro cho hệ thống?",
      "options": [
        "Phát triển công nghệ tập trung mạnh vào giao diện thân thiện, tiện lợi cho người sử dụng",
        "Thiết kế phần cứng chuyên dụng không hỗ trợ kết nối với mạng Internet công cộng",
        "Tối giản số lượng ứng dụng hoạt động trên môi trường mạng doanh nghiệp",
        "Áp dụng quy trình quản trị tập trung trên một máy chủ đơn lẻ không có người dùng"
      ],
      "correct": 0,
      "explanation": "Sự đánh đổi giữa tính tiện dụng (giao diện thân thiện) và tính bảo mật là một trong những thách thức cốt lõi của an ninh thông tin.",
      "optionExplanations": [
        "ĐÚNG: Ưu tiên trải nghiệm thân thiện thường đi kèm các tính năng tự động và mở rộng quyền truy cập, tạo thêm điểm yếu.",
        "SAI: Tách biệt khỏi Internet thực tế làm giảm nguy cơ tấn công từ xa thay vì tạo thêm thách thức an ninh mạng.",
        "SAI: Thực tế số lượng ứng dụng trên mạng đang tăng rất nhanh chứ không tối giản.",
        "SAI: Hệ thống hiện đại ngày càng lớn và phức tạp, không phải mô hình máy chủ đơn lẻ."
      ]
    },
    {
      "id": "c2_q03",
      "level": "easy",
      "tag": "Kinh tế - Xã hội",
      "question": "Theo số liệu thống kê của Symantec trích dẫn trong bài giảng, thiệt hại trung bình hằng năm do các cuộc tấn công mạng gây ra cho các công ty lớn là bao nhiêu?",
      "options": [
        "Khoảng 500 nghìn USD mỗi năm cho mỗi doanh nghiệp",
        "Khoảng 1,1 triệu USD mỗi năm cho mỗi doanh nghiệp",
        "Khoảng 5,4 triệu USD mỗi năm cho mỗi doanh nghiệp",
        "Khoảng 2,2 triệu USD mỗi năm cho mỗi doanh nghiệp"
      ],
      "correct": 3,
      "explanation": "Tài liệu dẫn số liệu của Symantec cho thấy mỗi cuộc tấn công hoặc chuỗi tấn công hằng năm gây thiệt hại trung bình 2,2 triệu USD cho các tập đoàn lớn.",
      "optionExplanations": [
        "SAI: Con số 500 nghìn USD thấp hơn nhiều so với mức thiệt hại trung bình mà Symantec thống kê.",
        "SAI: Con số 1,1 triệu USD chỉ bằng một nửa số liệu được đề cập trong bài giảng.",
        "SAI: 5,4 triệu USD không phải là mốc số liệu trích dẫn trong tài liệu Chương 2.",
        "ĐÚNG: Theo Symantec, các cuộc tấn công mạng gây thiệt hại trung bình 2,2 triệu USD/năm cho các công ty lớn."
      ]
    },
    {
      "id": "c2_q04",
      "level": "easy",
      "tag": "Kinh tế - Xã hội",
      "question": "Theo báo cáo của VNCERT trong 9 tháng đầu năm 2023 được nêu trong bài học, thiệt hại do virus máy tính gây ra tại Việt Nam ước tính vào khoảng bao nhiêu mỗi năm?",
      "options": [
        "Khoảng 1.428 tỷ đồng mỗi năm",
        "Khoảng 8.000 tỷ đồng mỗi năm",
        "Khoảng 3.330 tỷ đồng mỗi năm",
        "Khoảng 2.405 tỷ đồng mỗi năm"
      ],
      "correct": 1,
      "explanation": "Số liệu VNCERT 9 tháng đầu năm 2023 ghi nhận mức thiệt hại ước tính 8.000 tỷ đồng/năm do virus máy tính gây ra.",
      "optionExplanations": [
        "SAI: 1.428 là số trường hợp tấn công mạng được VNCERT ghi nhận trong 9 tháng đầu năm 2023.",
        "ĐÚNG: 8.000 tỷ đồng/năm là mức thiệt hại kinh tế do virus máy tính được trích dẫn từ báo cáo VNCERT.",
        "SAI: 3,33 tỷ là số lượng thư rác mỗi ngày do các máy tính tại Việt Nam phát tán.",
        "SAI: 2.405 là số lượng website của cơ quan, doanh nghiệp Việt Nam bị tin tặc xâm nhập."
      ]
    },
    {
      "id": "c2_q05",
      "level": "easy",
      "tag": "Lý thuyết",
      "question": "Theo phân loại 5 hồ sơ tội phạm mạng trong tài liệu, đối tượng gửi email khẩn cầu quyên tiền, không xâm nhập hệ thống và hành động vì lợi ích kinh tế thuộc nhóm nào?",
      "options": [
        "Hacker mũ xám (Grey-hat Hacker)",
        "Hacker mũ đen (Cracker)",
        "Lừa đảo trên Internet (Internet Scammer)",
        "Tội phạm khủng bố chợ đen"
      ],
      "correct": 2,
      "explanation": "Hồ sơ tội phạm số 1 mô tả Internet Scammer: không dựa vào xâm nhập kỹ thuật mà lợi dụng thư điện tử lừa đảo để trục lợi tài chính.",
      "optionExplanations": [
        "SAI: Hacker mũ xám xâm nhập trái phép hệ thống rồi cảnh báo lỗ hổng vì động cơ bốc đồng.",
        "SAI: Hacker mũ đen xâm nhập trái phép vào hệ thống để khai thác lỗ hổng và gây hại.",
        "ĐÚNG: Internet Scammer gửi email lừa đảo quyên góp, không cần xâm nhập hệ thống và có động cơ kinh tế.",
        "SAI: Khủng bố chợ đen gắn với giao dịch bất hợp pháp như vũ khí, thuốc phiện, hàng cấm trên Internet."
      ]
    },
    {
      "id": "c2_q06",
      "level": "easy",
      "tag": "Lý thuyết",
      "question": "Đối tượng xâm nhập hệ thống trái phép, không làm việc cho tổ chức sở hữu, không có ý định phá hoại mà cảnh báo lỗ hổng với động cơ bốc đồng được gọi là gì?",
      "options": [
        "Hacker mũ trắng",
        "Hacker mũ xám",
        "Hacker mũ đen hay cracker",
        "Kẻ lừa đảo qua mạng"
      ],
      "correct": 1,
      "explanation": "Hacker mũ xám (Hồ sơ số 3) nằm ở vùng ranh giới: xâm nhập trái phép không được ủy quyền nhưng tỏ ra có ích bằng cách báo cáo lỗi.",
      "optionExplanations": [
        "SAI: Hacker mũ trắng làm việc hợp pháp cho công ty hoặc khách hàng của công ty khi kiểm thử.",
        "ĐÚNG: Đây là đặc điểm nhận dạng chính xác của Hacker mũ xám theo hồ sơ tội phạm số 3.",
        "SAI: Hacker mũ đen xâm nhập với mục đích gây hại và chịu ảnh hưởng từ cộng đồng tội phạm.",
        "SAI: Kẻ lừa đảo qua mạng không dựa vào hành vi xâm nhập kỹ thuật vào hệ thống."
      ]
    },
    {
      "id": "c2_q07",
      "level": "easy",
      "tag": "Lý thuyết",
      "question": "Trong danh mục 5 nhóm công cụ tấn công phổ biến, công cụ nào chuyên dùng để gửi gói tin tới các cổng TCP/UDP nhằm xác định dịch vụ đang lắng nghe trên máy đích?",
      "options": [
        "Port Scanner (công cụ quét cổng)",
        "Keylogger (công cụ ghi nhận thao tác phím)",
        "Wardialer (phần mềm quét số điện thoại)",
        "Sniffer (công cụ nghe lén gói tin)"
      ],
      "correct": 0,
      "explanation": "Port Scanner thăm dò các cổng TCP và UDP trên hệ thống mục tiêu để phát hiện những dịch vụ nào đang mở hoặc đang hoạt động.",
      "optionExplanations": [
        "ĐÚNG: Port Scanner (như Nmap, Netcat) gửi gói tin đến cổng TCP/UDP để xác định dịch vụ đang chạy.",
        "SAI: Keylogger chuyên ghi lại các phím người dùng gõ trên bàn phím.",
        "SAI: Wardialer dùng để dò quét các dải số điện thoại nhằm tìm kết nối modem.",
        "SAI: Sniffer dùng để bắt và phân tích lưu lượng gói tin đi qua đường truyền mạng."
      ]
    },
    {
      "id": "c2_q08",
      "level": "easy",
      "tag": "Công cụ & Kỹ thuật",
      "question": "Cặp công cụ nào sau đây thuộc nhóm Sniffer (nghe trộm lưu lượng mạng) được giới thiệu trong bài giảng?",
      "options": [
        "Nessus và Acunetix",
        "Hydra và Medusa",
        "Nmap và Netcat",
        "Wireshark và Ettercap"
      ],
      "correct": 3,
      "explanation": "Wireshark và Ettercap là hai công cụ tiêu biểu thuộc nhóm Sniffer dùng để theo dõi và bắt gói tin trên mạng.",
      "optionExplanations": [
        "SAI: Nessus và Acunetix thuộc nhóm công cụ quét lỗ hổng bảo mật (Vulnerability Scanner).",
        "SAI: Hydra và Medusa thuộc nhóm công cụ dò phá mật khẩu.",
        "SAI: Nmap và Netcat thuộc nhóm công cụ quét cổng (Port Scanner).",
        "ĐÚNG: Wireshark và Ettercap được phân loại vào nhóm công cụ nghe trộm (Sniffer)."
      ]
    },
    {
      "id": "c2_q09",
      "level": "easy",
      "tag": "Công cụ & Kỹ thuật",
      "question": "Công cụ nào dưới đây là phần mềm quét lỗ hổng bảo mật hệ thống và website (Vulnerability Scanner) được nhắc đến trong tài liệu?",
      "options": [
        "Wireshark, Ettercap, Hydra và Medusa",
        "Nessus, Acunetix, Paros, Havij và WebScarab",
        "Nmap, Netcat, Autoscan và Umit",
        "Tor, VPN, Proxy Chaining và Rootkit"
      ],
      "correct": 1,
      "explanation": "Bài giảng liệt kê Nessus (quét lỗ hổng tổng quát) cùng Acunetix, Paros, Havij, AppScan và WebScarab (quét lỗ hổng website).",
      "optionExplanations": [
        "SAI: Đây là sự kết hợp giữa nhóm công cụ nghe lén (Sniffer) và công cụ phá mật khẩu.",
        "ĐÚNG: Toàn bộ các công cụ này thuộc nhóm Vulnerability Scanner dùng để phát hiện điểm yếu bảo mật.",
        "SAI: Đây là các công cụ quét cổng và giao diện đồ họa hỗ trợ quét cổng trên BackTrack.",
        "SAI: Tor, VPN, Proxy là công cụ tạo môi trường ẩn danh, còn Rootkit là phần mềm độc hại."
      ]
    },
    {
      "id": "c2_q10",
      "level": "easy",
      "tag": "Lý thuyết",
      "question": "Nhận định nào sau đây là ĐÚNG về bản chất của Cookies trong trình duyệt web?",
      "options": [
        "Cookies là tệp thực thi có khả năng tự nhân bản và lây nhiễm virus sang các tệp khác",
        "Cookies là phần mềm gián điệp phần cứng bắt buộc phải gắn trực tiếp vào cổng USB máy tính",
        "Cookies là tệp văn bản lưu tham số phiên, địa chỉ hoặc thông tin giao dịch và không thể phát tán virus",
        "Cookies là giao thức mã hóa tầng mạng giúp ẩn địa chỉ IP thực của người dùng Internet"
      ],
      "correct": 2,
      "explanation": "Cookies chỉ là các tệp văn bản (text files) chứa thông tin trạng thái/tham số người dùng, không có khả năng tự phát tán virus.",
      "optionExplanations": [
        "SAI: Cookies không phải tệp thực thi và không thể tự lây nhiễm virus sang các tệp khác trên máy.",
        "SAI: Mô tả này gần với Keylogger phần cứng hơn là Cookies của trình duyệt.",
        "ĐÚNG: Cookies là tệp văn bản lưu thông tin như tham số, địa chỉ hoặc dữ liệu thẻ, nhưng không phát tán virus.",
        "SAI: Ẩn địa chỉ IP và mã hóa đường truyền là vai trò của VPN hoặc mạng Tor, không phải Cookies."
      ]
    },
    {
      "id": "c2_q11",
      "level": "easy",
      "tag": "Lý thuyết",
      "question": "Kỹ thuật tấn công mật khẩu nào sử dụng mọi tổ hợp ký tự có thể để băm (hash) và so sánh với giá trị băm mục tiêu?",
      "options": [
        "Tấn công vét cạn mật khẩu (Brute-force)",
        "Tấn công kỹ thuật xã hội qua điện thoại",
        "Tấn công truy cập vật lý bằng đĩa khởi động",
        "Tấn công phát lại gói tin (Replay Attack)"
      ],
      "correct": 0,
      "explanation": "Tấn công vét cạn thử tuần tự toàn bộ các tổ hợp ký tự có thể; về lý thuyết luôn thành công nếu có đủ thời gian nhưng rất chậm với mật khẩu dài.",
      "optionExplanations": [
        "ĐÚNG: Tấn công vét cạn tạo mọi tổ hợp ký tự, đưa qua hàm băm rồi đối chiếu với mã băm đích.",
        "SAI: Kỹ thuật xã hội đánh vào tâm lý con người thay vì thử các tổ hợp ký tự bằng máy tính.",
        "SAI: Truy cập vật lý sử dụng đĩa khởi động để đặt lại mật khẩu hoặc thêm tài khoản trực tiếp trên máy.",
        "SAI: Tấn công phát lại tái sử dụng các thông điệp liên lạc hợp lệ đã bắt được trước đó."
      ]
    },
    {
      "id": "c2_q12",
      "level": "easy",
      "tag": "Công cụ & Kỹ thuật",
      "question": "Trong danh sách các công cụ được giảng dạy ở mục tấn công mật khẩu, hai công cụ phá mật khẩu tiêu biểu được nhắc tên là gì?",
      "options": [
        "Acunetix và WebScarab",
        "Wireshark và Netcat",
        "Autoscan và NmapFE",
        "Hydra và Medusa"
      ],
      "correct": 3,
      "explanation": "Hydra và Medusa là hai công cụ tiêu biểu hỗ trợ kiểm tra/dò phá mật khẩu trên nhiều giao thức mạng như HTTP.",
      "optionExplanations": [
        "SAI: Acunetix và WebScarab là các công cụ quét lỗ hổng ứng dụng web.",
        "SAI: Wireshark là công cụ bắt gói tin (Sniffer), còn Netcat thường dùng trong quét cổng và kết nối mạng.",
        "SAI: Autoscan và NmapFE là các công cụ giao diện đồ họa phục vụ quét cổng.",
        "ĐÚNG: Hydra và Medusa được liệt kê chính thức trong mục các công cụ phá mật khẩu."
      ]
    },
    {
      "id": "c2_q13",
      "level": "easy",
      "tag": "Lý thuyết",
      "question": "Hành vi sử dụng thiết bị phần cứng hoặc phần mềm lắng nghe trên card mạng, hub, switch, router để thu thập gói tin nhạy cảm được gọi là gì?",
      "options": [
        "Tấn công chiếm quyền trình duyệt (Browser Hijacking)",
        "Tấn công giả mạo địa chỉ IP (IP Spoofing)",
        "Tấn công nghe lén (Sniffing / Eavesdropping)",
        "Tấn công bằng sâu máy tính (Worm)"
      ],
      "correct": 2,
      "explanation": "Sniffing/Eavesdropping là kỹ thuật nghe lén thụ động hoặc chủ động trên đường truyền/thiết bị mạng để đánh cắp tài khoản, mật khẩu, dữ liệu thanh toán.",
      "optionExplanations": [
        "SAI: Browser Hijacking là hành vi can thiệp trình duyệt để chuyển hướng người dùng sang trang web khác.",
        "SAI: IP Spoofing là hành vi giả mạo địa chỉ IP nguồn trong gói tin để vượt qua bộ lọc mạng.",
        "ĐÚNG: Đây là định nghĩa chuẩn xác của tấn công nghe lén (Sniffing/Eavesdropping) trong tài liệu.",
        "SAI: Sâu máy tính là loại mã độc có khả năng tự lây lan qua mạng, không phải hành vi lắng nghe gói tin."
      ]
    },
    {
      "id": "c2_q14",
      "level": "easy",
      "tag": "Lý thuyết",
      "question": "Dạng tấn công chiếm quyền nào xảy ra khi người dùng tin rằng mình đang có một kết nối an toàn trực tiếp, nhưng thực chất kẻ tấn công đang đứng giữa để chuyển tiếp thông tin?",
      "options": [
        "Tấn công phát lại (Replay Attack)",
        "Tấn công người đứng giữa (Man-in-the-Middle)",
        "Tấn công chiếm quyền trình duyệt (Browser Hijacking)",
        "Tấn công giả mạo tên miền (Pharming)"
      ],
      "correct": 1,
      "explanation": "Trong tấn công Man-in-the-Middle (MITM), kẻ tấn công xen vào giữa hai bên giao tiếp để nghe lén hoặc chỉnh sửa dữ liệu trong khi nạn nhân không hay biết.",
      "optionExplanations": [
        "SAI: Replay Attack tái sử dụng lại dữ liệu của các phiên liên lạc trước đó.",
        "ĐÚNG: Man-in-the-Middle khai thác niềm tin của người dùng về kết nối an toàn khi kẻ tấn công bí mật chuyển tiếp lưu lượng.",
        "SAI: Browser Hijacking chỉ việc chuyển hướng trình duyệt của nạn nhân sang website ngoài ý muốn.",
        "SAI: Pharming tấn công vào hệ thống phân giải tên miền DNS để dẫn người dùng tới máy chủ giả."
      ]
    },
    {
      "id": "c2_q15",
      "level": "easy",
      "tag": "Lý thuyết",
      "question": "Tấn công kỹ thuật xã hội (Social Engineering) có đặc trưng cơ bản nhất là gì?",
      "options": [
        "Chỉ khai thác các lỗ hổng tràn bộ đệm nằm trong nhân hệ điều hành",
        "Sử dụng siêu máy tính để giải mã các khóa mật mã bất đối xứng",
        "Chỉ diễn ra thông qua việc cài đặt thiết bị phần cứng vào tủ mạng doanh nghiệp",
        "Là dạng tấn công phi kỹ thuật, lợi dụng điểm yếu tâm lý như cả tin, tò mò và lòng tham"
      ],
      "correct": 3,
      "explanation": "Social Engineering là phương thức tấn công phi kỹ thuật nhằm vào mắt xích yếu nhất là con người thông qua tính cả tin, ngây thơ, tò mò và lòng tham.",
      "optionExplanations": [
        "SAI: Khai thác tràn bộ đệm là tấn công thuần kỹ thuật ở tầng hệ điều hành hoặc ứng dụng.",
        "SAI: Giải mã khóa bằng siêu máy tính thuộc nhóm tấn công mật mã học thuần túy.",
        "SAI: Lắp đặt phần cứng là tấn công vật lý, khác với thao túng tâm lý phi kỹ thuật.",
        "ĐÚNG: Social Engineering không dựa vào lỗi phần mềm mà thao túng tâm lý con người để lấy thông tin nhạy cảm."
      ]
    },
    {
      "id": "c2_q16",
      "level": "easy",
      "tag": "Lý thuyết",
      "question": "Theo phân loại trong mục 1.3.4 của tài liệu, nhóm nào dưới đây bao gồm đúng các dạng phần mềm độc hại (Malware)?",
      "options": [
        "Viruses, Worms, Trojan Horses/Backdoor, Rootkits, Adware/Spyware và Zombies",
        "Tor, VPN, Proxy Chaining, Firewall và Router",
        "Brute-force, Dictionary, Hybrid, Spoofing và Phishing",
        "Nmap, Wireshark, Ettercap, Hydra và Medusa"
      ],
      "correct": 0,
      "explanation": "Tài liệu liệt kê 6 nhóm phần mềm độc hại cơ bản gồm: Virus, Sâu (Worms), Trojan/Backdoor, Rootkits, Adware/Spyware và Zombies.",
      "optionExplanations": [
        "ĐÚNG: Đây là đầy đủ 6 dạng phần mềm độc hại được hệ thống hóa trong mục 1.3.4.",
        "SAI: Đây là các công nghệ ẩn danh và thiết bị bảo vệ/định tuyến mạng.",
        "SAI: Đây là tên các kỹ thuật và phương pháp tấn công, không phải 6 dạng mã độc.",
        "SAI: Đây là các công cụ quét cổng, bắt gói tin và kiểm tra mật khẩu, không phải phân loại phần mềm độc hại."
      ]
    },
    {
      "id": "c2_q17",
      "level": "easy",
      "tag": "Quy trình tấn công",
      "question": "Trình tự ĐÚNG của 5 giai đoạn tấn công một hệ thống thông tin là gì?",
      "options": [
        "Truy cập hệ thống → Trinh sát → Dò quét hệ thống → Duy trì truy cập → Xóa dấu vết",
        "Dò quét hệ thống → Trinh sát → Xóa dấu vết → Truy cập hệ thống → Duy trì truy cập",
        "Trinh sát → Truy cập hệ thống → Dò quét hệ thống → Xóa dấu vết → Duy trì truy cập",
        "Trinh sát → Dò quét hệ thống → Truy cập hệ thống → Duy trì truy cập → Xóa dấu vết"
      ],
      "correct": 3,
      "explanation": "Một cuộc tấn công bài bản đi qua 5 bước tuần tự: Trinh sát, Dò quét, Truy cập, Duy trì truy cập và cuối cùng là Xóa dấu vết.",
      "optionExplanations": [
        "SAI: Giai đoạn truy cập chỉ diễn ra sau khi đã trinh sát và dò quét để xác định bề mặt tấn công.",
        "SAI: Không thể dò quét trước khi thu thập thông tin mục tiêu hay xóa dấu vết trước khi xâm nhập.",
        "SAI: Kẻ tấn công phải dò quét tìm điểm yếu trước khi truy cập, và xóa dấu vết ở bước cuối cùng.",
        "ĐÚNG: Đây là đúng thứ tự 5 giai đoạn tấn công hệ thống thông tin theo lý thuyết chuẩn."
      ]
    },
    {
      "id": "c2_q18",
      "level": "easy",
      "tag": "Quy trình tấn công",
      "question": "Trong giai đoạn Trinh sát (Reconnaissance), hoạt động thu thập thông tin về mục tiêu mà KHÔNG cần tiếp xúc trực tiếp với hệ thống hay nhân sự của mục tiêu gọi là gì?",
      "options": [
        "Trinh sát chủ động",
        "Trinh sát thụ động",
        "Dò quét lỗ hổng",
        "Điểm danh mạng"
      ],
      "correct": 1,
      "explanation": "Trinh sát thụ động thu thập dữ liệu công khai mà không tạo tương tác trực tiếp với hệ thống mục tiêu, giúp giảm thiểu nguy cơ bị phát hiện.",
      "optionExplanations": [
        "SAI: Trinh sát chủ động có sự tương tác trực tiếp với mục tiêu (ví dụ gọi điện thoại khai thác thông tin).",
        "ĐÚNG: Trinh sát thụ động chỉ thu thập thông tin gián tiếp mà không tiếp xúc với mục tiêu.",
        "SAI: Dò quét lỗ hổng thuộc giai đoạn 2 (Dò quét hệ thống) và luôn gửi gói tin tương tác trực tiếp.",
        "SAI: Điểm danh mạng (Enumeration) là bước kết nối chủ động để liệt kê tài nguyên chi tiết của mạng."
      ]
    },
    {
      "id": "c2_q19",
      "level": "easy",
      "tag": "Quy trình tấn công",
      "question": "Mục đích chính của giai đoạn Xóa dấu vết (Covering Tracks) trong quy trình tấn công mạng là gì?",
      "options": [
        "Xóa bản ghi log và ẩn giấu mã độc nhằm che giấu hành vi xâm nhập để không bị phát hiện",
        "Nâng quyền từ tài khoản thông thường lên tài khoản quản trị hệ thống",
        "Thu thập danh sách tên máy tính, địa chỉ IP và các cổng dịch vụ đang mở",
        "Tạo ra các email lừa đảo gửi đến danh sách nhân viên công ty mục tiêu"
      ],
      "correct": 0,
      "explanation": "Ở giai đoạn cuối, kẻ tấn công xóa nhật ký (log) hệ thống/ứng dụng và che giấu công cụ duy trì truy cập để tránh bị quản trị viên phát hiện.",
      "optionExplanations": [
        "ĐÚNG: Xóa dấu vết nhằm tiêu hủy bằng chứng log và ẩn mã độc để kéo dài quyền kiểm soát bí mật.",
        "SAI: Nâng quyền quản trị thuộc giai đoạn 3 (Truy cập và nâng quyền hệ thống).",
        "SAI: Thu thập tên máy, IP và cổng dịch vụ là mục tiêu của giai đoạn 2 (Dò quét hệ thống).",
        "SAI: Gửi email lừa đảo là kỹ thuật Phishing/Social Engineering phục vụ giai đoạn xâm nhập ban đầu."
      ]
    },
    {
      "id": "c2_q20",
      "level": "easy",
      "tag": "Thực tiễn",
      "question": "Sự cố bảo mật nghiêm trọng ngày 09/9/2014 được nhắc trong tài liệu liên quan đến diễn đàn bitcointalk.org đã công khai thông tin gì?",
      "options": [
        "Mã nguồn nhân hệ điều hành Linux phiên bản thương mại",
        "Danh sách toàn bộ địa chỉ IP của các máy chủ ngân hàng châu Âu",
        "Gần 4,93 triệu tài khoản thư điện tử Gmail bị đánh cắp, trong đó có nhiều tài khoản người Việt",
        "Cơ sở dữ liệu các lỗ hổng chưa được vá của thiết bị định tuyến"
      ],
      "correct": 2,
      "explanation": "Ngày 09/9/2014, trang bitcointalk.org công khai 4.929.090 tài khoản Gmail bị lộ, minh chứng quy mô ảnh hưởng toàn cầu của tấn công đánh cắp thông tin đăng nhập.",
      "optionExplanations": [
        "SAI: Linux là hệ điều hành mã nguồn mở công khai, không liên quan đến sự cố rò rỉ trên bitcointalk.org.",
        "SAI: Sự cố này không phải là vụ lộ địa chỉ IP của hệ thống ngân hàng châu Âu.",
        "ĐÚNG: Tài liệu ghi nhận chính xác 4.929.090 tài khoản Gmail bị công khai, ảnh hưởng tới nhiều người dùng Việt Nam.",
        "SAI: Nội dung rò rỉ không phải danh sách lỗ hổng thiết bị mạng."
      ]
    },
    {
      "id": "c2_q21",
      "level": "medium",
      "tag": "Lý thuyết",
      "question": "Dựa vào số liệu thống kê lỗ hổng bảo mật theo hệ điều hành được trình bày trong tài liệu, nhận xét nào sau đây là chính xác?",
      "options": [
        "Windows 10 là nền tảng ghi nhận số lượng lỗ hổng bảo mật lớn nhất, vượt xa Android và Linux kernel",
        "Android, Linux kernel và Mac OSX đều có số lượng lỗ hổng ghi nhận cao hơn Windows 10 trong cùng thống kê",
        "Hệ điều hành mã nguồn mở như Linux kernel hoàn toàn không tồn tại lỗ hổng bảo mật nào",
        "Chỉ các hệ điều hành máy tính cá nhân mới có lỗ hổng, còn thiết bị di động hoàn toàn an toàn"
      ],
      "correct": 1,
      "explanation": "Số liệu bài giảng ghi nhận: Android (2563), Linux kernel (2357), Mac OSX (2212) và Windows 10 (1111) lỗ hổng, cho thấy mọi nền tảng lớn đều có rủi ro.",
      "optionExplanations": [
        "SAI: Số liệu cho thấy Windows 10 có ít lỗ hổng nhất trong 4 nền tảng được so sánh.",
        "ĐÚNG: Theo bảng thống kê trong bài, Windows 10 có 1111 lỗ hổng, thấp hơn Android (2563), Linux kernel (2357) và Mac OSX (2212).",
        "SAI: Linux kernel ghi nhận tới 2357 lỗ hổng, chứng tỏ mã nguồn mở vẫn tồn tại nhiều điểm yếu cần vá.",
        "SAI: Android là hệ điều hành di động nhưng lại dẫn đầu thống kê với 2563 lỗ hổng."
      ]
    },
    {
      "id": "c2_q22",
      "level": "medium",
      "tag": "Kinh tế - Xã hội",
      "question": "Khi đánh giá mục tiêu bảo vệ 'Dịch vụ sẵn sàng' của doanh nghiệp, tài liệu nhấn mạnh hai loại chi phí kinh tế trực tiếp nào phát sinh nếu hệ thống bị gián đoạn?",
      "options": [
        "Chi phí đào tạo nhân sự mới và chi phí quảng cáo truyền thông đại chúng",
        "Chi phí mua tên miền dự phòng và chi phí nâng cấp giao diện đồ họa",
        "Chi phí thuê văn phòng làm việc và chi phí khấu hao thiết bị nội thất",
        "Chi phí cơ hội và chi phí cho thời gian dịch vụ không hoạt động"
      ],
      "correct": 3,
      "explanation": "Khi dịch vụ bị gián đoạn (như do DDoS), doanh nghiệp mất doanh thu hiện tại (thời gian ngừng hoạt động) và mất khách hàng/hợp đồng tương lai (chi phí cơ hội).",
      "optionExplanations": [
        "SAI: Đây là các chi phí vận hành và tiếp thị thông thường, không phải hai thành phần dưới mục Dịch vụ sẵn sàng.",
        "SAI: Chi phí mua tên miền hay sửa giao diện rất nhỏ và không phản ánh thiệt hại kinh tế của gián đoạn dịch vụ.",
        "SAI: Khấu hao nội thất và thuê văn phòng là chi phí cố định, không trực tiếp đo lường tổn thất ngừng dịch vụ CNTT.",
        "ĐÚNG: Tài liệu chỉ rõ bảo vệ dịch vụ sẵn sàng gắn liền với chi phí cơ hội và chi phí cho thời gian dịch vụ không hoạt động."
      ]
    },
    {
      "id": "c2_q23",
      "level": "medium",
      "tag": "Lý thuyết",
      "question": "Điểm khác biệt cốt lõi nhất giữa Hacker mũ trắng (Hồ sơ số 5) và Hacker mũ xám (Hồ sơ số 3) theo tài liệu là gì?",
      "options": [
        "Hacker mũ trắng làm việc hợp pháp cho tổ chức/khách hàng, còn Hacker mũ xám xâm nhập trái phép không được ủy quyền",
        "Hacker mũ xám luôn đánh cắp dữ liệu bán ra chợ đen, còn Hacker mũ trắng thì không",
        "Hacker mũ trắng chỉ sử dụng công cụ miễn phí, còn Hacker mũ xám sử dụng công cụ thương mại",
        "Hacker mũ trắng chỉ tấn công ứng dụng web, còn Hacker mũ xám chỉ tấn công thiết bị phần cứng"
      ],
      "correct": 0,
      "explanation": "Cả hai đều không nhằm mục đích phá hoại, nhưng tính hợp pháp và sự ủy quyền của chủ sở hữu hệ thống là ranh giới phân biệt rõ nhất.",
      "optionExplanations": [
        "ĐÚNG: Hacker mũ trắng kiểm thử dưới sự cho phép của công ty/khách hàng, còn hacker mũ xám tự ý xâm nhập trái phép.",
        "SAI: Đánh cắp dữ liệu bán ra chợ đen là đặc trưng của tội phạm mạng/hacker mũ đen, không phải hacker mũ xám.",
        "SAI: Sự khác biệt không nằm ở loại công cụ miễn phí hay thương mại mà ở tính pháp lý và động cơ.",
        "SAI: Không có sự phân chia phạm vi kỹ thuật theo web hay phần cứng giữa hai nhóm này."
      ]
    },
    {
      "id": "c2_q24",
      "level": "medium",
      "tag": "Lý thuyết",
      "question": "Trong các ví dụ về nguy cơ mất an toàn thông tin, vì sao công nghệ ảo hóa, điện toán đám mây và thiết bị lưu trữ cá nhân (USB, điện thoại) lại được liệt kê là nguồn rủi ro đáng chú ý?",
      "options": [
        "Vì chúng luôn làm chậm tốc độ xử lý của tường lửa doanh nghiệp",
        "Vì chúng thay thế hoàn toàn hệ thống mật khẩu đăng nhập truyền thống",
        "Vì công nghệ mới có thể chứa lỗ hổng chưa được kiểm soát, còn USB/điện thoại làm tăng nguy cơ sao chép rò rỉ dữ liệu dễ dàng",
        "Vì chúng chỉ được sử dụng bởi các tổ chức tội phạm trên chợ đen"
      ],
      "correct": 2,
      "explanation": "Môi trường đám mây/ảo hóa mở rộng bề mặt lỗ hổng công nghệ mới, trong khi USB và điện thoại giúp kẻ gian hoặc nội bộ sao chép dữ liệu nhạy cảm rất nhanh.",
      "optionExplanations": [
        "SAI: Bản chất rủi ro không phải là vấn đề làm chậm hiệu năng tường lửa.",
        "SAI: Ảo hóa hay USB không thay thế cơ chế xác thực mật khẩu.",
        "ĐÚNG: Tài liệu nêu rõ rủi ro từ lỗ hổng trong công nghệ mới (ảo hóa, cloud) và việc dễ dàng sao chép dữ liệu qua USB, điện thoại.",
        "SAI: Đây là các công cụ công nghệ hợp pháp phổ biến trong doanh nghiệp nhưng tiềm ẩn rủi ro quản trị."
      ]
    },
    {
      "id": "c2_q25",
      "level": "medium",
      "tag": "Công cụ & Kỹ thuật",
      "question": "So sánh Keylogger phần cứng và Keylogger phần mềm, nhận định nào sau đây phản ánh đúng đặc điểm được nêu trong tài liệu?",
      "options": [
        "Keylogger phần cứng đòi hỏi kẻ tấn công phải có quyền truy cập vật lý vào máy nạn nhân, còn cả hai loại đều có thể lưu trữ hoặc truyền dữ liệu đi",
        "Keylogger phần mềm chỉ ghi lại phím bấm khi máy tính ngắt kết nối khỏi mạng Internet",
        "Keylogger phần cứng có thể tự lây lan qua email đính kèm mà không cần chạm vào máy tính",
        "Keylogger phần mềm không có khả năng lưu trữ dữ liệu mà chỉ hiển thị trực tiếp lên màn hình nạn nhân"
      ],
      "correct": 0,
      "explanation": "Keylogger phần cứng phải gắn trực tiếp vào đường kết nối bàn phím/máy tính nên cần tiếp cận vật lý; Keylogger phần mềm dễ phát tán từ xa và có thể lưu hoặc gửi log đi.",
      "optionExplanations": [
        "ĐÚNG: Tài liệu nhấn mạnh phần cứng yêu cầu truy cập vật lý, còn Keylogger có thể lưu trữ cục bộ hoặc truyền dữ liệu ra ngoài.",
        "SAI: Keylogger phần mềm hoạt động cả khi trực tuyến lẫn ngoại tuyến, và tận dụng Internet để gửi dữ liệu đánh cắp.",
        "SAI: Thiết bị phần cứng không thể tự lây lan qua email; đó là đặc trưng của phần mềm độc hại.",
        "SAI: Keylogger hoạt động bí mật, lưu trữ và truyền dữ liệu về cho kẻ tấn công chứ không hiển thị cho nạn nhân."
      ]
    },
    {
      "id": "c2_q26",
      "level": "medium",
      "tag": "Thực tiễn",
      "question": "Vì sao bài giảng cảnh báo sinh viên và người dùng cần hết sức thận trọng khi đăng nhập tài khoản trên máy tính công cộng hoặc Wi-Fi công cộng?",
      "options": [
        "Vì Wi-Fi công cộng tự động cài đặt phần cứng Keylogger vào điện thoại người dùng",
        "Vì các mạng công cộng thường tự động xóa toàn bộ Cookies của người dùng ngay khi mở trang web",
        "Vì trình duyệt trên máy tính công cộng luôn chặn không cho phép sử dụng giao thức mã hóa",
        "Vì máy tính công cộng có thể cài sẵn Keylogger, còn Wi-Fi công cộng dễ bị kẻ xấu nghe lén gói tin hoặc tấn công MITM"
      ],
      "correct": 3,
      "explanation": "Máy tính công cộng tiềm ẩn nguy cơ bị gắn Keylogger phần cứng/phần mềm, còn Wi-Fi công cộng thiếu mã hóa đầu cuối dễ bị Sniffing hoặc MITM.",
      "optionExplanations": [
        "SAI: Kết nối Wi-Fi không thể tự gắn thiết bị phần cứng vào điện thoại người dùng.",
        "SAI: Việc xóa Cookies sau phiên làm việc thực chất giúp giảm rủi ro lộ phiên, không phải là mối nguy hại chính.",
        "SAI: Trình duyệt vẫn hỗ trợ HTTPS nhưng kẻ tấn công có thể dùng các kỹ thuật giả mạo hoặc nghe lén trên kênh không mã hóa.",
        "ĐÚNG: Môi trường công cộng tạo điều kiện thuận lợi cho cả hành vi ghi phím (Keylogger) và nghe lén đường truyền (Sniffing/MITM)."
      ]
    },
    {
      "id": "c2_q27",
      "level": "medium",
      "tag": "Công cụ & Kỹ thuật",
      "question": "Trong các kỹ thuật phá mật khẩu, đâu là điểm khác biệt giữa Tấn công từ điển (Dictionary Attack) truyền thống và Tấn công lai (Hybrid Attack)?",
      "options": [
        "Dictionary Attack dùng đĩa khởi động vật lý, còn Hybrid Attack dùng máy chủ DNS giả mạo",
        "Hybrid Attack mở rộng từ điển có sẵn bằng cách thêm ký tự hoặc đảo trật tự các từ để nâng cao tỷ lệ đoán trúng",
        "Dictionary Attack thử mọi tổ hợp ký tự ngẫu nhiên, còn Hybrid Attack chỉ thử đúng một từ duy nhất",
        "Hybrid Attack chỉ áp dụng cho mật khẩu chứa toàn chữ số, còn Dictionary Attack chỉ áp dụng cho ký tự đặc biệt"
      ],
      "correct": 1,
      "explanation": "Người dùng thường đặt mật khẩu dựa trên từ quen thuộc kèm số hoặc biến thể (như 'vietnam2024'), nên Hybrid Attack bổ sung/đảo từ trong từ điển để tăng hiệu quả.",
      "optionExplanations": [
        "SAI: Cả hai đều là kỹ thuật dò mật khẩu dựa trên tập từ vựng, không liên quan đến đĩa khởi động hay DNS.",
        "ĐÚNG: Tài liệu nêu rõ Hybrid Attack thêm hoặc đảo các từ có sẵn trong tệp từ điển để dò các mật khẩu biến thể.",
        "SAI: Thử mọi tổ hợp ký tự ngẫu nhiên là mô tả của tấn công vét cạn (Brute-force).",
        "SAI: Cả hai kỹ thuật đều không bị giới hạn cứng vào chỉ chữ số hay chỉ ký tự đặc biệt."
      ]
    },
    {
      "id": "c2_q28",
      "level": "medium",
      "tag": "Công cụ & Kỹ thuật",
      "question": "Vì sao kỹ thuật tấn công mật khẩu kiểu 'Kết hợp' (tạo sẵn bảng băm - Rainbow Table) đạt tốc độ phá mật khẩu chỉ trong vài phút?",
      "options": [
        "Vì kỹ thuật này tắt hoàn toàn chức năng hàm băm trên máy chủ xác thực của nạn nhân",
        "Vì kỹ thuật này tự động gửi yêu cầu đặt lại mật khẩu về email của kẻ tấn công",
        "Vì mọi tổ hợp ký tự đã được băm sẵn từ trước, lúc tấn công chỉ cần tra cứu và so sánh chuỗi băm",
        "Vì mật khẩu hiện đại chỉ sử dụng duy nhất 4 ký tự số nên rất dễ ghi nhớ"
      ],
      "correct": 2,
      "explanation": "Việc tính toán hàm băm tốn nhiều tài nguyên CPU; khi các bản băm đã được tính trước và lưu sẵn, quá trình tấn công chỉ còn là thao tác so khớp nhanh.",
      "optionExplanations": [
        "SAI: Kẻ tấn công không thể tắt hàm băm của máy chủ; kỹ thuật này thường dùng khi đã có tệp mã băm mật khẩu.",
        "SAI: Gửi yêu cầu đặt lại mật khẩu thuộc nhóm tấn công tài khoản hoặc kỹ thuật xã hội, không phải bảng băm.",
        "ĐÚNG: Chuyển chi phí tính toán sang giai đoạn chuẩn bị trước giúp quá trình so sánh chuỗi băm diễn ra trong vài phút.",
        "SAI: Bảng băm tính sẵn không phụ thuộc vào việc mật khẩu chỉ có 4 chữ số."
      ]
    },
    {
      "id": "c2_q29",
      "level": "medium",
      "tag": "Phòng thủ",
      "question": "Trong các biện pháp phòng chống tấn công mật khẩu được nêu trong tài liệu, tại sao mật khẩu cần được lưu trữ dưới dạng mã hóa bằng hàm băm thay vì văn bản thuần (plaintext)?",
      "options": [
        "Để ngăn chặn hoàn toàn mọi cuộc tấn công từ chối dịch vụ DDoS vào máy chủ",
        "Để giúp người quản trị dễ dàng gửi lại mật khẩu gốc qua email khi người dùng quên",
        "Để giảm dung lượng đường truyền khi người dùng tải ảnh và video trên trang web",
        "Để ngay cả khi cơ sở dữ liệu bị rò rỉ, kẻ tấn công không thể đọc trực tiếp mật khẩu gốc của người dùng"
      ],
      "correct": 3,
      "explanation": "Lưu mật khẩu dưới dạng giá trị băm một chiều buộc kẻ tấn công phải tốn nguồn lực lớn để dò ngược ngay cả khi chiếm được cơ sở dữ liệu.",
      "optionExplanations": [
        "SAI: Tấn công DDoS làm cạn kiệt tài nguyên mạng/máy chủ, không bị ngăn chặn bởi cách lưu trữ mật khẩu.",
        "SAI: Hàm băm có tính một chiều nên quản trị viên không thể khôi phục mật khẩu gốc để gửi lại cho người dùng.",
        "SAI: Việc băm mật khẩu không liên quan đến dung lượng tải ảnh hay video của trang web.",
        "ĐÚNG: Lưu bằng hàm băm bảo vệ mật khẩu gốc khi dữ liệu bị lộ, buộc kẻ xấu không thể sử dụng ngay lập tức."
      ]
    },
    {
      "id": "c2_q30",
      "level": "medium",
      "tag": "Công cụ & Kỹ thuật",
      "question": "Bản chất của tấn công giả mạo địa chỉ IP (IP Spoofing) là kẻ tấn công thực hiện hành vi gì nhằm vượt qua tường lửa (Firewall) hoặc bộ định tuyến (Router)?",
      "options": [
        "Thay đổi địa chỉ IP nguồn trong gói tin thành một địa chỉ được hệ thống tin cậy hoặc địa chỉ nội bộ",
        "Thay đổi địa chỉ IP đích thành địa chỉ quảng bá để tắt nguồn thiết bị tường lửa",
        "Xóa bỏ hoàn toàn phần dữ liệu (Payload) của gói tin trước khi gửi qua mạng Internet",
        "Ngắt dây cáp mạng nối từ router ra ngoài để tường lửa không nhận được dữ liệu"
      ],
      "correct": 0,
      "explanation": "Trong sơ đồ IP Spoofing của bài giảng, kẻ tấn công đổi IP nguồn từ địa chỉ thật bên ngoài sang một địa chỉ nội bộ tin cậy để đánh lừa tường lửa cho gói tin đi qua.",
      "optionExplanations": [
        "ĐÚNG: Kẻ tấn công giả mạo trường Source IP thành địa chỉ tin cậy/nội bộ để lừa tường lửa xem đó là lưu lượng hợp lệ.",
        "SAI: Đổi IP đích thành địa chỉ quảng bá không phải cơ chế giả mạo danh tính nguồn để vượt tường lửa.",
        "SAI: Phần Payload vẫn chứa dữ liệu mà kẻ tấn công muốn đưa vào mạng mục tiêu.",
        "SAI: Ngắt kết nối vật lý sẽ chấm dứt truyền thông chứ không phải tấn công giả mạo địa chỉ."
      ]
    },
    {
      "id": "c2_q31",
      "level": "medium",
      "tag": "Phòng thủ",
      "question": "Nguyên tắc lọc gói tin cơ bản trên tường lửa hoặc router để phòng chống tấn công giả mạo địa chỉ (IP Spoofing) từ bên ngoài vào mạng LAN là gì?",
      "options": [
        "Chặn toàn bộ các gói tin sử dụng giao thức TCP xuất phát từ bên trong mạng LAN đi ra Internet",
        "Chặn mọi gói tin đi từ mạng ngoài vào mạng LAN nhưng lại mang địa chỉ nguồn (Source IP) thuộc dải nội bộ của chính mạng LAN đó",
        "Cho phép tất cả gói tin có địa chỉ đích thuộc mạng công cộng đi thẳng vào máy chủ nội bộ",
        "Chỉ cho phép các gói tin không chứa địa chỉ IP nguồn được phép đi qua giao diện ngoài của tường lửa"
      ],
      "correct": 1,
      "explanation": "Một gói tin hợp lệ từ bên ngoài Internet không thể mang địa chỉ nguồn thuộc dải nội bộ của mạng LAN đích; nếu có, chắc chắn đó là gói tin giả mạo và phải bị chặn.",
      "optionExplanations": [
        "SAI: Chặn lưu lượng TCP từ trong ra ngoài sẽ làm gián đoạn hoàn toàn nhu cầu truy cập Internet hợp pháp.",
        "ĐÚNG: Đây chính xác là nguyên tắc lọc chống giả mạo (Ingress Filtering) được trình bày trong tài liệu.",
        "SAI: Quy tắc này không kiểm tra tính hợp lệ của địa chỉ nguồn và gây mất an toàn nghiêm trọng.",
        "SAI: Mọi gói tin IP hợp lệ đều phải có địa chỉ nguồn; gói tin thiếu trường hợp lệ sẽ không thể định tuyến bình thường."
      ]
    },
    {
      "id": "c2_q32",
      "level": "medium",
      "tag": "Phòng thủ",
      "question": "Để ngăn chặn hiệu quả tấn công nghe lén (Sniffing/Eavesdropping), tài liệu đề xuất kết hợp đồng bộ ba nhóm biện pháp nào?",
      "options": [
        "Tăng dung lượng ổ cứng, cập nhật trình duyệt và xóa Cookies mỗi ngày",
        "Tắt toàn bộ kết nối mạng nội bộ, chỉ dùng USB và in tài liệu ra giấy",
        "Bảo vệ thiết bị mạng ở mức vật lý, áp dụng cơ chế xác thực mạnh và mã hóa thông tin trên đường truyền",
        "Chặn toàn bộ thư rác, đổi tên miền website và ẩn địa chỉ bằng mạng Tor"
      ],
      "correct": 2,
      "explanation": "Chống nghe lén cần phòng thủ theo chiều sâu: bảo vệ vật lý hạ tầng truyền dẫn, xác thực người dùng đủ mạnh và mã hóa dữ liệu để kẻ nghe lén không đọc được nội dung.",
      "optionExplanations": [
        "SAI: Tăng dung lượng ổ cứng hay xóa Cookies không ngăn được kẻ xấu bắt gói tin trên đường truyền mạng.",
        "SAI: Ngắt hoàn toàn mạng nội bộ không khả thi đối với hoạt động vận hành của hệ thống thông tin hiện đại.",
        "ĐÚNG: Đây đúng là 3 trụ cột phòng chống tấn công nghe lén được nêu trực tiếp trong bài giảng.",
        "SAI: Chặn spam hay dùng Tor không giải quyết tận gốc nguy cơ nghe lén nội bộ trên switch, router hay Wi-Fi."
      ]
    },
    {
      "id": "c2_q33",
      "level": "medium",
      "tag": "Lý thuyết",
      "question": "Trong các kỹ thuật Chiếm quyền (Hijacking), sự khác nhau cơ bản giữa Session Hijacking và Replay Attack là gì?",
      "options": [
        "Session Hijacking chiếm đoạt và tiếp quản phiên đang hoạt động (đồng thời ngắt kết nối ban đầu), còn Replay Attack tái sử dụng lại dữ liệu liên lạc đã thu thập trước đó",
        "Session Hijacking chỉ thực hiện bằng phần cứng, còn Replay Attack chỉ xảy ra khi người dùng gõ sai mật khẩu",
        "Session Hijacking chuyển hướng trình duyệt sang trang quảng cáo, còn Replay Attack xóa toàn bộ nhật ký máy chủ",
        "Session Hijacking chỉ tấn công vào DNS, còn Replay Attack chỉ tấn công vào tệp Cookies văn bản"
      ],
      "correct": 0,
      "explanation": "Session Hijacking tiếp quản phiên giao tiếp hiện tại của nạn nhân, trong khi Replay Attack gửi lại các gói tin/thông điệp hợp lệ từ những phiên trước để giả mạo hành động.",
      "optionExplanations": [
        "ĐÚNG: Mô tả chính xác bản chất của Session Hijacking (tiếp quản phiên) và Replay Attack (phát lại thông điệp cũ).",
        "SAI: Cả hai đều có thể thực hiện ở tầng phần mềm/mạng và không phụ thuộc việc người dùng gõ sai mật khẩu.",
        "SAI: Chuyển hướng trình duyệt là Browser Hijacking, còn xóa nhật ký là Covering Tracks.",
        "SAI: Tấn công DNS là đặc trưng của Pharming, không phải bản chất của Session Hijacking."
      ]
    },
    {
      "id": "c2_q34",
      "level": "medium",
      "tag": "Phòng thủ",
      "question": "Theo tài liệu, nguyên lý phòng chống cốt lõi nhất đối với các cuộc tấn công chiếm quyền (Hijacking) là gì?",
      "options": [
        "Yêu cầu người dùng thay đổi địa chỉ MAC của card mạng sau mỗi 10 phút truy cập",
        "Hai bên tham gia truyền thông phải có cơ chế xác thực nhận dạng lẫn nhau và xác thực tính toàn vẹn của thông điệp",
        "Chặn toàn bộ các tệp Cookies và tắt chức năng JavaScript trên mọi trình duyệt web",
        "Chỉ cho phép kết nối mạng vào khung giờ hành chính và ngắt router vào ban đêm"
      ],
      "correct": 1,
      "explanation": "Khi hai bên xác thực được danh tính của nhau (chống giả mạo/MITM) và kiểm tra tính toàn vẹn thông điệp (chống chèn sửa/phát lại), tấn công chiếm quyền sẽ bị vô hiệu hóa.",
      "optionExplanations": [
        "SAI: Đổi địa chỉ MAC định kỳ không ngăn được tấn công MITM hay chiếm phiên ở tầng ứng dụng.",
        "ĐÚNG: Tài liệu nêu rõ biện pháp chống Hijacking là xác thực lẫn nhau và bảo đảm tính toàn vẹn thông điệp trao đổi.",
        "SAI: Tắt Cookies/JavaScript làm hỏng chức năng web hiện đại nhưng không giải quyết xác thực hai chiều.",
        "SAI: Giới hạn giờ hoạt động không ngăn được tấn công chiếm quyền xảy ra trong giờ làm việc."
      ]
    },
    {
      "id": "c2_q35",
      "level": "medium",
      "tag": "Lý thuyết",
      "question": "Điểm phân biệt rõ rệt nhất giữa tấn công Phishing và tấn công Pharming là gì?",
      "options": [
        "Phishing chỉ xảy ra trên điện thoại di động, còn Pharming chỉ xảy ra trên máy chủ đám mây",
        "Phishing dùng phần mềm mã độc mã hóa ổ cứng, còn Pharming chỉ gửi thư rác quảng cáo",
        "Phishing là tấn công vật lý vào máy chủ, còn Pharming là tấn công vét cạn mật khẩu",
        "Phishing dụ người dùng truy cập website giả mạo (như tên miền na ná .org/.com), còn Pharming can thiệp DNS xấu hoặc giả mạo phân giải tên miền"
      ],
      "correct": 3,
      "explanation": "Phishing dựa vào lừa người dùng bấm vào liên kết/website giả, trong khi Pharming đầu độc hoặc giả mạo hệ thống DNS khiến người dùng gõ đúng địa chỉ vẫn bị dẫn tới trang giả.",
      "optionExplanations": [
        "SAI: Cả Phishing và Pharming đều có thể nhắm vào mọi thiết bị có kết nối Internet và trình duyệt.",
        "SAI: Mã hóa ổ cứng đòi tiền chuộc là đặc trưng của Ransomware, không phải Phishing.",
        "SAI: Cả hai kỹ thuật đều thuộc nhóm tấn công lừa đảo trên môi trường mạng, không phải tấn công vật lý.",
        "ĐÚNG: Phishing lừa qua giao diện/đường dẫn giả, còn Pharming lợi dụng DNS độc hại để chuyển hướng âm thầm."
      ]
    },
    {
      "id": "c2_q36",
      "level": "medium",
      "tag": "Thực tiễn",
      "question": "Một hộp thoại quảng cáo trên web hiển thị dòng chữ: 'Số thẻ tín dụng của bạn đã bị đánh cắp trên Internet chưa? Hãy nhập số thẻ và ngày hết hạn để kiểm tra ngay!'. Đây là ví dụ điển hình cho loại tấn công nào?",
      "options": [
        "Tấn công quét cổng TCP/UDP bằng công cụ Nmap",
        "Tấn công tràn bộ đệm ở tầng nhân hệ điều hành",
        "Tấn công kỹ thuật xã hội (Social Engineering) đánh vào sự lo lắng và thiếu cảnh giác",
        "Tấn công giả mạo địa chỉ IP để vượt qua tường lửa"
      ],
      "correct": 2,
      "explanation": "Đây chính là ví dụ minh họa trực tiếp trong slide bài giảng về Social Engineering: tạo tâm lý hoang mang để nạn nhân tự nguyện cung cấp thông tin thẻ tín dụng.",
      "optionExplanations": [
        "SAI: Quét cổng là hoạt động kỹ thuật thăm dò dịch vụ mạng, không tương tác với tâm lý người dùng.",
        "SAI: Tràn bộ đệm khai thác lỗi quản lý bộ nhớ phần mềm, không yêu cầu nạn nhân tự nhập số thẻ.",
        "ĐÚNG: Lợi dụng nỗi sợ bị mất thẻ để lừa người dùng tự nhập thông tin nhạy cảm là điển hình của Social Engineering.",
        "SAI: IP Spoofing là giả mạo địa chỉ gói tin ở tầng mạng, không phải chiêu trò đánh lừa người dùng."
      ]
    },
    {
      "id": "c2_q37",
      "level": "medium",
      "tag": "Công cụ & Kỹ thuật",
      "question": "Trong các kỹ thuật tạo môi trường ẩn danh, cơ chế hoạt động cơ bản của Proxy Chaining là gì?",
      "options": [
        "Chuyển tiếp kết nối của máy khách lần lượt đi qua một chuỗi nhiều máy chủ Proxy trung gian trước khi tới máy chủ đích",
        "Thiết lập một đường dây cáp quang vật lý riêng biệt nối thẳng từ máy khách đến máy chủ web",
        "Thay thế địa chỉ IP của máy chủ đích bằng địa chỉ MAC của thiết bị định tuyến gia đình",
        "Nén dữ liệu thành tệp văn bản Cookies rồi gửi trực tiếp không cần thông qua máy chủ trung gian"
      ],
      "correct": 0,
      "explanation": "Proxy Chaining định tuyến lưu lượng qua nhiều máy chủ Proxy nối tiếp nhau, khiến việc truy vết ngược nguồn gốc kết nối ban đầu trở nên khó khăn hơn nhiều.",
      "optionExplanations": [
        "ĐÚNG: Sơ đồ bài giảng minh họa kết nối từ Client đi qua nhiều Proxy Server liên tiếp trước khi tới Web Server.",
        "SAI: Proxy Chaining hoạt động ở tầng mạng/ứng dụng trên hạ tầng Internet sẵn có, không dùng cáp vật lý riêng.",
        "SAI: Địa chỉ MAC chỉ có ý nghĩa trong mạng cục bộ (LAN), không dùng để định tuyến thay IP trên Internet.",
        "SAI: Proxy Chaining bắt buộc phải đi qua chuỗi các máy chủ trung gian để che giấu địa chỉ nguồn."
      ]
    },
    {
      "id": "c2_q38",
      "level": "medium",
      "tag": "Công cụ & Kỹ thuật",
      "question": "Sự khác biệt về thứ tự luồng kết nối giữa mô hình 'Tor to VPN' và 'VPN to Tor' trong đảm bảo môi trường ẩn danh là gì?",
      "options": [
        "Trong Tor to VPN không có mã hóa đường hầm, còn trong VPN to Tor không sử dụng mạng Tor",
        "Tor to VPN chỉ dùng để gửi email, còn VPN to Tor chỉ dùng để quét số điện thoại",
        "Tor to VPN đưa lưu lượng đi qua mạng Tor trước rồi mới vào máy chủ VPN; còn VPN to Tor kết nối qua đường hầm VPN trước rồi mới đi vào mạng Tor",
        "Hai mô hình hoàn toàn giống hệt nhau về kiến trúc định tuyến và chỉ khác tên gọi thương mại"
      ],
      "correct": 2,
      "explanation": "Thứ tự xếp chồng công cụ quyết định nút nào nhìn thấy địa chỉ IP thật và nút nào là điểm thoát cuối cùng tới đích (VPN ở cuối trong Tor-to-VPN; Tor ở cuối trong VPN-to-Tor).",
      "optionExplanations": [
        "SAI: Cả hai mô hình đều kết hợp cả công nghệ đường hầm VPN lẫn mạng định tuyến củ hành Tor.",
        "SAI: Cả hai đều là mô hình định tuyến ẩn danh tổng quát, không giới hạn ở email hay quét điện thoại.",
        "ĐÚNG: Sơ đồ trang 56 và 57 thể hiện rõ thứ tự: Tor-to-VPN đi qua các nút Tor rồi tới Endpoint VPN; VPN-to-Tor đi qua đường hầm VPN tới Endpoint B rồi mới vào mạng Tor để tới đích.",
        "SAI: Thứ tự kết hợp tạo ra sự khác biệt đáng kể về bên trung gian nào biết địa chỉ gốc và địa chỉ đích."
      ]
    },
    {
      "id": "c2_q39",
      "level": "medium",
      "tag": "Quy trình tấn công",
      "question": "Trong mô hình 3 giai đoạn (8 bước) ở mục 1.4 'Các bước tấn công mạng', Giai đoạn 1 bao gồm 3 bước nào theo đúng thứ tự?",
      "options": [
        "Gaining Access → Privilege Escalation → Pilfering",
        "Footprinting (In dấu ấn) → Scanning (Quét mạng) → Enumeration (Điểm danh mạng)",
        "Creating Backdoors → Covering Tracks → Footprinting",
        "Scanning (Quét mạng) → Pilfering (Khai thác) → Creating Backdoors (Tạo cổng hậu)"
      ],
      "correct": 1,
      "explanation": "Sơ đồ mục 1.4 chia quy trình thành 3 giai đoạn lớn, trong đó Giai đoạn 1 gồm chuẩn bị và thu thập thông tin: Footprinting → Scanning → Enumeration.",
      "optionExplanations": [
        "SAI: Gaining Access, Privilege Escalation và Pilfering thuộc Giai đoạn 2 của mô hình.",
        "ĐÚNG: Giai đoạn 1 gồm đúng 3 bước theo trình tự: Footprinting → Scanning → Enumeration.",
        "SAI: Creating Backdoors và Covering Tracks thuộc Giai đoạn 3 (hậu khai thác và che giấu).",
        "SAI: Phương án này trộn lẫn các bước từ cả ba giai đoạn khác nhau."
      ]
    },
    {
      "id": "c2_q40",
      "level": "medium",
      "tag": "Quy trình tấn công",
      "question": "Trong mô hình 3 giai đoạn ở mục 1.4, sau khi đã đột nhập được vào hệ thống (Gaining Access), hai bước tiếp theo nằm trong Giai đoạn 2 là gì?",
      "options": [
        "Footprinting và Scanning",
        "Enumeration và Covering Tracks",
        "Scanning và Creating Backdoors",
        "Privilege Escalation (Nâng quyền hệ thống) và Pilfering (Khai thác hệ thống)"
      ],
      "correct": 3,
      "explanation": "Theo sơ đồ mục 1.4, Giai đoạn 2 đi theo mũi tên từ Gaining Access lên Privilege Escalation (nâng quyền) rồi lên Pilfering (khai thác dữ liệu/tài nguyên hệ thống).",
      "optionExplanations": [
        "SAI: Footprinting và Scanning là các bước trinh sát, dò quét ban đầu ở Giai đoạn 1.",
        "SAI: Enumeration thuộc Giai đoạn 1, còn Covering Tracks thuộc Giai đoạn 3.",
        "SAI: Scanning thuộc Giai đoạn 1, còn Creating Backdoors nằm ở Giai đoạn 3.",
        "ĐÚNG: Sau khi đột nhập thành công, kẻ tấn công tiến hành nâng quyền (Privilege Escalation) và khai thác sâu hệ thống (Pilfering)."
      ]
    },
    {
      "id": "c2_q41",
      "level": "medium",
      "tag": "Quy trình tấn công",
      "question": "Trong giai đoạn 4 (Duy trì truy cập), kẻ tấn công thường sử dụng các công cụ nào và có thể tận dụng hệ thống đã chiếm quyền vào mục đích mở rộng nào?",
      "options": [
        "Sử dụng Nmap và Wireshark; đồng thời gửi báo cáo lỗ hổng công khai cho ban giám đốc",
        "Sử dụng Wardialer và Paros; đồng thời tự động nâng cấp bản vá bảo mật cho hệ điều hành",
        "Sử dụng Backdoor, Rootkit hoặc Trojan; đồng thời biến hệ thống đó thành bàn đạp tấn công các hệ thống khác",
        "Sử dụng Cookies và Spam; đồng thời tắt toàn bộ kết nối mạng của hệ thống mục tiêu"
      ],
      "correct": 2,
      "explanation": "Ở giai đoạn duy trì truy cập, kẻ tấn công cài backdoor, rootkit hoặc Trojan để giữ quyền kiểm soát lâu dài, khai thác dữ liệu và dùng máy nạn nhân làm bàn đạp tấn công hệ thống khác.",
      "optionExplanations": [
        "SAI: Gửi báo cáo cho ban giám đốc là công việc của hacker mũ trắng, không phải mục tiêu duy trì truy cập trái phép.",
        "SAI: Wardialer và Paros là công cụ dò quét ở giai đoạn đầu, không phải cơ chế duy trì truy cập.",
        "ĐÚNG: Tài liệu nêu rõ công cụ duy trì truy cập là backdoor, rootkit, Trojan và hệ thống bị chiếm được dùng làm bàn đạp tấn công tiếp.",
        "SAI: Tắt toàn bộ kết nối mạng sẽ khiến chính kẻ tấn công mất quyền điều khiển từ xa."
      ]
    },
    {
      "id": "c2_q42",
      "level": "medium",
      "tag": "Kinh tế - Xã hội",
      "question": "Xét các số liệu của VNCERT trong 9 tháng đầu năm 2023 (1.428 vụ tấn công mạng, 2.405 website bị xâm nhập, 3,33 tỷ thư rác/ngày), con số 3,33 tỷ thư rác mỗi ngày xuất phát từ máy tính Việt Nam phản ánh vấn đề gì?",
      "options": [
        "Một số lượng lớn máy tính tại Việt Nam đã bị nhiễm mã độc và trở thành máy tính ma (Botnet/Zombies) phát tán thư rác",
        "Các doanh nghiệp Việt Nam đều sử dụng dịch vụ tiếp thị qua email hợp pháp với quy mô lớn nhất thế giới",
        "Tốc độ đường truyền cáp quang quốc tế của Việt Nam quá chậm khiến email bị gửi lặp lại nhiều lần",
        "Hệ thống thư điện tử Gmail tự động chuyển toàn bộ thư rác toàn cầu sang định tuyến qua Việt Nam"
      ],
      "correct": 0,
      "explanation": "Lưu lượng hàng tỷ thư rác mỗi ngày phát đi từ máy tính người dùng trong nước là dấu hiệu điển hình của các mạng máy tính ma (botnet/zombies) bị điều khiển ngầm.",
      "optionExplanations": [
        "ĐÚNG: Máy tính bị nhiễm mã độc gia nhập mạng botnet (zombies) là nguyên nhân hàng đầu phát tán khối lượng thư rác khổng lồ.",
        "SAI: Thư rác (Spam) thống kê bởi VNCERT mang tính phát tán trái phép/gây hại, không phải tiếp thị hợp pháp.",
        "SAI: Tốc độ đường truyền chậm không thể tự tạo ra hàng tỷ thư rác có nội dung lừa đảo hay quảng cáo độc hại.",
        "SAI: Gmail không chuyển hướng thư rác toàn cầu sang các máy tính cá nhân tại Việt Nam."
      ]
    },
    {
      "id": "c2_q43",
      "level": "medium",
      "tag": "Thực tiễn",
      "question": "Trong giai đoạn 3 (Truy cập hệ thống), kẻ tấn công có thể xâm nhập ở những cấp độ kỹ thuật nào của hệ thống thông tin?",
      "options": [
        "Chỉ ở mức vật lý của thiết bị ngoại vi",
        "Ở mức hệ điều hành, mức ứng dụng hoặc mức mạng",
        "Chỉ ở mức trình duyệt web của người dùng cuối",
        "Chỉ ở mức cơ sở dữ liệu quan hệ mà không liên quan đến mạng"
      ],
      "correct": 1,
      "explanation": "Tài liệu chỉ rõ kẻ tấn công có thể khai thác lỗ hổng để chiếm quyền truy cập ở ba cấp độ: mức hệ điều hành, mức ứng dụng hoặc mức mạng.",
      "optionExplanations": [
        "SAI: Tấn công truy cập qua lỗ hổng phần mềm/mạng có thể diễn ra hoàn toàn từ xa mà không cần tiếp cận vật lý.",
        "ĐÚNG: Giai đoạn truy cập có thể khai thác ở mức hệ điều hành, mức ứng dụng hay mức mạng (như bẻ mật khẩu, tràn bộ đệm, cài Trojan).",
        "SAI: Trình duyệt chỉ là một phần rất nhỏ thuộc mức ứng dụng, chưa bao quát hết bề mặt tấn công.",
        "SAI: Cơ sở dữ liệu chỉ là một thành phần; kẻ tấn công hoàn toàn có thể tấn công trực tiếp vào tầng mạng hoặc hệ điều hành."
      ]
    },
    {
      "id": "c2_q44",
      "level": "hard",
      "tag": "Công cụ & Kỹ thuật",
      "question": "Một tường lửa biên bảo vệ mạng nội bộ `10.10.0.0/16` kết nối ra Internet qua giao diện `WAN` và vào mạng trong qua giao diện `LAN`. Để ngăn đồng thời kẻ ngoài giả mạo máy chủ nội bộ (Ingress) và máy nhiễm mã độc bên trong giả mạo IP ra ngoài (Egress), cặp quy tắc lọc nào sau đây là ĐÚNG?",
      "options": [
        "Chặn gói tin vào cổng WAN có Destination IP thuộc 10.10.0.0/16 và chặn gói tin vào cổng LAN có Source IP thuộc 10.10.0.0/16",
        "Chặn gói tin ra cổng WAN có Destination IP ngoài 10.10.0.0/16 và chặn gói tin vào cổng WAN có Source IP ngoài 10.10.0.0/16",
        "Chặn gói tin vào cổng WAN có Source IP thuộc 10.10.0.0/16 và chặn gói tin vào cổng LAN có Source IP ngoài 10.10.0.0/16",
        "Chặn gói tin vào cổng LAN có Destination IP ngoài 10.10.0.0/16 và chặn gói tin ra cổng LAN có Source IP ngoài 10.10.0.0/16"
      ],
      "correct": 2,
      "explanation": "Lọc Ingress chặn gói tin từ WAN mang Source IP nội bộ; lọc Egress chặn gói tin xuất phát từ LAN nhưng mang Source IP ngoài dải nội bộ.",
      "optionExplanations": [
        "SAI: Quy tắc này chặn nhầm lưu lượng hợp lệ đi vào mạng nội bộ và lưu lượng hợp lệ xuất phát từ chính mạng LAN.",
        "SAI: Chặn gói tin có Source IP ngoài mạng nội bộ đi vào WAN sẽ cắt đứt toàn bộ kết nối Internet hợp lệ.",
        "ĐÚNG: Phản ánh chính xác nguyên tắc Ingress Filtering trên WAN và Egress Filtering trên LAN để chống IP Spoofing hai chiều.",
        "SAI: Chặn Destination IP ngoài mạng nội bộ trên LAN sẽ ngăn người dùng nội bộ truy cập ra Internet."
      ]
    },
    {
      "id": "c2_q45",
      "level": "hard",
      "tag": "Kinh tế - Xã hội",
      "question": "Xét 4 nhận định về tổn thất kinh tế và mục tiêu bảo vệ của doanh nghiệp khi xảy ra sự cố an ninh mạng:\n(1) Chi phí cơ hội phản ánh doanh thu và khách hàng tương lai bị mất khi dịch vụ gián đoạn đúng dịp cao điểm.\n(2) Khấu hao phần cứng đã mua từ trước là thành phần chính của chi phí thời gian dịch vụ không hoạt động.\n(3) Tổn thất danh tiếng thường kéo dài hơn chi phí khôi phục kỹ thuật do kéo theo rủi ro mất niềm tin và tuân thủ pháp lý.\n(4) Doanh nghiệp nhỏ không nắm giữ bí mật công nghệ lõi nên ít chịu rủi ro bị chiếm dụng làm máy tính ma (Zombie).\nTổ hợp nhận định ĐÚNG là:",
      "options": [
        "Chỉ có nhận định (1) và (3)",
        "Chỉ có nhận định (1) và (4)",
        "Chỉ có nhận định (2) và (3)",
        "Các nhận định (1), (2) và (3)"
      ],
      "correct": 0,
      "explanation": "Chỉ (1) và (3) đúng; (2) sai vì khấu hao là chi phí cố định/chìm, (4) sai vì doanh nghiệp nhỏ vẫn thường bị chiếm làm botnet do phòng thủ yếu.",
      "optionExplanations": [
        "ĐÚNG: (1) đúng bản chất chi phí cơ hội và (3) đúng tác động dài hạn của tổn thất danh tiếng.",
        "SAI: Nhận định (4) sai vì doanh nghiệp nhỏ vẫn là mục tiêu phổ biến của tấn công đại trà và mạng botnet.",
        "SAI: Nhận định (2) sai vì khấu hao phần cứng đã đầu tư không phải chi phí phát sinh do ngừng dịch vụ.",
        "SAI: Chứa nhận định (2) sai vì khấu hao thiết bị không thuộc chi phí thời gian gián đoạn dịch vụ."
      ]
    },
    {
      "id": "c2_q46",
      "level": "hard",
      "tag": "Công cụ & Kỹ thuật",
      "question": "Một nhóm kiểm thử bảo mật thực hiện tuần tự 4 tác vụ: (I) xác định cổng TCP/UDP đang mở, (II) quét lỗ hổng ứng dụng web trên cổng 443, (III) bắt và phân tích gói tin mạng nội bộ, và (IV) kiểm tra độ mạnh mật khẩu dịch vụ HTTP. Chuỗi công cụ phù hợp nhất theo đúng thứ tự (I) → (II) → (III) → (IV) là:",
      "options": [
        "Nessus → Netcat → Ettercap → Paros",
        "Nmap → Acunetix → Wireshark → Hydra",
        "Havij → Nmap → Medusa → Wireshark",
        "Netcat → Ettercap → WebScarab → Medusa"
      ],
      "correct": 1,
      "explanation": "Nmap là Port Scanner (I), Acunetix là Web Vulnerability Scanner (II), Wireshark là Sniffer (III) và Hydra là Password Cracker (IV).",
      "optionExplanations": [
        "SAI: Nessus và Paros đều là công cụ quét lỗ hổng, còn Netcat là công cụ quét cổng/kết nối nên sai thứ tự vai trò.",
        "ĐÚNG: Khớp chính xác 4 nhóm công cụ theo trình tự: Port Scanner → Web Vulnerability Scanner → Sniffer → Password Cracker.",
        "SAI: Havij là công cụ quét lỗ hổng web và Medusa là công cụ phá mật khẩu, không khớp các bước (I) và (III).",
        "SAI: Ettercap thuộc nhóm Sniffer còn WebScarab thuộc nhóm quét lỗ hổng web nên bị đảo vị trí giữa (II) và (III)."
      ]
    },
    {
      "id": "c2_q47",
      "level": "hard",
      "tag": "Công cụ & Kỹ thuật",
      "question": "So sánh 4 phương pháp bẻ khóa mật khẩu khi kẻ tấn công có tệp mã băm (không dùng salt): Brute-force, Dictionary, Hybrid và Precomputed Hash (Rainbow Table). Nhận định nào sau đây mô tả SAI bản chất kỹ thuật của các phương pháp này?",
      "options": [
        "Precomputed Hash chuyển chi phí tính toán hàm băm sang khâu chuẩn bị trước để rút ngắn thời gian tra cứu khi tấn công",
        "Hybrid mở rộng tệp từ điển bằng cách thêm ký tự hoặc đảo trật tự từ để dò các mật khẩu biến thể theo thói quen người dùng",
        "Brute-force thử toàn bộ không gian tổ hợp ký tự nên thời gian tăng theo hàm mũ khi mở rộng độ dài và tập ký tự mật khẩu",
        "Dictionary luôn tìm ra mọi mật khẩu ngẫu nhiên có độ dài trên 12 ký tự nhanh hơn so với phương pháp tấn công lai Hybrid"
      ],
      "correct": 3,
      "explanation": "Tấn công từ điển (Dictionary) chỉ thử các từ có sẵn trong danh sách nên thất bại trước mật khẩu ngẫu nhiên phức tạp không nằm trong từ điển.",
      "optionExplanations": [
        "SAI: Nhận định này đúng vì bảng băm tính sẵn giúp giai đoạn tấn công chỉ còn là thao tác tra cứu so khớp.",
        "SAI: Nhận định này đúng vì Hybrid kết hợp từ điển với quy tắc thêm/đảo ký tự để bắt các mật khẩu biến thể.",
        "SAI: Nhận định này đúng vì không gian tìm kiếm vét cạn tăng theo lũy thừa của kích thước tập ký tự và độ dài.",
        "ĐÚNG: Đây là nhận định sai cần chọn, vì Dictionary không thể dò ra mật khẩu ngẫu nhiên nằm ngoài tập từ điển."
      ]
    },
    {
      "id": "c2_q48",
      "level": "hard",
      "tag": "Lý thuyết",
      "question": "Đối chiếu 5 hồ sơ tội phạm mạng trong Chương 2 (Internet Scammer, Khủng bố chợ đen, Hacker mũ xám, Hacker mũ đen/Cracker, Hacker mũ trắng), tiêu chí nào phân biệt CHÍNH XÁC nhất giữa Hacker mũ xám (Hồ sơ 3) và Hacker mũ đen (Hồ sơ 4)?",
      "options": [
        "Hacker mũ xám được tổ chức ủy quyền kiểm thử hợp pháp, còn Hacker mũ đen tự ý xâm nhập trái phép hệ thống",
        "Hacker mũ xám không sử dụng công cụ xâm nhập kỹ thuật, còn Hacker mũ đen chuyên gửi email lừa quyên góp tiền",
        "Cả hai đều xâm nhập trái phép, nhưng mũ xám hành động bốc đồng rồi cảnh báo lỗi, còn mũ đen nhằm mục đích gây hại",
        "Hacker mũ xám chủ yếu giao dịch hàng cấm trên chợ đen, còn Hacker mũ đen chuyên khai thác lỗ hổng phần cứng"
      ],
      "correct": 2,
      "explanation": "Điểm chung của mũ xám và mũ đen là đều xâm nhập trái phép không được ủy quyền; điểm khác biệt cốt lõi nằm ở động cơ và ý định gây hại.",
      "optionExplanations": [
        "SAI: Được tổ chức ủy quyền kiểm thử hợp pháp là đặc trưng của Hacker mũ trắng (Hồ sơ 5), không phải mũ xám.",
        "SAI: Gửi email lừa quyên góp không xâm nhập kỹ thuật là đặc trưng của Internet Scammer (Hồ sơ 1).",
        "ĐÚNG: Phản ánh chính xác ranh giới giữa Hồ sơ 3 (xâm nhập trái phép, động cơ bốc đồng, tỏ ra có ích) và Hồ sơ 4 (xâm nhập để gây hại).",
        "SAI: Giao dịch vũ khí, hàng cấm trên chợ đen là đặc trưng của tội phạm khủng bố (Hồ sơ 2)."
      ]
    },
    {
      "id": "c2_q49",
      "level": "hard",
      "tag": "Công cụ & Kỹ thuật",
      "question": "Trong một sự cố trên hệ thống nội bộ: nhân viên A đã đăng nhập hợp lệ vào máy chủ ứng dụng; kẻ tấn công chiếm đoạt mã phiên đang hoạt động, đẩy kết nối của A ra ngoài và tiếp tục gửi lệnh dưới danh nghĩa A mà không cần biết mật khẩu gốc. Kịch bản này tương ứng chính xác với kỹ thuật nào?",
      "options": [
        "Session Hijacking (chiếm quyền phiên đang hoạt động và ngắt kết nối của phiên ban đầu)",
        "Replay Attack (thu thập gói tin từ phiên cũ rồi phát lại nguyên vẹn để lặp lại tác vụ)",
        "Browser Hijacking (can thiệp cấu hình trình duyệt để chuyển hướng sang trang web khác)",
        "Man-in-the-Middle (xen giữa chuyển tiếp song song hai đầu mà không ngắt kết nối nạn nhân)"
      ],
      "correct": 0,
      "explanation": "Session Hijacking chiếm đoạt định danh phiên đang tồn tại, chấm dứt kết nối của người dùng hợp lệ và tiếp quản phiên đó.",
      "optionExplanations": [
        "ĐÚNG: Khớp chính xác cơ chế chiếm phiên đang hoạt động và ngắt kết nối ban đầu của Session Hijacking.",
        "SAI: Replay Attack tái sử dụng thông điệp đã bắt từ trước chứ không tiếp quản và ngắt phiên tương tác trực tiếp.",
        "SAI: Browser Hijacking thay đổi trang chủ/chuyển hướng trình duyệt chứ không chiếm phiên xác thực máy chủ.",
        "SAI: MITM bí mật đứng giữa nghe lén/chỉnh sửa trong khi vẫn duy trì cảm giác kết nối bình thường cho nạn nhân."
      ]
    },
    {
      "id": "c2_q50",
      "level": "hard",
      "tag": "Thực tiễn",
      "question": "Một ngân hàng hướng dẫn khách hàng luôn tự gõ trực tiếp tên miền chính thức trên trình duyệt thay vì bấm vào liên kết trong email. Tuy nhiên, một số khách hàng dùng Wi-Fi công cộng vẫn bị dẫn tới trang giả mạo do tấn công Pharming. Biện pháp nào sau đây KHÔNG giải quyết được nguyên nhân gốc rễ của sự cố này?",
      "options": [
        "Kiểm tra tính hợp lệ của chứng chỉ số HTTPS và cảnh báo định danh máy chủ trên trình duyệt",
        "Nâng cấp bộ lọc thư rác trên máy chủ email để chặn các liên kết có đuôi tên miền giả mạo",
        "Xác thực tính toàn vẹn của dịch vụ phân giải tên miền DNS trước nguy cơ đầu độc bộ nhớ đệm",
        "Sử dụng kênh truyền mã hóa đáng tin cậy thay vì tin tưởng máy chủ DNS cấp phát từ mạng lạ"
      ],
      "correct": 1,
      "explanation": "Pharming tấn công vào khâu phân giải tên miền DNS nên bộ lọc email chống liên kết Phishing không ngăn chặn được nguyên nhân gốc rễ.",
      "optionExplanations": [
        "SAI: Kiểm tra chứng chỉ HTTPS giúp phát hiện máy chủ giả mạo dù DNS đã bị chuyển hướng sai.",
        "ĐÚNG: Lọc email chỉ hữu hiệu với Phishing qua thư điện tử, không xử lý được việc DNS bị đầu độc trong Pharming.",
        "SAI: Bảo vệ và xác thực DNS đánh trực tiếp vào cơ chế tấn công của Pharming.",
        "SAI: Dùng kênh truyền và DNS tin cậy giúp tránh máy chủ DNS độc hại trên mạng Wi-Fi công cộng."
      ]
    },
    {
      "id": "c2_q51",
      "level": "hard",
      "tag": "Công cụ & Kỹ thuật",
      "question": "So sánh hai kiến trúc ẩn danh **Tor-to-VPN** (Máy nguồn → Mạng Tor → Máy chủ VPN → Đích) và **VPN-to-Tor** (Máy nguồn → Máy chủ VPN → Mạng Tor → Đích), nhận định nào sau đây là ĐÚNG về khả năng quan sát của các thực thể trung gian?",
      "options": [
        "Trong Tor-to-VPN, ISP tại mạng nguồn không thể nhận biết máy nguồn đang kết nối vào mạng Tor",
        "Trong VPN-to-Tor, nhà cung cấp VPN không biết IP thật của máy nguồn nhưng thấy rõ máy chủ đích",
        "Trong VPN-to-Tor, máy chủ đích nhìn thấy IP của nhà cung cấp VPN thay vì IP của nút thoát Tor",
        "Trong Tor-to-VPN, nhà cung cấp VPN không thấy IP thật của máy nguồn nhưng thấy lưu lượng ra đích"
      ],
      "correct": 3,
      "explanation": "Ở Tor-to-VPN, lưu lượng đi qua Tor trước nên VPN không biết IP thật máy nguồn, nhưng vì VPN đứng cuối nên nó quan sát được kết nối ra đích.",
      "optionExplanations": [
        "SAI: Trong Tor-to-VPN, kết nối đầu tiên rời máy nguồn đi thẳng vào nút vào Tor nên ISP vẫn thấy việc dùng Tor.",
        "SAI: Trong VPN-to-Tor, VPN đứng đầu nên biết IP thật máy nguồn, nhưng không thấy đích cuối vì lưu lượng đi tiếp vào Tor.",
        "SAI: Trong VPN-to-Tor, mạng Tor đứng sau cùng nên máy chủ đích nhìn thấy địa chỉ IP của nút thoát Tor.",
        "ĐÚNG: Trong Tor-to-VPN, mạng Tor che IP nguồn khỏi VPN, còn điểm cuối VPN là nơi lưu lượng thoát ra tới máy chủ đích."
      ]
    },
    {
      "id": "c2_q52",
      "level": "hard",
      "tag": "Quy trình tấn công",
      "question": "Xét 4 hoạt động thu thập thông tin trong Giai đoạn 1 của mô hình 8 bước tấn công mạng:\n(1) Đọc tin tuyển dụng công khai để suy đoán hệ quản trị cơ sở dữ liệu là trinh sát thụ động (Footprinting).\n(2) Gọi điện giả danh nhân viên hỗ trợ kỹ thuật để hỏi cấu trúc máy chủ là trinh sát chủ động.\n(3) Dùng Nmap gửi gói tin dò cổng TCP/UDP đang lắng nghe trên máy đích là bước Enumeration.\n(4) Kết nối chủ động để liệt kê tên tài khoản, thư mục chia sẻ và tài nguyên chi tiết là bước Enumeration.\nTổ hợp nhận định ĐÚNG là:",
      "options": [
        "Các nhận định (1), (2) và (3)",
        "Các nhận định (2), (3) và (4)",
        "Các nhận định (1), (2) và (4)",
        "Cả bốn nhận định (1), (2), (3), (4)"
      ],
      "correct": 2,
      "explanation": "(1), (2) và (4) đúng; (3) sai vì dùng Nmap dò cổng TCP/UDP đang mở thuộc bước Scanning (Quét mạng), không phải Enumeration.",
      "optionExplanations": [
        "SAI: Nhận định (3) sai vì dò cổng mở bằng Nmap là hoạt động của bước Scanning.",
        "SAI: Chứa nhận định (3) sai và bỏ sót nhận định (1) đúng.",
        "ĐÚNG: Phản ánh chính xác ranh giới giữa Footprinting (thụ động/chủ động), Scanning và Enumeration.",
        "SAI: Chứa nhận định (3) sai vì quét cổng bằng Nmap thuộc bước Scanning chứ không phải Enumeration."
      ]
    },
    {
      "id": "c2_q53",
      "level": "hard",
      "tag": "Thực tiễn",
      "question": "Một máy trạm kế toán chạy nội bộ, tách biệt vật lý khỏi Internet và mạng LAN bên ngoài (air-gapped), nhưng sau kỳ nghỉ lễ phát hiện có thêm một tài khoản quản trị mới cùng nhiều báo cáo tài chính bị sao chép. Dấu vết này khớp nhất với tổ hợp kỹ thuật và nguy cơ nào?",
      "options": [
        "Tấn công mật khẩu qua truy cập vật lý (đĩa khởi động) kết hợp sao chép dữ liệu qua thiết bị cá nhân",
        "Tấn công Pharming đầu độc bộ nhớ đệm DNS cục bộ kết hợp nghe lén gói tin bằng công cụ Wireshark trên mạng",
        "Tấn công dò phá mật khẩu từ xa bằng công cụ Hydra kết hợp ẩn địa chỉ nguồn qua chuỗi máy chủ Proxy Chaining",
        "Tấn công kỹ thuật xã hội qua email lừa đảo kết hợp cài đặt trình chiếm quyền trình duyệt Browser Hijacking"
      ],
      "correct": 0,
      "explanation": "Với máy tính cô lập khỏi mạng, kẻ tấn công phải tiếp cận vật lý (dùng đĩa khởi động thêm tài khoản/đặt lại mật khẩu) và sao chép dữ liệu qua USB/thiết bị cá nhân.",
      "optionExplanations": [
        "ĐÚNG: Phù hợp hoàn toàn với bối cảnh máy tính không nối mạng nhưng bị tạo tài khoản mới và rò rỉ dữ liệu.",
        "SAI: Pharming và nghe lén gói tin mạng không thể diễn ra trên thiết bị tách biệt khỏi mạng.",
        "SAI: Hydra từ xa và Proxy Chaining đều đòi hỏi kết nối mạng tới máy mục tiêu.",
        "SAI: Email lừa đảo và Browser Hijacking không khả thi khi máy trạm không kết nối mạng."
      ]
    },
    {
      "id": "c2_q54",
      "level": "hard",
      "tag": "Công cụ & Kỹ thuật",
      "question": "Khi đánh giá rủi ro đánh cắp thông tin xác thực trên máy tính công cộng và mạng Wi-Fi công cộng, nhận định nào sau đây là SAI?",
      "options": [
        "Keylogger phần cứng đòi hỏi kẻ tấn công tiếp cận vật lý máy tính để gắn trực tiếp lên đường nối bàn phím",
        "Cookies lưu tham số phiên dưới dạng tệp thực thi có khả năng tự nhân bản và phát tán virus sang tệp khác",
        "Trên Wi-Fi công cộng không mã hóa, lưu lượng giao thức HTTP thuần dễ bị nghe lén hoặc tấn công đứng giữa",
        "Phòng chống nghe lén hiệu quả cần kết hợp bảo vệ vật lý thiết bị mạng, xác thực mạnh và mã hóa truyền dẫn"
      ],
      "correct": 1,
      "explanation": "Cookies chỉ là tệp văn bản (text file) lưu trạng thái/tham số phiên, không phải tệp thực thi và không thể tự phát tán virus.",
      "optionExplanations": [
        "SAI: Nhận định này đúng vì thiết bị Keylogger phần cứng phải được lắp đặt vật lý trực tiếp vào máy.",
        "ĐÚNG: Đây là nhận định sai cần chọn, vì Cookies là tệp văn bản thuần túy và không thể phát tán virus.",
        "SAI: Nhận định này đúng vì Wi-Fi mở kết hợp HTTP không mã hóa tạo điều kiện cho Sniffing và MITM.",
        "SAI: Nhận định này đúng với 3 trụ cột phòng chống nghe lén được nêu trong tài liệu."
      ]
    },
    {
      "id": "c2_q55",
      "level": "hard",
      "tag": "Quy trình tấn công",
      "question": "Điều tra sự cố một máy chủ web ghi nhận: một tài khoản dịch vụ bị leo thang lên quyền quản trị, tệp cấu hình xác thực nội bộ bị thu thập, một tiến trình ẩn tự khởi chạy sau mỗi lần bật máy, và nhật ký an ninh bị xóa sạch từ 02:00–03:00 sáng. Trình tự 4 bước tương ứng trong mô hình 8 bước là:",
      "options": [
        "Enumeration → Pilfering → Covering Tracks → Creating Backdoors",
        "Scanning → Gaining Access → Creating Backdoors → Pilfering",
        "Footprinting → Privilege Escalation → Enumeration → Covering Tracks",
        "Privilege Escalation → Pilfering → Creating Backdoors → Covering Tracks"
      ],
      "correct": 3,
      "explanation": "Leo thang quyền là Privilege Escalation, thu thập dữ liệu hệ thống là Pilfering, tiến trình ẩn tự khởi chạy là Creating Backdoors và xóa nhật ký là Covering Tracks.",
      "optionExplanations": [
        "SAI: Sai ở bước đầu (Enumeration là liệt kê mạng) và đảo ngược thứ tự hai bước hậu khai thác cuối.",
        "SAI: Scanning và Gaining Access là các bước đầu, không khớp các dấu vết nâng quyền và xóa log.",
        "SAI: Footprinting và Enumeration đều thuộc Giai đoạn 1, không phải hành vi sau khi đã xâm nhập.",
        "ĐÚNG: Ánh xạ chính xác từng dấu vết kỹ thuật theo đúng trình tự hậu khai thác trong mô hình 8 bước."
      ]
    },
    {
      "id": "c2_q56",
      "level": "hard",
      "tag": "Kinh tế - Xã hội",
      "question": "Báo cáo VNCERT (9 tháng đầu 2023) ghi nhận 1.428 vụ tấn công, 2.405 website bị xâm nhập, thiệt hại virus khoảng 8.000 tỷ đồng/năm và 3,33 tỷ thư rác/ngày phát đi từ Việt Nam. Con số 3,33 tỷ thư rác/ngày cùng vụ lộ gần 4,93 triệu tài khoản Gmail (2014) phản ánh trực tiếp cặp rủi ro nào?",
      "options": [
        "Tình trạng thiếu băng thông cáp quang quốc tế và lỗi tương thích giữa các phiên bản trình duyệt web",
        "Hoạt động tiếp thị email quy mô lớn của doanh nghiệp và chi phí bản quyền phần mềm diệt virus tăng cao",
        "Quy mô máy tính nhiễm mã độc gia nhập mạng Zombie/Botnet và hiệu ứng dây chuyền do dùng lại mật khẩu",
        "Xu hướng dịch chuyển sang điện toán đám mây công cộng và việc thiếu hụt nhân sự thiết kế giao diện web"
      ],
      "correct": 2,
      "explanation": "Lượng thư rác khổng lồ phát từ máy tính người dùng là dấu hiệu của mạng Zombie/Botnet, còn lộ Gmail dẫn tới mất nhiều tài khoản khác do tái sử dụng mật khẩu.",
      "optionExplanations": [
        "SAI: Thiếu băng thông hay lỗi trình duyệt không phải nguyên nhân tạo ra hàng tỷ thư rác và rò rỉ tài khoản.",
        "SAI: Thư rác thống kê bởi VNCERT mang tính phát tán trái phép từ mã độc, không phải tiếp thị hợp pháp.",
        "ĐÚNG: Phản ánh chính xác bản chất kỹ thuật - thực tiễn phía sau hai dữ liệu thống kê trọng tâm của Chương 2.",
        "SAI: Điện toán đám mây hay nhân sự thiết kế web không giải thích trực tiếp hai hiện tượng trên."
      ]
    },
    {
      "id": "c2_q57",
      "level": "hard",
      "tag": "Kinh tế - Xã hội",
      "question": "Một ngân hàng triển khai chương trình Bug Bounty có phạm vi ủy quyền rõ ràng, quy trình công bố lỗ hổng có trách nhiệm và mức thưởng tương xứng. Xét theo 5 hồ sơ tội phạm mạng, chính sách này tạo ra tác động quản trị nào sau đây?",
      "options": [
        "Mở rộng lực lượng kiểm thử hợp pháp (mũ trắng) và định hướng kỹ năng nhóm mũ xám vào hành lang pháp lý",
        "Chuyển hóa nhóm tội phạm khủng bố chợ đen sang thực hiện kiểm thử xâm nhập định kỳ cho hệ thống ngân hàng",
        "Triệt tiêu động cơ kinh tế của nhóm Internet Scammer khi phát tán thư điện tử giả mạo quyên góp từ thiện",
        "Thay thế vai trò vận hành của tường lửa biên, mã hóa đường truyền và quy trình sao lưu dữ liệu định kỳ"
      ],
      "correct": 0,
      "explanation": "Bug Bounty tạo cơ chế ủy quyền hợp pháp và thưởng minh bạch, giúp phát huy Hacker mũ trắng và thu hút nhóm mũ xám báo lỗi đúng quy trình.",
      "optionExplanations": [
        "ĐÚNG: Chuyển dịch hoạt động phát hiện lỗ hổng từ tự phát (mũ xám) sang hợp pháp có ủy quyền (mũ trắng).",
        "SAI: Tội phạm khủng bố chợ đen gắn với giao dịch hàng cấm, không phải đối tượng của chương trình thưởng lỗi.",
        "SAI: Internet Scammer hoạt động bằng lừa đảo phi kỹ thuật và không bị triệt tiêu bởi Bug Bounty.",
        "SAI: Bug Bounty chỉ bổ trợ kiểm thử lỗ hổng, không thể thay thế các lớp kiểm soát phòng thủ nền tảng."
      ]
    },
    {
      "id": "c2_q58",
      "level": "hard",
      "tag": "Phòng thủ",
      "question": "Một ứng dụng nội bộ đã lưu mật khẩu bằng hàm băm một chiều, nhưng các phiên giao tiếp sau đăng nhập không xác thực lẫn nhau giữa hai đầu và không kiểm tra tính toàn vẹn thông điệp. Hệ thống này vẫn dễ bị tổn thương trực tiếp trước nhóm tấn công nào?",
      "options": [
        "Tấn công vét cạn mật khẩu ngoại tuyến trên tệp cơ sở dữ liệu đã được băm một chiều",
        "Các dạng tấn công chiếm quyền như Man-in-the-Middle, Session Hijacking và Replay Attack",
        "Tấn công quét dải số điện thoại tổng đài bằng phần mềm Wardialer trên đường dây thoại",
        "Tấn công truy cập vật lý bằng đĩa khởi động trực tiếp vào ổ cứng máy chủ xác thực"
      ],
      "correct": 1,
      "explanation": "Nguyên lý phòng chống Hijacking (MITM, Session Hijacking, Replay) là xác thực nhận dạng lẫn nhau giữa hai bên và bảo đảm tính toàn vẹn thông điệp.",
      "optionExplanations": [
        "SAI: Lưu mật khẩu bằng hàm băm đã trực tiếp làm tăng chi phí cho tấn công vét cạn ngoại tuyến.",
        "ĐÚNG: Thiếu xác thực hai chiều và thiếu kiểm tra toàn vẹn thông điệp mở đường trực tiếp cho nhóm tấn công chiếm quyền.",
        "SAI: Wardialer nhắm vào modem quay số qua điện thoại, không liên quan đến bảo vệ phiên truyền thông.",
        "SAI: Truy cập vật lý phụ thuộc vào kiểm soát an ninh phòng máy thay vì xác thực thông điệp phiên."
      ]
    },
    {
      "id": "c2_q59",
      "level": "expert",
      "tag": "Công cụ & Kỹ thuật",
      "question": "Xét 4 nhận định chuyên sâu về các mô hình tạo môi trường ẩn danh trong Chương 2:\n(1) Proxy Chaining chuyển tiếp lưu lượng qua nhiều máy chủ proxy nối tiếp nhằm gây khó khăn cho việc truy vết ngược.\n(2) Trong VPN-to-Tor, ISP tại mạng nguồn thấy kết nối mã hóa tới máy chủ VPN mà không thấy trực tiếp việc dùng Tor.\n(3) Kết hợp chồng nhiều lớp (VPN và Tor) luôn giúp giảm độ trễ đường truyền và tăng băng thông so với kết nối trực tiếp.\n(4) Trong Tor-to-VPN, máy chủ đích nhìn thấy địa chỉ IP của điểm cuối VPN thay vì địa chỉ IP của nút thoát Tor.\nTổ hợp nhận định ĐÚNG là:",
      "options": [
        "Các nhận định (1), (2) và (3)",
        "Cả bốn nhận định (1), (2), (3), (4)",
        "Các nhận định (2), (3) và (4)",
        "Các nhận định (1), (2) và (4)"
      ],
      "correct": 3,
      "explanation": "(1), (2), (4) đều đúng kiến trúc định tuyến; (3) sai vì đi qua nhiều nút trung gian và nhiều lớp mã hóa luôn làm tăng độ trễ.",
      "optionExplanations": [
        "SAI: Nhận định (3) sai vì xếp chồng VPN và Tor làm tăng độ trễ và giảm tốc độ truyền tải.",
        "SAI: Chứa nhận định (3) sai vì thêm lớp định tuyến và mã hóa không thể làm giảm độ trễ đường truyền.",
        "SAI: Chứa nhận định (3) sai và bỏ sót nhận định (1) đúng.",
        "ĐÚNG: Ba nhận định (1), (2) và (4) mô tả chính xác cơ chế Proxy Chaining, VPN-to-Tor và Tor-to-VPN."
      ]
    },
    {
      "id": "c2_q60",
      "level": "expert",
      "tag": "Kinh tế - Xã hội",
      "question": "Phân tích bài toán kinh tế của tội phạm mạng hiện đại và thị trường chợ đen trực tuyến, nhận định nào sau đây là SAI?",
      "options": [
        "Chợ đen trực tuyến vận hành như chuỗi cung ứng ngầm mua bán dữ liệu đánh cắp, lỗ hổng và dịch vụ tấn công",
        "Công cụ tự động hóa và mạng botnet tạo bất đối xứng khi giảm chi phí tấn công nhưng đẩy cao chi phí phòng thủ",
        "Doanh nghiệp nhỏ không nắm giữ bí mật công nghệ lõi thường nằm ngoài tầm ngắm của các chiến dịch tấn công đại trà",
        "Động cơ kinh tế thúc đẩy hành vi đánh cắp dữ liệu thanh toán, bí mật hợp đồng và tống tiền trực tuyến đối với tổ chức"
      ],
      "correct": 2,
      "explanation": "Doanh nghiệp nhỏ vẫn có tài sản tài chính, dữ liệu khách hàng và hàng rào bảo mật mỏng nên thường xuyên là mục tiêu của tấn công tự động đại trà.",
      "optionExplanations": [
        "SAI: Nhận định này đúng vì chợ đen mạng thực sự thương mại hóa dữ liệu lộ và công cụ tấn công.",
        "SAI: Nhận định này đúng vì sự bất đối xứng chi phí là thách thức kinh tế cốt lõi của an toàn thông tin.",
        "ĐÚNG: Đây là nhận định sai cần chọn, vì doanh nghiệp nhỏ vẫn bị nhắm tới đại trà để trục lợi hoặc làm bàn đạp.",
        "SAI: Nhận định này đúng vì lợi ích tài chính là động lực chủ đạo của tội phạm mạng hiện đại."
      ]
    },
    {
      "id": "c2_q61",
      "level": "expert",
      "tag": "Thực tiễn",
      "question": "Một cá nhân không có hợp đồng kiểm thử đã tự ý khai thác lỗ hổng trên cổng thanh toán của một doanh nghiệp, trích xuất 500 hồ sơ khách hàng làm \"bằng chứng\" rồi đăng lên mạng xã hội kèm lời khuyên vá lỗi. Đánh giá nào phản ánh ĐÚNG nhất phân loại hồ sơ và hệ quả của hành vi này?",
      "options": [
        "Mang động cơ tỏ ra có ích của Hacker mũ xám, nhưng thiếu ủy quyền và làm lộ dữ liệu vẫn vi phạm pháp luật, hại uy tín",
        "Thuộc phạm vi hành nghề hợp pháp của Hacker mũ trắng vì mục tiêu cuối cùng là giúp doanh nghiệp sớm phát hiện điểm yếu",
        "Thuộc hồ sơ Internet Scammer do có hành vi khai thác thông tin cá nhân khách hàng trong lĩnh vực dịch vụ thanh toán",
        "Không cấu thành rủi ro pháp lý hay kinh tế cho doanh nghiệp vì chưa phát sinh giao dịch chiếm đoạt tiền trực tiếp"
      ],
      "correct": 0,
      "explanation": "Thiếu sự ủy quyền của chủ sở hữu cộng với việc trích xuất và công khai trái phép 500 hồ sơ khách hàng khiến hành vi mang tính mũ xám này vi phạm pháp luật và gây hại thực tế.",
      "optionExplanations": [
        "ĐÚNG: Phân định chính xác ranh giới mũ xám - mũ trắng và chỉ rõ hệ quả pháp lý, uy tín khi công khai dữ liệu.",
        "SAI: Hacker mũ trắng bắt buộc phải có ủy quyền hợp pháp và tuân thủ quy trình bảo mật thông tin khách hàng.",
        "SAI: Internet Scammer lừa đảo phi kỹ thuật qua email, không xâm nhập hệ thống cơ sở dữ liệu.",
        "SAI: Rò rỉ dữ liệu khách hàng gây tổn hại nghiêm trọng về uy tín và kéo theo chế tài tuân thủ pháp luật."
      ]
    },
    {
      "id": "c2_q62",
      "level": "expert",
      "tag": "Công cụ & Kỹ thuật",
      "question": "Một tổ chức chỉ siết chặt chính sách buộc nhân viên đặt mật khẩu dài 14 ký tự phức tạp và đổi định kỳ, nhưng không mã hóa đường truyền, không xác thực đa yếu tố và không bảo vệ phiên. Nhận định nào giải thích CHÍNH XÁC nhất giới hạn của chiến lược này?",
      "options": [
        "Mật khẩu dài 14 ký tự vượt quá khả năng xử lý của hàm băm một chiều nên máy chủ buộc phải cắt ngắn khi lưu",
        "Chính sách này chống tốt vét cạn và từ điển, nhưng vô hiệu trước Keylogger, Phishing, Sniffing và chiếm phiên",
        "Mật khẩu phức tạp 14 ký tự vẫn bị tấn công vét cạn ngoại tuyến giải mã nhanh chóng trong vài phút trên máy cá nhân",
        "Chính sách độ dài mật khẩu chỉ bảo vệ tài khoản quản trị hệ điều hành mà không có tác dụng với ứng dụng web"
      ],
      "correct": 1,
      "explanation": "Độ phức tạp mật khẩu chỉ chống tốt dò đoán (Brute-force/Dictionary), nhưng kẻ tấn công có thể thu trực tiếp qua Keylogger, Phishing, Sniffing hoặc chiếm phiên sau đăng nhập.",
      "optionExplanations": [
        "SAI: Hàm băm mật mã nhận đầu vào độ dài tùy ý và không cắt ngắn mật khẩu 14 ký tự.",
        "ĐÚNG: Chỉ ra chính xác điểm mù của phòng thủ đơn lớp: mật khẩu mạnh vẫn bị đánh cắp trực tiếp hoặc bị bỏ qua khi chiếm phiên.",
        "SAI: Không gian tổ hợp của mật khẩu phức tạp 14 ký tự quá lớn để máy tính cá nhân vét cạn trong vài phút.",
        "SAI: Mật khẩu mạnh áp dụng hiệu quả cho cả xác thực hệ điều hành lẫn ứng dụng web."
      ]
    },
    {
      "id": "c2_q63",
      "level": "expert",
      "tag": "Quy trình tấn công",
      "question": "Khi đối chiếu mô hình 5 giai đoạn tấn công (Trinh sát – Dò quét – Truy cập – Duy trì truy cập – Xóa dấu vết) với mô hình 3 giai đoạn / 8 bước (mục 1.4), xét 4 ánh xạ sau:\n(1) Footprinting → Scanning → Enumeration thuộc Giai đoạn 1, tương ứng với Trinh sát và Dò quét hệ thống.\n(2) Gaining Access → Privilege Escalation → Pilfering thuộc Giai đoạn 2, tương ứng với Truy cập, nâng quyền và khai thác.\n(3) Enumeration nằm trong Giai đoạn 3 cùng Covering Tracks vì đều thực hiện kiểm kê tài nguyên sau xâm nhập.\n(4) Creating Backdoors → Covering Tracks thuộc Giai đoạn 3, tương ứng với Duy trì truy cập và Xóa dấu vết.\nTổ hợp ánh xạ ĐÚNG là:",
      "options": [
        "Các nhận định (1), (2) và (3)",
        "Các nhận định (1), (3) và (4)",
        "Cả bốn nhận định (1), (2), (3), (4)",
        "Các nhận định (1), (2) và (4)"
      ],
      "correct": 3,
      "explanation": "Hai mô hình ánh xạ nhất quán qua (1), (2), (4); riêng (3) sai vì Enumeration nằm ở cuối Giai đoạn 1 trước khi đột nhập.",
      "optionExplanations": [
        "SAI: Nhận định (3) sai vì Enumeration là bước điểm danh mạng ở Giai đoạn 1, không thuộc Giai đoạn 3.",
        "SAI: Chứa nhận định (3) sai và bỏ sót nhận định (2) đúng.",
        "SAI: Chứa nhận định (3) sai vì Enumeration diễn ra trước khi đột nhập chứ không thuộc Giai đoạn 3.",
        "ĐÚNG: Phản ánh chính xác ánh xạ 3 giai đoạn (8 bước) sang 5 giai đoạn tấn công chuẩn."
      ]
    },
    {
      "id": "c2_q64",
      "level": "expert",
      "tag": "Thực tiễn",
      "question": "Một máy chủ thư viện cũ ít được giám sát bị xâm nhập nhưng dữ liệu không bị xóa hay mã hóa đòi tiền chuộc; thay vào đó, máy chủ này âm thầm gửi lưu lượng dò quét sang phân vùng kế toán nội bộ và phát tán lượng lớn thư rác ra ngoài. Chiến lược nào lý giải ĐÚNG nhất hành vi này?",
      "options": [
        "Kẻ tấn công đang thực hiện trinh sát thụ động từ bên ngoài nên chưa thể tác động trực tiếp vào dữ liệu máy chủ",
        "Mã độc gặp lỗi cấu hình khi triển khai nên không thể hoàn tất quá trình mã hóa ổ cứng để tống tiền tổ chức",
        "Kẻ tấn công duy trì truy cập ngầm để biến máy chủ thành máy tính ma (Zombie) và bàn đạp tấn công vùng trọng yếu",
        "Hệ thống đang chạy quy trình kiểm thử tải định kỳ do quản trị viên kích hoạt để đánh giá tường lửa nội bộ"
      ],
      "correct": 2,
      "explanation": "Giữ máy chủ ít giá trị hoạt động bình thường giúp kẻ tấn công ẩn náu lâu dài, khai thác làm Zombie phát tán spam và làm bàn đạp xâm nhập vùng tài chính.",
      "optionExplanations": [
        "SAI: Trinh sát thụ động không xâm nhập máy chủ và không phát sinh lưu lượng dò quét từ bên trong mạng.",
        "SAI: Không mã hóa dữ liệu là lựa chọn chiến thuật có chủ đích để tránh bị phát hiện sớm.",
        "ĐÚNG: Phản ánh đúng mục tiêu giai đoạn Duy trì truy cập: tận dụng tài nguyên làm botnet và làm bàn đạp tấn công tiếp.",
        "SAI: Hoạt động kiểm thử nội bộ hợp pháp không bao giờ phát tán lượng lớn thư rác ra Internet."
      ]
    },
    {
      "id": "c2_q65",
      "level": "expert",
      "tag": "Kinh tế - Xã hội",
      "question": "Một tập đoàn đầu tư đồng bộ tường lửa thế hệ mới, băm mật khẩu mạnh và quét lỗ hổng định kỳ, nhưng vẫn thất thoát lớn do nhân sự chuyển tiền theo email giả mạo lãnh đạo, đồng thời chịu áp lực triển khai nhanh ứng dụng đám mây thân thiện. Chiến lược quản trị toàn diện nhất theo Chương 2 là gì?",
      "options": [
        "Cắt giảm đầu tư tường lửa và mật mã để chuyển toàn bộ ngân sách sang mua bảo hiểm rủi ro tài chính doanh nghiệp",
        "Tích hợp bảo mật nhiều lớp từ thiết kế kết hợp quy trình xác thực đa kênh và đào tạo chống Social Engineering",
        "Ngừng triển khai ứng dụng đám mây và khóa toàn bộ hệ thống thư điện tử để triệt tiêu bề mặt tấn công mạng",
        "Ưu tiên tối đa trải nghiệm thân thiện người dùng trước, chỉ bổ sung kiểm soát bảo mật khi sự cố xảy ra"
      ],
      "correct": 1,
      "explanation": "An toàn thông tin đòi hỏi kết hợp đồng bộ Công nghệ (bảo mật từ thiết kế) – Quy trình (xác thực đa kênh) – Con người (nhận thức chống Social Engineering).",
      "optionExplanations": [
        "SAI: Cắt giảm lớp phòng thủ kỹ thuật nền tảng sẽ mở rộng rủi ro xâm nhập trực tiếp vào hạ tầng.",
        "ĐÚNG: Cân bằng giữa đổi mới số và phòng thủ chiều sâu cả kỹ thuật, quy trình lẫn nhận thức con người.",
        "SAI: Đóng băng chuyển đổi số và khóa email làm tê liệt vận hành kinh doanh, mất tính sẵn sàng.",
        "SAI: Khắc phục thụ động sau sự cố luôn gây thiệt hại lớn hơn nhiều về tài chính, uy tín và pháp lý."
      ]
    }
  ]
});
