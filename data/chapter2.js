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
      "tag": "Thực tiễn",
      "question": "Một doanh nghiệp thương mại điện tử phát hiện nhiều yêu cầu truy cập trái phép đi qua giao diện ngoài (WAN) của tường lửa vào mạng nội bộ `10.10.0.0/16`, trong đó tiêu đề gói tin ghi Source IP là `10.10.0.5` (trùng dải máy chủ kế toán nội bộ). Quản trị viên nên kết luận và xử lý thế nào?",
      "options": [
        "Đây là lưu lượng sao lưu hợp lệ từ máy chủ kế toán nên cần mở thêm cổng để tăng tốc độ",
        "Đây là lỗi hiển thị của trình duyệt nên chỉ cần yêu cầu nhân viên xóa Cookies",
        "Đây là tấn công Pharming vào máy chủ DNS nên chỉ cần đổi mật khẩu Wi-Fi văn phòng",
        "Đây là dấu hiệu tấn công IP Spoofing; cần cấu hình quy tắc lọc chặn mọi gói tin từ mạng ngoài mang Source IP thuộc dải nội bộ `10.10.0.0/16`"
      ],
      "correct": 3,
      "explanation": "Gói tin đến từ hướng WAN nhưng mang Source IP nội bộ là dấu hiệu kinh điển của IP Spoofing nhằm giả mạo thiết bị tin cậy vượt qua tường lửa.",
      "optionExplanations": [
        "SAI: Máy chủ kế toán nằm trong LAN nên lưu lượng hợp lệ của nó không thể đi ngược từ giao diện WAN bên ngoài vào.",
        "SAI: Đây là hiện tượng ở tầng mạng (IP Header), hoàn toàn không liên quan đến Cookies trình duyệt.",
        "SAI: Pharming nhắm vào phân giải tên miền DNS, không phải hành vi giả mạo địa chỉ IP nguồn đi vào tường lửa.",
        "ĐÚNG: Áp dụng đúng quy tắc lọc chống giả mạo địa chỉ trên tường lửa sẽ ngăn chặn ngay các gói tin bất thường này."
      ]
    },
    {
      "id": "c2_q45",
      "level": "hard",
      "tag": "Kinh tế - Xã hội",
      "question": "Một sàn giao dịch trực tuyến bị tấn công DDoS kéo dài 6 giờ đúng vào ngày siêu khuyến mãi lớn nhất năm. Dưới góc độ kinh tế an toàn thông tin trong tài liệu, thiệt hại nào sau đây phản ánh đúng khái niệm 'chi phí cơ hội'?",
      "options": [
        "Lượng đơn hàng đáng lẽ chốt được trong 6 giờ đó cùng các khách hàng chuyển sang mua vĩnh viễn ở đối thủ cạnh tranh",
        "Tiền điện tiêu thụ hằng tháng của trung tâm dữ liệu trong điều kiện hoạt động bình thường",
        "Chi phí mua bản quyền hệ điều hành máy chủ đã thanh toán từ 3 năm trước",
        "Tiền lương cơ bản cố định trả cho bộ phận hành chính nhân sự của công ty"
      ],
      "correct": 0,
      "explanation": "Chi phí cơ hội là giá trị của lợi ích kinh tế tốt nhất bị bỏ lỡ (doanh thu lẽ ra đạt được và khách hàng tương lai bị mất vào tay đối thủ) khi dịch vụ không sẵn sàng.",
      "optionExplanations": [
        "ĐÚNG: Mất doanh thu bán hàng đúng dịp cao điểm và mất khách hàng về tay đối thủ là biểu hiện điển hình của chi phí cơ hội.",
        "SAI: Tiền điện hoạt động bình thường là chi phí vận hành thường xuyên, không phải lợi ích kinh tế bị bỏ lỡ do sự cố.",
        "SAI: Chi phí đã chi trả trong quá khứ là chi phí chìm, không phải chi phí cơ hội phát sinh từ thời gian ngừng dịch vụ.",
        "SAI: Lương cố định của bộ phận hành chính không phản ánh phần doanh thu/cơ hội thị trường bị mất."
      ]
    },
    {
      "id": "c2_q46",
      "level": "hard",
      "tag": "Thực tiễn",
      "question": "Một nhân viên kỹ thuật rời khỏi công ty nhưng trước đó đã bí mật sao chép bản thiết kế sản phẩm ra USB cá nhân và bán tài liệu hợp đồng cho đối thủ. Tình huống này kết hợp những nhóm nguy cơ và tác động nào được đề cập trong Chương 2?",
      "options": [
        "Thảm họa tự nhiên và tấn công từ chối dịch vụ làm gián đoạn đường truyền mạng",
        "Lỗ hổng zero-day trên hệ điều hành và tấn công nghe lén trên mạng Wi-Fi công cộng",
        "Mối đe dọa nội bộ, rủi ro sao chép dữ liệu qua thiết bị di động/USB và tổn thất tài sản trí tuệ, lộ thông tin hợp đồng cho đối thủ",
        "Tấn công phát lại gói tin (Replay Attack) và chiếm quyền điều khiển trình duyệt web"
      ],
      "correct": 2,
      "explanation": "Tài liệu đặc biệt cảnh báo về mối đe dọa nội bộ (insider threat), việc copy dữ liệu dễ dàng qua USB/điện thoại và hậu quả lộ thông tin hợp đồng cho đối thủ cạnh tranh.",
      "optionExplanations": [
        "SAI: Không có yếu tố thiên tai hay gián đoạn dịch vụ DDoS nào xuất hiện trong tình huống này.",
        "SAI: Nhân viên dùng quyền truy cập nội bộ có sẵn chứ không khai thác lỗ hổng zero-day hay nghe lén Wi-Fi.",
        "ĐÚNG: Tình huống hội tụ đúng các yếu tố: mối đe dọa nội bộ, rủi ro USB, mất tài sản trí tuệ và tiết lộ hợp đồng cho đối thủ.",
        "SAI: Không có hành vi phát lại gói tin mạng hay chuyển hướng trình duyệt nào diễn ra."
      ]
    },
    {
      "id": "c2_q47",
      "level": "hard",
      "tag": "Công cụ & Kỹ thuật",
      "question": "Vì sao một mật khẩu ngắn chỉ gồm 6 chữ số (ví dụ `198502`) cực kỳ yếu trước tấn công vét cạn (Brute-force), trong khi một mật khẩu dài 14 ký tự nhưng lại là từ ghép quen thuộc như `nguyenvanan123` lại dễ bị tổn thương trước tấn công từ điển/lai (Hybrid Attack)?",
      "options": [
        "Vì tấn công vét cạn chỉ hoạt động với chữ số, còn tấn công lai chỉ hoạt động với chữ cái tiếng Việt",
        "Vì không gian tổ hợp của 6 chữ số rất nhỏ nên vét cạn thử hết rất nhanh; còn mật khẩu dựa trên tên/từ phổ biến kèm số dễ khớp với quy tắc biến thể của Hybrid Attack",
        "Vì hệ điều hành tự động lưu mật khẩu 6 chữ số ở dạng văn bản thuần, còn mật khẩu 14 ký tự được lưu ở Cookies",
        "Vì hàm băm không thể xử lý chuỗi dài hơn 10 ký tự nên tự động cắt ngắn mật khẩu 14 ký tự"
      ],
      "correct": 1,
      "explanation": "Độ an toàn mật khẩu phụ thuộc vào cả độ dài lẫn tính khó đoán (entropy): ngắn thì yếu trước vét cạn (10^6 tổ hợp), dài nhưng theo khuôn mẫu quen thuộc thì yếu trước từ điển và tấn công lai.",
      "optionExplanations": [
        "SAI: Cả Brute-force và Hybrid Attack đều xử lý được mọi loại ký tự chứ không giới hạn chữ số hay chữ cái.",
        "ĐÚNG: Phân tích đúng bản chất: không gian tổ hợp nhỏ dễ bị vét cạn, còn cấu trúc tên riêng + số dễ bị Hybrid Attack dự đoán.",
        "SAI: Cách lưu trữ mật khẩu phụ thuộc thiết kế hệ thống chứ không thay đổi theo độ dài chuỗi.",
        "SAI: Các hàm băm mật mã nhận đầu vào độ dài tùy ý và không cắt ngắn mật khẩu 14 ký tự."
      ]
    },
    {
      "id": "c2_q48",
      "level": "hard",
      "tag": "Thực tiễn",
      "question": "Một máy tính văn phòng không kết nối Internet nhưng vẫn bị kẻ xấu đánh cắp dữ liệu và cài thêm tài khoản quản trị mới sau cuối tuần. Giả sử kẻ tấn công có thể tiếp cận phòng làm việc, kỹ thuật nào trong Chương 2 giải thích hợp lý nhất cho sự cố này?",
      "options": [
        "Tấn công Pharming bằng cách đầu độc bộ nhớ đệm DNS công cộng",
        "Tấn công Phishing qua email đính kèm liên kết giả mạo ngân hàng",
        "Tấn công nghe lén thụ động qua mạng Tor kết hợp Proxy Chaining",
        "Tấn công mật khẩu bằng truy cập vật lý (dùng đĩa khởi động để đặt lại mật khẩu, thêm tài khoản và sao chép dữ liệu)"
      ],
      "correct": 3,
      "explanation": "Khi máy tính tách biệt khỏi Internet, các tấn công mạng từ xa không khả thi; kỹ thuật truy cập vật lý (dùng đĩa khởi động thêm tài khoản/đặt lại mật khẩu/copy dữ liệu) là nguyên nhân phù hợp nhất.",
      "optionExplanations": [
        "SAI: Pharming yêu cầu kết nối mạng và dịch vụ phân giải tên miền DNS.",
        "SAI: Phishing qua email không thể thực hiện trên một máy tính hoàn toàn không nối mạng.",
        "SAI: Tor và Proxy Chaining đều đòi hỏi hạ tầng kết nối Internet.",
        "ĐÚNG: Tài liệu nêu rõ tấn công truy cập vật lý dùng đĩa khởi động để thêm tài khoản, đặt lại password và đánh cắp thông tin."
      ]
    },
    {
      "id": "c2_q49",
      "level": "hard",
      "tag": "Thực tiễn",
      "question": "Khách hàng của một ngân hàng khẳng định đã gõ chính xác từng ký tự tên miền `nganhangxyz.com` vào thanh địa chỉ trình duyệt (không bấm vào liên kết từ email hay tin nhắn), nhưng vẫn bị đưa đến trang web giả mạo giao diện giống hệt để đánh cắp mật khẩu. Đây là dấu hiệu điển hình của cuộc tấn công nào?",
      "options": [
        "Tấn công Wardialing quét dải số điện thoại tổng đài ngân hàng",
        "Tấn công Phishing đơn thuần qua thay đổi đuôi .org thay vì .com",
        "Tấn công Pharming (giả mạo/đầu độc hệ thống phân giải tên miền DNS)",
        "Tấn công vét cạn mật khẩu trên giao thức HTTP"
      ],
      "correct": 2,
      "explanation": "Dù người dùng tự gõ đúng tên miền hợp lệ, nếu hệ thống DNS bị can thiệp (Pharming), tên miền đúng sẽ bị phân giải sang địa chỉ IP của máy chủ giả mạo.",
      "optionExplanations": [
        "SAI: Wardialing liên quan đến quét số điện thoại modem, không ảnh hưởng tới phân giải tên miền web.",
        "SAI: Trong tình huống này người dùng không bấm vào liên kết lạ và đã gõ đúng hoàn toàn đuôi tên miền .com.",
        "ĐÚNG: Điểm nguy hiểm của Pharming là đánh lừa quá trình phân giải tên miền DNS ngay cả khi người dùng gõ chính xác URL.",
        "SAI: Vét cạn mật khẩu là dò chuỗi mật khẩu chứ không chuyển hướng người dùng đến trang web giả."
      ]
    },
    {
      "id": "c2_q50",
      "level": "hard",
      "tag": "Kinh tế - Xã hội",
      "question": "Sau vụ rò rỉ gần 4,93 triệu tài khoản Gmail năm 2014, nhiều người dùng tại Việt Nam dù không bị mất tiền ngay trên Gmail nhưng sau đó lại bị chiếm đoạt tài khoản mạng xã hội và ví thanh toán trực tuyến. Nguyên nhân thực tiễn sâu xa nhất là gì?",
      "options": [
        "Vì thói quen sử dụng lại cùng một cặp email/mật khẩu cho nhiều dịch vụ và dữ liệu lộ bị mua bán trên chợ đen",
        "Vì Gmail tự động đồng bộ toàn bộ mã PIN thẻ ngân hàng vào tệp Cookies công khai",
        "Vì hệ thống ngân hàng tại Việt Nam dùng chung một cơ sở dữ liệu mật khẩu với diễn đàn bitcointalk.org",
        "Vì các tệp văn bản chứa danh sách tài khoản Gmail có chứa virus tự phá khóa ví điện tử"
      ],
      "correct": 0,
      "explanation": "Tái sử dụng mật khẩu (password reuse) khiến một vụ rò rỉ ở dịch vụ này dẫn tới hiệu ứng dây chuyền sang các dịch vụ tài chính và mạng xã hội khác khi dữ liệu bị khai thác trên chợ đen.",
      "optionExplanations": [
        "ĐÚNG: Thói quen dùng chung mật khẩu cho nhiều tài khoản kết hợp với việc dữ liệu bị phát tán/giao dịch trên chợ đen gây rủi ro dây chuyền.",
        "SAI: Gmail không lưu hay đồng bộ mã PIN ngân hàng của người dùng vào Cookies công khai.",
        "SAI: Các ngân hàng hoàn toàn tách biệt cơ sở dữ liệu xác thực với diễn đàn bitcointalk.org.",
        "SAI: Tệp danh sách tài khoản dạng văn bản không phải mã độc tự động phá khóa ví điện tử."
      ]
    },
    {
      "id": "c2_q51",
      "level": "hard",
      "tag": "Quy trình tấn công",
      "question": "Một đối tượng gọi điện thoại tới bàn trực kỹ thuật của công ty giả danh nhân viên chi nhánh để hỏi xem máy chủ thư điện tử của công ty đang chạy phần mềm gì, đồng thời tra cứu báo cáo tuyển dụng công khai trên website công ty. Hai hoạt động này lần lượt tương ứng với loại trinh sát nào?",
      "options": [
        "Cả hai đều là trinh sát thụ động vì chưa sử dụng công cụ quét cổng",
        "Cả hai đều là giai đoạn dò quét hệ thống (Scanning) ở tầng mạng",
        "Gọi điện thoại là trinh sát thụ động; tra cứu website là giai đoạn nâng quyền hệ thống",
        "Gọi điện thoại là trinh sát chủ động; tra cứu thông tin tuyển dụng công khai là trinh sát thụ động"
      ],
      "correct": 3,
      "explanation": "Gọi điện thoại có tương tác trực tiếp với mục tiêu nên là trinh sát chủ động (ví dụ chính xác trong tài liệu), còn đọc tin tuyển dụng công khai không tương tác trực tiếp là trinh sát thụ động.",
      "optionExplanations": [
        "SAI: Gọi điện trực tiếp cho nhân viên công ty có sự tiếp xúc với mục tiêu nên không thể coi là thụ động.",
        "SAI: Hai hoạt động này thuộc giai đoạn 1 (Trinh sát), chưa phải giai đoạn 2 (Dò quét kỹ thuật trên mạng).",
        "SAI: Hai nhận định đều bị đảo ngược và nhầm lẫn sang giai đoạn nâng quyền.",
        "ĐÚNG: Tài liệu lấy chính ví dụ gọi điện thoại cho trinh sát chủ động, còn thu thập không tiếp xúc là trinh sát thụ động."
      ]
    },
    {
      "id": "c2_q52",
      "level": "hard",
      "tag": "Công cụ & Kỹ thuật",
      "question": "Trong quá trình kiểm thử xâm nhập hợp pháp (do chuyên gia mũ trắng thực hiện), một chuyên gia lần lượt dùng Nmap để xác định cổng dịch vụ đang mở trên máy chủ, sau đó dùng Acunetix để kiểm tra các điểm yếu của ứng dụng web chạy trên cổng 80/443. Quy trình này tương ứng với cặp nhóm công cụ nào?",
      "options": [
        "Sniffer (nghe trộm) trước, sau đó đến Wardialer (quét số điện thoại)",
        "Port Scanner (quét cổng) trước, sau đó đến Vulnerability Scanner (quét lỗ hổng website)",
        "Vulnerability Scanner trước, sau đó đến tạo môi trường ẩn danh bằng Tor",
        "Keylogger (ghi phím) trước, sau đó đến công cụ phá mật khẩu"
      ],
      "correct": 1,
      "explanation": "Nmap là Port Scanner giúp lập danh sách cổng/dịch vụ mở (như HTTP/HTTPS), tiếp theo Acunetix là Vulnerability Scanner chuyên kiểm tra lỗ hổng ứng dụng web.",
      "optionExplanations": [
        "SAI: Cả Nmap và Acunetix đều không phải công cụ nghe lén gói tin hay quét số điện thoại.",
        "ĐÚNG: Nmap thuộc nhóm Port Scanner và Acunetix thuộc nhóm Vulnerability Scanner dành cho website.",
        "SAI: Thứ tự bị đảo ngược và Acunetix không phải công cụ ẩn danh Tor.",
        "SAI: Chuyên gia không sử dụng công cụ ghi phím hay dò phá mật khẩu trong tình huống này."
      ]
    },
    {
      "id": "c2_q53",
      "level": "hard",
      "tag": "Công cụ & Kỹ thuật",
      "question": "Xét tình huống kẻ tấn công sử dụng mô hình 'VPN to Tor' so với dùng 'Tor' đơn thuần: lợi ích về mặt che giấu lưu lượng đối với Nhà cung cấp dịch vụ Internet (ISP) tại mạng nguồn là gì?",
      "options": [
        "ISP chỉ thấy lưu lượng mã hóa đi tới máy chủ VPN mà không thấy trực tiếp việc máy nguồn đang kết nối vào mạng Tor",
        "ISP hoàn toàn không ghi nhận bất kỳ lưu lượng mạng nào đi ra từ máy nguồn",
        "Tốc độ truyền dữ liệu tăng gấp đôi so với kết nối Internet trực tiếp không mã hóa",
        "Máy chủ đích sẽ nhìn thấy địa chỉ IP thật của máy nguồn để tăng độ tin cậy"
      ],
      "correct": 0,
      "explanation": "Trong VPN to Tor, kết nối đầu tiên rời khỏi mạng gia đình/ISP đi vào đường hầm VPN mã hóa, nên ISP chỉ thấy kết nối tới VPN mà không biết lưu lượng sau đó đi vào mạng Tor.",
      "optionExplanations": [
        "ĐÚNG: Đường hầm VPN đứng trước che giấu việc sử dụng mạng Tor khỏi tầm quan sát trực tiếp của ISP.",
        "SAI: ISP vẫn thấy lưu lượng mạng đi từ máy nguồn tới địa chỉ máy chủ VPN, chỉ là nội dung đã được mã hóa.",
        "SAI: Đi qua cả đường hầm VPN lẫn nhiều nút trung gian Tor sẽ làm tăng độ trễ chứ không tăng tốc độ.",
        "SAI: Mục đích của hệ thống ẩn danh là giấu địa chỉ IP thật khỏi máy chủ đích, không phải để lộ nó."
      ]
    },
    {
      "id": "c2_q54",
      "level": "hard",
      "tag": "Thực tiễn",
      "question": "Khi người dùng thanh toán trực tuyến trên quán cà phê có Wi-Fi miễn phí không mã hóa và truy cập một trang web chỉ dùng giao thức HTTP (không có HTTPS), kẻ tấn công ngồi cùng mạng dùng Wireshark/Ettercap có thể kết hợp hai kỹ thuật nào để chiếm tài khoản?",
      "options": [
        "Wardialing và tấn công truy cập vật lý bằng đĩa khởi động",
        "Tấn công tràn bộ đệm nhân hệ điều hành và phát tán thư rác",
        "Nghe lén đường truyền (Sniffing) và tấn công người đứng giữa (MITM) hoặc chiếm quyền phiên (Session Hijacking)",
        "Tạo cổng hậu phần cứng và xóa nhật ký hệ thống của ngân hàng"
      ],
      "correct": 2,
      "explanation": "Trên mạng Wi-Fi công cộng không mã hóa và giao thức HTTP thuần, công cụ Sniffer/MITM như Wireshark và Ettercap có thể chặn bắt thông tin đăng nhập hoặc mã phiên (session) truyền rõ.",
      "optionExplanations": [
        "SAI: Wardialing dùng đường dây điện thoại, còn đĩa khởi động đòi hỏi tiếp cận vật lý máy tính nạn nhân.",
        "SAI: Hai kỹ thuật này không tương ứng với vai trò của Wireshark và Ettercap trên Wi-Fi công cộng.",
        "ĐÚNG: Giao tiếp không mã hóa trên mạng dùng chung cực kỳ dễ bị nghe lén (Sniffing), đứng giữa (MITM) và chiếm phiên.",
        "SAI: Kẻ tấn công ở quán cà phê không thể gắn phần cứng hay xóa log trực tiếp trên máy chủ ngân hàng."
      ]
    },
    {
      "id": "c2_q55",
      "level": "hard",
      "tag": "Quy trình tấn công",
      "question": "Trong quy trình tấn công 5 giai đoạn, tại sao giai đoạn 4 (Duy trì truy cập) và giai đoạn 5 (Xóa dấu vết) thường có mối quan hệ tương hỗ chặt chẽ với nhau?",
      "options": [
        "Vì xóa dấu vết giúp tạo thêm lỗ hổng zero-day mới để máy tính tự khởi động lại",
        "Vì duy trì truy cập chỉ nhằm mục đích thu thập số điện thoại, còn xóa dấu vết nhằm gửi thư rác",
        "Vì kẻ tấn công bắt buộc phải xóa toàn bộ hệ điều hành nạn nhân thì mới cài được cổng hậu",
        "Vì nếu không xóa log và ẩn giấu mã độc (backdoor/rootkit), quản trị viên sẽ sớm phát hiện và cắt đứt quyền duy trì truy cập"
      ],
      "correct": 3,
      "explanation": "Mục tiêu của xóa dấu vết (xóa log, ẩn mã độc duy trì truy cập) là bảo vệ sự tồn tại bí mật của backdoor/rootkit, nhờ đó kẻ tấn công tiếp tục duy trì quyền kiểm soát lâu dài.",
      "optionExplanations": [
        "SAI: Xóa log không thể tạo ra lỗ hổng zero-day trong mã nguồn phần mềm.",
        "SAI: Quét số điện thoại và gửi thư rác không phải bản chất của hai giai đoạn hậu khai thác này.",
        "SAI: Xóa hệ điều hành sẽ làm sập máy nạn nhân và khiến kẻ tấn công mất luôn quyền truy cập.",
        "ĐÚNG: Tài liệu nêu rõ xóa dấu vết giúp che giấu bằng chứng và ẩn phần mềm độc hại để tiếp tục truy cập hệ thống đã kiểm soát."
      ]
    },
    {
      "id": "c2_q56",
      "level": "hard",
      "tag": "Kinh tế - Xã hội",
      "question": "Trong nền kinh tế số hiện nay, nhiều tập đoàn công nghệ và ngân hàng triển khai chương trình 'Bug Bounty' (thưởng tiền cho người phát hiện và báo cáo lỗ hổng hợp pháp). Chính sách này giúp chuyển hóa động lực của nhóm đối tượng nào trong 5 hồ sơ tội phạm mạng?",
      "options": [
        "Biến tội phạm khủng bố chợ đen thành nhân viên chăm sóc khách hàng",
        "Tạo hành lang pháp lý và lợi ích kinh tế chính đáng để phát huy vai trò Hacker mũ trắng và giảm xu hướng xâm nhập tự phát của Hacker mũ xám",
        "Khuyến khích các kẻ lừa đảo Internet Scammer tăng cường gửi email quyên góp",
        "Loại bỏ hoàn toàn nhu cầu xây dựng tường lửa và mã hóa đường truyền của doanh nghiệp"
      ],
      "correct": 1,
      "explanation": "Bug Bounty thiết lập phạm vi ủy quyền hợp pháp kèm phần thưởng minh bạch, mở rộng lực lượng Hacker mũ trắng và hướng những người có kỹ năng (như mũ xám) báo cáo lỗ hổng đúng luật.",
      "optionExplanations": [
        "SAI: Chương trình thưởng lỗi không nhằm chuyển hóa nhóm khủng bố giao dịch vũ khí hay hàng cấm.",
        "ĐÚNG: Cơ chế ủy quyền và thưởng minh bạch giúp hợp thức hóa hoạt động kiểm thử của mũ trắng và định hướng tích cực cho nhóm mũ xám.",
        "SAI: Internet Scammer hoạt động bằng lừa đảo phi kỹ thuật và luôn là hành vi vi phạm pháp luật.",
        "SAI: Bug Bounty bổ trợ cho kiểm thử bảo mật, không thay thế các lớp phòng thủ nền tảng như tường lửa hay mã hóa."
      ]
    },
    {
      "id": "c2_q57",
      "level": "hard",
      "tag": "Thực tiễn",
      "question": "Một quản trị viên nhận thấy tệp nhật ký (log) bảo mật trên máy chủ web bỗng dưng bị trống hoàn toàn trong khung giờ 02:00–03:00 sáng, đồng thời xuất hiện một tiến trình lạ tự khởi chạy lại mỗi khi máy chủ khởi động. Theo kiến thức Chương 2, hệ thống rất có thể đã bị xâm nhập tới giai đoạn nào?",
      "options": [
        "Đã vượt qua giai đoạn truy cập và đang ở giai đoạn 4 (Duy trì truy cập) kết hợp giai đoạn 5 (Xóa dấu vết)",
        "Mới chỉ dừng lại ở giai đoạn 1 (Trinh sát thụ động) từ bên ngoài Internet",
        "Mới chỉ dừng lại ở giai đoạn 2 (Dò quét cổng bằng Port Scanner)",
        "Chỉ là sự cố lưu trữ thông thường của tệp Cookies trên trình duyệt nhân viên"
      ],
      "correct": 0,
      "explanation": "Tiến trình lạ tự khởi động là dấu hiệu của cơ chế duy trì truy cập (backdoor/rootkit/Trojan), còn khoảng trống log bất thường là dấu hiệu của hành vi xóa dấu vết (Covering Tracks).",
      "optionExplanations": [
        "ĐÚNG: Sự xuất hiện của cơ chế tự khởi chạy và hành vi xóa trắng log cho thấy kẻ tấn công đã vào sâu tới giai đoạn 4 và 5.",
        "SAI: Trinh sát thụ động không hề tương tác hay thay đổi bất kỳ tệp tin nào trên máy chủ mục tiêu.",
        "SAI: Quét cổng chỉ thăm dò dịch vụ đang lắng nghe chứ không thể xóa log hay cài tiến trình tự khởi chạy.",
        "SAI: Cookies nằm trên máy khách (trình duyệt) và không có khả năng xóa nhật ký máy chủ hay tạo tiến trình hệ thống."
      ]
    },
    {
      "id": "c2_q58",
      "level": "hard",
      "tag": "Kinh tế - Xã hội",
      "question": "Khi một doanh nghiệp bị tin tặc xâm nhập thay đổi giao diện trang chủ (hack trang chủ) và đánh cắp dữ liệu khách hàng, vì sao thiệt hại về 'danh tiếng' thường được đánh giá nghiêm trọng và kéo dài hơn cả chi phí khắc phục kỹ thuật ban đầu?",
      "options": [
        "Vì chi phí mua lại tên miền mới luôn vượt quá tổng doanh thu 10 năm của doanh nghiệp",
        "Vì sau khi bị hack trang chủ, toàn bộ máy chủ vật lý của doanh nghiệp bắt buộc phải tiêu hủy",
        "Vì mất niềm tin của khách hàng và đối tác làm suy giảm doanh thu dài hạn, kéo theo rủi ro vi phạm quy định pháp luật và mất lợi thế cạnh tranh",
        "Vì khách hàng sẽ không bao giờ có thể sử dụng lại trình duyệt web trên máy tính của họ nữa"
      ],
      "correct": 2,
      "explanation": "Tài liệu nhấn mạnh vi phạm an ninh tác động trực tiếp đến uy tín, tài sản và sự tuân thủ pháp luật; khôi phục máy chủ có thể mất vài ngày nhưng khôi phục niềm tin thị trường có thể mất nhiều năm.",
      "optionExplanations": [
        "SAI: Doanh nghiệp vẫn giữ quyền sở hữu tên miền và chỉ cần khôi phục mã nguồn/cấu hình, không phải mua lại tên miền với giá khổng lồ.",
        "SAI: Sự cố thay đổi giao diện trang chủ là lỗi ở tầng phần mềm/cấu hình, không buộc phải tiêu hủy phần cứng máy chủ.",
        "ĐÚNG: Mất uy tín dẫn đến khách hàng rời bỏ, đối tác dè dặt, nguy cơ bị xử phạt tuân thủ pháp luật và ảnh hưởng lâu dài đến giá trị doanh nghiệp.",
        "SAI: Việc một website bị xâm nhập không làm hỏng vĩnh viễn trình duyệt của khách hàng."
      ]
    },
    {
      "id": "c2_q59",
      "level": "expert",
      "tag": "Kinh tế - Xã hội",
      "question": "Một tập đoàn tài chính chi hàng triệu USD đầu tư tường lửa thế hệ mới, mã hóa toàn bộ cơ sở dữ liệu bằng hàm băm mạnh và kiểm thử xâm nhập định kỳ, nhưng vẫn bị mất tiền vì kế toán trưởng chuyển khoản theo một email giả mạo chữ ký tổng giám đốc. Bài học tổng hợp sâu sắc nhất rút ra từ Chương 2 là gì?",
      "options": [
        "Công nghệ tường lửa và hàm băm mật mã đã lỗi thời nên cần loại bỏ để tiết kiệm ngân sách",
        "Phòng thủ thuần kỹ thuật là chưa đủ; cần kết hợp quy trình xác thực đa kênh và đào tạo nhận thức con người để chống tấn công Social Engineering",
        "Tấn công kỹ thuật xã hội chỉ có thể xảy ra ở các doanh nghiệp nhỏ không có ngân sách CNTT",
        "Cần chặn toàn bộ dịch vụ thư điện tử của doanh nghiệp để ngăn chặn mọi nguy cơ lừa đảo"
      ],
      "correct": 1,
      "explanation": "An toàn thông tin là bài toán tổng thể giữa Công nghệ – Quy trình – Con người; tấn công phi kỹ thuật (Social Engineering) đi vòng qua mọi tường lửa và hàm băm nếu thiếu xác thực quy trình và nhận thức.",
      "optionExplanations": [
        "SAI: Tường lửa và mật mã vẫn là nền tảng bắt buộc chống tấn công kỹ thuật, không thể loại bỏ.",
        "ĐÚNG: Con người là mắt xích dễ bị khai thác nhất; bảo vệ hiệu quả phải kết hợp phòng thủ kỹ thuật với quy trình xác minh và đào tạo nhân sự.",
        "SAI: Tập đoàn càng lớn, giá trị giao dịch càng cao càng là mục tiêu hấp dẫn của Social Engineering có chủ đích.",
        "SAI: Cấm hoàn toàn email sẽ tê liệt hoạt động kinh doanh, vi phạm yêu cầu cân bằng giữa bảo mật và tính sẵn sàng."
      ]
    },
    {
      "id": "c2_q60",
      "level": "expert",
      "tag": "Kinh tế - Xã hội",
      "question": "Nhận định nào sau đây là SAI khi phân tích về chợ đen dữ liệu trực tuyến và bài toán kinh tế của tội phạm mạng hiện đại?",
      "options": [
        "Chợ đen trên mạng tạo ra chuỗi cung ứng ngầm cho phép mua bán tài khoản bị đánh cắp, lỗ hổng zero-day và dịch vụ tấn công",
        "Động cơ tài chính thúc đẩy tội phạm mạng liên tục tìm kiếm dữ liệu thẻ thanh toán, bí mật hợp đồng và thực hiện tống tiền trực tuyến",
        "Việc lưu hành các công cụ tự động hóa và mạng botnet làm giảm chi phí thực hiện tấn công nhưng đẩy chi phí phòng thủ của doanh nghiệp lên cao",
        "Một doanh nghiệp nhỏ không nắm giữ bí mật quân sự hay công nghệ lõi thì hoàn toàn miễn nhiễm trước các tổ chức tội phạm mạng"
      ],
      "correct": 3,
      "explanation": "Đây là câu hỏi tìm nhận định SAI: doanh nghiệp nhỏ vẫn là mục tiêu phổ biến vì họ có dữ liệu khách hàng, tài khoản ngân hàng, hoặc dễ bị chiếm làm bàn đạp/botnet với chi phí tấn công rất thấp.",
      "optionExplanations": [
        "SAI: Nhận định này đúng với thực tế vì chợ đen trực tuyến thực sự vận hành như một thị trường ngầm giao dịch dữ liệu và công cụ bất hợp pháp.",
        "SAI: Nhận định này đúng với thực tế vì lợi ích kinh tế là động cơ hàng đầu thúc đẩy đánh cắp dữ liệu tài chính và tống tiền mạng.",
        "SAI: Nhận định này đúng với thực tế vì tính bất đối xứng kinh tế khiến kẻ tấn công tốn ít chi phí nhờ botnet/công cụ tự động trong khi bên phòng thủ phải bảo vệ mọi điểm yếu.",
        "ĐÚNG: Đây là nhận định sai cần chọn, bởi doanh nghiệp nhỏ vẫn có tài sản tài chính, dữ liệu khách hàng và thường có hàng rào bảo mật yếu nên vẫn bị tấn công đại trà hoặc dùng làm bàn đạp."
      ]
    },
    {
      "id": "c2_q61",
      "level": "expert",
      "tag": "Thực tiễn",
      "question": "Một chuyên gia phát hiện lỗ hổng nghiêm trọng trên cổng thanh toán của một ngân hàng mà không có hợp đồng kiểm thử trước. Chuyên gia đó không đánh cắp tiền nhưng tự ý xâm nhập vào máy chủ cơ sở dữ liệu, trích xuất 500 bản ghi khách hàng để 'làm bằng chứng' rồi đăng lên mạng xã hội cảnh báo ngân hàng. Theo phân loại Chương 2 và chuẩn mực pháp lý - xã hội, hành vi này thể hiện điều gì?",
      "options": [
        "Thuộc đặc trưng của Hacker mũ xám (xâm nhập trái phép, tỏ ra có ích) nhưng hành vi trích xuất và công khai dữ liệu vẫn vi phạm pháp luật và gây thiệt hại uy tín",
        "Hoàn toàn là hành vi hợp pháp của Hacker mũ trắng vì mục đích cuối cùng là giúp ngân hàng vá lỗi",
        "Thuộc hồ sơ Internet Scammer vì có liên quan đến thông tin khách hàng ngân hàng",
        "Không gây ra bất kỳ rủi ro kinh tế hay pháp lý nào vì chưa phát sinh giao dịch rút tiền"
      ],
      "correct": 0,
      "explanation": "Dù mang tâm lý 'có ích' của Hacker mũ xám, việc tự ý xâm nhập không ủy quyền, trích xuất trái phép và phát tán dữ liệu khách hàng vẫn vi phạm pháp luật bảo vệ dữ liệu và gây tổn hại nghiêm trọng uy tín tổ chức.",
      "optionExplanations": [
        "ĐÚNG: Phản ánh chính xác ranh giới giữa mũ xám và mũ trắng: thiếu ủy quyền cộng với việc làm lộ 500 bản ghi khách hàng là hành vi vi phạm pháp luật và gây hại thực tế.",
        "SAI: Hacker mũ trắng phải được công ty/khách hàng ủy quyền hợp pháp và tuân thủ quy trình bảo mật thông tin nghiêm ngặt.",
        "SAI: Internet Scammer không dựa vào xâm nhập hệ thống mà lừa đảo trực tiếp nạn nhân để chiếm đoạt tiền.",
        "SAI: Lộ dữ liệu cá nhân khách hàng gây thiệt hại nặng về danh tiếng, niềm tin và kéo theo chế tài tuân thủ pháp luật."
      ]
    },
    {
      "id": "c2_q62",
      "level": "expert",
      "tag": "Công cụ & Kỹ thuật",
      "question": "Vì sao việc chỉ áp dụng một biện pháp đơn lẻ là 'yêu cầu người dùng đặt mật khẩu dài 12 ký tự phức tạp' vẫn KHÔNG đủ để ngăn chặn nguy cơ mất tài khoản trong thực tế?",
      "options": [
        "Vì mật khẩu dài 12 ký tự luôn bị tấn công vét cạn giải mã trong dưới 1 giây trên máy tính cá nhân",
        "Vì trình duyệt web hiện đại không thể lưu trữ mật khẩu dài quá 8 ký tự trong bộ nhớ",
        "Vì mật khẩu dù rất mạnh vẫn có thể bị đánh cắp trực tiếp qua Keylogger, nghe lén trên kênh không mã hóa, Phishing/Pharming hoặc chiếm phiên (Session Hijacking)",
        "Vì hàm băm mật mã chỉ hoạt động hiệu quả khi mật khẩu có độ dài ngắn hơn 6 ký tự"
      ],
      "correct": 2,
      "explanation": "Mật khẩu mạnh giúp chống vét cạn và tấn công từ điển, nhưng kẻ tấn công có thể bỏ qua bước bẻ khóa bằng cách thu trực tiếp mật khẩu khi người dùng nhập (Keylogger, Phishing, Sniffing) hoặc chiếm phiên sau khi đăng nhập.",
      "optionExplanations": [
        "SAI: Mật khẩu phức tạp 12 ký tự có không gian tổ hợp cực lớn, hoàn toàn không thể vét cạn trong 1 giây.",
        "SAI: Trình duyệt và hệ thống hiện đại hỗ trợ mật khẩu rất dài mà không bị giới hạn ở 8 ký tự.",
        "ĐÚNG: Đây là bẫy tư duy kinh điển: phòng thủ chỉ dựa vào độ phức tạp mật khẩu không chống được các kênh đánh cắp trực tiếp hoặc chiếm phiên.",
        "SAI: Mật khẩu càng ngắn càng dễ bị phá; hàm băm hoạt động tốt trên mọi độ dài mật khẩu."
      ]
    },
    {
      "id": "c2_q63",
      "level": "expert",
      "tag": "Quy trình tấn công",
      "question": "Khi đối chiếu mô hình 5 giai đoạn tấn công (Trinh sát – Dò quét – Truy cập – Duy trì truy cập – Xóa dấu vết) với mô hình 3 giai đoạn / 8 bước ở mục 1.4, nhận định ánh xạ nào sau đây là chính xác nhất?",
      "options": [
        "Bước Enumeration (Điểm danh mạng) thuộc giai đoạn Xóa dấu vết vì cả hai đều kiểm kê tài nguyên",
        "Bước Pilfering (Khai thác hệ thống) diễn ra trước bước Footprinting để xác định mục tiêu tấn công",
        "Hai mô hình hoàn toàn mâu thuẫn nhau về trình tự kỹ thuật nên không thể ánh xạ giữa các giai đoạn",
        "Giai đoạn 1 (Footprinting → Scanning → Enumeration) tương ứng với Trinh sát và Dò quét; Giai đoạn 2 (Gaining Access → Privilege Escalation → Pilfering) tương ứng với Truy cập, nâng quyền và khai thác; Giai đoạn 3 (Creating Backdoors → Covering Tracks) tương ứng với Duy trì truy cập và Xóa dấu vết"
      ],
      "correct": 3,
      "explanation": "Hai mô hình thực chất mô tả cùng một vòng đời tấn công với mức độ chi tiết khác nhau: 3 giai đoạn lớn (8 bước chi tiết) ánh xạ chặt chẽ sang 5 giai đoạn chuẩn.",
      "optionExplanations": [
        "SAI: Enumeration nằm ở cuối Giai đoạn 1 (thu thập thông tin chi tiết sau Scanning), không liên quan đến Xóa dấu vết.",
        "SAI: Pilfering chỉ xảy ra ở Giai đoạn 2 sau khi đã đột nhập và nâng quyền thành công.",
        "SAI: Hai mô hình bổ trợ cho nhau theo cùng một tiến trình từ thu thập thông tin đến xâm nhập, duy trì và xóa dấu vết.",
        "ĐÚNG: Sự ánh xạ tương ứng 1-1 giữa 8 bước (3 giai đoạn) và 5 giai đoạn phản ánh nhất quán logic của toàn bộ quy trình tấn công mạng."
      ]
    },
    {
      "id": "c2_q64",
      "level": "expert",
      "tag": "Thực tiễn",
      "question": "Một tổ chức giáo dục phát hiện một máy chủ thư viện cũ ít được bảo trì đã bị kẻ xấu chiếm quyền, nhưng dữ liệu trên máy chủ đó không hề bị xóa hay mã hóa đòi tiền chuộc; thay vào đó, lưu lượng mạng từ máy chủ này liên tục gửi gói tin dò quét sang hệ thống tài chính nội bộ và phát tán hàng triệu thư rác ra ngoài. Phân tích nào sau đây phản ánh đúng chiến lược của kẻ tấn công?",
      "options": [
        "Kẻ tấn công mắc lỗi cấu hình nên không thể mã hóa dữ liệu trên máy chủ thư viện",
        "Kẻ tấn công chủ đích duy trì quyền kiểm soát âm thầm để biến máy chủ bị chiếm thành máy tính ma (Zombie/Botnet) và bàn đạp tấn công sâu hơn vào hệ thống giá trị cao hơn",
        "Đây là hoạt động kiểm tra hiệu năng định kỳ của bộ phận bảo trì mạng nhà trường",
        "Kẻ tấn công chỉ đang thực hiện trinh sát thụ động từ bên ngoài vào hệ thống thư viện"
      ],
      "correct": 1,
      "explanation": "Ở giai đoạn Duy trì truy cập, kẻ tấn công không nhất thiết phá hủy máy chủ ít giá trị mà giữ nó hoạt động bình thường để tránh bị chú ý, biến nó thành bot phát tán spam và bàn đạp tấn công vào vùng mạng trọng yếu.",
      "optionExplanations": [
        "SAI: Việc không mã hóa dữ liệu là lựa chọn chiến thuật có chủ đích để giữ quyền kiểm soát ngầm, không phải lỗi cấu hình.",
        "ĐÚNG: Tài liệu nêu rõ kẻ tấn công duy trì truy cập để khai thác tài nguyên (như mạng botnet) và dùng hệ thống đã kiểm soát làm bàn đạp tấn công hệ thống khác.",
        "SAI: Hoạt động bảo trì hợp pháp không bao giờ phát tán hàng triệu thư rác ra Internet.",
        "SAI: Máy chủ đã bị chiếm quyền và phát sinh lưu lượng tấn công chủ động sang hệ thống tài chính, vượt xa trinh sát thụ động."
      ]
    },
    {
      "id": "c2_q65",
      "level": "expert",
      "tag": "Kinh tế - Xã hội",
      "question": "Trong bối cảnh chuyển đổi số mạnh mẽ tại Việt Nam, khi đặt lên bàn cân giữa yêu cầu 'giao diện thân thiện, triển khai nhanh nhiều ứng dụng trên đám mây' và 'đảm bảo an toàn bảo mật, tuân thủ pháp luật', chiến lược quản trị tối ưu nhất cho doanh nghiệp là gì?",
      "options": [
        "Tích hợp bảo mật ngay từ khâu thiết kế và vận hành (phòng thủ nhiều lớp, kiểm thử định kỳ, tuân thủ pháp luật) để bảo vệ đồng thời uy tín, tính sẵn sàng và tốc độ tăng trưởng bền vững",
        "Ưu tiên tối đa tính tiện lợi, tạm bỏ qua bảo mật cho đến khi xảy ra sự cố nghiêm trọng mới đầu tư khắc phục",
        "Ngừng hoàn toàn việc chuyển đổi số và quay lại quản lý hồ sơ hoàn toàn bằng sổ sách giấy truyền thống",
        "Chỉ bảo vệ dữ liệu tài chính mà không cần quan tâm đến danh tiếng hay tính sẵn sàng của dịch vụ khách hàng"
      ],
      "correct": 0,
      "explanation": "Phòng ngừa chủ động luôn có chi phí thấp hơn nhiều so với khắc phục khủng hoảng; tích hợp an toàn thông tin vào quá trình phát triển ứng dụng và hạ tầng giúp doanh nghiệp tăng trưởng số bền vững và tuân thủ pháp luật.",
      "optionExplanations": [
        "ĐÚNG: Cân bằng giữa đổi mới công nghệ và bảo mật nhiều lớp giúp bảo vệ trọn vẹn cả 5 mục tiêu: hạ tầng IT, tài sản trí tuệ, tài chính, dịch vụ sẵn sàng và danh tiếng.",
        "SAI: Đợi sự cố xảy ra mới khắc phục khiến doanh nghiệp hứng chịu thiệt hại kép về chi phí cơ hội, uy tín và chế tài pháp lý.",
        "SAI: Từ bỏ chuyển đổi số làm mất hoàn toàn năng lực cạnh tranh trong nền kinh tế số hiện đại.",
        "SAI: Danh tiếng và dịch vụ sẵn sàng gắn chặt với doanh thu và sự tồn vong của doanh nghiệp, không thể tách rời khỏi dữ liệu tài chính."
      ]
    }
  ]
});
