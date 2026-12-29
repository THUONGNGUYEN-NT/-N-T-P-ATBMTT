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
      tag: "Kinh tế - Xã hội",
      question: "Nhiều doanh nghiệp phần mềm Việt Nam khi xuất khẩu dịch vụ gia công CNTT sang Nhật Bản, EU và Mỹ coi chứng chỉ ISO/IEC 27001 là \"giấy thông hành\" bắt buộc. Ý nghĩa kinh tế – kỹ thuật cốt lõi của việc đạt chứng nhận này (thông qua tổ chức đáp ứng ISO/IEC 27006) là gì?",
      options: [
        "Chứng minh với đối tác quốc tế rằng doanh nghiệp vận hành ISMS đạt chuẩn toàn cầu để bảo vệ dữ liệu và mã nguồn khách hàng",
        "Giúp doanh nghiệp được miễn toàn bộ nghĩa vụ tuân thủ pháp luật về bảo vệ dữ liệu cá nhân tại thị trường đối tác",
        "Đảm bảo tuyệt đối 100% rằng doanh nghiệp sẽ không bao giờ bị tin tặc tấn công hay rò rỉ dữ liệu trong tương lai",
        "Cho phép doanh nghiệp tự cấp chứng chỉ an ninh thông tin cho các công ty con mà không cần kiểm toán độc lập"
      ],
      correct: 0,
      explanation: "Chứng chỉ ISO/IEC 27001 được cấp bởi tổ chức kiểm toán – chứng nhận uy tín (đáp ứng ISO/IEC 27006) tạo niềm tin thương mại quốc tế, chứng minh doanh nghiệp có quy trình quản lý rủi ro và bảo vệ tài sản thông tin bài bản.",
      optionExplanations: [
        "ĐÚNG: Chứng nhận ISO/IEC 27001 từ đơn vị đạt chuẩn ISO/IEC 27006 giúp doanh nghiệp CNTT Việt Nam vượt qua rào cản niềm tin, đáp ứng điều kiện đấu thầu xuất khẩu phần mềm ra toàn cầu.",
        "SAI: Đạt chứng chỉ ISO 27001 hỗ trợ tuân thủ chứ không bao giờ miễn trừ nghĩa vụ chấp hành luật pháp tại quốc gia sở tại hay thị trường xuất khẩu.",
        "SAI: Không có chứng chỉ nào đảm bảo an toàn 100% tuyệt đối; ISMS chỉ giúp quản lý và giảm rủi ro về mức chấp nhận được.",
        "SAI: Doanh nghiệp có chứng chỉ ISO 27001 không trở thành tổ chức chứng nhận (Certification Body theo ISO 27006) để tự cấp chứng chỉ cho bên khác."
      ]
    },
    {
      id: "c7_q38",
      level: "hard",
      tag: "Thực tiễn",
      question: "Tại một ngân hàng số vận hành ISMS theo ISO/IEC 27001:2005, bộ phận ATTT thực hiện hai nhóm việc: (1) Tiến hành kiểm toán nội bộ định kỳ, rà soát nhật ký sự kiện an ninh; (2) Cập nhật quy trình vá lỗ hổng dựa trên bài học từ sự cố và báo cáo kết quả cải tiến cho ban lãnh đạo. Hai nhóm việc này lần lượt thuộc pha nào của PDCA?",
      options: [
        "Nhóm (1) thuộc pha Plan; Nhóm (2) thuộc pha Do",
        "Nhóm (1) thuộc pha Do; Nhóm (2) thuộc pha Check",
        "Nhóm (1) thuộc pha Check; Nhóm (2) thuộc pha Act",
        "Nhóm (1) thuộc pha Act; Nhóm (2) thuộc pha Plan"
      ],
      correct: 2,
      explanation: "Theo ISO/IEC 27001:2005, kiểm toán nội bộ và ghi nhận/rà soát sự kiện ảnh hưởng đến ISMS nằm ở pha Check; còn áp dụng bài học kinh nghiệm, thực hiện hành động sửa chữa/ngăn chặn và trao đổi kết quả với các bên quan tâm thuộc pha Act.",
      optionExplanations: [
        "SAI: Pha Plan tập trung thiết lập phạm vi, chính sách và đánh giá rủi ro; pha Do triển khai kiểm soát và đào tạo, không phải kiểm toán và cải tiến sau bài học.",
        "SAI: Kiểm toán nội bộ không thuộc pha Do mà là hoạt động đặc trưng của pha Check.",
        "ĐÚNG: Kiểm toán nội bộ và ghi nhận sự kiện thuộc pha Check (Kiểm tra); áp dụng bài học, cải tiến và thông tin cho các bên quan tâm thuộc pha Act (Hành động).",
        "SAI: Thứ tự bị đảo ngược vì phải kiểm tra (Check) phát hiện vấn đề trước khi hành động cải tiến (Act)."
      ]
    },
    {
      id: "c7_q39",
      level: "hard",
      tag: "Thực tiễn",
      question: "Một sàn thương mại điện tử quy mô vừa và lớn đang tăng trưởng nhanh muốn sớm nhận được sự ủng hộ của ban giám đốc, triển khai ngay kiểm soát bảo vệ ban đầu rồi mới đánh giá sâu hệ thống thanh toán lõi. Doanh nghiệp nên chọn phương pháp đánh giá rủi ro nào và phải cảnh giác nhược điểm nào của nó?",
      options: [
        "Chọn Baseline approach; cảnh giác chi phí thuê chuyên gia quá lớn làm chậm dự án",
        "Chọn Combined approach; cảnh giác đánh giá mức cao ban đầu thiếu chính xác khiến áp dụng kiểm soát sai trong lúc chờ đánh giá chi tiết",
        "Chọn Informal approach; cảnh giác việc phải viết báo cáo chi tiết 9 bước cho mọi máy trạm nhân viên",
        "Chọn Detailed risk analysis ngay từ ngày đầu; cảnh giác việc kiểm soát quá sơ sài ở tầng thanh toán"
      ],
      correct: 1,
      explanation: "Phương pháp kết hợp (Combined approach) phù hợp với tổ chức quy mô vừa và lớn, dễ đạt đồng thuận quản lý và bảo vệ sớm; tuy nhiên nếu đánh giá mức cao giai đoạn đầu sai lệch có thể dẫn đến áp dụng kiểm soát không phù hợp trước khi kịp đánh giá chi tiết.",
      optionExplanations: [
        "SAI: Baseline chỉ phù hợp tổ chức quy mô nhỏ và ưu điểm của nó chính là không tốn nhiều chi phí thuê chuyên gia bổ sung.",
        "ĐÚNG: Combined approach đáp ứng đúng yêu cầu bảo vệ nhanh và có lộ trình sâu dần cho doanh nghiệp vừa và lớn, nhưng tiềm ẩn rủi ro nếu phân loại mức cao ban đầu thiếu chính xác.",
        "SAI: Informal approach phù hợp quy mô nhỏ và vừa, không thực hiện quy trình 9 bước chi tiết cho toàn bộ máy trạm.",
        "SAI: Detailed risk analysis tốn nhiều thời gian nên dễ gây chậm trễ giai đoạn đầu, trái với mục tiêu triển khai sớm biện pháp bảo vệ."
      ]
    },
    {
      id: "c7_q40",
      level: "hard",
      tag: "Quản lý rủi ro",
      question: "Trong quy trình 9 bước phân tích chi tiết rủi ro ATTT, tập hợp yếu tố nào sau đây là ĐẦU VÀO của Bước 5 (Xác định xác suất rủi ro) chứ KHÔNG phải đầu vào của Bước 6 (Phân tích các ảnh hưởng)?",
      options: [
        "Phân tích ảnh hưởng sứ mệnh, tầm quan trọng của tài sản và tính nhạy cảm của dữ liệu",
        "Báo cáo đánh giá rủi ro trước đây, nhận xét kiểm toán và kết quả kiểm tra an ninh",
        "Phần cứng, phần mềm, giao diện kết nối, dữ liệu thông tin và sứ mệnh của hệ thống",
        "Động cơ của nguồn đe dọa, khả năng của đe dọa, bản chất lỗ hổng và các kiểm soát hiện có"
      ],
      correct: 3,
      explanation: "Bước 5 (Xác định xác suất rủi ro) sử dụng đầu vào gồm: động cơ nguồn đe dọa, khả năng của đe dọa, bản chất lỗ hổng bảo mật và các kiểm soát hiện có. Trong khi Bước 6 (Phân tích ảnh hưởng CIA) dùng phân tích ảnh hưởng sứ mệnh, tầm quan trọng tài sản và tính nhạy cảm dữ liệu.",
      optionExplanations: [
        "SAI: Đây chính là tập hợp các đầu vào của Bước 6 (Phân tích các ảnh hưởng đến tính bí mật, toàn vẹn, sẵn dùng).",
        "SAI: Đây là các đầu vào của Bước 3 (Nhận dạng các lỗ hổng bảo mật).",
        "SAI: Đây là các đầu vào của Bước 1 (Mô tả đặc điểm hệ thống).",
        "ĐÚNG: Xác suất một rủi ro xảy ra phụ thuộc trực tiếp vào động cơ/năng lực của mối đe dọa, bản chất lỗ hổng và mức độ hiệu quả của kiểm soát hiện có."
      ]
    },
    {
      id: "c7_q41",
      level: "hard",
      tag: "Quản lý rủi ro",
      question: "Khi thực hiện 3 bước đầu của quy trình 9 bước phân tích chi tiết rủi ro ATTT, cặp ghép ĐẦU VÀO – ĐẦU RA nào sau đây là CHÍNH XÁC?",
      options: [
        "Bước 1 nhận phần cứng, phần mềm, dữ liệu, con người, sứ mệnh → xuất ranh giới, chức năng, tính trọng yếu và tính nhạy cảm",
        "Bước 2 nhận nhận xét kiểm toán hệ thống và kết quả kiểm tra an ninh → xuất danh sách các kiểm soát được lập kế hoạch",
        "Bước 3 nhận lịch sử tấn công và dữ liệu từ phương tiện truyền thông → xuất báo cáo đánh giá rủi ro hoàn chỉnh",
        "Bước 1 nhận danh sách kiểm soát hiện có → xuất danh sách lỗ hổng bảo mật tiềm tàng của hệ thống"
      ],
      correct: 0,
      explanation: "Bước 1 (Mô tả đặc điểm hệ thống) nhận đầu vào là phần cứng, phần mềm, giao diện, dữ liệu, con người, sứ mệnh để cho ra ranh giới, chức năng, tính trọng yếu và tính nhạy cảm của hệ thống/dữ liệu.",
      optionExplanations: [
        "ĐÚNG: Đây là mô tả chính xác đầu vào và đầu ra của Bước 1 (Mô tả đặc điểm hệ thống).",
        "SAI: Nhận xét kiểm toán và kết quả kiểm tra an ninh là đầu vào của Bước 3 (Nhận dạng lỗ hổng), còn danh sách kiểm soát là đầu ra của Bước 4.",
        "SAI: Lịch sử tấn công và dữ liệu truyền thông là đầu vào của Bước 2 (Nhận dạng mối đe dọa), còn báo cáo đánh giá rủi ro là đầu ra của Bước 9.",
        "SAI: Kiểm soát hiện có là đầu vào Bước 4, còn danh sách lỗ hổng bảo mật tiềm tàng là đầu ra của Bước 3."
      ]
    },
    {
      id: "c7_q42",
      level: "hard",
      tag: "Thực thi ATTT",
      question: "Một doanh nghiệp triển khai đồng bộ: (I) Ban hành chính sách ATTT và quy chuẩn bảo mật; (II) Cài đặt cơ chế xác thực đa yếu tố và tường lửa ngăn truy nhập trái phép; (III) Vận hành hệ thống cảnh báo xâm nhập kết hợp quy trình sao lưu khôi phục dữ liệu. Theo 6 loại kiểm soát trong bài học, (I), (II), (III) lần lượt minh họa tiêu biểu cho nhóm nào?",
      options: [
        "(I) Vận hành – (II) Hỗ trợ – (III) Quản lý",
        "(I) Kỹ thuật – (II) Phát hiện & phục hồi – (III) Ngăn ngừa",
        "(I) Quản lý – (II) Kỹ thuật & Ngăn ngừa – (III) Phát hiện & phục hồi",
        "(I) Hỗ trợ – (II) Vận hành – (III) Quản lý"
      ],
      correct: 2,
      explanation: "Chính sách và chuẩn ATTT thuộc Kiểm soát quản lý; xác thực đa yếu tố và tường lửa vừa là Kiểm soát kỹ thuật vừa mang tính Ngăn ngừa; hệ thống cảnh báo kết hợp sao lưu khôi phục thuộc Kiểm soát phát hiện và phục hồi.",
      optionExplanations: [
        "SAI: Chính sách và chuẩn ATTT thuộc Kiểm soát quản lý chứ không phải vận hành; cảnh báo và khôi phục thuộc phát hiện & phục hồi.",
        "SAI: Ban hành chính sách không phải kiểm soát kỹ thuật; tường lửa ngăn truy nhập trái phép là kiểm soát ngăn ngừa chứ không phải phục hồi.",
        "ĐÚNG: (I) là Management controls, (II) là Technical & Preventive controls, và (III) là Detection and recovery controls.",
        "SAI: Cách gán nhóm ở phương án này sai lệch ở cả 3 thành phần so với định nghĩa 6 loại kiểm soát."
      ]
    },
    {
      id: "c7_q43",
      level: "hard",
      tag: "Thực thi ATTT",
      question: "Theo chuẩn hướng dẫn quản lý rủi ro năm 2002 của NIST được trích dẫn trong giáo trình, một Kế hoạch đảm bảo an toàn (Security Plan) đầy đủ cần thể hiện rõ yếu tố nào sau đây để chuyển hóa kết quả đánh giá rủi ro thành hành động thực tế?",
      options: [
        "Chỉ cần liệt kê danh sách các lỗ hổng phần mềm mà không cần nêu nhân sự hay thời gian thực hiện",
        "Rủi ro, kiểm soát khuyến nghị, ưu tiên, kiểm soát chọn theo lợi ích – chi phí, tài nguyên, nhân sự, mốc thời gian và yêu cầu bảo trì",
        "Chỉ cần đính kèm bản sao các điều luật hình sự của quốc gia và quy tắc ứng xử nghề nghiệp quốc tế",
        "Chỉ cần ghi nhận ngân sách tổng thể của phòng CNTT mà không gắn với từng rủi ro cụ thể"
      ],
      correct: 1,
      explanation: "Kế hoạch đảm bảo an toàn theo NIST 2002 phải chi tiết hóa: các rủi ro (tài sản/đe dọa/lỗ hổng), kiểm soát khuyến nghị, hành động ưu tiên, kiểm soát được chọn (qua phân tích lợi ích – chi phí), tài nguyên, nhân sự chịu trách nhiệm, ngày bắt đầu/kết thúc và yêu cầu bảo trì.",
      optionExplanations: [
        "SAI: Thiếu nhân sự chịu trách nhiệm và mốc thời gian thì kế hoạch không thể giám sát và triển khai thực tế.",
        "ĐÚNG: Đây là 8 nhóm thông tin chi tiết theo hướng dẫn quản lý rủi ro năm 2002 của NIST giúp triển khai nhanh và kiểm soát hiệu quả các vấn đề từ hồ sơ rủi ro.",
        "SAI: Luật hình sự và quy tắc ứng xử không thay thế được kế hoạch hành động kỹ thuật – quản trị cụ thể cho từng rủi ro.",
        "SAI: Một kế hoạch đảm bảo an toàn phải gắn từng kiểm soát được chọn với mức ưu tiên rủi ro và nguồn lực thực thi cụ thể."
      ]
    },
    {
      id: "c7_q44",
      level: "hard",
      tag: "Thực tiễn",
      question: "Một doanh nghiệp nâng cấp hệ thống ERP để bổ sung tính năng kế toán mới nhưng bỏ qua việc rà soát ảnh hưởng an ninh, khiến quy tắc phân quyền cũ bị vô hiệu hóa. Sự cố này cho thấy doanh nghiệp đã yếu kém trực tiếp ở hai hoạt động nào của giai đoạn Thực thi tiếp tục (Follow-up)?",
      options: [
        "Mô tả đặc điểm hệ thống và viết tài liệu đánh giá rủi ro ban đầu",
        "Đào tạo nhận thức văn hóa doanh nghiệp và ký cam kết bản quyền phần mềm",
        "Xây dựng tuyên bố áp dụng và đàm phán hợp đồng bảo hiểm tài sản vật lý",
        "Quản lý thay đổi & cấu hình và Bảo trì các kiểm soát an ninh"
      ],
      correct: 3,
      explanation: "Trong Follow-up, Quản lý thay đổi yêu cầu mọi thay đổi hệ thống phải được xem xét kỹ cả vận hành, tính năng và an toàn; đồng thời Bảo trì kiểm soát phải đảm bảo các thay đổi hệ thống không gây ảnh hưởng tiêu cực đến các kiểm soát hiện có.",
      optionExplanations: [
        "SAI: Đây là Bước 1 và Bước 9 của giai đoạn Phân tích chi tiết rủi ro, không phải hoạt động thuộc giai đoạn Thực thi tiếp tục (Follow-up).",
        "SAI: Cam kết bản quyền phần mềm không giải quyết lỗi mất phân quyền khi nâng cấp tính năng ERP.",
        "SAI: Tuyên bố áp dụng thuộc pha Plan của ISO 27001, không phải cơ chế kiểm soát thay đổi trong vận hành.",
        "ĐÚNG: Quản lý thay đổi & cấu hình (xem xét khía cạnh an toàn trước khi nâng cấp) và Bảo trì kiểm soát (ngăn thay đổi làm hỏng kiểm soát cũ) đã bị bỏ sót."
      ]
    },
    {
      id: "c7_q45",
      level: "hard",
      tag: "Kinh tế - Xã hội",
      question: "Một nhân viên của công ty tài chính tự ý đánh cắp và bán dữ liệu cá nhân của hàng nghìn khách hàng ra bên ngoài, gây thiệt hại kinh tế nghiêm trọng cho khách hàng. Theo nguyên tắc Trách nhiệm của tổ chức (Organization Liability), hệ quả pháp lý nào sau đây là ĐÚNG?",
      options: [
        "Nhân viên có thể bị truy cứu trách nhiệm cá nhân, đồng thời công ty vẫn phải chịu trách nhiệm pháp lý và tài chính để đền bù thiệt hại cho khách hàng",
        "Chỉ cá nhân nhân viên phải chịu trách nhiệm hình sự, còn công ty được miễn hoàn toàn trách nhiệm bồi thường vì nhân viên làm trái nội quy",
        "Công ty chỉ phải chịu trách nhiệm nếu trước đó có ký điều khoản bồi thường trong hợp đồng lao động với nhân viên đó",
        "Trách nhiệm của tổ chức chỉ giới hạn trong phạm vi luật hợp đồng nên khách hàng không có quyền yêu cầu hoàn trả hay đền bù"
      ],
      correct: 0,
      explanation: "Trách nhiệm của tổ chức (Organization Liability) mở rộng ra ngoài luật hình sự và luật hợp đồng, bao gồm cả nghĩa vụ hoàn trả và đền bù tài chính cho thiệt hại do hành vi sai trái/phạm pháp của nhân viên gây ra cho bên thứ ba.",
      optionExplanations: [
        "ĐÚNG: Tương tự ví dụ bảo vệ siêu thị trong giáo trình, nhân viên sai phạm bị điều tra xử lý cá nhân, nhưng tổ chức chủ quản vẫn phải chịu trách nhiệm pháp lý và đền bù tài chính cho khách hàng.",
        "SAI: Doanh nghiệp không thể rũ bỏ hoàn toàn trách nhiệm với khách hàng chỉ bằng lý do nhân viên tự ý làm trái nội quy.",
        "SAI: Trách nhiệm pháp lý của tổ chức đối với bên thứ ba bị thiệt hại không phụ thuộc vào việc có điều khoản trong hợp đồng lao động hay không.",
        "SAI: Tài liệu khẳng định rõ trách nhiệm của tổ chức được mở rộng NGOÀI phạm vi luật hình sự và luật hợp đồng, bao gồm cả nghĩa vụ đền bù."
      ]
    },
    {
      id: "c7_q46",
      level: "hard",
      tag: "Thực tiễn",
      question: "Một doanh nghiệp có vốn đầu tư nước ngoài tại Việt Nam muốn kỷ luật một trưởng phòng vì vi phạm chính sách ATTT, nhưng chính sách này chỉ lưu trong thư mục ẩn bằng tiếng Anh chuyên ngành khó hiểu, chưa từng yêu cầu ký xác nhận, và trước đó giám đốc từng vi phạm tương tự nhưng được bỏ qua. Chính sách này đã vi phạm những yêu cầu nào trong 5 yêu cầu của chính sách?",
      options: [
        "Chỉ vi phạm duy nhất yêu cầu Phổ biến (Dissemination)",
        "Chỉ vi phạm yêu cầu Xem xét (Review) và Tuân thủ (Obligation)",
        "Vi phạm cả 5 yêu cầu: Phổ biến, Xem xét, Có thể hiểu, Tuân thủ và Áp dụng đồng đều",
        "Không vi phạm yêu cầu nào vì chính sách nội bộ do lãnh đạo ban hành là có hiệu lực ngay"
      ],
      correct: 2,
      explanation: "Tình huống trên đồng thời vi phạm cả 5 yêu cầu: để trong thư mục ẩn (thiếu Phổ biến), chỉ có tiếng Anh không có tiếng địa phương (thiếu Xem xét), thuật ngữ khó hiểu (thiếu Có thể hiểu), không ký cam kết (thiếu Tuân thủ) và bỏ qua cho giám đốc (thiếu Áp dụng đồng đều).",
      optionExplanations: [
        "SAI: Ngoài thiếu Phổ biến, tình huống còn thể hiện rõ thiếu đa ngôn ngữ, khó hiểu, thiếu cam kết và thiếu công bằng.",
        "SAI: Phương án này bỏ sót 3 vi phạm rất rõ ràng là Phổ biến, Có thể hiểu và Áp dụng đồng đều.",
        "ĐÚNG: Cả 5 tiêu chí (Dissemination, Review, Comprehension, Obligation, Uniform enforcement) đều bị vi phạm, khiến doanh nghiệp rất khó bảo vệ quyết định kỷ luật.",
        "SAI: Với chính sách nội bộ, nếu không đáp ứng 5 yêu cầu trên thì nhân viên hoàn toàn có thể lấy sự thiếu hiểu biết hoặc thiếu công bằng làm cơ sở phản đối."
      ]
    },
    {
      id: "c7_q47",
      level: "hard",
      tag: "Kinh tế - Xã hội",
      question: "Một công ty công nghệ Việt Nam ký hợp đồng phát triển phần mềm cho hai khách hàng tại Hoa Kỳ: một chuỗi bệnh viện lưu trữ hồ sơ bệnh án điện tử và một tập đoàn ngân hàng – bảo hiểm. Doanh nghiệp bắt buộc phải nghiên cứu tuân thủ cặp đạo luật riêng tư nào của Mỹ tương ứng với hai khách hàng này?",
      options: [
        "CFAA (1986) cho chuỗi bệnh viện và FOIA (1966) cho tập đoàn ngân hàng – bảo hiểm",
        "HIPAA (1996) cho chuỗi bệnh viện và GLBA (1999) cho tập đoàn ngân hàng – bảo hiểm",
        "DMCA (1998) cho chuỗi bệnh viện và Economic Espionage Act (1996) cho ngân hàng – bảo hiểm",
        "USA PATRIOT Act (2001) cho chuỗi bệnh viện và Computer Security Act (1987) cho ngân hàng – bảo hiểm"
      ],
      correct: 1,
      explanation: "Trong hệ thống luật riêng tư của Mỹ: HIPAA (1996) bảo vệ tính bí mật và an toàn dữ liệu y tế bệnh nhân (vi phạm có thể bị phạt đến 250.000 USD hoặc 10 năm tù), còn GLBA / Financial Services Modernization Act (1999) điều chỉnh hoạt động ATTT của ngân hàng, bảo hiểm và các hãng an ninh.",
      optionExplanations: [
        "SAI: CFAA là luật tội phạm máy tính nói chung, còn FOIA là luật tự do tiếp cận thông tin chính phủ.",
        "ĐÚNG: HIPAA 1996 chuyên bảo vệ dữ liệu y tế bệnh nhân, còn Gramm-Leach-Bliley Act (GLBA 1999) chuyên điều chỉnh ATTT ngành tài chính, ngân hàng và bảo hiểm.",
        "SAI: DMCA là luật bản quyền số, còn Economic Espionage Act là luật chống gián điệp kinh tế.",
        "SAI: USA PATRIOT Act tập trung vào quyền hạn phòng chống khủng bố, còn Computer Security Act 1987 đặt ra nguyên tắc an toàn hệ thống máy tính liên bang."
      ]
    },
    {
      id: "c7_q48",
      level: "hard",
      tag: "Kinh tế - Xã hội",
      question: "Khi nghiên cứu hệ thống luật Mỹ liên quan đến an ninh quốc gia, chống gián điệp kinh tế và tự do thông tin, nhận định nào sau đây là CHÍNH XÁC?",
      options: [
        "FOIA (1966) cho phép công dân truy cập toàn bộ tài liệu mật quốc phòng và dữ liệu tình báo không có bất kỳ giới hạn nào",
        "Economic Espionage Act (1996) chỉ áp dụng xử lý hành vi sao chép nhạc, phim ảnh giải trí và tranh chấp tên miền trên mạng",
        "USA PATRIOT Act (2001) thu hẹp quyền điều tra của cơ quan chính quyền liên bang và hủy bỏ các đạo luật phòng chống khủng bố",
        "NIIPA (1996) tăng phạt một số tội phạm máy tính đến 20 năm tù, còn Economic Espionage Act (1996) chống đánh cắp bí mật kinh tế"
      ],
      correct: 3,
      explanation: "National Information Infrastructure Protection Act (NIIPA 1996) sửa đổi CFAA và nâng khung hình phạt một số tội phạm máy tính lên đến 20 năm tù; Economic Espionage Act (1996) phòng chống hành vi liên quan đến bí mật kinh tế và công nghệ.",
      optionExplanations: [
        "SAI: FOIA 1966 chỉ cho phép cá nhân truy nhập các thông tin KHÔNG gây tổn hại đến an ninh quốc gia.",
        "SAI: Sao chép phim ảnh, nhạc số thuộc phạm vi Luật bản quyền (U.S. Copyright Law / DMCA), còn Economic Espionage Act nhắm vào gián điệp bí mật kinh tế và công nghệ.",
        "SAI: Ngược lại, USA PATRIOT Act (2001) và bản mở rộng trao cho các cơ quan chính quyền NHIỀU quyền hạn hơn để phòng chống khủng bố.",
        "ĐÚNG: NIIPA 1996 nâng mạnh chế tài tội phạm máy tính lên tới 20 năm tù, còn Economic Espionage Act 1996 bảo vệ bí mật kinh tế và công nghệ quốc gia/doanh nghiệp."
      ]
    },
    {
      id: "c7_q49",
      level: "hard",
      tag: "Kinh tế - Xã hội",
      question: "Theo phân tích trong phần Đạo đức ATTT của tài liệu, nguyên nhân sâu xa nào khiến tỷ lệ vi phạm bản quyền phần mềm ở nhiều nước đang phát triển châu Á (trong đó tài liệu nêu khoảng 90% tại Việt Nam) cao hơn rất nhiều so với Mỹ và châu Âu?",
      options: [
        "Sự khác biệt về nhận thức văn hóa và việc người dùng coi dùng phần mềm lậu là bình thường do thiếu quy định hoặc xử lý chưa nghiêm",
        "Do người dùng tại các nước đang phát triển hoàn toàn không biết khái niệm bản quyền phần mềm là gì",
        "Do Hiệp ước TRIPS của WTO chỉ áp dụng cho các nước châu Âu và miễn trừ hoàn toàn cho châu Á",
        "Do 10 điều đạo đức máy tính cho phép sao chép phần mềm không bản quyền phục vụ mục đích kinh doanh"
      ],
      correct: 0,
      explanation: "Tài liệu chỉ rõ: đa số người dùng thực chất có hiểu biết về bản quyền phần mềm, nhưng do khác biệt văn hóa và nhiều quốc gia chưa có chế tài đủ mạnh hoặc chưa xử lý nghiêm nên việc dùng phần mềm bất hợp pháp bị xem là bình thường.",
      optionExplanations: [
        "ĐÚNG: Nguyên nhân kết hợp giữa khác biệt văn hóa nhận thức và sự thiếu nghiêm minh trong thực thi chế tài khiến người dùng dù biết vẫn coi việc dùng phần mềm lậu là bình thường.",
        "SAI: Tài liệu nêu rõ người dùng đa số CÓ hiểu biết về bản quyền phần mềm, không phải hoàn toàn không biết.",
        "SAI: TRIPS là hiệp ước toàn cầu do WTO chủ trì đàm phán (1986–1994), áp dụng cho các thành viên WTO chứ không miễn trừ châu Á.",
        "SAI: Điều 6 trong 10 điều đạo đức máy tính cấm rõ ràng việc sao chép hoặc sử dụng phần mềm không có bản quyền."
      ]
    },

    // ==================== NHÓM 4: VẬN DỤNG CAO (6 CÂU: c7_q50 - c7_q55) ====================
    {
      id: "c7_q50",
      level: "expert",
      tag: "Kinh tế - Xã hội",
      question: "Một tập đoàn tài chính – bảo hiểm lớn muốn vừa xây dựng ISMS đạt chứng nhận quốc tế, vừa tích hợp với chuẩn quản lý dịch vụ CNTT (ISO/IEC 20000-1), vừa tách bạch giữa kiểm toán hệ thống quản lý với kiểm toán các biện pháp kiểm soát an ninh kỹ thuật. Tổ hợp các chuẩn con nào trong họ ISO/IEC 27000 đáp ứng ĐẦY ĐỦ và CHÍNH XÁC nhất lộ trình này?",
      options: [
        "Chỉ cần áp dụng ISO/IEC 27000 và ISO/IEC 27004 vì hai tiêu chuẩn này bao quát toàn bộ yêu cầu quản trị tài chính và kiểm toán độc lập",
        "Phối hợp 27001/27002/27005/27006 (lõi ISMS & chứng nhận) với 27007 & 27008 (kiểm toán), 27013 (tích hợp 20000-1) và 27015 (tài chính – bảo hiểm)",
        "Sử dụng ISO/IEC 27002 để cấp chứng nhận ISMS, bỏ qua ISO/IEC 27005 và áp dụng ISO/IEC 27006 để tự kiểm toán nội bộ phần mềm",
        "Thay thế ISO/IEC 27001 bằng khung quản trị 27014, dùng 27008 để kiểm toán hệ thống quản lý và dùng 27007 để kiểm toán kiểm soát kỹ thuật"
      ],
      correct: 1,
      explanation: "Theo bảng danh sách đầy đủ các chuẩn con họ ISO/IEC 27000 trong giáo trình: 27001/27002/27005/27006 là lõi ISMS và chứng nhận; 27007 tập trung kiểm toán hệ thống quản lý còn 27008 tập trung kiểm toán kiểm soát an ninh; 27013 hướng dẫn tích hợp với ISO 20000-1; và 27015 hướng dẫn riêng cho ngành tài chính – bảo hiểm.",
      optionExplanations: [
        "SAI: ISO 27000 chỉ định nghĩa thuật ngữ và ISO 27004 chỉ về đo kiểm, hoàn toàn không đủ để chứng nhận, tích hợp hay áp dụng đặc thù tài chính.",
        "ĐÚNG: Sự phối hợp đồng bộ 27001, 27002, 27005, 27006 cùng nhóm chuyên sâu 27007 (kiểm toán hệ thống quản lý), 27008 (kiểm toán kiểm soát), 27013 (tích hợp ISO 20000-1) và 27015 (tài chính – bảo hiểm) khớp hoàn hảo yêu cầu bài toán.",
        "SAI: Không thể chứng nhận theo 27002 (chỉ là quy phạm thực hành), 27005 rất cần để hỗ trợ quản lý rủi ro cho 27001, và 27006 dành cho tổ chức chứng nhận độc lập.",
        "SAI: Bị hoán đổi ngược vai trò: ISO 27007 tập trung vào kiểm toán hệ thống quản lý (management systems), còn ISO 27008 tập trung vào kiểm soát an ninh (security controls); và 27014 là khung quản trị (Governance), không thay thế chứng nhận 27001."
      ]
    },
    {
      id: "c7_q51",
      level: "expert",
      tag: "Kinh tế - Xã hội",
      question: "Trong bối cảnh thương mại điện tử và dịch vụ số xuyên biên giới, một nhóm đối tượng đặt máy chủ ở quốc gia A để phát tán phần mềm lậu và xâm nhập hệ thống thanh toán của doanh nghiệp tại quốc gia B. Phân tích nào sau đây phản ánh ĐÚNG vai trò của khung pháp lý quốc tế (Công ước châu Âu về tội phạm mạng 2001, Hiệp ước TRIPS và DMCA)?",
      options: [
        "Luật nội địa của một quốc gia đơn lẻ luôn đủ sức điều tra, bắt giữ và thu hồi tài sản số ở mọi nước khác mà không cần điều ước quốc tế",
        "Hiệp ước TRIPS chỉ bảo vệ phần cứng máy tính, còn Công ước châu Âu về tội phạm mạng chỉ xử lý tranh chấp thương hiệu doanh nghiệp",
        "Cần phối hợp đa phương: Công ước châu Âu (2001) tạo khung hợp tác chống tội phạm mạng xuyên biên giới, còn TRIPS (WTO) và DMCA củng cố bảo vệ quyền sở hữu trí tuệ và bản quyền số",
        "DMCA là nghị quyết bắt buộc của Liên Hợp Quốc thay thế toàn bộ luật dân sự và hình sự của các quốc gia thành viên WTO"
      ],
      correct: 2,
      explanation: "Tội phạm mạng và vi phạm bản quyền số không bị giới hạn bởi biên giới địa lý. Vì vậy cần cơ chế quốc tế song hành: Công ước châu Âu về tội phạm mạng (2001) cho hợp tác chống tội phạm mạng, cùng Hiệp ước TRIPS (WTO 1986–1994) và luật bản quyền số như DMCA để bảo vệ quyền sở hữu trí tuệ.",
      optionExplanations: [
        "SAI: Luật của một quốc gia bị giới hạn bởi chủ quyền lãnh thổ, nên nếu thiếu hiệp ước và hợp tác quốc tế sẽ rất khó điều tra, thu thập chứng cứ và xử lý tội phạm xuyên biên giới.",
        "SAI: Bị hiểu sai phạm vi: TRIPS bảo vệ quyền sở hữu trí tuệ trong thương mại (bao gồm phần mềm), còn Công ước châu Âu 2001 tập trung vào tội phạm mạng.",
        "ĐÚNG: Sự kết hợp giữa Công ước châu Âu về chống tội phạm mạng (2001) với TRIPS (WTO) và DMCA giải quyết đồng thời hai trụ cột xuyên biên giới: tội phạm mạng và bảo vệ sở hữu trí tuệ số.",
        "SAI: DMCA là Đạo luật bản quyền số Thiên niên kỷ của Hoa Kỳ (có ảnh hưởng rộng toàn cầu trên nền tảng số), không phải nghị quyết thay thế luật quốc gia của Liên Hợp Quốc."
      ]
    },
    {
      id: "c7_q52",
      level: "expert",
      tag: "Kinh tế - Xã hội",
      question: "Trong bài toán quản trị xã hội số tại Việt Nam, việc thực thi Luật ATTT mạng (86/2015/QH13), Luật An ninh mạng (24/2018/QH14) và Nghị định 72/2013/NĐ-CP đặt ra yêu cầu cân bằng giữa tự do tiếp cận/chia sẻ thông tin trên mạng xã hội với bảo vệ an ninh quốc gia và quyền lợi người dân. Nhận định tổng hợp nào sau đây là CHUẨN XÁC nhất?",
      options: [
        "Tự do thông tin trên không gian mạng đồng nghĩa với việc người dùng được quyền chia sẻ mọi thông tin mà không chịu bất kỳ ràng buộc pháp lý nào",
        "Chỉ duy nhất Việt Nam áp đặt giới hạn an ninh quốc gia đối với thông tin số, còn các nước phương Tây hoàn toàn không có giới hạn nào",
        "Nghị định 72/2013/NĐ-CP và Luật An ninh mạng 2018 cấm hoàn toàn hoạt động thương mại điện tử và mạng xã hội xuyên biên giới",
        "Tự do thông tin luôn gắn với trách nhiệm pháp lý và giới hạn bảo vệ an ninh quốc gia, trật tự xã hội — nguyên tắc phổ quát cũng thể hiện ở FOIA (1966) và USA PATRIOT Act của Mỹ"
      ],
      correct: 3,
      explanation: "Ở Việt Nam cũng như quốc tế, quyền tự do thông tin luôn đi kèm giới hạn bảo vệ an ninh quốc gia và lợi ích hợp pháp của cộng đồng: tại Việt Nam là Luật ATTT mạng 2015, Luật ANM 2018, Nghị định 72/2013; tại Mỹ ngay cả FOIA 1966 cũng giới hạn ở thông tin không gây tổn hại an ninh quốc gia và PATRIOT Act mở rộng quyền phòng chống khủng bố.",
      optionExplanations: [
        "SAI: Tự do thông tin không phải tự do tuyệt đối; hành vi tung tin giả, xâm phạm bí mật nhà nước hoặc quyền riêng tư đều vi phạm pháp luật.",
        "SAI: Thực tế các nước phương Tây như Mỹ cũng đặt giới hạn an ninh quốc gia rất chặt (ví dụ ngoại lệ an ninh quốc gia của FOIA 1966 và quyền hạn trong USA PATRIOT Act).",
        "SAI: Các văn bản này nhằm quản lý, điều chỉnh hoạt động cung cấp và sử dụng dịch vụ mạng an toàn, lành mạnh chứ không cấm thương mại điện tử hay mạng xã hội.",
        "ĐÚNG: Cân bằng giữa tự do chia sẻ thông tin với chủ quyền, an ninh quốc gia và quyền lợi hợp pháp của công dân là nguyên tắc quản trị số phổ quát tại cả Việt Nam lẫn quốc tế."
      ]
    },
    {
      id: "c7_q53",
      level: "expert",
      tag: "Kinh tế - Xã hội",
      question: "Một câu hỏi bẫy tư duy trong quản trị rủi ro và kinh tế ATTT: Tại sao định nghĩa Quản lý ATTT đặt mục tiêu \"giảm rủi ro về mức chấp nhận được với chi phí phù hợp\" thay vì \"triệt tiêu 100% mọi rủi ro\", và quyết định đầu tư nào sau đây thể hiện TƯ DUY QUẢN TRỊ ĐÚNG?",
      options: [
        "Chi phí đạt an toàn 100% tiến tới vô hạn và vượt xa giá trị tài sản; cần phân tích lợi ích – chi phí (Bước 3 thực thi) và chọn phương pháp đánh giá rủi ro tương xứng quy mô để tối ưu nguồn lực",
        "Vì công nghệ bảo mật hiện nay chưa đủ mạnh nên doanh nghiệp nhỏ phải bỏ ra toàn bộ lợi nhuận để thực hiện phân tích chi tiết 9 bước cho mọi máy in văn phòng",
        "Vì mục tiêu tối ưu chi phí là cắt giảm tối đa ngân sách ATTT về mức thấp nhất bất chấp giá trị dữ liệu khách hàng và nghĩa vụ đền bù pháp lý",
        "Vì chỉ cần áp dụng mức đường cơ sở (Baseline) thật cao cho mọi bộ phận là tự động đạt hiệu quả kinh tế tối ưu nhất"
      ],
      correct: 0,
      explanation: "Trong kinh tế ATTT, chi phí kiểm soát không được lớn hơn giá trị tài sản và thiệt hại tiềm ẩn. Do đó Bước 3 của Thực thi quản lý ATTT bắt buộc phải phân tích lợi ích – chi phí, đồng thời lựa chọn phương pháp đánh giá rủi ro phù hợp quy mô để giữ rủi ro trong ngưỡng chấp nhận được.",
      optionExplanations: [
        "ĐÚNG: Triệt tiêu 100% rủi ro là bất khả thi về mặt kinh tế – kỹ thuật; quản trị hiện đại dựa trên phân tích lợi ích – chi phí và đánh giá rủi ro phù hợp quy mô để cân bằng giữa an toàn và chi phí.",
        "SAI: Bắt doanh nghiệp nhỏ dồn toàn bộ lợi nhuận để phân tích chi tiết 9 bước cho máy in văn phòng vi phạm nghiêm trọng nguyên tắc cân đối lợi ích – chi phí.",
        "SAI: Cắt giảm ngân sách bất chấp giá trị dữ liệu sẽ khiến rủi ro vượt ngưỡng chấp nhận và gây thiệt hại đền bù (Organization Liability) khổng lồ khi sự cố xảy ra.",
        "SAI: Đặt mức Baseline quá cao cho mọi bộ phận chính là nhược điểm gây tốn kém lãng phí đã được cảnh báo trong tài liệu."
      ]
    },
    {
      id: "c7_q54",
      level: "expert",
      tag: "Thực tiễn",
      question: "Trong xu hướng làm việc linh hoạt và mang thiết bị cá nhân (BYOD), nhiều nhân viên đồng thời sử dụng máy tính công ty vào việc riêng, dùng email cá nhân gửi tài liệu nội bộ và tự cài phần mềm không bản quyền. Giải pháp quản trị toàn diện nào sau đây giải quyết ĐÚNG gốc rễ vấn đề theo lý thuyết Chính sách và Đạo đức ATTT?",
      options: [
        "Chỉ dựa vào lời nhắc nhở đạo đức tự nguyện vì mọi quy định nội bộ về sử dụng tài nguyên công ty đều xâm phạm quyền cá nhân",
        "Ban hành chính sách sử dụng tài nguyên & BYOD rõ ràng đáp ứng đủ 5 yêu cầu (có cam kết, thực thi đồng đều và chế tài nghiêm), kết hợp kiểm soát kỹ thuật và đào tạo nâng cao ý thức",
        "Chỉ xử phạt nhân viên cấp dưới để làm gương, còn miễn trừ cho lãnh đạo cấp cao vì họ thường xuyên phải xử lý công việc ngoài giờ",
        "Cho phép nhân viên tự cài đặt phần mềm không phép trên máy công ty miễn là họ không sử dụng máy in văn phòng vào việc riêng"
      ],
      correct: 1,
      explanation: "Tài liệu chỉ ra nguyên nhân phổ biến của lạm dụng tài nguyên công ty là thiếu quy định rõ ràng hoặc thực thi thiếu chặt chẽ, chưa có chế tài nghiêm minh. Giải pháp bền vững phải kết hợp chính sách đạt 5 tiêu chuẩn (đặc biệt Obligation & Uniform enforcement), chế tài rõ ràng, kiểm soát kỹ thuật và đào tạo nhận thức.",
      optionExplanations: [
        "SAI: Đạo đức không có tính cưỡng chế; nếu chỉ trông chờ tự nguyện sẽ không ngăn chặn được tình trạng lạm dụng tài nguyên và rò rỉ dữ liệu doanh nghiệp.",
        "ĐÚNG: Kết hợp chính sách chặt chẽ đáp ứng 5 yêu cầu (Phổ biến, Xem xét, Có thể hiểu, Tuân thủ, Áp dụng đồng đều), kiểm soát kỹ thuật và đào tạo ý thức là cách tiếp cận toàn diện nhất.",
        "SAI: Miễn trừ cho lãnh đạo vi phạm trực tiếp yêu cầu Áp dụng đồng đều, bình đẳng (Uniform enforcement) của chính sách.",
        "SAI: Cài đặt phần mềm không bản quyền vừa vi phạm đạo đức (Điều 6), vừa gây rủi ro mã độc và trách nhiệm pháp lý cho tổ chức (Organization Liability)."
      ]
    },
    {
      id: "c7_q55",
      level: "expert",
      tag: "Kinh tế - Xã hội",
      question: "Khi các công nghệ đột phá mới (như AI tạo sinh, phân tích dữ liệu lớn hành vi người dùng) phát triển nhanh hơn tốc độ sửa đổi luật pháp, một chuyên gia ATTT cần vận dụng mối quan hệ giữa 3 trụ cột \"Pháp luật – Chính sách – Đạo đức\" (đặc biệt Điều 9 và Điều 10 của 10 điều đạo đức máy tính) như thế nào?",
      options: [
        "Tận dụng tối đa khoảng trống pháp lý để thu thập và khai thác dữ liệu người dùng, bởi mọi hành vi chưa bị luật cấm đều được xem là hợp đạo đức",
        "Tạm ngừng toàn bộ hoạt động nghiên cứu và ứng dụng công nghệ mới trong nhiều năm cho đến khi quốc hội ban hành đầy đủ nghị định hướng dẫn",
        "Tuân thủ luật hiện hành, lấp khoảng trống bằng chính sách quản trị rủi ro nội bộ và lấy đạo đức nghề nghiệp (hậu quả xã hội, tôn trọng cộng đồng) làm chuẩn",
        "Giao toàn bộ trách nhiệm đánh giá tác động xã hội và tuân thủ cho bộ phận kinh doanh vì chuyên gia ATTT chỉ phụ trách cấu hình thiết bị kỹ thuật"
      ],
      correct: 2,
      explanation: "Luật pháp thường được xây dựng từ các chuẩn mực đạo đức nhưng luôn có độ trễ trước công nghệ mới. Khi xuất hiện khoảng trống pháp lý, chuyên gia ATTT phải tuân thủ luật hiện hành, thiết lập chính sách nội bộ kiểm soát rủi ro và thực hành Điều 9 & 10 trong Ten Commandments: suy nghĩ về hậu quả xã hội của hệ thống mình thiết kế và sử dụng công nghệ có trách nhiệm, tôn trọng cộng đồng.",
      optionExplanations: [
        "SAI: Quan niệm \"chưa bị luật cấm nghĩa là có đạo đức\" là sai lầm nguy hiểm, dễ gây tổn hại xã hội, mất niềm tin khách hàng và tạo rủi ro pháp lý về sau.",
        "SAI: Đóng băng đổi mới công nghệ là không khả thi về kinh tế; thay vào đó cần quản trị rủi ro chủ động thông qua chính sách và kiểm soát phù hợp.",
        "ĐÚNG: Sự kết hợp giữa tuân thủ pháp luật hiện hành, chủ động ban hành chính sách kiểm soát nội bộ và dẫn dắt bởi đạo đức nghề nghiệp (Điều 9 & 10) là chuẩn mực quản trị ATTT bền vững.",
        "SAI: Tài liệu nhấn mạnh nhân viên ATTT đóng vai trò rất quan trọng trong việc hiểu rõ và giáo dục ý thức về cả pháp lý lẫn đạo đức ATTT cho toàn tổ chức."
      ]
    }
  ]
});
