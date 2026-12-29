window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  id: 7,
  code: "Chương 7",
  title: "Quản lý, Pháp luật & Chính sách ATTT",
  subtitle: "ISO/IEC 27000 (PDCA), Đánh giá rủi ro, Kiểm soát, Luật Việt Nam/Quốc tế & Đạo đức ATTT",
  sourceFile: "bai_5_quan_ly_va_chinh_sach.pdf",
  icon: "⚖️",
  questions: [
    // ==================== NHÓM 1: DỄ (16 CÂU: c7_q01 - c7_q16) ====================
    {
      id: "c7_q01",
      level: "easy",
      tag: "Lý thuyết",
      question: "Trong lĩnh vực An toàn thông tin (ATTT), khái niệm Tài sản (Asset) bao gồm ba nhóm thành phần cơ bản nào sau đây?",
      options: [
        "Ngân sách vận hành, uy tín thương hiệu và hợp đồng thương mại của tổ chức",
        "Hạ tầng điện lực, hệ thống phòng cháy chữa cháy và tòa nhà văn phòng",
        "Phần cứng, phần mềm và thông tin hỗ trợ các hoạt động liên quan đến thông tin",
        "Chính sách nội bộ, văn bản quy phạm pháp luật và quy tắc đạo đức nghề nghiệp"
      ],
      correct: 2,
      explanation: "Theo giáo trình Quản lý ATTT, tài sản (Asset) là thông tin, thiết bị hoặc các thành phần khác hỗ trợ các hoạt động liên quan đến thông tin, được chia thành 3 nhóm chính: phần cứng, phần mềm và thông tin.",
      optionExplanations: [
        "SAI: Ngân sách, uy tín và hợp đồng là tài sản kinh doanh nói chung, không phải cách phân loại 3 nhóm tài sản ATTT cốt lõi trong giáo trình.",
        "SAI: Điện lực, phòng cháy chữa cháy và tòa nhà là hạ tầng vật lý phụ trợ chứ không phải 3 nhóm thành phần cơ bản của tài sản ATTT.",
        "ĐÚNG: Tài sản ATTT gồm phần cứng (máy chủ, thiết bị mạng), phần mềm (hệ điều hành, dịch vụ) và thông tin (dữ liệu khách hàng, nhà cung cấp, kinh doanh).",
        "SAI: Chính sách, pháp luật và đạo đức là các công cụ quản trị và hành lang pháp lý để bảo vệ tài sản, không phải bản thân tài sản ATTT."
      ]
    },
    {
      id: "c7_q02",
      level: "easy",
      tag: "Lý thuyết",
      question: "Quản lý an toàn thông tin (Information Security Management) cần trả lời được 3 câu hỏi cốt lõi nào sau đây?",
      options: [
        "Tài sản nào cần bảo vệ, đe dọa nào có thể xảy ra và biện pháp nào để ứng phó?",
        "Phần mềm nào rẻ nhất, nhân sự nào phụ trách và ngân sách năm sau tăng bao nhiêu?",
        "Hệ điều hành nào phổ biến, đường truyền nào nhanh nhất và máy chủ đặt ở đâu?",
        "Luật nào ban hành sớm nhất, tòa án nào thụ lý và mức phạt hành chính là bao nhiêu?"
      ],
      correct: 0,
      explanation: "Quản lý ATTT là tiến trình đảm bảo các tài sản quan trọng của tổ chức được bảo vệ đầy đủ với chi phí phù hợp, xoay quanh 3 câu hỏi nền tảng: bảo vệ cái gì, chống lại đe dọa gì và dùng biện pháp nào.",
      optionExplanations: [
        "ĐÚNG: Đây chính là 3 câu hỏi cốt lõi của quản lý ATTT: (1) Tài sản nào cần bảo vệ? (2) Những đe dọa nào có thể có? (3) Những biện pháp nào có thể thực hiện để ứng phó?",
        "SAI: Các câu hỏi này thiên về mua sắm và dự toán tài chính thuần túy, bỏ qua trọng tâm nhận diện tài sản và mối đe dọa ATTT.",
        "SAI: Đây là các câu hỏi về thiết kế và vận hành hạ tầng CNTT nói chung, không phản ánh 3 câu hỏi cốt lõi của quản lý ATTT.",
        "SAI: Đây là các câu hỏi hẹp thuộc lĩnh vực tố tụng pháp lý, không bao quát toàn bộ tiến trình quản lý ATTT."
      ]
    },
    {
      id: "c7_q03",
      level: "easy",
      tag: "ISO/IEC 27000",
      question: "Tiền thân của bộ tiêu chuẩn quản lý an toàn thông tin ISO/IEC 27000 là tiêu chuẩn nào được soạn thảo năm 2000?",
      options: [
        "ISO/IEC 9001 về hệ thống quản lý chất lượng tổng thể",
        "ISO/IEC 17799 do tổ chức ISO và IEC phối hợp soạn thảo",
        "ISO/IEC 20000-1 về quản lý dịch vụ công nghệ thông tin",
        "ISO/IEC 15408 về tiêu chí chung đánh giá an toàn CNTT"
      ],
      correct: 1,
      explanation: "Bộ chuẩn ISO/IEC 17799 (soạn thảo năm 2000 bởi ISO và IEC) là tiền thân của bộ ISO/IEC 27000; sau khi chỉnh sửa thành ISO 17799:2005, đến năm 2007 nó được đổi tên thành ISO/IEC 27002.",
      optionExplanations: [
        "SAI: ISO 9001 là tiêu chuẩn quốc tế về hệ thống quản lý chất lượng, không phải tiền thân của bộ ISO/IEC 27000.",
        "ĐÚNG: ISO/IEC 17799 được soạn thảo năm 2000 là tiền thân của ISO/IEC 27000, về sau đổi tên thành ISO/IEC 27002 năm 2007.",
        "SAI: ISO/IEC 20000-1 là tiêu chuẩn về quản lý dịch vụ CNTT (ITSM), thường được tích hợp với ISO 27001 theo hướng dẫn ISO 27013.",
        "SAI: ISO/IEC 15408 (Common Criteria) là tiêu chuẩn đánh giá an toàn sản phẩm CNTT, không phải tiền thân của bộ ISO 27000."
      ]
    },
    {
      id: "c7_q04",
      level: "easy",
      tag: "ISO/IEC 27000",
      question: "Tiêu chuẩn ISO/IEC 27002 (Quy phạm thực hành quản lý an ninh thông tin) bao gồm bao nhiêu điều khuyến nghị?",
      options: [
        "Gồm 54 điều tập trung chủ yếu vào bảo mật mạng máy tính",
        "Gồm 86 điều quy định bắt buộc cho cơ quan hành chính nhà nước",
        "Gồm 100 điều chuyên dùng để cấp chứng chỉ kiểm toán độc lập",
        "Gồm 127 điều cung cấp cái nhìn tổng quan về nhiều lĩnh vực ATTT"
      ],
      correct: 3,
      explanation: "Theo nội dung tài liệu, ISO/IEC 27002 gồm 127 điều, đưa ra các khuyến nghị thực hành cho những người khởi tạo, thực hiện và duy trì an ninh thông tin trong tổ chức.",
      optionExplanations: [
        "SAI: 54 điều không phải số lượng điều của ISO/IEC 27002 và tiêu chuẩn này bao quát nhiều lĩnh vực chứ không chỉ bảo mật mạng.",
        "SAI: 86 là số hiệu Luật ATTT mạng của Việt Nam (86/2015/QH13), không phải số điều của ISO/IEC 27002.",
        "SAI: Chuẩn quy định yêu cầu cho tổ chức chứng nhận và kiểm toán ISMS là ISO/IEC 27006, và số điều của 27002 không phải 100.",
        "ĐÚNG: ISO/IEC 27002 gồm 127 điều, cung cấp nền tảng cơ sở và khuyến nghị thực hành quản lý ATTT hiệu quả trên nhiều lĩnh vực."
      ]
    },
    {
      id: "c7_q05",
      level: "easy",
      tag: "ISO/IEC 27000",
      question: "Trong bộ chuẩn ISO/IEC 27000, tiêu chuẩn nào quy định các yêu cầu đối với Hệ thống quản lý ATTT (ISMS)?",
      options: [
        "ISO/IEC 27001",
        "ISO/IEC 27000",
        "ISO/IEC 27004",
        "ISO/IEC 27005"
      ],
      correct: 0,
      explanation: "ISO/IEC 27001 quy định các yêu cầu (Specification/Requirements) để thiết lập, triển khai, duy trì và cải tiến một Hệ thống quản lý an toàn thông tin (ISMS).",
      optionExplanations: [
        "ĐÚNG: ISO/IEC 27001 chuyên về Hệ thống quản lý ATTT (ISMS – Các yêu cầu), cung cấp thông tin để cài đặt ISMS theo chu trình PDCA.",
        "SAI: ISO/IEC 27000 cung cấp khái quát chung và định nghĩa các thuật ngữ cho cả bộ tiêu chuẩn.",
        "SAI: ISO/IEC 27004 quy định về đo kiểm (Measurements and Metrics) trong quản lý ATTT.",
        "SAI: ISO/IEC 27005 chuyên về Quản lý rủi ro ATTT (ISMS Risk Management) nhằm hỗ trợ ISO 27001."
      ]
    },
    {
      id: "c7_q06",
      level: "easy",
      tag: "ISO/IEC 27000",
      question: "Chu trình PDCA được đề ra trong chuẩn ISO/IEC 27001:2005 nhằm nâng cao hiệu quả hệ thống quản lý ATTT gồm 4 giai đoạn nào?",
      options: [
        "Protect – Detect – Contain – Analyze (Bảo vệ – Phát hiện – Cô lập – Phân tích)",
        "Prevent – Defend – Control – Audit (Ngăn ngừa – Phòng thủ – Kiểm soát – Kiểm toán)",
        "Plan – Do – Check – Act (Lập kế hoạch – Thực thi – Kiểm tra – Hành động)",
        "Prepare – Deploy – Configure – Archive (Chuẩn bị – Triển khai – Cấu hình – Lưu trữ)"
      ],
      correct: 2,
      explanation: "ISO/IEC 27001:2005 áp dụng chu trình PDCA (Plan – Do – Check – Act), tức Lập kế hoạch – Thực thi – Kiểm tra – Hành động để vận hành và cải tiến liên tục ISMS.",
      optionExplanations: [
        "SAI: Đây là các thuật ngữ gần với quy trình ứng cứu sự cố an ninh mạng, không phải viết tắt của chu trình PDCA.",
        "SAI: Các từ Prevent – Defend – Control – Audit không phải tên 4 pha của chu trình quản lý PDCA trong ISO 27001.",
        "ĐÚNG: PDCA là viết tắt của Plan (Lập kế hoạch) – Do (Thực thi) – Check (Kiểm tra) – Act (Hành động).",
        "SAI: Chuẩn bị – Triển khai – Cấu hình – Lưu trữ là các bước kỹ thuật vận hành thiết bị, không phải chu trình PDCA."
      ]
    },
    {
      id: "c7_q07",
      level: "easy",
      tag: "Quản lý rủi ro",
      question: "Bốn phương pháp tiếp cận đánh giá rủi ro ATTT được giới thiệu trong giáo trình gồm những phương pháp nào?",
      options: [
        "Định lượng, Định tính, Bán định lượng và Mô phỏng ngẫu nhiên",
        "Đường cơ sở, Không chính thức, Phân tích chi tiết rủi ro và Kết hợp",
        "Kiểm thử hộp đen, Kiểm thử hộp trắng, Kiểm thử hộp xám và Kiểm toán mã",
        "Phòng ngừa, Phát hiện, Ứng cứu khẩn cấp và Phục hồi sau thảm họa"
      ],
      correct: 1,
      explanation: "Giáo trình trình bày 4 phương pháp tiếp cận đánh giá rủi ro ATTT: Đường cơ sở (Baseline), Không chính thức (Informal), Phân tích chi tiết rủi ro (Detailed) và Kết hợp (Combined).",
      optionExplanations: [
        "SAI: Định lượng và định tính là cách phân loại phương pháp tính toán mức rủi ro, không phải 4 hướng tiếp cận triển khai trong bài học.",
        "ĐÚNG: Bốn phương pháp tiếp cận đánh giá rủi ro ATTT gồm: Baseline (Đường cơ sở), Informal (Không chính thức), Detailed (Phân tích chi tiết) và Combined (Kết hợp).",
        "SAI: Hộp đen, hộp trắng, hộp xám là các phương pháp kiểm thử phần mềm hoặc kiểm thử xâm nhập, không phải 4 phương pháp đánh giá rủi ro.",
        "SAI: Phòng ngừa, phát hiện và phục hồi là nhóm phân loại các biện pháp kiểm soát an ninh, không phải phương pháp đánh giá rủi ro."
      ]
    },
    {
      id: "c7_q08",
      level: "easy",
      tag: "Quản lý rủi ro",
      question: "Phương pháp đường cơ sở (Baseline approach) trong đánh giá rủi ro ATTT phù hợp nhất với đối tượng tổ chức nào?",
      options: [
        "Các cơ quan chính phủ cung cấp dịch vụ thiết yếu trên phạm vi toàn quốc",
        "Các tập đoàn viễn thông vận hành hạ tầng truyền thông trọng yếu quốc gia",
        "Các tổ chức có hệ thống CNTT quy mô vừa và lớn, nhiều phân hệ phức tạp",
        "Các tổ chức có hệ thống CNTT quy mô nhỏ và nguồn lực còn hạn chế"
      ],
      correct: 3,
      explanation: "Phương pháp đường cơ sở áp dụng các kiểm soát cơ bản từ quy tắc thực hành và kinh nghiệm tốt nhất của ngành, ít tốn kém tài nguyên bổ sung nên phù hợp với tổ chức quy mô nhỏ, nguồn lực hạn chế.",
      optionExplanations: [
        "SAI: Cơ quan chính phủ cung cấp dịch vụ thiết yếu cần dùng phương pháp Phân tích chi tiết rủi ro (Detailed risk analysis).",
        "SAI: Tổ chức cung cấp hạ tầng truyền thông quốc gia có yêu cầu an ninh rất cao nên phù hợp với Phân tích chi tiết rủi ro.",
        "SAI: Tổ chức có hệ thống CNTT quy mô vừa và lớn thường phù hợp với Phương pháp kết hợp (Combined approach).",
        "ĐÚNG: Phương pháp đường cơ sở giúp tiết kiệm chi phí đánh giá chính thức và triển khai nhanh, rất phù hợp với tổ chức quy mô nhỏ, nguồn lực hạn chế."
      ]
    },
    {
      id: "c7_q09",
      level: "easy",
      tag: "Quản lý rủi ro",
      question: "Trong quy trình 9 bước phân tích chi tiết rủi ro ATTT, bước đầu tiên (Bước 1) và bước cuối cùng (Bước 9) lần lượt là gì?",
      options: [
        "Bước 1: Mô tả đặc điểm hệ thống; Bước 9: Viết tài liệu kết quả phân tích",
        "Bước 1: Nhận dạng mối đe dọa; Bước 9: Xác định xác suất xuất hiện rủi ro",
        "Bước 1: Phân tích các kiểm soát; Bước 9: Triển khai các biện pháp kỹ thuật",
        "Bước 1: Nhận dạng lỗ hổng bảo mật; Bước 9: Kiểm toán hợp chuẩn hệ thống"
      ],
      correct: 0,
      explanation: "Quy trình 9 bước phân tích chi tiết rủi ro bắt đầu bằng việc hiểu rõ đối tượng bảo vệ ở Bước 1 (Mô tả đặc điểm hệ thống) và kết thúc ở Bước 9 (Viết tài liệu kết quả phân tích – tạo Báo cáo đánh giá rủi ro).",
      optionExplanations: [
        "ĐÚNG: Bước 1 là Mô tả đặc điểm hệ thống (xác định phần cứng, phần mềm, dữ liệu, con người, sứ mệnh) và Bước 9 là Viết tài liệu kết quả phân tích.",
        "SAI: Nhận dạng mối đe dọa là Bước 2 và Xác định xác suất rủi ro là Bước 5 trong quy trình 9 bước.",
        "SAI: Phân tích các kiểm soát là Bước 4, còn triển khai biện pháp thuộc giai đoạn Thực thi quản lý ATTT sau khi đánh giá rủi ro.",
        "SAI: Nhận dạng lỗ hổng bảo mật là Bước 3, còn kiểm toán hợp chuẩn thuộc giai đoạn Thực thi tiếp tục (Follow-up)."
      ]
    },
    {
      id: "c7_q10",
      level: "easy",
      tag: "Thực thi ATTT",
      question: "Trong quản lý ATTT, những biện pháp như xác thực người dùng, trao quyền và kiểm soát truy nhập thuộc nhóm kiểm soát nào?",
      options: [
        "Kiểm soát quản lý (Management controls)",
        "Kiểm soát vận hành (Operational controls)",
        "Kiểm soát kỹ thuật (Technical controls)",
        "Kiểm soát hành chính (Administrative controls)"
      ],
      correct: 2,
      explanation: "Kiểm soát kỹ thuật (Technical controls) liên quan đến việc sử dụng các biện pháp đảm bảo an ninh bằng phần cứng và phần mềm trong hệ thống, điển hình là xác thực, trao quyền và kiểm soát truy nhập.",
      optionExplanations: [
        "SAI: Kiểm soát quản lý tập trung vào chính sách, lập kế hoạch, hướng dẫn và tiêu chuẩn ATTT.",
        "SAI: Kiểm soát vận hành liên quan đến cơ chế và thủ tục thực thi chủ yếu bởi con người nhằm duy trì tính nhất quán trong vận hành.",
        "ĐÚNG: Xác thực, trao quyền và thực thi kiểm soát truy nhập là các ví dụ điển hình của Kiểm soát kỹ thuật dùng phần cứng và phần mềm.",
        "SAI: Kiểm soát hành chính tương đồng với khía cạnh quản lý và thủ tục, không phải cơ chế phần cứng/phần mềm như xác thực và trao quyền."
      ]
    },
    {
      id: "c7_q11",
      level: "easy",
      tag: "Thực thi ATTT",
      question: "Giai đoạn Thực thi tiếp tục (Implementation Follow-up) trong quản lý ATTT bao gồm 4 hoạt động chính nào sau đây?",
      options: [
        "Khảo sát nhu cầu, mua sắm thiết bị, lắp đặt mạng và nghiệm thu dự án",
        "Bảo trì kiểm soát, kiểm tra hợp chuẩn, quản lý thay đổi & cấu hình và xử lý sự cố",
        "Xác định tài sản, nhận dạng đe dọa, phân tích ảnh hưởng và viết báo cáo rủi ro",
        "Soạn thảo luật quốc gia, ban hành nghị định, xét xử tòa án và thi hành án"
      ],
      correct: 1,
      explanation: "Sau khi thực thi các kiểm soát và đào tạo, tổ chức phải lặp lại giai đoạn Thực thi tiếp tục (Follow-up) gồm 4 khía cạnh: Bảo trì, Kiểm tra hợp chuẩn, Quản lý thay đổi & cấu hình và Xử lý sự cố.",
      optionExplanations: [
        "SAI: Đây là các bước triển khai dự án hạ tầng CNTT ban đầu, không phải 4 nội dung của giai đoạn Thực thi tiếp tục.",
        "ĐÚNG: Thực thi tiếp tục (Follow-up) gồm 4 nội dung: Bảo trì các kiểm soát an ninh, Kiểm tra hợp chuẩn, Quản lý thay đổi & cấu hình và Xử lý các sự cố.",
        "SAI: Đây là các bước thuộc giai đoạn Phân tích chi tiết rủi ro diễn ra trước khi thực thi kiểm soát.",
        "SAI: Đây là hoạt động lập pháp và tư pháp của Nhà nước, không thuộc quy trình Thực thi tiếp tục trong quản lý ATTT doanh nghiệp."
      ]
    },
    {
      id: "c7_q12",
      level: "easy",
      tag: "Pháp luật & Chính sách",
      question: "Sự khác biệt cơ bản nhất về cơ chế thực thi giữa Luật (Law) và Đạo đức (Ethics) là gì?",
      options: [
        "Luật chỉ áp dụng cho tổ chức kinh doanh, còn đạo đức chỉ áp dụng cho cá nhân",
        "Luật bắt nguồn từ văn hóa địa phương, còn đạo đức luôn giống nhau ở mọi quốc gia",
        "Luật chỉ quy định các hành vi trên Internet, còn đạo đức áp dụng ngoài đời thực",
        "Luật được thực thi bởi các cơ quan chính quyền, còn đạo đức thì không"
      ],
      correct: 3,
      explanation: "Luật gồm các điều khoản bắt buộc hoặc cấm hành vi cụ thể và được cưỡng chế thực thi bởi các cơ quan chính quyền; trong khi đạo đức định nghĩa hành vi xã hội chấp nhận được và không do cơ quan chính quyền thực thi.",
      optionExplanations: [
        "SAI: Cả luật pháp và đạo đức đều có thể điều chỉnh hành vi của cá nhân lẫn tổ chức.",
        "SAI: Ngược lại, đạo đức thường dựa trên đặc điểm văn hóa nên khác nhau giữa các dân tộc, còn nhiều quy định luật cơ bản mang tính phổ quát.",
        "SAI: Cả luật pháp và đạo đức đều áp dụng trong đời thực lẫn trên không gian mạng.",
        "ĐÚNG: Điểm khác biệt cốt lõi là Luật được thực thi mang tính cưỡng chế bởi cơ quan chính quyền, còn Đạo đức không do cơ quan chính quyền thực thi."
      ]
    },
    {
      id: "c7_q13",
      level: "easy",
      tag: "Pháp luật & Chính sách",
      question: "Năm yêu cầu cơ bản đối với một chính sách ATTT hiệu quả trong tổ chức bao gồm những tiêu chí nào?",
      options: [
        "Phổ biến, Xem xét, Có thể hiểu, Tuân thủ và Áp dụng đồng đều",
        "Bí mật, Độc quyền, Tối ưu hóa, Tự động hóa và Miễn trừ trách nhiệm",
        "Nhanh chóng, Tiết kiệm, Linh hoạt, Tùy biến và Ưu tiên cấp lãnh đạo",
        "Thu thập, Lưu trữ, Mã hóa, Sao lưu dự phòng và Hủy bỏ an toàn"
      ],
      correct: 0,
      explanation: "Để có hiệu lực thực tế, chính sách ATTT phải đáp ứng 5 yêu cầu: Phổ biến (Dissemination), Xem xét (Review), Có thể hiểu (Comprehension), Tuân thủ (Obligation) và Áp dụng đồng đều (Uniform enforcement).",
      optionExplanations: [
        "ĐÚNG: Năm yêu cầu bắt buộc của chính sách ATTT là Phổ biến, Xem xét, Có thể hiểu, Tuân thủ và Áp dụng đồng đều, bình đẳng.",
        "SAI: Chính sách phải được phổ biến rộng rãi cho nhân viên biết chứ không thể giữ bí mật hay miễn trừ trách nhiệm.",
        "SAI: Chính sách tuyệt đối không được ưu tiên cấp lãnh đạo mà phải áp dụng đồng đều với mọi nhân viên kể cả người quản lý.",
        "SAI: Đây là các bước trong vòng đời quản lý dữ liệu, không phải 5 yêu cầu xây dựng và thực thi chính sách ATTT."
      ]
    },
    {
      id: "c7_q14",
      level: "easy",
      tag: "Pháp luật Việt Nam",
      question: "Hai đạo luật nền tảng quan trọng nhất của Việt Nam về bảo đảm an toàn và an ninh trên không gian mạng được đề cập trong tài liệu là gì?",
      options: [
        "Luật Giao dịch điện tử năm 2005 và Luật Viễn thông năm 2009",
        "Luật Sở hữu trí tuệ năm 2005 và Luật Thương mại điện tử năm 2010",
        "Luật An toàn thông tin mạng số 86/2015/QH13 và Luật An ninh mạng số 24/2018/QH14",
        "Luật Công nghệ cao số 21/2008/QH12 và Luật Báo chí số 103/2016/QH13"
      ],
      correct: 2,
      explanation: "Hai đạo luật trụ cột về ATTT tại Việt Nam được nêu rõ trong giáo trình là Luật An toàn thông tin mạng số 86/2015/QH13 (19/11/2015) và Luật An ninh mạng số 24/2018/QH14 (12/6/2018).",
      optionExplanations: [
        "SAI: Đây là các đạo luật liên quan đến giao dịch số và hạ tầng viễn thông, không phải hai đạo luật trụ cột trực tiếp về ATTT và an ninh mạng nêu trong bài.",
        "SAI: Luật Sở hữu trí tuệ tập trung vào bản quyền và sáng chế, không phải hai luật chuyên ngành chính về ATTT mạng và An ninh mạng.",
        "ĐÚNG: Luật An toàn thông tin mạng số 86/2015/QH13 và Luật An ninh mạng số 24/2018/QH14 là hai văn bản luật trọng tâm về ATTT tại Việt Nam.",
        "SAI: Luật Công nghệ cao và Luật Báo chí điều chỉnh các lĩnh vực khác, không phải hai đạo luật nền tảng chuyên biệt về ATTT trong giáo trình."
      ]
    },
    {
      id: "c7_q15",
      level: "easy",
      tag: "Pháp luật quốc tế",
      question: "Đạo luật Computer Fraud and Abuse Act of 1986 (CFAA) của Hoa Kỳ chủ yếu điều chỉnh nhóm hành vi nào?",
      options: [
        "Bảo vệ bí mật hồ sơ bệnh án và thông tin bảo hiểm y tế cá nhân",
        "Các tội phạm lừa đảo và hành vi lạm dụng, xâm nhập hệ thống máy tính",
        "Hạn chế xuất khẩu công nghệ mật mã và thiết bị xử lý thông tin quân sự",
        "Quyền công dân được yêu cầu tiếp cận các tài liệu công khai của chính phủ"
      ],
      correct: 1,
      explanation: "Computer Fraud and Abuse Act of 1986 (CFAA) là đạo luật tiêu biểu của Mỹ thuộc nhóm luật về tội phạm máy tính, quy định chế tài với hành vi lừa đảo và lạm dụng máy tính.",
      optionExplanations: [
        "SAI: Bảo vệ dữ liệu y tế của người bệnh là phạm vi điều chỉnh của đạo luật HIPAA năm 1996.",
        "ĐÚNG: CFAA 1986 (Computer Fraud and Abuse Act) là luật của Mỹ quy định về các tội phạm lừa đảo và lạm dụng máy tính.",
        "SAI: Hạn chế xuất khẩu và phòng chống gián điệp công nghệ thuộc nhóm Economic Espionage Act 1996 và SAFE Act 1999.",
        "SAI: Quyền tiếp cận thông tin công khai không gây hại an ninh quốc gia thuộc Luật tự do thông tin (FOIA 1966)."
      ]
    },
    {
      id: "c7_q16",
      level: "easy",
      tag: "Đạo đức ATTT",
      question: "Theo tài liệu, Hiệp hội An toàn thông tin Việt Nam đã công bố Bộ Quy tắc ứng xử ATTT vào thời điểm nào?",
      options: [
        "Vào năm 2000 cùng thời điểm ra đời chuẩn ISO/IEC 17799",
        "Vào năm 2006 cùng thời điểm ban hành Luật Công nghệ thông tin",
        "Vào năm 2018 cùng thời điểm thông qua Luật An ninh mạng",
        "Vào đầu năm 2015 với các quy tắc và khuyến nghị về việc không được làm"
      ],
      correct: 3,
      explanation: "Hiệp hội ATTT Việt Nam đã công bố Bộ Quy tắc ứng xử ATTT vào đầu năm 2015, đưa ra các quy tắc và khuyến nghị về những việc không được làm cho thành viên và nhân viên hoạt động trong lĩnh vực ATTT.",
      optionExplanations: [
        "SAI: Năm 2000 là năm ISO/IEC 17799 được soạn thảo, không phải năm Hiệp hội ATTT Việt Nam công bố Bộ Quy tắc ứng xử.",
        "SAI: Năm 2006 là năm ban hành Luật CNTT số 67/2006/QH11, không phải năm công bố Bộ Quy tắc ứng xử ATTT.",
        "SAI: Năm 2018 là năm Quốc hội ban hành Luật An ninh mạng 24/2018/QH14.",
        "ĐÚNG: Đầu năm 2015, Hiệp hội ATTT Việt Nam đã công bố Bộ Quy tắc ứng xử ATTT mang tính định hướng và khuyến nghị đạo đức nghề nghiệp."
      ]
    },

    // ==================== NHÓM 2: TRUNG BÌNH (20 CÂU: c7_q17 - c7_q36) ====================
    {
      id: "c7_q17",
      level: "medium",
      tag: "Lý thuyết",
      question: "Vì sao quá trình quản lý ATTT trong một tổ chức KHÔNG thể thực hiện một lần duy nhất mà phải tiến hành liên tục theo chu trình?",
      options: [
        "Vì các tiêu chuẩn quốc tế bắt buộc doanh nghiệp phải thay mới toàn bộ máy chủ mỗi năm",
        "Vì công nghệ và môi trường xuất hiện rủi ro thay đổi nhanh chóng theo thời gian",
        "Vì các biện pháp kỹ thuật như tường lửa sẽ tự động ngừng hoạt động sau mỗi quý",
        "Vì luật pháp yêu cầu doanh nghiệp phải viết lại toàn bộ chính sách nội bộ hàng tháng"
      ],
      correct: 1,
      explanation: "Quá trình quản lý ATTT phải được thực hiện liên tục theo chu trình (như PDCA) do sự thay đổi nhanh chóng của công nghệ, cấu trúc hệ thống và môi trường xuất hiện các mối đe dọa, lỗ hổng mới.",
      optionExplanations: [
        "SAI: Các tiêu chuẩn như ISO 27001 không yêu cầu thay mới toàn bộ máy chủ hàng năm mà yêu cầu giám sát, đánh giá và cải tiến liên tục.",
        "ĐÚNG: Sự biến đổi nhanh chóng của công nghệ và môi trường rủi ro khiến các kiểm soát hiện có có thể trở nên lỗi thời, đòi hỏi quản lý liên tục theo chu trình.",
        "SAI: Thiết bị kỹ thuật không tự ngừng hoạt động định kỳ theo quý, nhưng quy tắc và bản vá của chúng cần được cập nhật trước đe dọa mới.",
        "SAI: Luật pháp không bắt buộc viết lại toàn bộ chính sách hàng tháng; chính sách chỉ cần rà soát định kỳ hoặc khi có thay đổi lớn."
      ]
    },
    {
      id: "c7_q18",
      level: "medium",
      tag: "ISO/IEC 27000",
      question: "Nhận định nào sau đây mô tả ĐÚNG lịch sử phát triển giữa bộ tiêu chuẩn Anh BS 7799, ISO/IEC 17799, ISO/IEC 27001 và ISO/IEC 27002?",
      options: [
        "ISO 27001 phát triển từ BS 7799:2, còn ISO 27002 đổi tên từ ISO 17799 và phát triển từ BS 7799:1",
        "ISO 27001 đổi tên từ ISO 17799, còn ISO 27002 là tiêu chuẩn mới hoàn toàn không liên quan BS 7799",
        "Cả ISO 27001 và ISO 27002 đều được sáp nhập từ ISO 27005 và BS 7799:2 vào năm 2010",
        "ISO 17799 được đổi tên thành ISO 27006 vào năm 2007 để chuyên về kiểm toán chứng nhận"
      ],
      correct: 0,
      explanation: "Theo bảng tổng hợp bộ chuẩn ISO/IEC 27000 trong tài liệu: ISO/IEC 27001 (2005) được xây dựng từ BS 7799:2, còn ISO/IEC 27002 (2007) được đổi tên từ ISO/IEC 17799 và xây dựng từ BS 7799:1.",
      optionExplanations: [
        "ĐÚNG: ISO 27001 kế thừa từ BS 7799:2 (đặc tả ISMS), còn ISO 27002 đổi tên từ ISO/IEC 17799:2005 vốn kế thừa từ BS 7799:1 (quy phạm thực hành).",
        "SAI: Ngược lại, ISO 27002 mới là tiêu chuẩn đổi tên từ ISO 17799 và có nguồn gốc từ BS 7799:1.",
        "SAI: ISO 27005 (2008) là chuẩn quản lý rủi ro ra đời sau để hỗ trợ ISO 27001, không phải nguồn gốc của 27001 và 27002.",
        "SAI: ISO 17799 được đổi tên thành ISO 27002 năm 2007, không phải ISO 27006."
      ]
    },
    {
      id: "c7_q19",
      level: "medium",
      tag: "ISO/IEC 27000",
      question: "Phát biểu nào sau đây ghép nối CHÍNH XÁC tên chuẩn con trong họ ISO/IEC 27000 với đúng chức năng của nó?",
      options: [
        "ISO/IEC 27003 quy định các yêu cầu bắt buộc đối với tổ chức chứng nhận ISMS",
        "ISO/IEC 27004 hướng dẫn chi tiết từng phương pháp định lượng rủi ro duy nhất",
        "ISO/IEC 27005 quy định danh mục thuật ngữ chung cho toàn bộ họ ISO 27000",
        "ISO/IEC 27006 quy định yêu cầu cho các tổ chức cung cấp kiểm toán và chứng nhận ISMS"
      ],
      correct: 3,
      explanation: "Trong bộ chuẩn ISO/IEC 27000: 27000 là thuật ngữ, 27003 là hướng dẫn thực thi ISMS, 27004 là đo kiểm, 27005 là quản lý rủi ro (không áp đặt một phương pháp cụ thể) và 27006 là yêu cầu đối với tổ chức chứng nhận & kiểm toán ISMS.",
      optionExplanations: [
        "SAI: ISO/IEC 27003 là Hướng dẫn thực thi hệ thống quản lý ATTT (Implementation Guidelines), không phải chuẩn dành cho tổ chức chứng nhận.",
        "SAI: ISO/IEC 27004 là Quản lý ATTT – Đo kiểm (Measurements and Metrics), không phải chuẩn quy định phương pháp rủi ro.",
        "SAI: Chuẩn định nghĩa thuật ngữ chung là ISO/IEC 27000; còn ISO/IEC 27005 là chuẩn Quản lý rủi ro ATTT.",
        "ĐÚNG: ISO/IEC 27006:2007 đặt ra các yêu cầu đối với tổ chức kiểm toán và chứng nhận ISMS nhằm hỗ trợ công nhận năng lực của các tổ chức này."
      ]
    },
    {
      id: "c7_q20",
      level: "medium",
      tag: "ISO/IEC 27000",
      question: "Điểm lưu ý quan trọng về bản chất của tiêu chuẩn ISO/IEC 27001 khi doanh nghiệp sử dụng để triển khai ISMS là gì?",
      options: [
        "ISO 27001 cung cấp mã nguồn và cấu hình tường lửa mẫu cho từng loại hệ điều hành",
        "ISO 27001 bắt buộc mọi doanh nghiệp phải dùng chung một phần mềm quản lý rủi ro",
        "ISO 27001 chỉ tập trung vào các phần việc phải thực hiện mà không chỉ cách thức thực hiện",
        "ISO 27001 thay thế hoàn toàn nhu cầu tham chiếu ISO/IEC 27002 và luật pháp quốc gia"
      ],
      correct: 2,
      explanation: "Giáo trình nhấn mạnh: ISO/IEC 27001 cung cấp thông tin để cài đặt ISMS và thực thi yêu cầu của ISO 27002, nhưng nó chỉ tập trung vào các phần việc phải thực hiện (what to do) chứ không chỉ cách thức thực hiện chi tiết (how to do).",
      optionExplanations: [
        "SAI: ISO 27001 là tiêu chuẩn quản lý mang tính trung lập công nghệ, không cung cấp mã nguồn hay cấu hình thiết bị cụ thể.",
        "SAI: Cả ISO 27001 lẫn ISO 27005 đều không bắt buộc dùng một phần mềm hay phương pháp đánh giá rủi ro duy nhất nào.",
        "ĐÚNG: ISO 27001 chỉ xác định các yêu cầu và phần việc cần hoàn thành cho ISMS, còn cách thức triển khai cụ thể do tổ chức tự lựa chọn phù hợp bối cảnh.",
        "SAI: ISO 27001 hoạt động song hành với ISO 27002 và tổ chức vẫn luôn phải tuân thủ đầy đủ luật pháp sở tại."
      ]
    },
    {
      id: "c7_q21",
      level: "medium",
      tag: "ISO/IEC 27000",
      question: "Theo phân chia chi tiết chu trình PDCA của ISO/IEC 27001:2005 trong giáo trình, hoạt động nào sau đây thuộc pha Thực thi (Do) chứ KHÔNG thuộc pha Lập kế hoạch (Plan)?",
      options: [
        "Đề ra phạm vi của ISMS và chuẩn bị tuyên bố/báo cáo áp dụng",
        "Thực thi các chương trình đào tạo chuyên môn, giáo dục ý thức và thủ tục phản ứng sự cố",
        "Đề ra hướng tiếp cận đánh giá rủi ro, nhận dạng và đánh giá các rủi ro",
        "Nhận dạng các lựa chọn xử lý rủi ro và lựa chọn các mục tiêu kiểm soát"
      ],
      correct: 1,
      explanation: "Trong ISO/IEC 27001:2005, pha Do gồm: xây dựng & thực thi kế hoạch xử lý rủi ro, thực thi kiểm soát, thực thi đào tạo chuyên môn & giáo dục ý thức, quản lý hoạt động/tài nguyên, và thực thi thủ tục phát hiện & phản ứng sự cố.",
      optionExplanations: [
        "SAI: Đề ra phạm vi ISMS và chuẩn bị tuyên bố áp dụng (Statement of Applicability) là công việc thuộc pha Plan.",
        "ĐÚNG: Đào tạo chuyên môn, giáo dục ý thức ATTT và thực thi thủ tục phát hiện, phản ứng sự cố an ninh đều nằm trong pha Do.",
        "SAI: Xác định hướng tiếp cận đánh giá rủi ro, nhận dạng và đánh giá rủi ro thuộc pha Plan.",
        "SAI: Đánh giá lựa chọn xử lý rủi ro và lựa chọn mục tiêu/biện pháp kiểm soát thuộc pha Plan."
      ]
    },
    {
      id: "c7_q22",
      level: "medium",
      tag: "ISO/IEC 27000",
      question: "Trong chu trình PDCA của ISO/IEC 27001:2005, sự khác biệt chính giữa pha Check (Kiểm tra) và pha Act (Hành động) là gì?",
      options: [
        "Check thực hiện giám sát, kiểm toán nội bộ và đánh giá hiệu quả; Act thực hiện cải tiến, sửa chữa và ngăn chặn",
        "Check soạn thảo chính sách và tuyên bố áp dụng; Act tổ chức đào tạo nhận thức cho nhân viên mới",
        "Check tiến hành phân tích rủi ro lần đầu; Act lập danh sách tài sản phần cứng và phần mềm",
        "Check triển khai biện pháp kỹ thuật; Act ghi nhận nhật ký các sự kiện ảnh hưởng đến ISMS"
      ],
      correct: 0,
      explanation: "Pha Check tập trung vào giám sát, đánh giá thường xuyên hiệu quả ISMS, kiểm toán nội bộ, rà soát của lãnh đạo và ghi nhận sự kiện; còn pha Act thực hiện các cải tiến, hành động sửa chữa/ngăn chặn và áp dụng bài học kinh nghiệm.",
      optionExplanations: [
        "ĐÚNG: Check đo lường, giám sát và kiểm toán để phát hiện điểm chưa phù hợp; Act hành động khắc phục, phòng ngừa và cải tiến liên tục ISMS.",
        "SAI: Soạn thảo chính sách/tuyên bố áp dụng thuộc pha Plan, còn đào tạo nhận thức thuộc pha Do.",
        "SAI: Phân tích rủi ro và nhận dạng tài sản ban đầu thuộc pha Plan, không phải Check và Act.",
        "SAI: Triển khai biện pháp kỹ thuật thuộc pha Do, còn ghi lại hành động và sự kiện ảnh hưởng đến ISMS thuộc pha Check."
      ]
    },
    {
      id: "c7_q23",
      level: "medium",
      tag: "Quản lý rủi ro",
      question: "Nhược điểm cốt lõi của Phương pháp đường cơ sở (Baseline approach) khi áp dụng một mức chuẩn chung cho nhiều tổ chức khác nhau là gì?",
      options: [
        "Đòi hỏi đội ngũ chuyên gia đánh giá rủi ro trình độ rất cao và mất nhiều năm thực hiện",
        "Không thể triển khai đồng loạt cùng một nhóm biện pháp trên nhiều hệ thống tương tự",
        "Chỉ đánh giá được lỗ hổng phần mềm mà hoàn toàn bỏ qua phần cứng và quy trình",
        "Mức đường cơ sở chung dễ không phù hợp: đặt quá cao gây tốn kém, đặt quá thấp gây mất an toàn"
      ],
      correct: 3,
      explanation: "Phương pháp đường cơ sở không xem xét kỹ điều kiện phát sinh rủi ro đặc thù của từng tổ chức; do đó mức chuẩn chung có thể quá cao (gây lãng phí chi phí) hoặc quá thấp (để lọt rủi ro nghiêm trọng).",
      optionExplanations: [
        "SAI: Đòi hỏi chuyên gia trình độ cao và tốn nhiều thời gian là nhược điểm của Phương pháp phân tích chi tiết rủi ro (Detailed), không phải Baseline.",
        "SAI: Triển khai cùng nhóm biện pháp trên nhiều hệ thống thực chất lại là ưu điểm của Phương pháp đường cơ sở.",
        "SAI: Baseline dựa trên quy tắc thực hành và tài liệu cơ bản bao quát cả kỹ thuật lẫn vận hành, không chỉ riêng phần mềm.",
        "ĐÚNG: Do không xét điều kiện riêng của từng hệ thống, mức Baseline chung dễ bị lệch: quá cao sẽ lãng phí nguồn lực, quá thấp sẽ gây mất an toàn."
      ]
    },
    {
      id: "c7_q24",
      level: "medium",
      tag: "Quản lý rủi ro",
      question: "So với phương pháp đường cơ sở, Phương pháp không chính thức (Informal approach) có ưu điểm và nhược điểm đặc trưng nào?",
      options: [
        "Ưu điểm: toàn diện tuyệt đối mọi tài sản; Nhược điểm: chi phí cao nhất trong 4 phương pháp",
        "Ưu điểm: không cần bất kỳ chuyên gia nào; Nhược điểm: phải chờ cấp chính phủ phê duyệt",
        "Ưu điểm: đánh giá sát thực tế hệ thống hơn Baseline; Nhược điểm: không toàn diện và dễ phụ thuộc quan điểm cá nhân",
        "Ưu điểm: tự động hóa 100% bằng công cụ quét; Nhược điểm: không áp dụng được cho doanh nghiệp vừa và nhỏ"
      ],
      correct: 2,
      explanation: "Phương pháp không chính thức sử dụng kiến thức chuyên gia nội bộ hoặc tư vấn ngoài để phân tích trực tiếp hệ thống nên chính xác hơn Baseline và chi phí thấp, nhưng không toàn diện và kết quả dễ mang tính chủ quan.",
      optionExplanations: [
        "SAI: Đánh giá toàn diện và chi phí lớn nhất là đặc trưng của Phương pháp phân tích chi tiết rủi ro (Detailed), không phải Informal.",
        "SAI: Phương pháp không chính thức dựa trực tiếp vào kiến thức chuyên gia nội bộ hoặc nhà tư vấn bên ngoài, và không cần chính phủ phê duyệt.",
        "ĐÚNG: Nhờ có phân tích hệ thống cụ thể nên kiểm soát phù hợp hơn Baseline, nhưng do không toàn diện nên có thể bỏ sót rủi ro và phụ thuộc quan điểm cá nhân.",
        "SAI: Informal thực hiện dựa trên kinh nghiệm con người/chuyên gia và rất phù hợp với tổ chức quy mô nhỏ và vừa."
      ]
    },
    {
      id: "c7_q25",
      level: "medium",
      tag: "Thực tiễn",
      question: "Trong thực tế, vì sao các cơ quan chính phủ cung cấp dịch vụ công thiết yếu hoặc doanh nghiệp hạ tầng truyền thông quốc gia thường ưu tiên Phương pháp phân tích chi tiết rủi ro?",
      options: [
        "Vì phương pháp này triển khai nhanh nhất và không tốn chi phí nhân sự chuyên gia",
        "Vì nó xem xét toàn diện, lý giải rõ ràng chi phí kiểm soát và hỗ trợ tốt khi nâng cấp hệ thống",
        "Vì nó cho phép bỏ qua bước nhận dạng lỗ hổng và mối đe dọa để tập trung vào mua sắm thiết bị",
        "Vì đây là phương pháp duy nhất không gặp bất kỳ nguy cơ chậm trễ nào khi ứng phó sự cố"
      ],
      correct: 1,
      explanation: "Phân tích chi tiết rủi ro (Detailed risk analysis) đánh giá toàn diện, giúp lý giải minh bạch chi phí đầu tư kiểm soát và cung cấp hồ sơ tốt nhất để quản lý an ninh khi hệ thống lớn được nâng cấp, sửa đổi.",
      optionExplanations: [
        "SAI: Ngược lại, phương pháp này đòi hỏi chi phí lớn về thời gian, nguồn lực và kiến thức chuyên gia trình độ cao.",
        "ĐÚNG: Hệ thống trọng yếu quốc gia cần đánh giá toàn diện để chứng minh cơ sở chi phí ngân sách và duy trì an ninh bền vững khi nâng cấp hệ thống.",
        "SAI: Nhận dạng tài sản, mối đe dọa và lỗ hổng là các giai đoạn cốt lõi không thể thiếu của phân tích chi tiết rủi ro.",
        "SAI: Một nhược điểm nổi bật của phân tích chi tiết rủi ro là có thể gây chậm trễ trong việc đưa ra các biện pháp xử lý rủi ro kịp thời."
      ]
    },
    {
      id: "c7_q26",
      level: "medium",
      tag: "Quản lý rủi ro",
      question: "Trình tự 3 giai đoạn triển khai đúng của Phương pháp kết hợp (Combined approach) trong đánh giá rủi ro ATTT là gì?",
      options: [
        "Đường cơ sở cho toàn hệ thống → Không chính thức cho thành phần trọng yếu/rủi ro cao → Phân tích chi tiết toàn diện",
        "Phân tích chi tiết toàn hệ thống → Không chính thức cho thành phần phụ → Đường cơ sở cho máy chủ lõi",
        "Không chính thức cho nhân sự mới → Phân tích chi tiết cho mạng nội bộ → Bỏ qua đường cơ sở để tiết kiệm",
        "Đường cơ sở cho máy chủ lõi → Phân tích chi tiết cho máy trạm nhân viên → Không chính thức khi xảy ra sự cố"
      ],
      correct: 0,
      explanation: "Phương pháp kết hợp triển khai theo lộ trình tăng dần độ sâu: (1) Áp dụng Baseline cho mọi thành phần để bảo vệ nhanh; (2) Đánh giá Informal cho các thành phần rủi ro cao/trọng yếu; (3) Đánh giá Detailed toàn diện theo thời gian.",
      optionExplanations: [
        "ĐÚNG: Trình tự 3 bước chuẩn của Combined là Baseline toàn hệ thống → Informal cho phần trọng yếu/rủi ro cao → Detailed toàn diện.",
        "SAI: Làm phân tích chi tiết trước rồi mới quay lại đường cơ sở đi ngược hoàn toàn mục tiêu bảo vệ nhanh từ đầu của phương pháp kết hợp.",
        "SAI: Phương pháp kết hợp tích hợp cả 3 phương pháp (Baseline, Informal, Detailed), không bỏ qua Baseline.",
        "SAI: Máy chủ lõi mang rủi ro cao cần được đánh giá sâu (Informal rồi Detailed), không phải chỉ áp dụng Baseline đơn giản."
      ]
    },
    {
      id: "c7_q27",
      level: "medium",
      tag: "Quản lý rủi ro",
      question: "Trong quy trình 9 bước phân tích chi tiết rủi ro ATTT, thứ tự logic chính xác từ Bước 3 đến Bước 7 là gì?",
      options: [
        "Phân tích ảnh hưởng → Nhận dạng lỗ hổng → Xác định rủi ro → Phân tích kiểm soát → Xác định xác suất",
        "Xác định rủi ro → Phân tích kiểm soát → Nhận dạng lỗ hổng → Xác định xác suất → Phân tích ảnh hưởng",
        "Phân tích kiểm soát → Xác định xác suất → Nhận dạng lỗ hổng → Xác định rủi ro → Phân tích ảnh hưởng",
        "Nhận dạng lỗ hổng → Phân tích kiểm soát → Xác định xác suất rủi ro → Phân tích ảnh hưởng → Xác định rủi ro"
      ],
      correct: 3,
      explanation: "Trình tự chuẩn 9 bước là: (1) Mô tả đặc điểm hệ thống, (2) Nhận dạng mối đe dọa, (3) Nhận dạng lỗ hổng, (4) Phân tích kiểm soát, (5) Xác định xác suất rủi ro, (6) Phân tích ảnh hưởng, (7) Xác định rủi ro, (8) Đề xuất kiểm soát, (9) Viết tài liệu.",
      optionExplanations: [
        "SAI: Không thể xác định rủi ro trước khi biết các kiểm soát hiện có và xác suất xảy ra rủi ro.",
        "SAI: Xác định rủi ro (Bước 7) phải là kết quả tổng hợp sau khi đã có xác suất (Bước 5) và ảnh hưởng (Bước 6).",
        "SAI: Phải nhận dạng lỗ hổng (Bước 3) trước khi phân tích kiểm soát (Bước 4) và xác định xác suất rủi ro (Bước 5).",
        "ĐÚNG: Từ Bước 3 đến Bước 7 lần lượt là: Nhận dạng lỗ hổng → Phân tích kiểm soát → Xác định xác suất → Phân tích ảnh hưởng → Xác định rủi ro."
      ]
    },
    {
      id: "c7_q28",
      level: "medium",
      tag: "Quản lý rủi ro",
      question: "Theo mô tả Đầu vào (Input) – Đầu ra (Output) của 9 bước phân tích chi tiết rủi ro trong giáo trình, hai bước nào được ghi nhận phần Đầu vào bổ sung là \"Không\"?",
      options: [
        "Bước 1 (Mô tả đặc điểm hệ thống) và Bước 2 (Nhận dạng mối đe dọa)",
        "Bước 4 (Phân tích các kiểm soát) và Bước 5 (Xác định xác suất rủi ro)",
        "Bước 8 (Đề xuất các kiểm soát) và Bước 9 (Viết tài liệu kết quả phân tích)",
        "Bước 6 (Phân tích các ảnh hưởng) và Bước 7 (Xác định các rủi ro)"
      ],
      correct: 2,
      explanation: "Trong slide bài giảng về 9 bước phân tích chi tiết rủi ro, Bước 8 (Đề xuất các kiểm soát) và Bước 9 (Viết tài liệu kết quả phân tích) có Đầu vào là \"Không\" vì chúng chỉ tổng hợp trực tiếp kết quả từ các bước trước để xuất ra đề xuất và báo cáo đánh giá rủi ro.",
      optionExplanations: [
        "SAI: Bước 1 có đầu vào là phần cứng/phần mềm/dữ liệu/con người/sứ mệnh; Bước 2 có đầu vào là lịch sử tấn công và dữ liệu từ tổ chức ATTT/truyền thông.",
        "SAI: Bước 4 có đầu vào là các kiểm soát hiện có và lập kế hoạch; Bước 5 có đầu vào là động cơ/khả năng đe dọa, bản chất lỗ hổng và kiểm soát hiện có.",
        "ĐÚNG: Bước 8 (ra: đề xuất biện pháp xử lý, kiểm soát) và Bước 9 (ra: báo cáo đánh giá rủi ro) đều ghi nhận đầu vào ngoài là \"Không\".",
        "SAI: Bước 6 nhận đầu vào là phân tích ảnh hưởng sứ mệnh và tính nhạy cảm/tầm quan trọng dữ liệu; Bước 7 nhận khả năng khai thác, ảnh hưởng và sự phù hợp kiểm soát."
      ]
    },
    {
      id: "c7_q29",
      level: "medium",
      tag: "Thực thi ATTT",
      question: "Điểm phân biệt đặc trưng nhất giữa Kiểm soát vận hành (Operational controls) và Kiểm soát kỹ thuật (Technical controls) là gì?",
      options: [
        "Kiểm soát vận hành chỉ áp dụng ở cấp giám đốc, còn kiểm soát kỹ thuật chỉ dùng cho khách hàng",
        "Kiểm soát vận hành gồm các cơ chế và thủ tục thực thi chủ yếu bởi con người, còn kiểm soát kỹ thuật thực thi bằng phần cứng và phần mềm",
        "Kiểm soát vận hành dùng để phát hiện sự cố sau khi xảy ra, còn kiểm soát kỹ thuật chỉ dùng để sao lưu dữ liệu",
        "Kiểm soát vận hành bắt buộc phải thuê đơn vị kiểm toán ngoài, còn kiểm soát kỹ thuật do nhân viên tự viết"
      ],
      correct: 1,
      explanation: "Theo phân loại kiểm soát trong giáo trình: Kiểm soát vận hành (Operational) liên quan đến các cơ chế và thủ tục được thực thi chủ yếu bởi con người hơn là hệ thống; trong khi Kiểm soát kỹ thuật (Technical) sử dụng phần cứng và phần mềm.",
      optionExplanations: [
        "SAI: Kiểm soát vận hành áp dụng rộng rãi cho đội ngũ vận hành và nhân viên hàng ngày, không chỉ riêng cấp giám đốc.",
        "ĐÚNG: Operational controls tập trung vào quy trình, thủ tục do con người thực thi nhất quán; Technical controls triển khai bằng phần cứng và phần mềm trong hệ thống.",
        "SAI: Khả năng phát hiện và phục hồi thuộc nhóm Detection and recovery controls, có thể kết hợp cả biện pháp kỹ thuật lẫn vận hành.",
        "SAI: Tổ chức tự triển khai và duy trì kiểm soát vận hành hàng ngày, không bắt buộc thuê kiểm toán ngoài thực thi."
      ]
    },
    {
      id: "c7_q30",
      level: "medium",
      tag: "Thực thi ATTT",
      question: "Nhóm kiểm soát nào sau đây được định nghĩa là \"các kiểm soát chung ở lớp dưới, có quan hệ với và được sử dụng bởi nhiều kiểm soát khác\"?",
      options: [
        "Kiểm soát hỗ trợ (Supportive controls)",
        "Kiểm soát ngăn ngừa (Preventive controls)",
        "Kiểm soát phát hiện và phục hồi (Detection and recovery controls)",
        "Kiểm soát quản lý (Management controls)"
      ],
      correct: 0,
      explanation: "Kiểm soát hỗ trợ (Supportive controls) đóng vai trò là nền tảng chung ở lớp dưới, được nhiều kiểm soát khác sử dụng (ví dụ hạ tầng định danh cơ bản hoặc nền tảng ghi nhật ký dùng chung).",
      optionExplanations: [
        "ĐÚNG: Kiểm soát hỗ trợ (Supportive controls) là các kiểm soát chung ở lớp dưới, có mối liên hệ và làm nền tảng cho nhiều kiểm soát khác.",
        "SAI: Kiểm soát ngăn ngừa tập trung ngăn chặn vi phạm an ninh bằng cách khắc chế nỗ lực vi phạm chính sách hoặc khai thác lỗ hổng.",
        "SAI: Kiểm soát phát hiện và phục hồi tập trung cảnh báo vi phạm an ninh và cung cấp biện pháp khôi phục tài nguyên bị ảnh hưởng.",
        "SAI: Kiểm soát quản lý tập trung vào chính sách, lập kế hoạch, hướng dẫn và chuẩn ATTT ở tầng quản trị."
      ]
    },
    {
      id: "c7_q31",
      level: "medium",
      tag: "Thực thi ATTT",
      question: "Trong 7 bước Thực thi quản lý ATTT, bước \"Thực hiện phân tích lợi ích – chi phí\" đứng ngay trước bước nào sau đây?",
      options: [
        "Bước 1: Sắp xếp các hành động theo trật tự ưu tiên",
        "Bước 2: Đánh giá các lựa chọn kiểm soát được khuyến nghị",
        "Bước 6: Xây dựng kế hoạch đảm bảo an toàn",
        "Bước 4: Lựa chọn các kiểm soát"
      ],
      correct: 3,
      explanation: "7 bước thực thi quản lý ATTT gồm: (1) Sắp xếp ưu tiên → (2) Đánh giá lựa chọn kiểm soát khuyến nghị → (3) Phân tích lợi ích – chi phí → (4) Lựa chọn các kiểm soát → (5) Giao trách nhiệm → (6) Xây dựng kế hoạch đảm bảo an toàn → (7) Thực thi các kiểm soát đã chọn.",
      optionExplanations: [
        "SAI: Sắp xếp các hành động theo trật tự ưu tiên là Bước 1, diễn ra trước phân tích lợi ích – chi phí (Bước 3).",
        "SAI: Đánh giá lựa chọn kiểm soát khuyến nghị là Bước 2, làm đầu vào trước khi thực hiện Bước 3 (phân tích lợi ích – chi phí).",
        "SAI: Xây dựng kế hoạch đảm bảo an toàn là Bước 6, diễn ra sau khi đã lựa chọn kiểm soát (Bước 4) và giao trách nhiệm (Bước 5).",
        "ĐÚNG: Sau khi phân tích lợi ích – chi phí (Bước 3), tổ chức có cơ sở kinh tế để thực hiện Bước 4 là Lựa chọn các kiểm soát phù hợp."
      ]
    },
    {
      id: "c7_q32",
      level: "medium",
      tag: "Thực thi ATTT",
      question: "Trong giai đoạn Thực thi tiếp tục (Follow-up), hoạt động Quản lý cấu hình (Configuration Management) mang lại lợi ích trực tiếp và thiết thực nhất nào khi hệ thống thay đổi?",
      options: [
        "Thay thế hoàn toàn quy trình đào tạo nâng cao ý thức ATTT cho nhân viên văn phòng",
        "Ngăn chặn tuyệt đối mọi cuộc tấn công từ chối dịch vụ từ bên ngoài Internet",
        "Lưu vết phiên bản phần cứng/phần mềm giúp khôi phục hệ thống khi nâng cấp hoặc thay đổi thất bại",
        "Tự động cấp chứng chỉ ISO/IEC 27001 cho doanh nghiệp mà không cần kiểm toán nội bộ"
      ],
      correct: 2,
      explanation: "Quản lý cấu hình lưu vết các phiên bản phần cứng, phần mềm và cấu hình của từng hệ thống qua mỗi lần nâng cấp, thay đổi; thông tin này đặc biệt hữu ích để khôi phục hệ thống về trạng thái ổn định khi việc nâng cấp thất bại.",
      optionExplanations: [
        "SAI: Quản lý cấu hình là hoạt động kỹ thuật – vận hành, không thể thay thế đào tạo nâng cao nhận thức cho con người.",
        "SAI: Quản lý cấu hình giúp kiểm soát thay đổi và khôi phục hệ thống chứ không phải thiết bị chống tấn công DDoS.",
        "ĐÚNG: Việc ghi nhận đầy đủ danh sách phiên bản phần cứng/phần mềm và dấu vết cấu hình cho phép khôi phục nhanh khi thay đổi hoặc nâng cấp thất bại.",
        "SAI: Chứng nhận ISO/IEC 27001 vẫn phải trải qua kiểm toán nội bộ và đánh giá chứng nhận độc lập theo ISO 27006."
      ]
    },
    {
      id: "c7_q33",
      level: "medium",
      tag: "Pháp luật & Chính sách",
      question: "Theo tài liệu học tập, điểm khác biệt quan trọng giữa Chính sách (Policy) của tổ chức và Luật (Law) của nhà nước liên quan đến lý do \"không biết quy định\" là gì?",
      options: [
        "Đối với Luật, không biết luật là lý do miễn tội; còn đối với Chính sách thì luôn bị xử phạt",
        "Luật luôn mang tính bắt buộc; còn với Chính sách, thiếu hiểu biết chính sách là một cách bào chữa chấp nhận được",
        "Cả Luật và Chính sách đều cho phép người vi phạm miễn trừ trách nhiệm nếu chưa từng đọc văn bản",
        "Chính sách có hiệu lực pháp lý cao hơn Luật khi xử lý tranh chấp tại tòa án nhân dân"
      ],
      correct: 1,
      explanation: "Giáo trình chỉ rõ: Luật luôn bắt buộc (không thể lấy lý do không biết luật để trốn tránh trách nhiệm), trong khi với Chính sách nội bộ, nếu tổ chức không phổ biến tốt thì sự thiếu hiểu biết chính sách là một cách bào chữa chấp nhận được.",
      optionExplanations: [
        "SAI: Phát biểu này bị đảo ngược hoàn toàn: trong pháp luật, không biết luật không phải lý do miễn trừ trách nhiệm.",
        "ĐÚNG: Luật luôn bắt buộc áp dụng; còn với Chính sách, nhân viên có thể viện dẫn việc thiếu hiểu biết chính sách nếu tổ chức không phổ biến, hướng dẫn và yêu cầu xác nhận rõ ràng.",
        "SAI: Luật không chấp nhận lý do chưa đọc luật để miễn trách nhiệm pháp lý.",
        "SAI: Chính sách chỉ là \"luật nội bộ\" của tổ chức và luôn phải tuân thủ trong khuôn khổ pháp luật nhà nước."
      ]
    },
    {
      id: "c7_q34",
      level: "medium",
      tag: "Pháp luật & Chính sách",
      question: "Trong phân loại 4 kiểu luật (Dân sự, Hình sự, Công cộng, Riêng), kiểu luật nào điều chỉnh các hành vi gây hại cho xã hội và do nhà nước chủ động thực thi?",
      options: [
        "Luật hình sự (Criminal Law)",
        "Luật dân sự (Civil Law)",
        "Luật công cộng (Public Law)",
        "Luật riêng (Private Law)"
      ],
      correct: 0,
      explanation: "Luật hình sự (Criminal Law) điều chỉnh các hành vi gây nguy hại cho xã hội và được nhà nước chủ động khởi tố, điều tra, truy tố và thực thi chế tài.",
      optionExplanations: [
        "ĐÚNG: Luật hình sự điều chỉnh các hành vi gây hại cho xã hội (tội phạm) và do cơ quan nhà nước chủ động thực thi.",
        "SAI: Luật dân sự điều chỉnh các quan hệ dân sự giữa các tổ chức và cá nhân trong một quốc gia.",
        "SAI: Luật công cộng (như Hiến pháp, luật hành chính) quy định cấu trúc các đơn vị hành chính nhà nước và quan hệ công.",
        "SAI: Luật riêng điều chỉnh các quan hệ trong phạm vi hẹp như gia đình, thương mại, lao động và quan hệ giữa cá nhân với tổ chức."
      ]
    },
    {
      id: "c7_q35",
      level: "medium",
      tag: "Pháp luật Việt Nam",
      question: "Trong hệ thống văn bản pháp luật Việt Nam liên quan đến ATTT được nêu trong giáo trình, Nghị định 72/2013/NĐ-CP và cặp Nghị định 90/2008/NĐ-CP – 77/2012/NĐ-CP lần lượt điều chỉnh lĩnh vực nào?",
      options: [
        "Quy hoạch ATTT số quốc gia đến năm 2020 và tiêu chuẩn bắt buộc về chữ ký số",
        "Quản lý mạng truyền số liệu chuyên dùng của Đảng/Nhà nước và luật công nghệ thông tin",
        "Xử phạt vi phạm bản quyền phần mềm mã nguồn mở và kiểm toán chứng chỉ ISO 27001",
        "Quản lý, cung cấp, sử dụng dịch vụ Internet & mạng xã hội và chống thư rác"
      ],
      correct: 3,
      explanation: "Nghị định 72/2013/NĐ-CP quy định về quản lý, cung cấp, sử dụng dịch vụ Internet và thông tin trên mạng (bao gồm chia sẻ trên mạng xã hội); còn Nghị định 90/2008/NĐ-CP (sửa đổi bởi 77/2012/NĐ-CP) quy định về chống thư rác.",
      optionExplanations: [
        "SAI: Quy hoạch ATTT số đến 2020 thuộc Quyết định 63/QĐ-TTg (2010), còn tiêu chuẩn chữ ký số thuộc Quyết định 59/2008/QĐ-BTTTT.",
        "SAI: Mạng truyền số liệu chuyên dùng thuộc Thông tư 23/2011/TT-BTTTT, còn Luật CNTT là Luật số 67/2006/QH11.",
        "SAI: Các nghị định nêu trên không chuyên về mã nguồn mở hay cấp chứng chỉ ISO 27001.",
        "ĐÚNG: Nghị định 72/2013/NĐ-CP điều chỉnh dịch vụ Internet và thông tin mạng/mạng xã hội; Nghị định 90/2008 và 77/2012 điều chỉnh về chống thư rác."
      ]
    },
    {
      id: "c7_q36",
      level: "medium",
      tag: "Thực tiễn",
      question: "Xét về tính ràng buộc của Quy tắc ứng xử nghề nghiệp (Code of Conduct) trong thực tiễn, ngành CNTT & ATTT có điểm gì khác biệt so với ngành y tế hoặc luật sư?",
      options: [
        "Ngành CNTT & ATTT hoàn toàn chưa có bất kỳ tổ chức nào đề xuất quy tắc ứng xử đạo đức",
        "Mọi kỹ sư ATTT vi phạm quy tắc ứng xử của ACM hoặc ISSA đều bị thu hồi giấy phép hành nghề toàn cầu",
        "Quy tắc ứng xử trong ATTT (ACM, ISSA, Hiệp hội ATTT VN) chỉ mang tính khuyến nghị, không có thẩm quyền cưỡng chế",
        "Bác sĩ và luật sư chỉ áp dụng quy tắc ứng xử mang tính tự nguyện, còn kỹ sư CNTT bị ràng buộc bắt buộc"
      ],
      correct: 2,
      explanation: "Khác với bác sĩ hay luật sư (nếu vi phạm nghiêm trọng Code of Conduct có thể bị cấm hành nghề), lĩnh vực CNTT và ATTT chưa có bộ quy tắc bắt buộc; các quy tắc của ACM, ISSA hay Hiệp hội ATTT Việt Nam chỉ mang tính khuyến nghị.",
      optionExplanations: [
        "SAI: Đã có nhiều tổ chức như ACM, ISSA và Hiệp hội ATTT Việt Nam (2015) ban hành các bộ quy tắc ứng xử ATTT.",
        "SAI: ACM và ISSA không có thẩm quyền pháp lý để buộc thực hiện hay tước giấy phép hành nghề toàn cầu.",
        "ĐÚNG: Các bộ quy tắc ứng xử của ACM, ISSA và Hiệp hội ATTT Việt Nam chỉ có giá trị khuyến nghị vì các hiệp hội này không có thẩm quyền cưỡng chế hành nghề.",
        "SAI: Thực tế hoàn toàn ngược lại: bác sĩ và luật sư chịu ràng buộc bắt buộc (có thể bị cấm hành nghề), còn ATTT chủ yếu mang tính khuyến nghị."
      ]
    },

    // ==================== NHÓM 3: KHÓ (13 CÂU: c7_q37 - c7_q49) ====================
    {
      id: "c7_q37",
      level: "hard",
      tag: "ISO/IEC 27000",
      question: "Khi đối chiếu vai trò và mối quan hệ giữa các tiêu chuẩn cốt lõi trong họ ISO/IEC 27000, nhận định nào sau đây là SAI?",
      options: [
        "ISO/IEC 27001 kế thừa BS 7799:2, quy định yêu cầu ISMS và tập trung vào việc cần làm thay vì cách làm",
        "ISO/IEC 27002 đổi tên từ ISO/IEC 17799, kế thừa BS 7799:1 và cung cấp 127 điều khuyến nghị thực hành",
        "ISO/IEC 27005 áp đặt một phương pháp định lượng rủi ro cố định và cấp chứng nhận thay cho ISO/IEC 27006",
        "ISO/IEC 27003 hướng dẫn thực thi ISMS, còn ISO/IEC 27004 quy định các thước đo và chỉ số đánh giá ATTT"
      ],
      correct: 2,
      explanation: "ISO/IEC 27005 hỗ trợ quản lý rủi ro cho ISO/IEC 27001 nhưng KHÔNG áp đặt một phương pháp phân tích rủi ro cụ thể nào và không phải chuẩn cấp chứng nhận (chuẩn dành cho tổ chức kiểm toán, chứng nhận ISMS là ISO/IEC 27006).",
      optionExplanations: [
        "SAI: Nhận định này ĐÚNG về bản chất ISO/IEC 27001 (kế thừa BS 7799:2, nêu 'what to do' chứ không chỉ 'how to do').",
        "SAI: Nhận định này ĐÚNG vì ISO/IEC 27002 đổi tên từ ISO/IEC 17799 (năm 2007), kế thừa BS 7799:1 và gồm 127 điều khuyến nghị.",
        "ĐÚNG: Đây là nhận định SAI. ISO/IEC 27005 không áp đặt một phương pháp đánh giá rủi ro cố định và không thay thế ISO/IEC 27006 trong việc quy định yêu cầu cho tổ chức chứng nhận.",
        "SAI: Nhận định này ĐÚNG vì ISO/IEC 27003 là hướng dẫn thực thi ISMS, còn ISO/IEC 27004 là chuẩn về đo kiểm (Measurements and Metrics)."
      ]
    },
    {
      id: "c7_q38",
      level: "hard",
      tag: "ISO/IEC 27000",
      question: "Xét 4 nhận định về phân bổ hoạt động trong chu trình PDCA của ISO/IEC 27001:2005:\n(1) Chuẩn bị Tuyên bố áp dụng (Statement of Applicability) và lựa chọn mục tiêu kiểm soát thuộc pha Plan.\n(2) Triển khai chương trình giáo dục ý thức ATTT và thủ tục phản ứng sự cố thuộc pha Check.\n(3) Thực hiện kiểm toán nội bộ ISMS và ghi nhận các sự kiện ảnh hưởng đến ISMS thuộc pha Check.\n(4) Thực hiện hành động sửa chữa, ngăn chặn và phổ biến bài học kinh nghiệm thuộc pha Do.\nTổ hợp nhận định nào là ĐÚNG?",
      options: [
        "(1) và (2) đều đúng",
        "(1) và (3) đều đúng",
        "(2) và (4) đều đúng",
        "(1), (3) và (4) đúng"
      ],
      correct: 1,
      explanation: "Trong ISO/IEC 27001:2005: Tuyên bố áp dụng và chọn mục tiêu kiểm soát thuộc pha Plan (1 đúng); kiểm toán nội bộ và ghi nhận sự kiện thuộc pha Check (3 đúng). Ngược lại, đào tạo ý thức và phản ứng sự cố thuộc pha Do (2 sai), còn hành động sửa chữa/ngăn chặn và bài học kinh nghiệm thuộc pha Act (4 sai).",
      optionExplanations: [
        "SAI: Nhận định (1) đúng nhưng (2) sai vì đào tạo ý thức và thủ tục phản ứng sự cố thuộc pha Do, không phải pha Check.",
        "ĐÚNG: Cả (1) và (3) đều khớp chính xác với phân chia công việc của pha Plan và pha Check trong ISO/IEC 27001:2005.",
        "SAI: Cả (2) và (4) đều gán nhầm pha giữa Do, Check và Act.",
        "SAI: Nhận định (1) và (3) đúng nhưng (4) sai vì hành động sửa chữa, ngăn chặn và áp dụng bài học kinh nghiệm thuộc pha Act."
      ]
    },
    {
      id: "c7_q39",
      level: "hard",
      tag: "Quản lý rủi ro",
      question: "Một sàn thương mại điện tử quy mô vừa và lớn muốn nhanh chóng có mức bảo vệ cơ bản trên toàn hệ thống, đồng thời đánh giá sớm các phân hệ thanh toán trọng yếu trước khi tiến tới đánh giá toàn diện. Cố vấn ATTT đồng thời cảnh báo về nhược điểm đặc thù của phương pháp phù hợp nhất này. Phương pháp và nhược điểm tương ứng là gì?",
      options: [
        "Baseline approach — rủi ro mức chuẩn chung quá cao gây tốn kém hoặc quá thấp gây hổng an ninh",
        "Informal approach — rủi ro kết quả đánh giá thiếu toàn diện và dễ chịu tác động quan điểm cá nhân",
        "Detailed approach — rủi ro kéo dài thời gian phân tích làm chậm triển khai biện pháp bảo vệ kịp thời",
        "Combined approach — rủi ro phân loại mức cao ban đầu thiếu chuẩn xác khiến chọn sai kiểm soát sớm"
      ],
      correct: 3,
      explanation: "Doanh nghiệp quy mô vừa và lớn cần bảo vệ nhanh theo lộ trình sâu dần (Baseline → Informal cho phân hệ trọng yếu → Detailed) nên chọn Combined approach; nhược điểm đặc thù là nếu đánh giá mức cao ban đầu không chính xác có thể dẫn đến áp dụng kiểm soát chưa phù hợp trong khi chờ đánh giá chi tiết.",
      optionExplanations: [
        "SAI: Tuy nêu đúng nhược điểm của Baseline approach, phương pháp này chỉ phù hợp tổ chức quy mô nhỏ, không đáp ứng lộ trình đánh giá sâu phân hệ thanh toán.",
        "SAI: Tuy nêu đúng nhược điểm của Informal approach, phương pháp này phù hợp quy mô nhỏ và vừa chứ không phải lộ trình tích hợp 3 tầng cho doanh nghiệp vừa và lớn.",
        "SAI: Tuy nêu đúng nhược điểm của Detailed approach, phương pháp này không đáp ứng yêu cầu triển khai nhanh mức bảo vệ ban đầu trên toàn hệ thống.",
        "ĐÚNG: Combined approach khớp hoàn toàn mục tiêu bảo vệ nhanh và sâu dần của doanh nghiệp vừa và lớn, đi kèm rủi ro đặc thù nếu đánh giá mức cao ban đầu bị lệch."
      ]
    },
    {
      id: "c7_q40",
      level: "hard",
      tag: "Quản lý rủi ro",
      question: "Trong quy trình 9 bước phân tích chi tiết rủi ro ATTT, nhóm dữ liệu đầu vào gồm: động cơ của nguồn đe dọa, năng lực của mối đe dọa, bản chất lỗ hổng và các kiểm soát hiện có được sử dụng trực tiếp tại bước nào để tạo ra đầu ra tương ứng?",
      options: [
        "Bước 5 (Xác định xác suất rủi ro) nhằm xuất ra mức đánh giá khả năng xảy ra rủi ro",
        "Bước 6 (Phân tích các ảnh hưởng) nhằm xuất ra mức tác động đến bí mật, toàn vẹn, sẵn dùng",
        "Bước 4 (Phân tích các kiểm soát) nhằm xuất ra danh sách kiểm soát hiện có và dự kiến",
        "Bước 3 (Nhận dạng lỗ hổng bảo mật) nhằm xuất ra danh mục các lỗ hổng tiềm tàng"
      ],
      correct: 0,
      explanation: "Bước 5 (Xác định xác suất rủi ro) nhận đầu vào gồm động cơ nguồn đe dọa, khả năng của mối đe dọa, bản chất lỗ hổng và các kiểm soát hiện có để xuất ra mức đánh giá xác suất xảy ra rủi ro.",
      optionExplanations: [
        "ĐÚNG: Xác suất một lỗ hổng bị khai thác phụ thuộc trực tiếp vào động cơ/năng lực nguồn đe dọa, bản chất lỗ hổng và hiệu lực kiểm soát hiện có — đây là đầu vào chuẩn của Bước 5.",
        "SAI: Bước 6 sử dụng đầu vào là phân tích ảnh hưởng sứ mệnh, tầm quan trọng của tài sản và tính nhạy cảm của dữ liệu.",
        "SAI: Bước 4 sử dụng đầu vào là các kiểm soát hiện có và kiểm soát được lập kế hoạch, không trực tiếp tính xác suất từ động cơ mối đe dọa.",
        "SAI: Bước 3 sử dụng báo cáo đánh giá rủi ro trước đây, nhận xét kiểm toán và kết quả kiểm tra an ninh hệ thống."
      ]
    },
    {
      id: "c7_q41",
      level: "hard",
      tag: "Quản lý rủi ro",
      question: "Xét 4 nhận định về đầu vào và đầu ra trong quy trình 9 bước phân tích chi tiết rủi ro ATTT:\n(1) Bước 1 nhận phần cứng, phần mềm, dữ liệu, con người, sứ mệnh để xuất ranh giới và tính trọng yếu của hệ thống.\n(2) Bước 2 sử dụng nhận xét kiểm toán hệ thống và kết quả kiểm tra an ninh để xuất danh sách mối đe dọa.\n(3) Bước 6 sử dụng phân tích ảnh hưởng sứ mệnh, tầm quan trọng tài sản và tính nhạy cảm dữ liệu để đánh giá ảnh hưởng.\n(4) Bước 7 trực tiếp xuất Báo cáo đánh giá rủi ro hoàn chỉnh làm tài liệu bàn giao cuối cùng.\nTổ hợp nhận định nào là ĐÚNG?",
      options: [
        "(1) và (2) đều đúng",
        "(2) và (3) đều đúng",
        "(1) và (3) đều đúng",
        "(1), (2) và (4) đúng"
      ],
      correct: 2,
      explanation: "Bước 1 (Mô tả đặc điểm hệ thống) và Bước 6 (Phân tích các ảnh hưởng) được mô tả chính xác ở (1) và (3). Nhận định (2) sai vì nhận xét kiểm toán và kết quả kiểm tra an ninh là đầu vào của Bước 3 (Nhận dạng lỗ hổng); (4) sai vì Báo cáo đánh giá rủi ro hoàn chỉnh là đầu ra của Bước 9.",
      optionExplanations: [
        "SAI: Nhận định (2) sai vì đầu vào của Bước 2 là lịch sử tấn công, thông tin từ cơ quan an ninh và phương tiện truyền thông.",
        "SAI: Nhận định (3) đúng nhưng (2) nhầm đầu vào của Bước 3 sang Bước 2.",
        "ĐÚNG: Cả (1) và (3) đều phản ánh chính xác cặp đầu vào – đầu ra của Bước 1 và Bước 6 trong quy trình 9 bước.",
        "SAI: Dù (1) đúng, cả (2) và (4) đều sai; Báo cáo đánh giá rủi ro là đầu ra của Bước 9 (Viết tài liệu kết quả phân tích), không phải Bước 7."
      ]
    },
    {
      id: "c7_q42",
      level: "hard",
      tag: "Thực thi ATTT",
      question: "Một tổ chức triển khai đồng thời ba cơ chế bảo mật: (I) Hạ tầng định danh cơ bản và nền tảng ghi nhật ký dùng chung cho nhiều hệ thống bảo vệ khác; (II) Thủ tục bàn giao ca trực và quy trình kiểm tra ra vào phòng máy chủ do nhân sự thực thi; (III) Hệ thống cảnh báo xâm nhập kết hợp quy trình khôi phục dữ liệu sau sự cố. Theo 6 loại kiểm soát ATTT, (I), (II), (III) lần lượt thuộc nhóm nào?",
      options: [
        "(I) Kiểm soát kỹ thuật — (II) Kiểm soát quản lý — (III) Kiểm soát ngăn ngừa",
        "(I) Kiểm soát hỗ trợ — (II) Kiểm soát vận hành — (III) Kiểm soát phát hiện và phục hồi",
        "(I) Kiểm soát ngăn ngừa — (II) Kiểm soát hỗ trợ — (III) Kiểm soát vận hành",
        "(I) Kiểm soát quản lý — (II) Kiểm soát kỹ thuật — (III) Kiểm soát phát hiện và phục hồi"
      ],
      correct: 1,
      explanation: "Kiểm soát hỗ trợ (Supportive) là lớp nền tảng chung phục vụ nhiều kiểm soát khác (I); Kiểm soát vận hành (Operational) gồm các cơ chế/thủ tục thực thi chủ yếu bởi con người (II); Kiểm soát phát hiện và phục hồi (Detection & Recovery) cảnh báo vi phạm và khôi phục tài nguyên (III).",
      optionExplanations: [
        "SAI: Quy trình bàn giao ca trực và kiểm tra vật lý do con người thực hiện thuộc Kiểm soát vận hành, còn cảnh báo và khôi phục thuộc Phát hiện & phục hồi.",
        "ĐÚNG: (I) là Supportive controls, (II) là Operational controls và (III) là Detection and recovery controls.",
        "SAI: Cả ba vế đều gán sai bản chất chức năng giữa ngăn ngừa, hỗ trợ và vận hành.",
        "SAI: Hạ tầng nền tảng chung là Kiểm soát hỗ trợ chứ không phải Kiểm soát quản lý (chính sách, chuẩn), còn quy trình con người không phải Kiểm soát kỹ thuật."
      ]
    },
    {
      id: "c7_q43",
      level: "hard",
      tag: "Thực thi ATTT",
      question: "Trong quy trình 7 bước Thực thi quản lý ATTT (gắn với việc hình thành Kế hoạch đảm bảo an toàn theo hướng dẫn NIST 2002), đoạn trình tự nào sau đây phản ánh ĐÚNG thứ tự từ Bước 2 đến Bước 5?",
      options: [
        "Lựa chọn kiểm soát → Phân tích lợi ích – chi phí → Xây dựng kế hoạch an toàn → Giao trách nhiệm",
        "Giao trách nhiệm → Đánh giá lựa chọn kiểm soát → Phân tích lợi ích – chi phí → Lựa chọn kiểm soát",
        "Đánh giá lựa chọn kiểm soát → Xây dựng kế hoạch an toàn → Phân tích lợi ích – chi phí → Giao trách nhiệm",
        "Đánh giá lựa chọn kiểm soát → Phân tích lợi ích – chi phí → Lựa chọn kiểm soát → Giao trách nhiệm"
      ],
      correct: 3,
      explanation: "Trình tự 7 bước Thực thi quản lý ATTT là: (1) Sắp xếp ưu tiên → (2) Đánh giá các lựa chọn kiểm soát khuyến nghị → (3) Phân tích lợi ích – chi phí → (4) Lựa chọn các kiểm soát → (5) Giao trách nhiệm → (6) Xây dựng kế hoạch đảm bảo an toàn → (7) Thực thi kiểm soát đã chọn.",
      optionExplanations: [
        "SAI: Phân tích lợi ích – chi phí (Bước 3) phải thực hiện trước khi Lựa chọn kiểm soát (Bước 4), và Giao trách nhiệm (Bước 5) diễn ra trước Xây dựng kế hoạch (Bước 6).",
        "SAI: Giao trách nhiệm là Bước 5, chỉ được thực hiện sau khi đã chốt danh sách các kiểm soát được lựa chọn ở Bước 4.",
        "SAI: Xây dựng kế hoạch đảm bảo an toàn là Bước 6, diễn ra sau Phân tích lợi ích – chi phí (Bước 3), Lựa chọn kiểm soát (Bước 4) và Giao trách nhiệm (Bước 5).",
        "ĐÚNG: Trình tự Bước 2 → Bước 3 → Bước 4 → Bước 5 là Đánh giá lựa chọn kiểm soát → Phân tích lợi ích – chi phí → Lựa chọn kiểm soát → Giao trách nhiệm."
      ]
    },
    {
      id: "c7_q44",
      level: "hard",
      tag: "Thực thi ATTT",
      question: "Sau khi hệ thống ERP nâng cấp mô-đun kế toán gây vô hiệu hóa phân quyền cũ và phát sinh truy nhập trái phép, phòng ATTT rà soát 4 hoạt động của giai đoạn Thực thi tiếp tục (Follow-up). Nhận định nào sau đây là SAI về nhiệm vụ của từng hoạt động trong giai đoạn này?",
      options: [
        "Kiểm tra hợp chuẩn có nhiệm vụ lưu vết phiên bản phần cứng, phần mềm để khôi phục khi nâng cấp thất bại",
        "Quản lý thay đổi yêu cầu xem xét tác động vận hành, tính năng và an toàn trước khi áp dụng nâng cấp",
        "Bảo trì kiểm soát bảo đảm các thay đổi hạ tầng không làm suy giảm hiệu lực của kiểm soát an ninh hiện có",
        "Xử lý sự cố thiết lập cơ chế phát hiện, ứng phó và khắc phục kịp thời khi phát sinh vi phạm an ninh"
      ],
      correct: 0,
      explanation: "Trong 4 hoạt động Follow-up, việc lưu vết phiên bản phần cứng, phần mềm và dấu vết cấu hình để khôi phục khi nâng cấp thất bại là nhiệm vụ của Quản lý cấu hình (Configuration Management), không phải Kiểm tra hợp chuẩn (Compliance checking).",
      optionExplanations: [
        "ĐÚNG: Đây là nhận định SAI. Lưu vết phiên bản để khôi phục khi nâng cấp thất bại thuộc Quản lý cấu hình; Kiểm tra hợp chuẩn (kiểm toán) nhằm đánh giá mức độ tuân thủ quy trình và chính sách an toàn.",
        "SAI: Nhận định này ĐÚNG về bản chất của Quản lý thay đổi (Change Management) trong giai đoạn Follow-up.",
        "SAI: Nhận định này ĐÚNG về bản chất của Bảo trì các kiểm soát an ninh (Security Control Maintenance).",
        "SAI: Nhận định này ĐÚNG về bản chất của hoạt động Xử lý sự cố (Incident Handling) trong Follow-up."
      ]
    },
    {
      id: "c7_q45",
      level: "hard",
      tag: "Kinh tế - Xã hội",
      question: "Một nhân viên kỹ thuật tại công ty tài chính lợi dụng quyền truy nhập nội bộ để đánh cắp và bán dữ liệu cá nhân của hàng nghìn khách hàng, trái với nội quy công ty. Theo nguyên tắc Trách nhiệm của tổ chức (Organization Liability), nhận định nào sau đây là CHÍNH XÁC?",
      options: [
        "Nghĩa vụ bồi thường của công ty chỉ phát sinh nếu công ty chưa từng ban hành chính sách bảo mật dữ liệu",
        "Trách nhiệm của tổ chức giới hạn trong luật hợp đồng nên khách hàng phải trực tiếp khởi kiện nhân viên",
        "Trách nhiệm của tổ chức mở rộng ngoài luật hình sự và hợp đồng, bao gồm nghĩa vụ đền bù thiệt hại tài chính",
        "Trách nhiệm pháp lý đối với khách hàng chấm dứt ngay khi công ty ban hành quyết định sa thải nhân viên đó"
      ],
      correct: 2,
      explanation: "Theo giáo trình, Trách nhiệm của tổ chức (Organization Liability) mở rộng ra ngoài phạm vi luật hình sự và luật hợp đồng, bao gồm nghĩa vụ hoàn trả và đền bù tài chính cho thiệt hại do hành vi sai trái của nhân viên gây ra cho khách hàng hoặc bên thứ ba.",
      optionExplanations: [
        "SAI: Dù công ty đã ban hành nội quy nội bộ, tổ chức vẫn có thể phải chịu trách nhiệm pháp lý và tài chính trước khách hàng bị thiệt hại.",
        "SAI: Giáo trình khẳng định rõ trách nhiệm của tổ chức được mở rộng NGOÀI phạm vi luật hình sự và luật hợp đồng.",
        "ĐÚNG: Tương tự ví dụ nhân viên bảo vệ siêu thị trong tài liệu, bên cạnh trách nhiệm cá nhân của nhân viên vi phạm, tổ chức vẫn phải chịu trách nhiệm hoàn trả và đền bù tài chính.",
        "SAI: Sa thải nhân viên là biện pháp xử lý kỷ luật lao động nội bộ, không làm chấm dứt trách nhiệm bồi thường của tổ chức với khách hàng."
      ]
    },
    {
      id: "c7_q46",
      level: "hard",
      tag: "Thực tiễn",
      question: "Một công ty có vốn đầu tư nước ngoài tại Việt Nam đăng tải chính sách ATTT rộng rãi trên cổng nội bộ, yêu cầu nhân viên ký cam kết và xử lý kỷ luật bình đẳng mọi cấp bậc. Tuy nhiên, văn bản chỉ dùng tiếng Anh chuyên ngành phức tạp, không có bản tiếng Việt và không giải thích thuật ngữ khiến nhân viên hiểu nhầm. Hai yêu cầu nào trong 5 yêu cầu của chính sách bị vi phạm trực tiếp nhất?",
      options: [
        "Yêu cầu Phổ biến chính sách và yêu cầu Tuân thủ cam kết",
        "Yêu cầu Xem xét ngôn ngữ và yêu cầu Có thể hiểu rõ ràng",
        "Yêu cầu Tuân thủ cam kết và yêu cầu Áp dụng đồng đều",
        "Yêu cầu Phổ biến chính sách và yêu cầu Áp dụng đồng đều"
      ],
      correct: 1,
      explanation: "Trong 5 yêu cầu của chính sách ATTT: công ty đã đảm bảo Phổ biến (đăng rộng rãi), Tuân thủ (ký cam kết) và Áp dụng đồng đều (bình đẳng mọi cấp), nhưng vi phạm Xem xét (Review — phải có bản bằng ngôn ngữ địa phương phù hợp) và Có thể hiểu (Comprehension — ngôn từ rõ ràng, dễ hiểu với người đọc).",
      optionExplanations: [
        "SAI: Công ty đã đăng tải rộng rãi trên cổng nội bộ (đạt Phổ biến) và yêu cầu ký cam kết (đạt Tuân thủ).",
        "ĐÚNG: Thiếu bản dịch tiếng Việt địa phương vi phạm yêu cầu Xem xét (Review), còn dùng thuật ngữ phức tạp không giải thích vi phạm yêu cầu Có thể hiểu (Comprehension).",
        "SAI: Cả yêu cầu Tuân thủ (ký cam kết) và Áp dụng đồng đều (xử lý bình đẳng mọi cấp bậc) đều đã được đáp ứng trong tình huống.",
        "SAI: Yêu cầu Phổ biến và Áp dụng đồng đều đều đã được thực hiện, vấn đề nằm ở rào cản ngôn ngữ và mức độ dễ hiểu."
      ]
    },
    {
      id: "c7_q47",
      level: "hard",
      tag: "Pháp luật quốc tế",
      question: "Xét 4 nhận định về hệ thống pháp luật ATTT của Hoa Kỳ:\n(1) ECPA (1986) điều chỉnh việc bảo vệ quyền riêng tư truyền thông điện tử, còn HIPAA (1996) bảo vệ dữ liệu y tế bệnh nhân.\n(2) GLBA (1999) điều chỉnh hoạt động ATTT của các ngân hàng, công ty bảo hiểm và tổ chức dịch vụ tài chính.\n(3) FOIA (1966) cho phép công dân truy nhập mọi tài liệu chính phủ kể cả thông tin gây tổn hại an ninh quốc gia.\n(4) NIIPA (1996) sửa đổi CFAA theo hướng giảm khung hình phạt tội phạm máy tính xuống dưới 5 năm tù.\nTổ hợp nhận định nào là ĐÚNG?",
      options: [
        "(1) và (3) đều đúng",
        "(2) và (4) đều đúng",
        "(1), (3) và (4) đúng",
        "(1) và (2) đều đúng"
      ],
      correct: 3,
      explanation: "ECPA 1986, HIPAA 1996 và GLBA 1999 đều được mô tả chính xác ở (1) và (2). Ngược lại, FOIA 1966 chỉ cho phép truy nhập thông tin KHÔNG gây tổn hại an ninh quốc gia (3 sai), còn NIIPA 1996 nâng mức phạt một số tội phạm máy tính lên đến 20 năm tù (4 sai).",
      optionExplanations: [
        "SAI: Nhận định (3) sai vì FOIA 1966 có ngoại lệ rõ ràng là loại trừ các thông tin gây tổn hại đến an ninh quốc gia.",
        "SAI: Nhận định (4) sai vì NIIPA 1996 tăng mạnh khung hình phạt một số tội phạm máy tính lên tới 20 năm tù.",
        "SAI: Dù (1) đúng, cả (3) và (4) đều mô tả ngược lại quy định thực tế của FOIA 1966 và NIIPA 1996.",
        "ĐÚNG: Cả (1) và (2) đều chính xác về phạm vi điều chỉnh của ECPA 1986, HIPAA 1996 và GLBA 1999."
      ]
    },
    {
      id: "c7_q48",
      level: "hard",
      tag: "Pháp luật Việt Nam",
      question: "Khi đối chiếu phạm vi điều chỉnh của các văn bản quy phạm pháp luật Việt Nam về ATTT được giới thiệu trong giáo trình, nhận định nào sau đây là SAI?",
      options: [
        "Nghị định 72/2013/NĐ-CP chuyên quy định chống thư rác, còn Nghị định 90/2008/NĐ-CP điều chỉnh mạng xã hội",
        "Luật An toàn thông tin mạng 86/2015/QH13 và Luật An ninh mạng 24/2018/QH14 là hai đạo luật trụ cột",
        "Quyết định 63/QĐ-TTg năm 2010 phê duyệt Quy hoạch phát triển an toàn thông tin số quốc gia đến năm 2020",
        "Thông tư 23/2011/TT-BTTTT quy định về quản lý, vận hành mạng truyền số liệu chuyên dùng của cơ quan Đảng, Nhà nước"
      ],
      correct: 0,
      explanation: "Phạm vi điều chỉnh ở phương án A bị đảo ngược: Nghị định 72/2013/NĐ-CP quy định về quản lý, cung cấp, sử dụng dịch vụ Internet và thông tin trên mạng (gồm mạng xã hội), còn Nghị định 90/2008/NĐ-CP (sửa đổi bởi 77/2012/NĐ-CP) quy định về chống thư rác.",
      optionExplanations: [
        "ĐÚNG: Đây là nhận định SAI do hoán đổi ngược phạm vi giữa Nghị định 72/2013/NĐ-CP (Internet & thông tin mạng) và Nghị định 90/2008/NĐ-CP (chống thư rác).",
        "SAI: Nhận định này ĐÚNG về hai đạo luật nền tảng trong lĩnh vực ATTT và an ninh mạng tại Việt Nam.",
        "SAI: Nhận định này ĐÚNG về nội dung của Quyết định 63/QĐ-TTg ban hành năm 2010.",
        "SAI: Nhận định này ĐÚNG về phạm vi điều chỉnh của Thông tư 23/2011/TT-BTTTT."
      ]
    },
    {
      id: "c7_q49",
      level: "hard",
      tag: "Đạo đức ATTT",
      question: "Khi so sánh cơ chế ràng buộc của Quy tắc ứng xử nghề nghiệp (Code of Conduct) giữa ngành y tế/luật sư với lĩnh vực CNTT & ATTT trong trường hợp vi phạm đạo đức nhưng chưa cấu thành tội phạm hình sự, nhận định nào phản ánh ĐÚNG thực tiễn?",
      options: [
        "Hiệp hội ATTT Việt Nam có thẩm quyền thu hồi giấy phép hành nghề nếu thành viên vi phạm Bộ Quy tắc 2015",
        "ACM và ISSA trực tiếp áp dụng chế tài hình sự đối với chuyên gia ATTT vi phạm quy tắc ứng xử nghề nghiệp",
        "Các bộ quy tắc ứng xử ATTT chủ yếu mang tính khuyến nghị do hiệp hội không có thẩm quyền cưỡng chế",
        "Ngành y tế và luật sư áp dụng quy tắc đạo đức tự nguyện tương tự ngành CNTT, không có cơ chế cấm hành nghề"
      ],
      correct: 2,
      explanation: "Theo giáo trình, khác với bác sĩ hay luật sư (có thể bị cấm hành nghề nếu vi phạm nghiêm trọng Code of Conduct), các hiệp hội CNTT & ATTT như ACM, ISSA hay Hiệp hội ATTT Việt Nam (2015) không có thẩm quyền cưỡng chế nên bộ quy tắc chủ yếu mang tính khuyến nghị.",
      optionExplanations: [
        "SAI: Hiệp hội ATTT Việt Nam là tổ chức xã hội – nghề nghiệp, không có thẩm quyền pháp lý thu hồi giấy phép hành nghề của thành viên.",
        "SAI: ACM và ISSA không phải cơ quan tư pháp nhà nước nên không có quyền áp dụng chế tài hình sự.",
        "ĐÚNG: Do đặc thù lĩnh vực CNTT & ATTT chưa có cơ chế cấp/tước giấy phép hành nghề bắt buộc, các bộ quy tắc của ACM, ISSA và Hiệp hội ATTT VN chỉ mang tính khuyến nghị.",
        "SAI: Ngành y tế và luật sư có cơ chế kỷ luật nghề nghiệp bắt buộc, bao gồm cả hình thức đình chỉ hoặc cấm hành nghề."
      ]
    },

    // ==================== NHÓM 4: VẬN DỤNG CAO (6 CÂU: c7_q50 - c7_q55) ====================
    {
      id: "c7_q50",
      level: "expert",
      tag: "ISO/IEC 27000",
      question: "Một tập đoàn tài chính – bảo hiểm đang vận hành song song ISMS và hệ thống quản lý dịch vụ CNTT (ISO/IEC 20000-1). Ban kiểm soát đặt ra 4 yêu cầu cụ thể: (a) tích hợp quản trị hai hệ thống trên; (b) kiểm toán riêng các biện pháp kiểm soát an ninh; (c) kiểm toán hệ thống quản lý ATTT; (d) tham chiếu hướng dẫn đặc thù ngành tài chính – bảo hiểm. Chuỗi 4 chuẩn con nào trong họ ISO/IEC 27000 khớp CHÍNH XÁC theo đúng thứ tự (a) – (b) – (c) – (d)?",
      options: [
        "ISO/IEC 27014 — ISO/IEC 27007 — ISO/IEC 27008 — ISO/IEC 27015",
        "ISO/IEC 27013 — ISO/IEC 27008 — ISO/IEC 27007 — ISO/IEC 27015",
        "ISO/IEC 27013 — ISO/IEC 27007 — ISO/IEC 27008 — ISO/IEC 27014",
        "ISO/IEC 27006 — ISO/IEC 27008 — ISO/IEC 27007 — ISO/IEC 27013"
      ],
      correct: 1,
      explanation: "Theo bảng họ chuẩn ISO/IEC 27000: 27013 hướng dẫn tích hợp ISO 27001 với ISO 20000-1 (a); 27008 hướng dẫn kiểm toán các biện pháp kiểm soát an ninh (b); 27007 hướng dẫn kiểm toán hệ thống quản lý ISMS (c); và 27015 hướng dẫn quản lý ATTT cho ngành tài chính – bảo hiểm (d).",
      optionExplanations: [
        "SAI: ISO 27014 là khung quản trị (Governance), không phải chuẩn tích hợp ISO 20000-1; đồng thời hoán đổi ngược vai trò giữa 27007 và 27008.",
        "ĐÚNG: Khớp chính xác cả 4 chuẩn con theo đúng thứ tự: 27013 (tích hợp 20000-1) → 27008 (kiểm toán kiểm soát an ninh) → 27007 (kiểm toán hệ thống quản lý) → 27015 (tài chính – bảo hiểm).",
        "SAI: Hoán đổi ngược 27007 với 27008, đồng thời nhầm 27014 (khung quản trị) sang hướng dẫn ngành tài chính – bảo hiểm (27015).",
        "SAI: ISO 27006 là yêu cầu đối với tổ chức chứng nhận ISMS, không phải chuẩn tích hợp ISO 20000-1; vị trí (d) cũng gán sai 27013."
      ]
    },
    {
      id: "c7_q51",
      level: "expert",
      tag: "Pháp luật quốc tế",
      question: "Trong bối cảnh tội phạm mạng và vi phạm bản quyền số xuyên biên giới, xét 4 nhận định về khung pháp lý quốc tế và Hoa Kỳ:\n(1) Công ước châu Âu về tội phạm mạng (2001) tạo khung hợp tác quốc tế phòng chống tội phạm mạng xuyên biên giới.\n(2) Hiệp ước TRIPS do WTO chủ trì đàm phán (1986–1994) thiết lập chuẩn mực bảo vệ quyền sở hữu trí tuệ trong thương mại.\n(3) DMCA (1998) là công ước của Liên Hợp Quốc thay thế toàn bộ luật bản quyền nội địa của các nước thành viên.\n(4) USA PATRIOT Act (2001) thu hẹp thẩm quyền điều tra số của cơ quan hành pháp liên bang để mở rộng quyền ẩn danh.\nTổ hợp nhận định nào là ĐÚNG?",
      options: [
        "(1) và (2) đều đúng",
        "(1) và (3) đều đúng",
        "(2) và (4) đều đúng",
        "(1), (2) và (3) đúng"
      ],
      correct: 0,
      explanation: "Công ước châu Âu về tội phạm mạng (2001) và Hiệp ước TRIPS (WTO 1986–1994) được mô tả chính xác ở (1) và (2). DMCA 1998 là đạo luật bản quyền số của Hoa Kỳ chứ không phải công ước Liên Hợp Quốc thay thế luật nội địa (3 sai), còn USA PATRIOT Act 2001 mở rộng quyền hạn cơ quan chính quyền để phòng chống khủng bố (4 sai).",
      optionExplanations: [
        "ĐÚNG: Cả (1) và (2) đều phản ánh chính xác vai trò của Công ước châu Âu 2001 (tội phạm mạng) và Hiệp ước TRIPS của WTO (sở hữu trí tuệ).",
        "SAI: Nhận định (3) sai vì DMCA là đạo luật quốc gia của Hoa Kỳ, không phải công ước đa phương của Liên Hợp Quốc.",
        "SAI: Nhận định (4) sai vì USA PATRIOT Act 2001 mở rộng chứ không thu hẹp quyền hạn điều tra của cơ quan chính quyền.",
        "SAI: Dù (1) và (2) đúng, nhận định (3) sai về bản chất pháp lý của DMCA 1998."
      ]
    },
    {
      id: "c7_q52",
      level: "expert",
      tag: "Kinh tế - Xã hội",
      question: "Khi so sánh nguyên tắc cân bằng giữa quyền tiếp cận/chia sẻ thông tin trên không gian mạng với bảo vệ an ninh quốc gia giữa pháp luật Việt Nam (Luật 86/2015, Luật 24/2018, Nghị định 72/2013) và pháp luật Hoa Kỳ (FOIA 1966, USA PATRIOT Act 2001), kết luận nào sau đây là CHÍNH XÁC nhất?",
      options: [
        "Cả hai hệ thống đều coi tự do chia sẻ thông tin mạng là quyền tuyệt đối, tách rời khỏi nghĩa vụ pháp lý",
        "Hệ thống Mỹ không đặt giới hạn an ninh quốc gia với dữ liệu số, còn Việt Nam áp dụng cơ chế kiểm soát chặt",
        "Các đạo luật an ninh mạng của hai nước đều nhằm thay thế luật dân sự và cấm dịch vụ mạng xuyên biên giới",
        "Cả hai hệ thống đều gắn quyền tiếp cận thông tin với giới hạn bảo vệ an ninh quốc gia và trật tự xã hội"
      ],
      correct: 3,
      explanation: "Tại cả Việt Nam lẫn Hoa Kỳ, tự do thông tin luôn đi kèm giới hạn bảo vệ an ninh quốc gia và quyền lợi hợp pháp cộng đồng: Việt Nam điều chỉnh qua Luật 86/2015, Luật 24/2018, NĐ 72/2013; Hoa Kỳ đặt ngoại lệ an ninh quốc gia ngay trong FOIA 1966 và mở rộng quyền phòng chống khủng bố qua USA PATRIOT Act 2001.",
      optionExplanations: [
        "SAI: Không có hệ thống pháp luật hiện đại nào coi tự do thông tin là tuyệt đối, tách rời khỏi nghĩa vụ tuân thủ pháp luật và bảo vệ quyền người khác.",
        "SAI: Hoa Kỳ đặt giới hạn an ninh quốc gia rất rõ ràng ngay trong FOIA 1966 và mở rộng mạnh mẽ thẩm quyền phòng chống khủng bố trong USA PATRIOT Act.",
        "SAI: Luật an ninh mạng không thay thế luật dân sự và không nhằm mục đích cấm dịch vụ thương mại hay mạng xã hội xuyên biên giới.",
        "ĐÚNG: Cân bằng giữa quyền tiếp cận, chia sẻ thông tin với chủ quyền, an ninh quốc gia và trật tự xã hội là nguyên tắc quản trị phổ quát ở cả hai hệ thống."
      ]
    },
    {
      id: "c7_q53",
      level: "expert",
      tag: "Kinh tế - Xã hội",
      question: "Dưới góc độ kinh tế học ATTT và nguyên tắc cân đối lợi ích – chi phí trong quản lý rủi ro, quyết định quản trị nào sau đây là SAI LẦM?",
      options: [
        "Chấp nhận mức rủi ro tồn dư hợp lý khi chi phí kiểm soát bổ sung vượt quá giá trị tài sản cần bảo vệ",
        "Áp đặt mức đường cơ sở (Baseline) thật cao đồng loạt cho mọi phân hệ để đạt hiệu quả tối ưu chi phí",
        "Thực hiện phân tích lợi ích – chi phí trước khi chốt danh mục kiểm soát đưa vào kế hoạch bảo đảm an toàn",
        "Áp dụng phương pháp kết hợp cho doanh nghiệp lớn nhằm tập trung nguồn lực đánh giá sâu vào phân hệ lõi"
      ],
      correct: 1,
      explanation: "Theo giáo trình, việc đặt mức đường cơ sở (Baseline) quá cao đồng loạt cho mọi phân hệ mà không xét điều kiện rủi ro đặc thù sẽ gây tốn kém, lãng phí nguồn lực — đây chính là nhược điểm kinh tế điển hình của Baseline approach.",
      optionExplanations: [
        "SAI: Đây là tư duy quản trị ĐÚNG vì mục tiêu của quản lý ATTT là đưa rủi ro về mức chấp nhận được với chi phí phù hợp, không phải đầu tư vô hạn.",
        "ĐÚNG: Đây là quyết định SAI LẦM. Áp đặt mức Baseline quá cao đồng loạt cho mọi phân hệ gây lãng phí chi phí ở các bộ phận ít rủi ro, trái nguyên tắc phân bổ nguồn lực tối ưu.",
        "SAI: Đây là quy trình ĐÚNG theo Bước 3 (Phân tích lợi ích – chi phí) trước Bước 4 (Lựa chọn kiểm soát) và Bước 6 (Kế hoạch đảm bảo an toàn).",
        "SAI: Đây là lựa chọn ĐÚNG vì Combined approach giúp doanh nghiệp lớn cân bằng tốc độ bảo vệ ban đầu với độ sâu phân tích ở các phân hệ trọng yếu."
      ]
    },
    {
      id: "c7_q54",
      level: "expert",
      tag: "Thực tiễn",
      question: "Một doanh nghiệp triển khai mô hình làm việc kết hợp (BYOD) phát hiện nhiều nhân viên tự cài phần mềm không bản quyền trên máy công ty và gửi tài liệu nội bộ qua email cá nhân. Để vừa đủ cơ sở pháp lý xử lý kỷ luật vừa ngăn ngừa tái diễn tận gốc theo lý thuyết Chính sách và Đạo đức ATTT, giải pháp nào hiệu quả và bền vững nhất?",
      options: [
        "Phổ biến 10 điều đạo đức máy tính qua bản tin nội bộ và kêu gọi nhân viên tự giác chấp hành",
        "Xử phạt nghiêm nhân viên cấp dưới để làm gương nhưng linh hoạt miễn trừ cho cấp quản lý trực tiếp",
        "Ban hành chính sách đạt 5 yêu cầu kèm chế tài đồng đều, kết hợp kiểm soát kỹ thuật và đào tạo",
        "Quy định cấm cài phần mềm lậu trong văn bản lưu nội bộ nhưng lược bỏ bước ký cam kết tuân thủ"
      ],
      correct: 2,
      explanation: "Nguyên nhân gốc rễ của lạm dụng tài nguyên và vi phạm bản quyền tại doanh nghiệp là thiếu quy định chặt chẽ hoặc thực thi thiếu nghiêm minh. Giải pháp bền vững phải đáp ứng đủ 5 yêu cầu của chính sách (gồm cam kết tuân thủ và áp dụng đồng đều), đi kèm kiểm soát kỹ thuật và đào tạo nâng cao ý thức.",
      optionExplanations: [
        "SAI: Đạo đức không có tính cưỡng chế pháp lý nên việc kêu gọi tự giác không đủ cơ sở kỷ luật và khó ngăn chặn hành vi tái diễn.",
        "SAI: Miễn trừ cho cấp quản lý vi phạm trực tiếp yêu cầu Áp dụng đồng đều (Uniform enforcement), làm mất hiệu lực thực thi của chính sách.",
        "ĐÚNG: Chính sách đáp ứng đủ 5 yêu cầu (Phổ biến, Xem xét, Có thể hiểu, Tuân thủ, Áp dụng đồng đều) kết hợp kiểm soát kỹ thuật và đào tạo là giải pháp toàn diện và bền vững nhất.",
        "SAI: Nếu không phổ biến rõ ràng và thiếu bước xác nhận tuân thủ (Obligation), nhân viên có thể viện dẫn lý do không biết chính sách để phản đối kỷ luật."
      ]
    },
    {
      id: "c7_q55",
      level: "expert",
      tag: "Kinh tế - Xã hội",
      question: "Khi doanh nghiệp triển khai hệ thống AI phân tích hành vi người dùng trong giai đoạn pháp luật chưa có quy định chi tiết cho từng kịch bản mới, chuyên gia ATTT cần định vị mối quan hệ giữa Pháp luật, Chính sách và Đạo đức (gắn với Điều 9 và Điều 10 trong 10 điều đạo đức máy tính) theo nguyên tắc nào?",
      options: [
        "Tuân thủ luật hiện hành, dùng chính sách kiểm soát rủi ro và lấy đạo đức nghề nghiệp làm chuẩn mực",
        "Tạm dừng mọi hoạt động nghiên cứu công nghệ mới cho đến khi văn bản dưới luật quy định chi tiết",
        "Khai thác tối đa dữ liệu hành vi người dùng vì hành vi chưa bị luật cấm đều hợp chuẩn đạo đức",
        "Chuyển toàn bộ đánh giá tác động đạo đức cho bộ phận kinh doanh vì ATTT chỉ phụ trách kỹ thuật"
      ],
      correct: 0,
      explanation: "Pháp luật thường có độ trễ trước công nghệ mới. Khi có khoảng trống pháp lý, chuyên gia ATTT phải tuân thủ luật hiện hành, thiết lập chính sách nội bộ kiểm soát rủi ro và thực hành Điều 9 & 10 của 10 điều đạo đức máy tính: cân nhắc hậu quả xã hội của hệ thống thiết kế và sử dụng công nghệ có trách nhiệm, tôn trọng cộng đồng.",
      optionExplanations: [
        "ĐÚNG: Kết hợp tuân thủ luật hiện hành, lấp khoảng trống bằng chính sách kiểm soát rủi ro nội bộ và dẫn dắt bởi đạo đức nghề nghiệp (Điều 9 & 10) là chuẩn mực quản trị bền vững.",
        "SAI: Đóng băng đổi mới công nghệ là không khả thi về mặt kinh tế; thay vào đó tổ chức cần quản trị rủi ro chủ động thông qua chính sách và đánh giá tác động.",
        "SAI: Hành vi chưa bị pháp luật cấm không đồng nghĩa với hợp đạo đức; khai thác thiếu kiểm soát dễ gây tổn hại xã hội và rủi ro pháp lý về sau.",
        "SAI: Theo giáo trình, chuyên gia ATTT giữ vai trò nòng cốt trong việc hiểu rõ, tư vấn và giáo dục nhận thức về cả pháp lý lẫn đạo đức ATTT cho tổ chức."
      ]
    }
  ]
});
