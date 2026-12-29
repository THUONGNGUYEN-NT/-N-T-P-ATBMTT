window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": 5,
  "code": "Chương 5",
  "title": "Các hệ mật mã & Chuẩn mã hóa DES",
  "subtitle": "Tổng quan mật mã, Luật Kirchoff, Mã cổ điển (Caesar, Affine, Vigenère, Hill, OTP) & DES",
  "sourceFile": "bai_4_cac_he_mat_ma.pdf",
  "icon": "🔐",
  "questions": [
    {
      "id": "c5_q01",
      "level": "easy",
      "tag": "Tổng quan ATTT",
      "question": "Theo tài liệu tổng quan về an toàn và bảo mật thông tin, tập hợp tài sản của một hệ thống thông tin bao gồm các thành phần nào sau đây?",
      "options": [
        "Phần cứng, phần mềm, dữ liệu, truyền thông giữa các máy tính, môi trường làm việc và con người",
        "Chỉ bao gồm máy chủ vật lý, thiết bị mạng định tuyến và cơ sở dữ liệu quan hệ",
        "Chỉ bao gồm mã nguồn phần mềm thương mại, dữ liệu khách hàng và chứng chỉ số",
        "Phần cứng mạng, tường lửa chu vi, phần mềm diệt mã độc và bản sao lưu định kỳ"
      ],
      "correct": 0,
      "explanation": "Hệ thống thông tin là tập hợp máy tính và thành phần tích lũy qua thời gian, nên tài sản bảo vệ bao trùm cả yếu tố kỹ thuật, hạ tầng lẫn con người.",
      "optionExplanations": [
        "ĐÚNG: Tài liệu nêu đủ 6 nhóm tài sản hệ thống: phần cứng, phần mềm, dữ liệu, truyền thông giữa các máy tính, môi trường làm việc và con người.",
        "SAI: Thiếu phần mềm, truyền thông, môi trường làm việc và con người — không phản ánh đầy đủ phạm vi tài sản hệ thống.",
        "SAI: Chỉ kể một phần nhỏ thuộc phần mềm và dữ liệu, bỏ sót phần cứng, truyền thông và yếu tố con người.",
        "SAI: Đây chủ yếu là các công cụ/biện pháp bảo vệ chứ không phải danh sách đầy đủ các tài sản cốt lõi của hệ thống."
      ]
    },
    {
      "id": "c5_q02",
      "level": "easy",
      "tag": "Tổng quan ATTT",
      "question": "Ba mục tiêu cốt lõi (bộ ba CIA) của an toàn bảo mật thông tin là gì?",
      "options": [
        "Tính ẩn danh, tính khả mở và tính tương thích",
        "Tính bí mật (Confidentiality), tính toàn vẹn (Integrity) và tính sẵn dùng (Availability)",
        "Tính xác thực, tính nén dữ liệu và tính tự động hóa",
        "Tính phân tán, tính dự phòng và tính tối ưu chi phí"
      ],
      "correct": 1,
      "explanation": "Bộ ba CIA định nghĩa khung bảo vệ nền tảng: ngăn truy cập trái phép, chống sửa đổi trái phép và bảo đảm tài nguyên luôn sẵn sàng cho người có thẩm quyền.",
      "optionExplanations": [
        "SAI: Tính ẩn danh, khả mở và tương thích là thuộc tính kiến trúc hệ thống, không phải bộ ba CIA của ATTT.",
        "ĐÚNG: Ba mục tiêu cốt lõi (CIA) là Bí mật (Confidentiality), Toàn vẹn (Integrity) và Sẵn dùng (Availability).",
        "SAI: Nén dữ liệu và tự động hóa là kỹ thuật tối ưu hiệu năng, không thuộc bộ ba mục tiêu ATTT.",
        "SAI: Phân tán và tối ưu chi phí là tiêu chí thiết kế hạ tầng, không phải bộ ba CIA."
      ]
    },
    {
      "id": "c5_q03",
      "level": "easy",
      "tag": "Tổng quan ATTT",
      "question": "Mục tiêu bảo đảm người gửi hoặc người nhận không thể phủ nhận trách nhiệm sau khi đã truyền và nhận dữ liệu được gọi là gì?",
      "options": [
        "Tính bí mật thông tin (Confidentiality)",
        "Tính sẵn dùng của hệ thống (Availability)",
        "Tính không thể chối bỏ (Non-repudiation)",
        "Tính toàn vẹn cấu trúc (Structural Integrity)"
      ],
      "correct": 2,
      "explanation": "Bên cạnh bộ ba CIA, tính xác thực và tính không thể chối bỏ bổ sung bằng chứng về nguồn gốc và trách nhiệm pháp lý của các bên tham gia trao đổi.",
      "optionExplanations": [
        "SAI: Tính bí mật chỉ ngăn người không có thẩm quyền xem nội dung thông tin.",
        "SAI: Tính sẵn dùng đảm bảo hệ thống/dữ liệu hoạt động ổn định khi người hợp pháp cần truy cập.",
        "ĐÚNG: Tính không thể chối bỏ (Non-repudiation) ngăn người gửi hoặc người nhận phủ nhận trách nhiệm sau khi giao dịch hoàn tất.",
        "SAI: Tính toàn vẹn đảm bảo dữ liệu không bị sửa đổi trái phép, không tự chứng minh trách nhiệm không chối bỏ của bên gửi/nhận."
      ]
    },
    {
      "id": "c5_q04",
      "level": "easy",
      "tag": "Tổng quan ATTT",
      "question": "Ba hình thức đe dọa chủ yếu đối với một hệ thống thông tin là gì?",
      "options": [
        "Sao chép, nén dữ liệu và phân mảnh bộ nhớ",
        "Mã hóa, giải mã và băm dữ liệu",
        "Định tuyến, chuyển mạch và lọc gói tin",
        "Phá hoại, sửa đổi và can thiệp"
      ],
      "correct": 3,
      "explanation": "Các mối đe dọa tác động lên tài sản hệ thống theo ba nhóm hành vi chính là làm hư hại thành phần, thay đổi trái phép chức năng/dữ liệu và truy cập hoặc chặn bắt trái phép.",
      "optionExplanations": [
        "SAI: Sao chép, nén và phân mảnh là thao tác xử lý dữ liệu/bộ nhớ thông thường, không phải 3 hình thức đe dọa ATTT.",
        "SAI: Mã hóa, giải mã và băm là các kỹ thuật bảo vệ thông tin bằng mật mã.",
        "SAI: Định tuyến, chuyển mạch và lọc gói tin là chức năng vận hành mạng máy tính.",
        "ĐÚNG: Tài liệu phân loại 3 hình thức đe dọa chủ yếu gồm: Phá hoại, Sửa đổi và Can thiệp."
      ]
    },
    {
      "id": "c5_q05",
      "level": "easy",
      "tag": "Tổng quan ATTT",
      "question": "Đối tượng đe dọa nào sau đây vốn có quyền truy cập hợp pháp vào hệ thống nhưng vẫn có thể gây rủi ro bảo mật?",
      "options": [
        "Đối tượng bên trong hệ thống (Insider)",
        "Tin tặc tấn công từ xa qua Internet (External Hacker)",
        "Phần mềm gián điệp chạy ẩn trên máy trạm (Spyware)",
        "Phần mềm quảng cáo tự động cài đặt (Adware)"
      ],
      "correct": 0,
      "explanation": "Nguồn đe dọa hệ thống gồm ba nhóm: nội bộ có quyền hợp pháp, đối tượng bên ngoài xâm nhập qua mạng và các phần mềm độc hại thực thi trên hệ thống.",
      "optionExplanations": [
        "ĐÚNG: Đối tượng bên trong (Insider) vốn có quyền truy cập hợp pháp nên rất khó phát hiện khi lạm dụng hoặc phá hoại.",
        "SAI: Tin tặc bên ngoài (External Hacker) không có quyền truy cập hợp pháp mà phải xâm nhập từ bên ngoài.",
        "SAI: Spyware là nhóm phần mềm độc hại chạy trên hệ thống, không phải con người có quyền hợp pháp.",
        "SAI: Adware thuộc nhóm phần mềm quảng cáo không mong muốn, không phải chủ thể nội bộ."
      ]
    },
    {
      "id": "c5_q06",
      "level": "easy",
      "tag": "Tổng quan ATTT",
      "question": "Ba nhóm biện pháp ngăn chặn mối đe dọa đối với hệ thống thông tin bao gồm những loại điều khiển nào?",
      "options": [
        "Điều khiển bằng mật khẩu, tường lửa và mạng riêng ảo",
        "Điều khiển thông qua phần mềm, phần cứng và các chính sách của tổ chức",
        "Điều khiển vật lý, điều khiển điện năng và điều khiển nhiệt độ",
        "Điều khiển định tuyến, điều khiển băng thông và cân bằng tải"
      ],
      "correct": 1,
      "explanation": "Ngăn chặn rủi ro đòi hỏi phối hợp đồng bộ giữa cơ chế bảo mật ở hệ điều hành/mật mã phần mềm, phần cứng chuyên dụng và quy định quản trị của tổ chức.",
      "optionExplanations": [
        "SAI: Đây mới chỉ là một số công cụ kỹ thuật cụ thể, chưa bao quát đầy đủ 3 nhóm biện pháp quản trị và phần cứng/phần mềm.",
        "ĐÚNG: Ba nhóm biện pháp ngăn chặn gồm: điều khiển qua phần mềm, điều khiển qua phần cứng và điều khiển qua chính sách của tổ chức.",
        "SAI: Điện năng và nhiệt độ chỉ thuộc khía cạnh vận hành môi trường vật lý phòng máy.",
        "SAI: Định tuyến, băng thông và cân bằng tải là kỹ thuật tối ưu mạng, không phải 3 nhóm biện pháp ngăn chặn ATTT."
      ]
    },
    {
      "id": "c5_q07",
      "level": "easy",
      "tag": "Mật mã học",
      "question": "Khoa học mật mã (Cryptology) được chia thành hai lĩnh vực chính nào?",
      "options": [
        "Nén dữ liệu và sửa lỗi đường truyền",
        "Quản trị mạng và bảo vệ vật lý",
        "Lập mã (Cryptography) và Phá mã (Cryptanalysis)",
        "Mã hóa tệp tin và sao lưu dữ liệu"
      ],
      "correct": 2,
      "explanation": "Mật mã học nghiên cứu song song việc xây dựng cơ chế bảo vệ thông tin (lập mã) và việc phân tích, kiểm thử điểm yếu của cơ chế đó (phá mã).",
      "optionExplanations": [
        "SAI: Nén dữ liệu và sửa lỗi thuộc lý thuyết mã hóa kênh/nguồn trong viễn thông, không phải hai nhánh mật mã học.",
        "SAI: Quản trị mạng và bảo vệ vật lý là các lớp bảo vệ hệ thống nói chung.",
        "ĐÚNG: Mật mã học (Cryptology) gồm hai nhánh song hành: Lập mã (Cryptography) và Phá mã (Cryptanalysis).",
        "SAI: Sao lưu dữ liệu thuộc đảm bảo thông tin (Information Assurance), không phải một nửa của mật mã học."
      ]
    },
    {
      "id": "c5_q08",
      "level": "easy",
      "tag": "Mật mã học",
      "question": "Hai phương thức biến đổi cơ bản nhất được sử dụng trong các thuật toán mã hóa là gì?",
      "options": [
        "Nén khối và băm một chiều",
        "Định tuyến động và lọc gói tin",
        "Phân mảnh gói và tái lắp ghép",
        "Thay thế (Substitution) và Hoán vị (Transposition)"
      ],
      "correct": 3,
      "explanation": "Mã hóa thay thế đổi ký tự/nhóm ký tự gốc sang ký hiệu khác, còn hoán vị sắp xếp lại vị trí các ký tự bản rõ theo quy tắc xác định.",
      "optionExplanations": [
        "SAI: Nén khối và băm một chiều không phải hai phép biến đổi cơ bản của mã hóa truyền thống.",
        "SAI: Định tuyến động và lọc gói tin là cơ chế ở tầng mạng/tường lửa.",
        "SAI: Phân mảnh và tái lắp ghép là cơ chế truyền gói IP trên mạng.",
        "ĐÚNG: Hai phương thức mã hóa cơ bản nhất là Thay thế (Substitution) và Hoán vị (Transposition)."
      ]
    },
    {
      "id": "c5_q09",
      "level": "easy",
      "tag": "Mật mã học",
      "question": "Về mặt toán học, một hệ mật mã được định nghĩa là bộ 5 thành phần (P, C, K, E, D), trong đó mỗi ký hiệu lần lượt đại diện cho điều gì?",
      "options": [
        "Không gian bản rõ, không gian bản mã, không gian khóa, tập quy tắc mã hóa và tập quy tắc giải mã",
        "Giao thức truyền, kênh dẫn, khóa phiên, hàm băm và chữ ký số",
        "Chính sách bảo mật, chứng chỉ số, khóa công khai, bộ mã hóa và bộ kiểm lỗi",
        "Bản tin gốc, độ dài khối, khóa bí mật, số vòng lặp và hàm mở rộng"
      ],
      "correct": 0,
      "explanation": "Mô hình bộ 5 chuẩn hóa quan hệ giữa các không gian hữu hạn và hai tập ánh xạ ngược nhau sao cho giải mã phục hồi đúng bản rõ ban đầu.",
      "optionExplanations": [
        "ĐÚNG: Bộ 5 (P, C, K, E, D) tương ứng: không gian bản rõ P, bản mã C, khóa K, tập hàm mã hóa E và giải mã D.",
        "SAI: Giao thức, kênh dẫn, hàm băm và chữ ký số không phải định nghĩa của bộ 5 (P, C, K, E, D).",
        "SAI: Chính sách và chứng chỉ số thuộc hạ tầng quản lý/PKI, không phải ký hiệu của hệ mật toán học.",
        "SAI: Độ dài khối và số vòng lặp là tham số riêng của mã khối như DES, không phải định nghĩa tổng quát (P, C, K, E, D)."
      ]
    },
    {
      "id": "c5_q10",
      "level": "easy",
      "tag": "Mật mã học",
      "question": "Đặc trưng cơ bản nhất của hệ mật mã đối xứng (Symmetric Cryptography) là gì?",
      "options": [
        "Sử dụng khóa công khai để mã hóa và khóa bí mật khác để giải mã",
        "Sử dụng chung một khóa bí mật cho cả quá trình mã hóa và giải mã",
        "Không sử dụng khóa mà chỉ dùng hàm băm một chiều cố định",
        "Chỉ dùng để tạo chữ ký số chứ không dùng để bảo mật dữ liệu"
      ],
      "correct": 1,
      "explanation": "Trong hệ mật đối xứng (như DES, 3DES, AES, RC4, IDEA), hai bên chia sẻ cùng một khóa nên yêu cầu bảo mật tuyệt đối cho khóa chung.",
      "optionExplanations": [
        "SAI: Dùng khóa công khai để mã hóa và khóa bí mật để giải mã là đặc trưng của hệ mật bất đối xứng.",
        "ĐÚNG: Hệ mật đối xứng sử dụng chung duy nhất một khóa bí mật cho cả quá trình mã hóa và giải mã.",
        "SAI: Hàm băm một chiều không dùng khóa giải mã và không khôi phục được dữ liệu gốc.",
        "SAI: Mã hóa đối xứng chuyên dùng để bảo mật dữ liệu tốc độ cao, không phải để tạo chữ ký số công khai."
      ]
    },
    {
      "id": "c5_q11",
      "level": "easy",
      "tag": "Mật mã học",
      "question": "Cặp thuật toán nào sau đây thuộc nhóm hệ mật mã bất đối xứng (mật mã khóa công khai)?",
      "options": [
        "DES và Triple DES (3DES)",
        "AES và RC4",
        "RSA và Diffie-Hellman",
        "IDEA và MD5"
      ],
      "correct": 2,
      "explanation": "Hệ mật khóa công khai dùng hai khóa tương ứng nhưng khác nhau, trong đó khóa bí mật không thể suy ra trực tiếp từ khóa công khai.",
      "optionExplanations": [
        "SAI: DES và 3DES đều là thuật toán mã hóa khóa đối xứng.",
        "SAI: AES và RC4 đều là các thuật toán mã hóa đối xứng (mã khối và mã dòng).",
        "ĐÚNG: RSA và Diffie-Hellman là hai thuật toán tiêu biểu của mật mã khóa công khai (bất đối xứng).",
        "SAI: IDEA là mã hóa đối xứng 128-bit còn MD5 là hàm băm một chiều."
      ]
    },
    {
      "id": "c5_q12",
      "level": "easy",
      "tag": "Mật mã học",
      "question": "Đặc tính nền tảng của một hàm băm mật mã một chiều H(m) như MD5 là gì?",
      "options": [
        "Nhận đầu vào độ dài cố định và sinh đầu ra độ dài thay đổi tùy ý",
        "Cho phép khôi phục trực tiếp thông điệp gốc m từ giá trị băm h nhờ khóa công khai",
        "Chỉ hoạt động trên chuỗi ký tự chữ cái tiếng Anh trong vành Z_26",
        "Nhận thông điệp độ dài bất kỳ, xuất xâu bit độ dài cố định và không thể tính ngược lại đầu vào từ đầu ra"
      ],
      "correct": 3,
      "explanation": "Hàm băm ánh xạ dữ liệu kích thước tùy ý về chuỗi đại diện kích thước cố định theo tính một chiều, phục vụ kiểm tra toàn vẹn và chữ ký số.",
      "optionExplanations": [
        "SAI: Ngược lại: hàm băm nhận đầu vào độ dài bất kỳ và xuất đầu ra có độ dài cố định.",
        "SAI: Hàm băm có tính một chiều, không thể giải ngược ra thông điệp gốc m kể cả khi biết thuật toán.",
        "SAI: Hàm băm mật mã xử lý mọi chuỗi bit dữ liệu nhị phân bất kỳ, không giới hạn ở bảng chữ cái Z_26.",
        "ĐÚNG: Hàm băm H(m) nhận thông điệp độ dài tùy ý, tạo chuỗi băm độ dài cố định và không thể dịch ngược từ đầu ra về đầu vào."
      ]
    },
    {
      "id": "c5_q13",
      "level": "easy",
      "tag": "Mật mã học",
      "question": "Theo Luật Kirchoff (1835–1903), nguyên tắc cốt lõi về độ an toàn của một hệ mật mã là gì?",
      "options": [
        "Toàn bộ cơ chế mã hóa và giải mã có thể công khai, chỉ duy nhất khóa phải được giữ bí mật",
        "Cả thuật toán mã hóa lẫn khóa đều phải giữ bí mật tuyệt đối với mọi đối tượng",
        "Độ an toàn của hệ mật hoàn toàn phụ thuộc vào độ phức tạp che giấu của mã nguồn thuật toán",
        "Thuật toán chỉ an toàn khi không ai ngoài tác giả biết kích thước khối dữ liệu"
      ],
      "correct": 0,
      "explanation": "Luật Kirchoff khẳng định độ an toàn mật mã phải dựa trên bí mật của khóa thay vì hy vọng đối phương không biết thuật toán.",
      "optionExplanations": [
        "ĐÚNG: Theo Luật Kirchoff, thuật toán mã hóa/giải mã có thể công khai hoàn toàn; độ an toàn chỉ dựa vào sự bí mật của khóa.",
        "SAI: Giữ bí mật thuật toán ('security through obscurity') trái với Luật Kirchoff và khó kiểm chứng lỗ hổng.",
        "SAI: Luật Kirchoff nhấn mạnh độ an toàn không dựa vào việc giấu độ phức tạp của thuật toán.",
        "SAI: Kích thước khối luôn là thông số công khai trong các chuẩn mã hóa như DES (64 bit) hay AES (128 bit)."
      ]
    },
    {
      "id": "c5_q14",
      "level": "easy",
      "tag": "Kinh tế - Xã hội",
      "question": "Trong thương mại điện tử và bảo vệ thông tin khách hàng, thuật ngữ nào thường được sử dụng khi dữ liệu cần bảo mật liên quan trực tiếp đến thông tin mang tính cá nhân?",
      "options": [
        "Availability (Tính sẵn dùng)",
        "Privacy (Quyền riêng tư)",
        "Diffusion (Tính khuếch tán)",
        "Redundancy (Tính dư thừa)"
      ],
      "correct": 1,
      "explanation": "Khi tính bí mật được áp dụng cho dữ liệu định danh hoặc thông tin nhạy cảm của cá nhân trong giao dịch số, thuật ngữ quyền riêng tư được sử dụng gắn với trách nhiệm pháp lý.",
      "optionExplanations": [
        "SAI: Availability là tính sẵn dùng của hệ thống/dịch vụ, không đặc thù cho thông tin cá nhân.",
        "ĐÚNG: Thuật ngữ Privacy (quyền riêng tư) được dùng khi dữ liệu bảo mật gắn với thông tin cá nhân.",
        "SAI: Diffusion là kỹ thuật khuếch tán trong thiết kế thuật toán mật mã của Shannon.",
        "SAI: Redundancy là tính dư thừa của ngôn ngữ hoặc dự phòng phần cứng."
      ]
    },
    {
      "id": "c5_q15",
      "level": "easy",
      "tag": "Thực tiễn",
      "question": "Nhóm ứng dụng thực tiễn nào sau đây phản ánh đúng các lĩnh vực sử dụng mã hóa phổ biến trong bảo mật hiện nay?",
      "options": [
        "Nén ảnh số, tăng tốc bộ nhớ đệm CPU và định dạng ổ cứng",
        "Phân mảnh ổ đĩa, lập lịch tiến trình và cấp phát bộ nhớ ảo",
        "Bảo mật thư điện tử, hệ thống xác thực, thương mại điện tử an toàn, VPN và mã hóa không dây",
        "Thiết kế giao diện người dùng, tối ưu công cụ tìm kiếm và quản trị kho hàng"
      ],
      "correct": 2,
      "explanation": "Mã hóa là hạ tầng bảo vệ trực tiếp cho truyền thông thư điện tử, xác thực truy cập, giao dịch trực tuyến, đường hầm VPN và mạng Wi-Fi.",
      "optionExplanations": [
        "SAI: Nén ảnh hay định dạng ổ cứng là tác vụ xử lý đa phương tiện/hệ thống, không phải ứng dụng bảo mật của mật mã.",
        "SAI: Lập lịch tiến trình và bộ nhớ ảo là chức năng quản lý tài nguyên của hệ điều hành.",
        "ĐÚNG: Tài liệu liệt kê 5 ứng dụng phổ biến của mã hóa: Securing Email, Authentication System, Secure E-commerce, VPN và Wireless Encryption.",
        "SAI: SEO hay thiết kế giao diện không phải ứng dụng cốt lõi của kỹ thuật mã hóa bảo mật."
      ]
    },
    {
      "id": "c5_q16",
      "level": "easy",
      "tag": "Số học Modulo",
      "question": "Trên vành số nguyên Z_N = {0, 1, ..., N - 1} với hai phép toán cộng và nhân theo modulo N, hai phần tử 0 và 1 lần lượt được gọi là gì?",
      "options": [
        "Phần tử nghịch đảo và phần tử nguyên tố",
        "Phần tử cực tiểu và phần tử cực đại",
        "Phần tử thặng dư và phần tử đồng dư",
        "Phần tử trung hòa (phép cộng) và phần tử đơn vị (phép nhân)"
      ],
      "correct": 3,
      "explanation": "Vành Z_N kế thừa tính giao hoán và kết hợp của số học modulo, với 0 giữ nguyên giá trị dưới phép cộng và 1 giữ nguyên giá trị dưới phép nhân.",
      "optionExplanations": [
        "SAI: Số 0 không có phần tử nghịch đảo theo phép nhân trên bất kỳ vành Z_N nào.",
        "SAI: 0 và 1 không được đặt tên theo giá trị cực tiểu/cực đại trong cấu trúc đại số vành.",
        "SAI: Thặng dư và đồng dư là quan hệ giữa các số theo modulo N, không phải tên gọi của 0 và 1.",
        "ĐÚNG: Trên vành Z_N, 0 là phần tử trung hòa (a + 0 ≡ a) và 1 là phần tử đơn vị (a · 1 ≡ a)."
      ]
    },
    {
      "id": "c5_q17",
      "level": "easy",
      "tag": "Mã hóa cổ điển",
      "question": "Hệ mã hóa Caesar là trường hợp đặc biệt của hệ mã dịch vòng (Shift Cipher) trên bảng chữ cái tiếng Anh 26 ký tự với giá trị khóa k bằng bao nhiêu?",
      "options": [
        "k = 3, nằm trong không gian khóa gồm 26 phần tử",
        "k = 13, nằm trong không gian khóa gồm 52 phần tử",
        "k = 26, nằm trong không gian khóa gồm 26! phần tử",
        "k = 5, nằm trong không gian khóa gồm 312 phần tử"
      ],
      "correct": 0,
      "explanation": "Shift Cipher dịch chuyển xoay vòng mỗi ký tự theo khóa k thuộc Z_26; trường hợp lịch sử k = 3 là mã Caesar và dễ bị vét cạn do không gian khóa rất nhỏ.",
      "optionExplanations": [
        "ĐÚNG: Mã Caesar chính là Shift Cipher với độ dịch k = 3, nằm trong không gian khóa Z_26 gồm 26 giá trị.",
        "SAI: k = 13 là ROT13, và không gian khóa trên bảng 26 chữ cái chỉ là 26 chứ không phải 52.",
        "SAI: 26! là không gian khóa của mã thay thế đơn bảng tổng quát, không phải Shift Cipher.",
        "SAI: 312 là số khóa của hệ mã Affine trên Z_26, không phải Caesar."
      ]
    },
    {
      "id": "c5_q18",
      "level": "easy",
      "tag": "Mã hóa cổ điển",
      "question": "Trong các hệ mã dòng hoạt động trên bộ chữ nhị phân Z_2 = {0, 1}, phép toán được dùng cho cả quá trình mã hóa và giải mã là phép toán nào?",
      "options": [
        "Phép nhân ma trận vuông trên trường số thực",
        "Phép cộng theo modulo 2, tương đương phép toán XOR",
        "Phép chia lấy phần nguyên theo modulo 26",
        "Phép hoán vị bit cố định IP và IP^-1"
      ],
      "correct": 1,
      "explanation": "Trên Z_2, phép cộng modulo 2 trùng với bảng chân lý XOR và có tính tự nghịch đảo, giúp hàm mã hóa và giải mã dùng chung một thao tác.",
      "optionExplanations": [
        "SAI: Nhân ma trận là đặc trưng của mã khối cổ điển Hill, không phải mã dòng nhị phân.",
        "ĐÚNG: Trên Z_2, phép cộng modulo 2 trùng với phép XOR (a ⊕ b ⊕ b = a), dùng chung cho cả mã hóa và giải mã.",
        "SAI: Modulo 26 dùng cho bảng 26 chữ cái Latinh chứ không phải mã dòng nhị phân Z_2.",
        "SAI: Hoán vị cố định IP và IP^-1 là bước đầu/cuối của mã khối DES."
      ]
    },
    {
      "id": "c5_q19",
      "level": "easy",
      "tag": "Chuẩn mã hóa DES",
      "question": "Chuẩn mã hóa dữ liệu DES được công ty nào phát triển ban đầu từ hệ mã Lucifer và có kích thước khối cùng số vòng lặp bằng bao nhiêu?",
      "options": [
        "RSA Security phát triển, khối 128 bit, thực hiện 10 vòng",
        "NIST phát triển độc lập, khối 256 bit, thực hiện 14 vòng",
        "IBM phát triển (công bố 1975), khối 64 bit, thực hiện 16 vòng",
        "Bell Labs phát triển, khối 32 bit, thực hiện 8 vòng"
      ],
      "correct": 2,
      "explanation": "DES bắt nguồn từ hệ mã Lucifer của IBM đáp ứng yêu cầu chuẩn quốc gia Mỹ năm 1973, xử lý từng khối 64 bit qua 16 vòng Feistel.",
      "optionExplanations": [
        "SAI: Khối 128 bit, 10 vòng là đặc điểm của AES-128, không phải DES.",
        "SAI: NIST chọn Rijndael làm AES (14 vòng cho khóa 256 bit), không phải DES.",
        "ĐÚNG: DES do IBM phát triển từ hệ mã Lucifer (công bố 1975), mã khối 64 bit và thực hiện 16 vòng Feistel.",
        "SAI: DES không phải do Bell Labs tạo ra và cũng không dùng khối 32 bit hay 8 vòng."
      ]
    },
    {
      "id": "c5_q20",
      "level": "easy",
      "tag": "Chuẩn mã hóa DES",
      "question": "Khóa đầu vào của thuật toán DES có độ dài tổng cộng 64 bit, nhưng phân bổ giữa số bit thực sự tham gia mã hóa và số bit kiểm tra lỗi là như thế nào?",
      "options": [
        "48 bit thực dùng và 16 bit kiểm tra lỗi",
        "64 bit đều tham gia trực tiếp làm khóa, không có bit kiểm tra",
        "32 bit thực dùng và 32 bit kiểm tra đối xứng",
        "56 bit thực dùng làm khóa và 8 bit dùng để kiểm tra chẵn lẻ"
      ],
      "correct": 3,
      "explanation": "Trong 64 bit khóa DES, 8 bit ở các vị trí bội của 8 chỉ phục vụ kiểm tra chẵn lẻ trên từng byte và bị loại bỏ khi sinh lịch khóa.",
      "optionExplanations": [
        "SAI: 48 bit là độ dài của từng khóa con K_i ở mỗi vòng, không phải số bit thực dùng của khóa gốc K.",
        "SAI: Khóa DES tuy dài 64 bit nhưng có 8 bit kiểm tra chẵn lẻ bị loại bỏ khi sinh khóa con.",
        "SAI: 32 bit là độ dài một nửa khối dữ liệu L_i hoặc R_i, không phải độ dài khóa DES.",
        "ĐÚNG: Khóa DES dài 64 bit gồm 56 bit thực sự làm khóa và 8 bit ở vị trí 8, 16, ..., 64 để kiểm tra chẵn lẻ."
      ]
    },
    {
      "id": "c5_q21",
      "level": "easy",
      "tag": "Thực tiễn",
      "question": "Trong hạ tầng doanh nghiệp dùng Windows Active Directory và truy cập mạng Web/VPN, các phương thức xác thực phổ biến lần lượt tương ứng là gì?",
      "options": [
        "Kerberos cho Windows Active Directory và SSL/TLS Certificate cho Web/VPN",
        "Caesar Cipher cho Active Directory và Hill Cipher cho Web/VPN",
        "Chỉ dùng mật khẩu văn bản thuần cho cả Active Directory lẫn VPN",
        "One-Time Pad cho Active Directory và Vigenère cho Web/VPN"
      ],
      "correct": 0,
      "explanation": "Hệ thống xác thực hiện đại lựa chọn giao thức theo môi trường triển khai, như Kerberos trong miền Windows, SRP cho truy cập từ xa và chứng chỉ SSL/TLS cho Web/VPN.",
      "optionExplanations": [
        "ĐÚNG: Kerberos là giao thức xác thực chuẩn trong Windows Active Directory, còn SSL/TLS Certificate phổ biến cho Web và VPN.",
        "SAI: Caesar và Hill là mã cổ điển mang tính học thuật, hoàn toàn không dùng xác thực hạ tầng thực tế.",
        "SAI: Mật khẩu thuần không đáp ứng chuẩn xác thực mạnh trong miền doanh nghiệp và VPN.",
        "SAI: OTP và Vigenère không phải giao thức xác thực người dùng trong AD hay Web/VPN."
      ]
    },
    {
      "id": "c5_q22",
      "level": "medium",
      "tag": "Tổng quan ATTT",
      "question": "Sự khác biệt cốt lõi giữa chiến lược Giới hạn quyền hạn tối thiểu (Least Privilege) và Bảo vệ theo chiều sâu (Defense in Depth) là gì?",
      "options": [
        "Least Privilege thay thế hoàn toàn tường lửa, còn Defense in Depth chỉ áp dụng cho mã hóa dữ liệu",
        "Least Privilege chỉ cấp quyền tối thiểu cần thiết cho mỗi đối tượng, còn Defense in Depth kết hợp nhiều lớp bảo vệ tương hỗ thay vì phụ thuộc một cơ chế duy nhất",
        "Least Privilege áp dụng cho mạng bên ngoài, còn Defense in Depth chỉ áp dụng cho người dùng nội bộ",
        "Hai chiến lược này mâu thuẫn nhau nên hệ thống chỉ được chọn triển khai một trong hai"
      ],
      "correct": 1,
      "explanation": "Least Privilege thu hẹp phạm vi thiệt hại của từng tài khoản, trong khi Defense in Depth tạo nhiều tầng phòng thủ độc lập để bù đắp khi một lớp bị xuyên thủng.",
      "optionExplanations": [
        "SAI: Hai chiến lược bổ trợ nhau và không cái nào thay thế hoàn toàn tường lửa hay chỉ giới hạn ở mã hóa.",
        "ĐÚNG: Least Privilege giới hạn quyền tối thiểu cho mỗi chủ thể, còn Defense in Depth xếp chồng nhiều lớp bảo vệ tương hỗ.",
        "SAI: Cả hai chiến lược đều áp dụng xuyên suốt cả bên trong lẫn biên mạng của tổ chức.",
        "SAI: Hai chiến lược này bổ sung chặt chẽ cho nhau chứ không hề mâu thuẫn."
      ]
    },
    {
      "id": "c5_q23",
      "level": "medium",
      "tag": "Tổng quan ATTT",
      "question": "Chiến lược Nút thắt (Choke Point) và nguyên tắc Điểm nối yếu nhất (Weakest Link) định hướng thiết kế an toàn hệ thống theo cách nào?",
      "options": [
        "Mở rộng tối đa các cổng kết nối tự do và chỉ đầu tư vào thành phần mạnh nhất",
        "Tắt toàn bộ kết nối mạng ngoài và bỏ qua cấu hình các máy trạm ít quan trọng",
        "Tập trung luồng truy cập qua một cửa khẩu duy nhất để kiểm soát, đồng thời nhận diện và gia cố mắt xích yếu nhất vì mức an toàn tổng thể bị giới hạn bởi nó",
        "Chỉ bảo vệ dữ liệu đang truyền mà không cần quan tâm đến máy chủ lưu trữ"
      ],
      "correct": 2,
      "explanation": "Choke Point giúp gom lưu lượng qua điểm kiểm soát tập trung, còn Weakest Link nhắc nhở rằng kẻ tấn công luôn khai thác mắt xích phòng thủ kém nhất.",
      "optionExplanations": [
        "SAI: Mở tự do các cổng trái ngược hoàn toàn với nguyên lý Nút thắt (Choke Point).",
        "SAI: Bỏ qua các máy trạm ít quan trọng sẽ tạo ra điểm nối yếu nhất để kẻ tấn công xâm nhập.",
        "ĐÚNG: Choke Point buộc lưu lượng đi qua cửa khẩu kiểm soát duy nhất, còn Weakest Link tập trung gia cố mắt xích yếu nhất.",
        "SAI: Chỉ bảo vệ đường truyền mà bỏ qua máy chủ lưu trữ sẽ để lại lỗ hổng nghiêm trọng."
      ]
    },
    {
      "id": "c5_q24",
      "level": "medium",
      "tag": "Tổng quan ATTT",
      "question": "Vì sao chiến lược Tính đa dạng bảo vệ (Diversity of Defense) và Tính toàn cục lại quan trọng trong kiến trúc bảo mật nhiều hệ thống?",
      "options": [
        "Giúp giảm chi phí bản quyền nhờ cài đặt duy nhất một loại phần mềm giống hệt nhau trên toàn bộ hệ thống",
        "Loại bỏ nhu cầu quản trị mạng định kỳ và không cần sao lưu dữ liệu dự phòng",
        "Cho phép mọi máy trạm tự động chia sẻ chung một khóa bí mật cố định",
        "Tránh việc kẻ tấn công vượt qua một hệ thống rồi dễ dàng chiếm toàn bộ hệ thống khác, đồng thời đảm bảo an toàn cục bộ gắn với tổng thể"
      ],
      "correct": 3,
      "explanation": "Đa dạng hóa cơ chế phòng thủ ngăn hiệu ứng domino khi một lỗ hổng bị khai thác, còn tính toàn cục đảm bảo các cụm cục bộ không tạo khoảng trống bảo mật chung.",
      "optionExplanations": [
        "SAI: Dùng duy nhất một phần mềm giống hệt nhau là đồng nhất hóa rủi ro, trái ngược với Tính đa dạng bảo vệ.",
        "SAI: Quản trị mạng định kỳ và sao lưu vẫn luôn là yêu cầu bắt buộc.",
        "SAI: Dùng chung một khóa bí mật cho mọi máy trạm làm tăng nguy cơ sụp đổ dây chuyền khi lộ khóa.",
        "ĐÚNG: Đa dạng hóa biện pháp bảo vệ ngăn kẻ tấn công chiếm dây chuyền nhiều hệ thống, còn tính toàn cục gắn kết an toàn từng cụm vào tổng thể."
      ]
    },
    {
      "id": "c5_q25",
      "level": "medium",
      "tag": "Tổng quan ATTT",
      "question": "Khi phân tầng các mức bảo vệ trên mạng, điểm khác nhau giữa kiểm soát quyền truy nhập và đăng ký tên/mật khẩu là gì?",
      "options": [
        "Quyền truy nhập là lớp bảo vệ trong cùng kiểm soát tài nguyên và thao tác trên thông tin, còn đăng ký tên/mật khẩu kiểm soát truy nhập ở mức hệ thống",
        "Quyền truy nhập chỉ ngăn xâm nhập vật lý vào phòng máy, còn mật khẩu chỉ dùng để mã hóa đường truyền",
        "Đăng ký tên/mật khẩu thay thế hoàn toàn tường lửa lọc gói tin ở biên mạng",
        "Quyền truy nhập là nhiệm vụ của người dùng cuối, không nằm trong phạm vi quản trị mạng"
      ],
      "correct": 0,
      "explanation": "Các lớp bảo vệ mạng phối hợp từ trong ra ngoài: phân quyền trên tài nguyên dữ liệu, xác thực truy nhập mức hệ thống, mã hóa, tường lửa, bảo vệ vật lý và quản trị mạng khoa học.",
      "optionExplanations": [
        "ĐÚNG: Quyền truy nhập là lớp trong cùng kiểm soát quyền trên tài nguyên/thông tin, còn tên/mật khẩu kiểm soát truy nhập ở mức hệ thống.",
        "SAI: Bảo vệ vật lý mới ngăn đột nhập phòng máy, còn mã hóa mới bảo vệ đường truyền.",
        "SAI: Xác thực tên/mật khẩu và tường lửa lọc gói nằm ở hai lớp khác nhau, không thay thế nhau.",
        "SAI: Phân quyền truy nhập là một trong các nhiệm vụ trọng tâm của công tác quản trị mạng."
      ]
    },
    {
      "id": "c5_q26",
      "level": "medium",
      "tag": "Mật mã học",
      "question": "Trong sơ đồ tạo chữ ký số kết hợp hàm băm và mã hóa bất đối xứng, chữ ký số được tạo ra bằng bước xử lý nào?",
      "options": [
        "Băm thông điệp bằng SHA/MD5, sau đó mã hóa giá trị băm bằng khóa công khai (Public Key) của người nhận",
        "Băm thông điệp bằng SHA/MD5, sau đó mã hóa giá trị băm bằng khóa bí mật (Private Key) của người ký",
        "Mã hóa toàn bộ văn bản gốc bằng khóa đối xứng DES rồi gửi kèm khóa cho mọi người",
        "Đảo ngược thứ tự các byte của tài liệu rồi tính phần dư theo modulo 26"
      ],
      "correct": 1,
      "explanation": "Băm rút gọn thông điệp thành chuỗi đại diện cố định, còn việc mã hóa chuỗi băm bằng khóa bí mật của người ký gắn chặt danh tính người tạo với nội dung văn bản.",
      "optionExplanations": [
        "SAI: Mã hóa bằng Public Key của người nhận dùng để giữ bí mật nội dung gửi đi, không tạo ra chữ ký số của người gửi.",
        "ĐÚNG: Chữ ký số được tạo bằng cách băm thông điệp (SHA/MD5) rồi mã hóa giá trị băm bằng Private Key của chính người ký.",
        "SAI: Mã hóa đối xứng rồi công khai khóa không thể chứng minh danh tính người ký vì ai cũng có khóa.",
        "SAI: Đảo byte và lấy modulo 26 không phải cơ chế chữ ký số mật mã."
      ]
    },
    {
      "id": "c5_q27",
      "level": "medium",
      "tag": "Kinh tế - Xã hội",
      "question": "Trong hệ thống hóa đơn điện tử và khai thuế trực tuyến tại Việt Nam, việc áp dụng chữ ký số của doanh nghiệp giúp giải quyết trực tiếp hai yêu cầu bảo mật nào?",
      "options": [
        "Tăng tốc độ đường truyền Internet và giảm dung lượng lưu trữ cơ sở dữ liệu thuế",
        "Che giấu hoàn toàn mã số thuế của doanh nghiệp và bỏ qua khâu kiểm toán",
        "Xác thực nguồn gốc hợp pháp cùng tính toàn vẹn của hóa đơn và bảo đảm tính không thể chối bỏ trách nhiệm pháp lý",
        "Thay thế hoàn toàn nhu cầu sao lưu dữ liệu và bảo vệ vật lý máy chủ"
      ],
      "correct": 2,
      "explanation": "Chữ ký số tạo giá trị pháp lý cho chứng từ điện tử bằng cách chứng minh tổ chức phát hành, phát hiện mọi chỉnh sửa sau khi ký và ngăn việc phủ nhận giao dịch.",
      "optionExplanations": [
        "SAI: Chữ ký số không làm tăng tốc độ mạng hay giảm dung lượng lưu trữ cơ sở dữ liệu.",
        "SAI: Hóa đơn điện tử công khai mã số thuế để đối soát pháp lý và vẫn phải phục vụ kiểm toán.",
        "ĐÚNG: Chữ ký số xác thực đúng doanh nghiệp phát hành, đảm bảo hóa đơn nguyên vẹn và chống chối bỏ trách nhiệm pháp lý.",
        "SAI: Chữ ký số không thay thế được sao lưu dự phòng hay bảo vệ vật lý máy chủ."
      ]
    },
    {
      "id": "c5_q28",
      "level": "medium",
      "tag": "Mật mã học",
      "question": "Ba tiêu chuẩn chính để đánh giá và lựa chọn một hệ mật mã đưa vào sử dụng là gì?",
      "options": [
        "Độ dài mã nguồn, ngôn ngữ lập trình và hệ điều hành hỗ trợ",
        "Số lượng chữ cái bảng mã, kích thước tệp tin và định dạng văn bản",
        "Giao diện phần mềm, khả năng nén dữ liệu và số lượng người dùng đồng thời",
        "Độ an toàn, tốc độ mã hóa/giải mã và chi phí/cơ chế phân phối khóa"
      ],
      "correct": 3,
      "explanation": "Một hệ mật thực tiễn cần cân bằng giữa khả năng chống phá mã, hiệu năng xử lý mã hóa/giải mã và sự thuận tiện an toàn trong việc phân phối khóa.",
      "optionExplanations": [
        "SAI: Ngôn ngữ lập trình hay độ dài mã nguồn không phải 3 tiêu chuẩn đánh giá hệ mật mã.",
        "SAI: Định dạng văn bản hay kích thước tệp không quyết định tiêu chuẩn chọn hệ mật.",
        "SAI: Giao diện phần mềm là yếu tố trải nghiệm người dùng, không phải tiêu chuẩn mật mã học.",
        "ĐÚNG: Tài liệu nêu 3 tiêu chuẩn đánh giá hệ mật: Độ an toàn, Tốc độ mã/giải mã và Phân phối khóa."
      ]
    },
    {
      "id": "c5_q29",
      "level": "medium",
      "tag": "Mật mã học",
      "question": "Trong phân loại các kiểu tấn công phá mã, tình huống kẻ nghe trộm (Eve) tự soạn một số bản rõ X và thu được bản mã Y tương ứng thuộc loại tấn công nào?",
      "options": [
        "Tấn công chọn bản rõ (Chosen-plaintext attack)",
        "Tấn công chỉ biết bản mã (Ciphertext-only attack)",
        "Tấn công biết bản rõ có sẵn (Known-plaintext attack)",
        "Tấn công từ chối dịch vụ phân tán (DDoS attack)"
      ],
      "correct": 0,
      "explanation": "Ba mô hình tấn công tăng dần năng lực thông tin của đối thủ: chỉ thu bản mã Y, biết trước cặp X–Y ngẫu nhiên, hoặc chủ động chọn bản rõ X để quan sát bản mã Y.",
      "optionExplanations": [
        "ĐÚNG: Khi Eve chủ động soạn bản rõ X và thu được bản mã Y tương ứng thì đó là tấn công chọn bản rõ (Chosen-plaintext attack).",
        "SAI: Ciphertext-only attack là trường hợp Eve chỉ biết mỗi bản mã Y.",
        "SAI: Known-plaintext attack là trường hợp Eve biết sẵn một số cặp X–Y nhưng không tự chọn được nội dung X.",
        "SAI: DDoS tấn công vào tính sẵn dùng của dịch vụ, không thuộc phân loại tấn công phá mã."
      ]
    },
    {
      "id": "c5_q30",
      "level": "medium",
      "tag": "Kinh tế - Xã hội",
      "question": "Theo tiêu chí đánh giá độ an toàn tạm thời của một hệ mật mã, yếu tố kinh tế nào khẳng định một thuật toán đang đáp ứng mức bảo vệ hợp lý cho thông tin tài chính?",
      "options": [
        "Thuật toán phải có bản quyền miễn phí và không tốn chi phí triển khai",
        "Chi phí cần thiết để phá vỡ thuật toán lớn hơn giá trị của thông tin được bảo vệ, hoặc thời gian phá vượt quá vòng đời hữu ích của thông tin",
        "Bản mã sinh ra phải có dung lượng nhỏ hơn một nửa so với bản rõ ban đầu",
        "Thời gian mã hóa phải lớn hơn thời gian giải mã ít nhất mười lần"
      ],
      "correct": 1,
      "explanation": "Độ an toàn thực tiễn gắn liền với bài toán chi phí–lợi ích: khi phí tổn, thời gian hoặc lượng dữ liệu cần để phá mã vượt xa giá trị thông tin, hệ mật tạm thời an toàn.",
      "optionExplanations": [
        "SAI: Thuật toán miễn phí không tự đồng nghĩa với việc đảm bảo an toàn tài chính.",
        "ĐÚNG: Một thuật toán tạm thời an toàn khi chi phí, thời gian hoặc lượng dữ liệu để phá nó vượt xa giá trị thông tin cần bảo vệ.",
        "SAI: Mã hóa chuẩn thường giữ nguyên hoặc tăng nhẹ kích thước chứ không nén bản mã xuống một nửa.",
        "SAI: Tỷ lệ tốc độ mã hóa/giải mã không phải điều kiện kinh tế quyết định độ an toàn tạm thời."
      ]
    },
    {
      "id": "c5_q31",
      "level": "medium",
      "tag": "Số học Modulo",
      "question": "Một phần tử a thuộc vành Z_N tồn tại phần tử nghịch đảo theo phép nhân a^-1 (mod N) khi và chỉ khi thỏa mãn điều kiện nào, và thuật toán nào thường dùng để tìm nó?",
      "options": [
        "a là số chẵn nhỏ hơn N; tìm bằng thuật toán sắp xếp nhanh",
        "N là bội số của a; tìm bằng phép chia lấy phần dư thông thường",
        "gcd(a, N) = 1 (a và N nguyên tố cùng nhau); tìm bằng thuật toán Euclide mở rộng",
        "a + N là số nguyên tố; tìm bằng bảng phân tích tần suất"
      ],
      "correct": 2,
      "explanation": "Phương trình ax ≡ 1 (mod N) có nghiệm duy nhất trong Z_N khi ước chung lớn nhất của a và N bằng 1, và thuật toán Euclide mở rộng tính trực tiếp hệ số nghịch đảo đó.",
      "optionExplanations": [
        "SAI: Nếu a và N cùng chẵn (vd a=2, N=26) thì gcd(a,N) ≥ 2 nên không tồn tại nghịch đảo.",
        "SAI: Nếu N là bội của a (a > 1) thì gcd(a, N) = a > 1 nên không tồn tại nghịch đảo.",
        "ĐÚNG: Nghịch đảo a^-1 (mod N) tồn tại khi và chỉ khi gcd(a, N) = 1 và được tìm bằng thuật toán Euclide mở rộng.",
        "SAI: Tổng a + N nguyên tố không đảm bảo gcd(a, N) = 1, và phân tích tần suất không dùng tìm nghịch đảo."
      ]
    },
    {
      "id": "c5_q32",
      "level": "medium",
      "tag": "Bài tập tính toán",
      "question": "Tính giá trị thặng dư không âm chuẩn tắc của biểu thức số học modulo với số âm: -31 mod 9 bằng bao nhiêu?",
      "options": [
        "4",
        "3",
        "6",
        "5"
      ],
      "correct": 3,
      "explanation": "Với số nguyên âm theo modulo n, ta biểu diễn a = k·n + b với 0 ≤ b < n bằng cách cộng thêm bội số phù hợp của n để đưa phần dư về tập {0, ..., n - 1}.",
      "optionExplanations": [
        "SAI: -31 - 4 = -35 không chia hết cho 9.",
        "SAI: -31 - 3 = -34 không chia hết cho 9.",
        "SAI: -31 - 6 = -37 không chia hết cho 9.",
        "ĐÚNG: Ta có -31 = (-4) × 9 + 5, vậy -31 ≡ 5 (mod 9) với thặng dư không âm thuộc {0..8} là 5."
      ]
    },
    {
      "id": "c5_q33",
      "level": "medium",
      "tag": "Mã hóa cổ điển",
      "question": "Mặc dù hệ mã thay thế đơn bảng (Substitution Cipher) trên bảng chữ cái 26 ký tự có không gian khóa lên đến 26! (≈ 4 × 10^26), vì sao nó vẫn dễ bị phá mã?",
      "options": [
        "Vì ánh xạ cố định giữ nguyên đặc trưng phân bố thống kê ngôn ngữ (tần suất ký tự E, T, R, N; cặp TH, HE; cụm THE), cho phép phá bằng phân tích tần suất",
        "Vì máy tính cá nhân có thể duyệt vét cạn toàn bộ 26! khóa trong vài giây",
        "Vì mã thay thế đơn bảng bắt buộc phải dùng khóa có độ dài bằng 3",
        "Vì mã thay thế đơn bảng không tồn tại phép giải mã ngược duy nhất"
      ],
      "correct": 0,
      "explanation": "Không gian khóa lớn ngăn chặn vét cạn, nhưng quy tắc thay thế một-một cố định bảo toàn phân bố tần suất đơn, đôi và ba ký tự của ngôn ngữ tự nhiên.",
      "optionExplanations": [
        "ĐÚNG: Thay thế 1-1 cố định bảo toàn tần suất chữ cái (E > T > R > N...), cặp ký tự (TH, HE) và cụm 3 (THE), nên bị phá dễ dàng bằng phân tích tần suất.",
        "SAI: 26! ≈ 4 × 10^26 quá khổng lồ, máy tính cá nhân không thể duyệt vét cạn trong vài giây.",
        "SAI: Khóa k = 3 là của mã Caesar, còn mã thay thế dùng bất kỳ hoán vị nào của 26 chữ cái.",
        "SAI: Vì khóa là một song ánh (hoán vị) trên Z_26 nên luôn có ánh xạ giải mã ngược duy nhất."
      ]
    },
    {
      "id": "c5_q34",
      "level": "medium",
      "tag": "Mã hóa cổ điển",
      "question": "Với hệ mã Affine e(x) = (ax + b) mod 26, điều kiện để hàm mã hóa là song ánh (giải mã chính xác) và tổng số cặp khóa (a, b) hợp lệ trên Z_26 lần lượt là gì?",
      "options": [
        "gcd(b, 26) = 1; tổng số khóa là 26 × 26 = 676",
        "gcd(a, 26) = 1; tổng số khóa là 26 × φ(26) = 26 × 12 = 312",
        "a ≠ 0 và b ≠ 0; tổng số khóa là 25 × 25 = 625",
        "a là số nguyên tố lớn hơn 13; tổng số khóa là 12 × 12 = 144"
      ],
      "correct": 1,
      "explanation": "Để tìm ngược x = a^-1(y - b) mod n, tham số a cần nguyên tố cùng nhau với n (có φ(n) lựa chọn) trong khi b nhận bất kỳ giá trị nào trong n phần tử của Z_n.",
      "optionExplanations": [
        "SAI: Điều kiện nguyên tố cùng nhau đặt lên hệ số nhân a chứ không phải hệ số cộng b; tổng số khóa không phải 676.",
        "ĐÚNG: Để giải mã duy nhất cần gcd(a, 26) = 1 (có φ(26) = 12 giá trị a) và b ∈ Z_26 (26 giá trị), tổng là 26 × 12 = 312 khóa.",
        "SAI: Nhiều giá trị a ≠ 0 (như số chẵn hoặc 13) có gcd(a, 26) > 1 nên không giải mã ngược được.",
        "SAI: Các hợp số như a = 9, 15, 21, 25 vẫn nguyên tố cùng nhau với 26 nên vẫn hợp lệ."
      ]
    },
    {
      "id": "c5_q35",
      "level": "medium",
      "tag": "Mã hóa cổ điển",
      "question": "Phát biểu nào mô tả đúng nguyên lý hoạt động và kích thước không gian khóa của phương pháp mã hóa Vigenère với bảng chữ cái kích thước n và khóa độ dài m?",
      "options": [
        "Áp dụng cùng một độ dịch cố định cho toàn bộ văn bản; không gian khóa là n × m",
        "Sử dụng phép nhân ma trận cấp m trên trường số thực; không gian khóa là m!",
        "Gồm m phép mã hóa dịch vòng áp dụng luân phiên theo chu kỳ; không gian khóa có n^m phần tử",
        "Mỗi ký tự bản rõ luôn ánh xạ cố định vào đúng một ký tự bản mã; không gian khóa là n!"
      ],
      "correct": 2,
      "explanation": "Mã đa bảng Vigenère quay vòng m khóa dịch chuyển theo vị trí ký tự, làm phẳng phân bố tần suất đơn giản và mở rộng không gian khóa theo lũy thừa n^m.",
      "optionExplanations": [
        "SAI: Dùng một độ dịch cố định cho cả văn bản là Shift Cipher, không phải Vigenère.",
        "SAI: Nhân ma trận là nguyên lý của hệ mã Hill.",
        "ĐÚNG: Vigenère áp dụng luân phiên m phép dịch vòng theo từ khóa dài m, tạo không gian khóa n^m phần tử.",
        "SAI: Ánh xạ cố định 1-1 với n! khóa là mã thay thế đơn bảng (Substitution Cipher)."
      ]
    },
    {
      "id": "c5_q36",
      "level": "medium",
      "tag": "Mã hóa cổ điển",
      "question": "Ý tưởng cốt lõi của phương pháp mã hóa Hill (Lester S. Hill, 1929) và điều kiện của ma trận khóa K cấp m × m trên vành Z_n là gì?",
      "options": [
        "Thay thế từng ký tự độc lập bằng bảng tra cố định; K là ma trận đường chéo tùy ý",
        "Dịch vòng từng ký tự theo từ khóa lặp lại; K là ma trận toàn phần tử bằng 1",
        "Hoán đổi vị trí bit trong khối 64 bit; K có định thức bằng 0 trên Z_n",
        "Dùng m tổ hợp tuyến tính (nhân vector với ma trận K) của m ký tự bản rõ trên Z_n; ma trận K phải khả nghịch trên Z_n"
      ],
      "correct": 3,
      "explanation": "Mã Hill biến đổi đồng thời khối m ký tự bằng đại số tuyến tính trên Z_n, đòi hỏi ma trận khóa khả nghịch (tức định thức có nghịch đảo modulo n) để giải mã.",
      "optionExplanations": [
        "SAI: Thay thế từng ký tự độc lập bằng bảng cố định là mã thay thế đơn bảng.",
        "SAI: Dịch vòng theo từ khóa lặp lại là hệ mã Vigenère.",
        "SAI: Định thức bằng 0 khiến ma trận không khả nghịch nên không thể giải mã.",
        "ĐÚNG: Mã Hill biến đổi đồng thời m ký tự qua tổ hợp tuyến tính (nhân ma trận K cấp m × m trên Z_n) và yêu cầu K khả nghịch trên Z_n."
      ]
    },
    {
      "id": "c5_q37",
      "level": "medium",
      "tag": "Mã hóa cổ điển",
      "question": "Để hệ mã One-Time Pad (Vernam Cipher) đạt được độ an toàn không điều kiện về mặt lý thuyết, ba điều kiện bắt buộc nào phải đồng thời được thỏa mãn?",
      "options": [
        "Khóa dài đúng bằng bản rõ, khóa chỉ dùng đúng một lần và khóa phải là chuỗi ngẫu nhiên thực sự",
        "Khóa dài cố định 56 bit, thay đổi định kỳ mỗi tháng và sinh bằng hàm băm MD5",
        "Khóa ngắn hơn bản rõ, lặp lại theo chu kỳ m và công khai trên kênh truyền",
        "Khóa dài gấp đôi bản rõ, sinh bằng bộ tạo giả ngẫu nhiên PRNG và tái sử dụng cho mỗi phiên"
      ],
      "correct": 0,
      "explanation": "OTP chỉ chứng minh được khả năng bất khả xâm phạm về mặt lý thuyết thông tin khi mỗi bit bản rõ được che phủ bởi một bit khóa độc lập, ngẫu nhiên thực và không lặp lại.",
      "optionExplanations": [
        "ĐÚNG: OTP đạt an toàn không điều kiện khi thỏa đủ 3 điều kiện: khóa dài bằng bản rõ, chỉ dùng đúng 1 lần và ngẫu nhiên thực sự.",
        "SAI: Khóa 56 bit lặp lại nhiều lần không phải OTP và có thể bị vét cạn.",
        "SAI: Khóa ngắn lặp lại theo chu kỳ m và công khai hoàn toàn mất bí mật (giống Vigenère công khai khóa).",
        "SAI: Dùng PRNG và tái sử dụng khóa vi phạm nghiêm trọng điều kiện của OTP."
      ]
    },
    {
      "id": "c5_q38",
      "level": "medium",
      "tag": "Thực tiễn",
      "question": "Khi triển khai mã hóa One-Time Pad, điều gì xảy ra nếu thay bộ tạo số ngẫu nhiên thực (TRNG) bằng bộ tạo số ngẫu nhiên giả (PRNG)?",
      "options": [
        "Độ an toàn không điều kiện vẫn được giữ nguyên hoàn toàn nhờ phép XOR",
        "Hệ mật mất độ an toàn không điều kiện, mức bảo mật giảm mạnh xuống gần bằng không hoặc cùng lắm tương đương một mã dòng như RC4",
        "Tốc độ mã hóa chậm đi gấp nhiều lần nhưng không còn cần bảo mật khóa ban đầu",
        "Kích thước bản mã tự động tăng gấp đôi kích thước bản rõ"
      ],
      "correct": 1,
      "explanation": "PRNG sinh chuỗi tất định từ hạt giống nhỏ thay vì nguồn entropy vật lý như TRNG, nên không còn đáp ứng điều kiện ngẫu nhiên thực của OTP.",
      "optionExplanations": [
        "SAI: Phép XOR tự nó không đảm bảo an toàn không điều kiện nếu dòng khóa sinh từ nguồn giả ngẫu nhiên tất định.",
        "ĐÚNG: Thay TRNG bằng PRNG làm mất độ an toàn không điều kiện; mức bảo mật giảm mạnh hoặc chỉ tương đương mã dòng như RC4.",
        "SAI: PRNG thực chất chạy nhanh hơn TRNG và vẫn phải bảo mật nghiêm ngặt hạt giống (seed) ban đầu.",
        "SAI: Mã dòng XOR luôn giữ nguyên độ dài bản mã bằng độ dài bản rõ."
      ]
    },
    {
      "id": "c5_q39",
      "level": "medium",
      "tag": "Lý thuyết thông tin",
      "question": "Theo lý thuyết thông tin của Shannon, hai kỹ thuật Confusion (lộn xộn) và Diffusion (khuếch tán/rườm rà) tương ứng với cách thực hiện cơ bản nào?",
      "options": [
        "Confusion dùng nén dữ liệu để giảm kích thước; Diffusion dùng hàm băm để kiểm lỗi",
        "Confusion dùng hoán vị để đổi chỗ bit; Diffusion dùng mã hóa khóa công khai",
        "Confusion che giấu mối quan hệ bản rõ/khóa–bản mã thường qua thay thế; Diffusion phân tán dư thừa và tăng phụ thuộc bản mã vào bản rõ/khóa thường qua hoán vị",
        "Cả Confusion và Diffusion đều chỉ dùng phép dịch vòng Caesar lặp nhiều lần"
      ],
      "correct": 2,
      "explanation": "Shannon chỉ ra rằng kết hợp thay thế (tạo Confusion) và hoán vị (tạo Diffusion) giúp xóa dấu vết thống kê của bản rõ trong các hệ mã khối hiện đại.",
      "optionExplanations": [
        "SAI: Nén dữ liệu và hàm băm không phải định nghĩa của Confusion và Diffusion theo Shannon.",
        "SAI: Bị đảo ngược vai trò: thay thế tạo Confusion còn hoán vị tạo Diffusion.",
        "ĐÚNG: Theo Shannon, Confusion (lộn xộn) che giấu quan hệ bản rõ/khóa–bản mã thường qua thay thế; Diffusion (rườm rà/khuếch tán) phân tán dư thừa thường qua hoán vị.",
        "SAI: Lặp dịch vòng Caesar nhiều lần vẫn chỉ tương đương một phép dịch vòng duy nhất."
      ]
    },
    {
      "id": "c5_q40",
      "level": "medium",
      "tag": "Lý thuyết thông tin",
      "question": "Điểm phân biệt cốt lõi giữa độ an toàn tính toán (Computational Security) và độ an toàn không điều kiện (Unconditional Security) là gì?",
      "options": [
        "An toàn tính toán chỉ áp dụng cho mã cổ điển, còn an toàn không điều kiện áp dụng cho DES và AES",
        "An toàn không điều kiện phụ thuộc vào tốc độ CPU hiện tại, còn an toàn tính toán không phụ thuộc phần cứng",
        "Hai khái niệm hoàn toàn đồng nhất và đều đòi hỏi khóa có độ dài bằng bản rõ",
        "An toàn tính toán đòi hỏi thuật toán phá tốt nhất cần lượng phép toán N rất lớn, còn an toàn không điều kiện không thể bị phá ngay cả với năng lực tính toán vô hạn"
      ],
      "correct": 3,
      "explanation": "Lý thuyết độ phức tạp đánh giá khả năng chống phá mã dưới giới hạn tài nguyên hữu hạn, trong khi an toàn không điều kiện đứng vững trước đối thủ có sức mạnh tính toán không giới hạn.",
      "optionExplanations": [
        "SAI: Ngược lại: các hệ mã thực tế như DES, AES đạt an toàn tính toán, còn OTP (lý thuyết) mới đạt an toàn không điều kiện.",
        "SAI: An toàn không điều kiện hoàn toàn độc lập với sức mạnh phần cứng (kể cả vô hạn), còn an toàn tính toán mới phụ thuộc năng lực tính toán.",
        "SAI: Hai khái niệm khác hẳn nhau về giả định năng lực tính toán của kẻ phá mã.",
        "ĐÚNG: An toàn tính toán yêu cầu phá mã tốn ít nhất N phép toán rất lớn, còn an toàn không điều kiện bất khả phá kể cả với năng lực tính toán vô hạn."
      ]
    },
    {
      "id": "c5_q41",
      "level": "medium",
      "tag": "Chuẩn mã hóa DES",
      "question": "Trình tự chính xác của ba giai đoạn thực hiện trong thuật toán mã hóa DES trên một khối bản rõ 64 bit là gì?",
      "options": [
        "Hoán vị khởi tạo IP tạo L0R0 → Lặp 16 vòng Feistel với khóa K1..K16 → Đổi chỗ R16, L16 rồi qua hoán vị nghịch đảo IP^-1",
        "Chia khối thành 8 hộp S-box → Thực hiện 16 vòng dịch vòng Caesar → Nhân ma trận Hill 8 × 8",
        "Hoán vị PC-1 tạo khóa → Mã hóa trực tiếp bằng XOR 64 bit → Băm đầu ra bằng MD5",
        "Mở rộng bản rõ từ 64 lên 128 bit → Lặp 10 vòng thay thế → Cắt bỏ 64 bit cuối"
      ],
      "correct": 0,
      "explanation": "DES bao bọc cấu trúc mạng Feistel 16 vòng giữa hai phép hoán vị nghịch đảo cố định IP và IP^-1, kèm thao tác hoán đổi hai nửa sau vòng cuối.",
      "optionExplanations": [
        "ĐÚNG: DES gồm 3 giai đoạn: Hoán vị khởi tạo IP → 16 vòng Feistel với K1..K16 → Đổi chỗ R16, L16 và qua hoán vị nghịch đảo IP^-1.",
        "SAI: DES không dùng dịch vòng Caesar hay nhân ma trận Hill.",
        "SAI: PC-1 thuộc nhánh sinh lịch khóa, và DES không dùng MD5 ở đầu ra.",
        "SAI: DES xử lý khối 64 bit đầu vào và xuất đúng khối 64 bit đầu ra qua 16 vòng."
      ]
    },
    {
      "id": "c5_q42",
      "level": "medium",
      "tag": "Chuẩn mã hóa DES",
      "question": "Tại vòng thứ i (i = 1, 2, ..., 16) trong mạng Feistel của DES, cặp nửa trái L_i và nửa phải R_i (mỗi nửa 32 bit) được tính theo công thức nào?",
      "options": [
        "L_i = L_{i-1} ⊕ K_i và R_i = R_{i-1} ⊕ K_i",
        "L_i = R_{i-1} và R_i = L_{i-1} ⊕ f(R_{i-1}, K_i)",
        "L_i = f(L_{i-1}, K_i) và R_i = R_{i-1}",
        "L_i = R_{i-1} + K_i (mod 26) và R_i = L_{i-1}"
      ],
      "correct": 1,
      "explanation": "Cấu trúc Feistel giữ nguyên một nửa làm đầu vào cho hàm vòng f rồi XOR vào nửa còn lại, nhờ đó phép giải mã khả nghịch mà không đòi hỏi bản thân hàm f phải khả nghịch.",
      "optionExplanations": [
        "SAI: Nếu chỉ XOR trực tiếp với K_i thì không có hàm phi tuyến f và mất cấu trúc Feistel.",
        "ĐÚNG: Công thức chuẩn mỗi vòng DES là L_i = R_{i-1} và R_i = L_{i-1} ⊕ f(R_{i-1}, K_i).",
        "SAI: Bị viết sai nửa áp dụng hàm f và thiếu phép XOR với nửa còn lại, làm mất tính khả nghịch.",
        "SAI: DES hoạt động trên bit bằng phép XOR (Z_2), không cộng theo modulo 26."
      ]
    },
    {
      "id": "c5_q43",
      "level": "medium",
      "tag": "Chuẩn mã hóa DES",
      "question": "Bên trong hàm vòng f(R_{i-1}, K_i) của DES, xâu 32 bit R_{i-1} trải qua đúng trình tự bốn bước biến đổi nào để cho ra đầu ra 32 bit?",
      "options": [
        "Hoán vị P (32→32) → 8 hộp S-box (48→32) → Mở rộng E (32→48) → XOR với K_i",
        "XOR với K_i (32 bit) → Nén PC-2 → Mở rộng E → Hoán vị IP",
        "Mở rộng E (32→48 bit) → XOR với K_i (48 bit) → Qua 8 hộp S-box (mỗi hộp 6→4 bit, tổng 32 bit) → Hoán vị cố định P (32→32 bit)",
        "Chia thành 4 khối 8 bit → Dịch trái vòng → Qua bảng PC-1 → Cộng modulo 2^32"
      ],
      "correct": 2,
      "explanation": "Hàm f mở rộng dữ liệu để khớp kích thước khóa vòng 48 bit, trộn khóa bằng XOR, thực hiện thay thế phi tuyến qua 8 hộp S-box rồi khuếch tán đầu ra bằng hoán vị P.",
      "optionExplanations": [
        "SAI: Thứ tự bị đảo ngược: phải mở rộng E và XOR khóa trước khi đi qua 8 hộp S-box và kết thúc bằng hoán vị P.",
        "SAI: PC-2 thuộc nhánh sinh khóa, không nằm trên đường dữ liệu của hàm f.",
        "ĐÚNG: Hàm f gồm đúng 4 bước: Mở rộng E (32→48 bit) → XOR K_i (48 bit) → 8 hộp S-box (48→32 bit) → Hoán vị cố định P (32→32 bit).",
        "SAI: PC-1 và dịch trái vòng là bước tạo lịch khóa, không phải bước biến đổi trong hàm f."
      ]
    },
    {
      "id": "c5_q44",
      "level": "medium",
      "tag": "Chuẩn mã hóa DES",
      "question": "Trong quá trình sinh lịch khóa DES (tạo 16 khóa con K1..K16), hai bảng hoán vị cố định PC-1 và PC-2 thực hiện phép biến đổi kích thước bit nào?",
      "options": [
        "PC-1 mở rộng 32 bit lên 48 bit; PC-2 mở rộng 48 bit lên 64 bit",
        "PC-1 hoán vị 64 bit sang 64 bit; PC-2 chia đôi thành hai nửa 32 bit",
        "PC-1 nén 56 bit sang 32 bit; PC-2 dịch trái 32 bit sang 16 bit",
        "PC-1 bỏ 8 bit kiểm tra chẵn lẻ và hoán vị từ 64 bit xuống 56 bit (chia C0, D0); PC-2 nén 56 bit sau dịch trái xuống 48 bit cho mỗi khóa con"
      ],
      "correct": 3,
      "explanation": "Lịch khóa loại bỏ bit chẵn lẻ qua PC-1, xoay trái từng nửa 28 bit theo lịch vòng rồi chọn 48 bit bằng PC-2 để cung cấp khóa con riêng cho mỗi vòng.",
      "optionExplanations": [
        "SAI: Mở rộng 32 → 48 bit là nhiệm vụ của bảng E trong hàm f, không phải PC-1.",
        "SAI: Hoán vị 64 → 64 bit là nhiệm vụ của IP/IP^-1, không phải PC-1.",
        "SAI: PC-1 không nén xuống 32 bit và PC-2 không xuất 16 bit.",
        "ĐÚNG: PC-1 bỏ 8 bit chẵn lẻ, hoán vị 64 → 56 bit (chia C0, D0 mỗi nửa 28 bit); sau dịch trái, PC-2 nén 56 → 48 bit tạo từng khóa con K_i."
      ]
    },
    {
      "id": "c5_q45",
      "level": "medium",
      "tag": "Chuẩn mã hóa DES",
      "question": "Đặc điểm nổi bật về cấu trúc của quá trình giải mã DES so với quá trình mã hóa DES là gì?",
      "options": [
        "Dùng cùng một thuật toán và phần cứng như mã hóa, chỉ đảo ngược thứ tự sử dụng khóa con từ K16 về K1 (vòng i dùng K_{17-i})",
        "Phải xây dựng 8 hộp S-box nghịch đảo riêng biệt hoàn toàn khác lúc mã hóa",
        "Thay toàn bộ phép XOR trong 16 vòng bằng phép cộng số học thông thường",
        "Chỉ cần chạy 8 vòng đầu thay vì 16 vòng như quá trình mã hóa"
      ],
      "correct": 0,
      "explanation": "Nhờ tính đối xứng của mạng Feistel và việc đổi chỗ L16, R16 ở cuối, đảo thứ tự khóa vòng triệt tiêu chính xác từng bước mã hóa trên cùng một mạch phần cứng.",
      "optionExplanations": [
        "ĐÚNG: Giải mã DES dùng nguyên mạch/thuật toán như mã hóa nhưng nạp khóa vòng theo thứ tự ngược từ K16 về K1.",
        "SAI: Nhờ mạng Feistel, không cần đảo ngược S-box hay hàm f khi giải mã.",
        "SAI: Giải mã vẫn dùng chính phép XOR vì A ⊕ B ⊕ B = A.",
        "SAI: Giải mã vẫn phải chạy đủ toàn bộ 16 vòng để hoàn tác 16 vòng mã hóa."
      ]
    },
    {
      "id": "c5_q46",
      "level": "medium",
      "tag": "Thực tiễn",
      "question": "Khi đối chiếu các thuật toán mã hóa đối xứng tiêu biểu trong thực tiễn, cặp thông tin nào sau đây khớp chính xác về đặc điểm khóa và ứng dụng?",
      "options": [
        "IDEA dùng khóa 56 bit làm chuẩn của Wi-Fi; RC4 dùng khóa cố định 64 bit",
        "Triple DES hỗ trợ khóa lên đến 168 bit; IDEA dùng khóa 128 bit là nền tảng của PGP; RC4/RC5 hỗ trợ độ dài khóa biến thiên",
        "DES dùng khóa 256 bit; AES dùng cặp khóa công khai và khóa bí mật",
        "RC4 là hàm băm một chiều 128 bit; Triple DES là thuật toán trao đổi khóa công khai"
      ],
      "correct": 1,
      "explanation": "Hệ sinh thái mật mã đối xứng đa dạng về độ dài khóa và kiến trúc (mã khối như DES/3DES/IDEA/AES và mã dòng như RC4) để phù hợp từng ứng dụng bảo mật.",
      "optionExplanations": [
        "SAI: IDEA dùng khóa 128 bit là nền tảng của PGP, còn RC4 có độ dài khóa biến thiên (đến 2048 bit).",
        "ĐÚNG: Tài liệu nêu rõ Triple DES đạt đến 168 bit khóa, IDEA 128 bit là nền tảng của PGP và RC2/RC4/RC5 hỗ trợ độ dài khóa biến thiên.",
        "SAI: DES chỉ dùng 56 bit khóa hiệu dụng và AES là mã hóa đối xứng (không dùng cặp khóa công khai/bí mật).",
        "SAI: RC4 là mã dòng đối xứng, còn Triple DES là mã khối đối xứng chứ không phải trao đổi khóa công khai."
      ]
    },
    {
      "id": "c5_q47",
      "level": "hard",
      "tag": "Bài tập tính toán",
      "question": "Sử dụng hệ mã Caesar (Shift Cipher với k = 3 trên bảng chữ cái A=0, B=1, ..., Z=25), giải mã bản mã \"FDHVDU\" thu được bản rõ nào?",
      "options": [
        "CIPHER",
        "CRYPTO",
        "CAESAR",
        "SECURE"
      ],
      "correct": 2,
      "explanation": "Giải mã Shift Cipher áp dụng d_k(y) = (y - k) mod 26 cho từng ký tự để dịch ngược mỗi chữ cái về vị trí gốc trong bảng chữ cái.",
      "optionExplanations": [
        "SAI: Dịch lùi 3 vị trí từ F(5) ra C(2), từ D(3) ra A(0) — ký tự thứ hai là A chứ không phải I.",
        "SAI: Ký tự thứ hai phải là A (3 - 3 = 0), không khớp với R trong CRYPTO.",
        "ĐÚNG: Trừ 3 (mod 26) từng chữ cái của FDHVDU: F→C, D→A, H→E, V→S, D→A, U→R, thu được bản rõ CAESAR.",
        "SAI: F(5) - 3 = C(2), không khớp với chữ S mở đầu của SECURE."
      ]
    },
    {
      "id": "c5_q48",
      "level": "hard",
      "tag": "Bài tập tính toán",
      "question": "Tìm phần tử nghịch đảo theo phép nhân của a = 7 trên vành Z_26 (tức tìm x thuộc Z_26 sao cho 7x ≡ 1 (mod 26)).",
      "options": [
        "19",
        "11",
        "21",
        "15"
      ],
      "correct": 3,
      "explanation": "Vì gcd(7, 26) = 1 nên tồn tại duy nhất phần tử nghịch đảo trong Z_26, có thể tìm bằng thuật toán Euclide mở rộng và kiểm chứng qua tích modulo 26 bằng 1.",
      "optionExplanations": [
        "SAI: 7 × 19 = 133 = 5 × 26 + 3 ≡ 3 (mod 26) ≠ 1.",
        "SAI: 7 × 11 = 77 = 2 × 26 + 25 ≡ 25 (mod 26) ≠ 1.",
        "SAI: 7 × 21 = 147 = 5 × 26 + 17 ≡ 17 (mod 26) ≠ 1.",
        "ĐÚNG: 7 × 15 = 105 = 4 × 26 + 1 ≡ 1 (mod 26), nên phần tử nghịch đảo của 7 trong Z_26 là 15."
      ]
    },
    {
      "id": "c5_q49",
      "level": "hard",
      "tag": "Bài tập tính toán",
      "question": "Cho hệ mã Affine với hàm mã hóa e(x) = (5x + 3) mod 26 (quy ước A=0, ..., Z=25). Bản mã thu được khi mã hóa từ \"CAT\" là gì?",
      "options": [
        "NDU",
        "NDV",
        "MCU",
        "ODT"
      ],
      "correct": 0,
      "explanation": "Mã hóa Affine chuyển từng ký tự thành chỉ số x thuộc Z_26, tính tuyến tính ax + b rồi rút gọn theo modulo 26 để tra ngược ra ký tự bản mã.",
      "optionExplanations": [
        "ĐÚNG: C(2)→(5·2+3)=13(N); A(0)→(5·0+3)=3(D); T(19)→(5·19+3)=98≡20(U) (mod 26). Kết quả là NDU.",
        "SAI: Sai ở ký tự cuối T(19): 98 mod 26 = 20 (U), không phải 21 (V).",
        "SAI: Sai ở ký tự đầu C(2): 5·2 + 3 = 13 (N), không phải 12 (M).",
        "SAI: Sai ở cả ký tự đầu C→N và ký tự cuối T→U."
      ]
    },
    {
      "id": "c5_q50",
      "level": "hard",
      "tag": "Bài tập tính toán",
      "question": "Cho hệ mã Affine e(x) = (7x + 2) mod 26 (với A=0, ..., Z=25). Khi giải mã ký tự bản mã 'Q' (chỉ số y = 16), ta thu được ký tự bản rõ nào?",
      "options": [
        "E",
        "C",
        "G",
        "M"
      ],
      "correct": 1,
      "explanation": "Công thức giải mã Affine x = a^-1(y - b) mod 26 yêu cầu xác định nghịch đảo modulo 26 của hệ số a trước khi nhân với hiệu (y - b) và lấy phần dư.",
      "optionExplanations": [
        "SAI: Kiểm tra ngược với E(4): (7·4 + 2) mod 26 = 30 mod 26 = 4 (E) ≠ Q(16).",
        "ĐÚNG: Với 7^-1 ≡ 15 (mod 26), x = 15·(16 - 2) mod 26 = 210 mod 26 = 2, ứng với ký tự C (kiểm tra: 7·2 + 2 = 16 = Q).",
        "SAI: Kiểm tra ngược với G(6): (7·6 + 2) mod 26 = 44 mod 26 = 18 (S) ≠ Q(16).",
        "SAI: Kiểm tra ngược với M(12): (7·12 + 2) mod 26 = 86 mod 26 = 8 (I) ≠ Q(16)."
      ]
    },
    {
      "id": "c5_q51",
      "level": "hard",
      "tag": "Bài tập tính toán",
      "question": "Áp dụng phương pháp mã hóa Vigenère (A=0, ..., Z=25) cho bản rõ \"BANK\" với từ khóa lặp lại \"KEY\" (chuỗi khóa tương ứng \"KEYK\"), bản mã thu được là gì?",
      "options": [
        "LFMU",
        "KDLV",
        "LELU",
        "MEKU"
      ],
      "correct": 2,
      "explanation": "Mã Vigenère cộng theo modulo 26 từng vị trí chỉ số ký tự bản rõ với ký tự khóa tương ứng khi khóa được lặp tuần hoàn theo chu kỳ m.",
      "optionExplanations": [
        "SAI: A(0) + E(4) = 4 (E) chứ không phải F(5); N(13) + Y(24) = 37 ≡ 11 (L) chứ không phải M(12).",
        "SAI: B(1) + K(10) = 11 (L), không phải K(10).",
        "ĐÚNG: B(1)+K(10)=11(L), A(0)+E(4)=4(E), N(13)+Y(24)=37≡11(L), K(10)+K(10)=20(U) → bản mã là LELU.",
        "SAI: Sai ký tự đầu (phải là L) và ký tự thứ ba (phải là L)."
      ]
    },
    {
      "id": "c5_q52",
      "level": "hard",
      "tag": "Bài tập tính toán",
      "question": "Cho hệ mã Hill cấp m = 2 trên Z_26 (A=0, ..., Z=25) với ma trận khóa K = [[3, 3], [2, 5]] theo phép nhân vector hàng C = P · K (mod 26). Khi mã hóa cặp ký tự \"HE\" (vector (7, 4)), bản mã thu được là cặp ký tự nào?",
      "options": [
        "EQ",
        "CP",
        "DO",
        "DP"
      ],
      "correct": 3,
      "explanation": "Mã hóa Hill nhân vector hàng bản rõ với từng cột của ma trận khóa rồi lấy modulo 26, giúp mỗi ký tự bản mã phụ thuộc đồng thời vào cả khối ký tự đầu vào.",
      "optionExplanations": [
        "SAI: c1 = (7·3 + 4·2) mod 26 = 29 mod 26 = 3 (D), không phải 4 (E).",
        "SAI: c1 = 29 mod 26 = 3 (D), không phải 2 (C).",
        "SAI: c2 = (7·3 + 4·5) mod 26 = 41 mod 26 = 15 (P), không phải 14 (O).",
        "ĐÚNG: c1 = (7·3 + 4·2) mod 26 = 29 ≡ 3 (D); c2 = (7·3 + 4·5) mod 26 = 41 ≡ 15 (P) → bản mã là DP."
      ]
    },
    {
      "id": "c5_q53",
      "level": "hard",
      "tag": "Bài tập tính toán",
      "question": "Trong hệ mã dòng trên Z_2, nếu khối bản rõ nhị phân là 10110100 và dòng khóa tương ứng là 01101101, kết quả bản mã sau phép XOR từng bit là chuỗi nào?",
      "options": [
        "11011001",
        "11010001",
        "10101001",
        "01001100"
      ],
      "correct": 0,
      "explanation": "Phép cộng modulo 2 (XOR) trả về 0 khi hai bit tương ứng giống nhau và trả về 1 khi hai bit khác nhau, áp dụng độc lập tại từng vị trí bit.",
      "optionExplanations": [
        "ĐÚNG: XOR từng bit 10110100 ⊕ 01101101 = 11011001 (vị trí khác nhau cho 1, giống nhau cho 0).",
        "SAI: Sai ở bit thứ 5 từ trái sang: 0 ⊕ 1 = 1 chứ không phải 0.",
        "SAI: Sai ở bit thứ 2 và bit thứ 3 từ trái sang (0⊕1=1, 1⊕1=0).",
        "SAI: Đây không phải kết quả phép XOR (sai ngay từ bit đầu tiên: 1 ⊕ 0 = 1)."
      ]
    },
    {
      "id": "c5_q54",
      "level": "hard",
      "tag": "Bài tập tính toán",
      "question": "Trong thuật toán DES, một khối 6 bit đầu vào hộp S-box có giá trị B = 101101 (theo thứ tự b1b2b3b4b5b6). Chỉ số hàng (từ 0 đến 3) và chỉ số cột (từ 0 đến 15) được chọn tương ứng là gì?",
      "options": [
        "Hàng 2, cột 11",
        "Hàng 3, cột 6",
        "Hàng 1, cột 13",
        "Hàng 3, cột 12"
      ],
      "correct": 1,
      "explanation": "Quy tắc tra cứu S-box ghép hai bit ngoài cùng b1b6 thành số nhị phân 2 bit chỉ hàng và bốn bit giữa b2b3b4b5 thành số nhị phân 4 bit chỉ cột.",
      "optionExplanations": [
        "SAI: Hai bit đầu và cuối b1b6 = 11₂ = 3 (hàng 3), không phải hàng 2.",
        "ĐÚNG: Với B = 101101, hàng = b1b6 = 11₂ = 3; cột = b2b3b4b5 = 0110₂ = 6 → Hàng 3, cột 6.",
        "SAI: Lấy sai vị trí bit xác định hàng và cột.",
        "SAI: Cột b2b3b4b5 = 0110₂ = 6 chứ không phải 12 (1100₂)."
      ]
    },
    {
      "id": "c5_q55",
      "level": "hard",
      "tag": "Bài tập tính toán",
      "question": "Cho hàng 0 của hộp S1 trong DES là dãy 16 giá trị (cột 0 đến 15): [14, 4, 13, 1, 2, 15, 11, 8, 3, 10, 6, 12, 5, 9, 0, 7]. Với đầu vào 6 bit B1 = 011000, đầu ra 4 bit S1(B1) là chuỗi nào?",
      "options": [
        "1100 (giá trị 12)",
        "1001 (giá trị 9)",
        "0101 (giá trị 5)",
        "0110 (giá trị 6)"
      ],
      "correct": 2,
      "explanation": "Từ 6 bit đầu vào, ta xác định cặp (hàng, cột), tra phần tử thập phân tương ứng trong bảng S-box rồi chuyển đổi sang biểu diễn nhị phân 4 bit.",
      "optionExplanations": [
        "SAI: 12 là chỉ số cột (1100₂), chưa phải giá trị phần tử trong bảng S1 tại cột 12.",
        "SAI: Giá trị 9 nằm ở cột 13 của hàng 0, không phải cột 12.",
        "ĐÚNG: Với B1 = 011000, hàng = b1b6 = 00₂ = 0 và cột = b2b3b4b5 = 1100₂ = 12; phần tử S1[0][12] = 5 = 0101₂.",
        "SAI: Giá trị 6 nằm ở cột 10 của hàng 0, không phải cột 12."
      ]
    },
    {
      "id": "c5_q56",
      "level": "hard",
      "tag": "Chuẩn mã hóa DES",
      "question": "Xét 4 nhận định về hàm vòng f(R_{i-1}, K_i) trong thuật toán DES:\n(1) Phép mở rộng E (32→48 bit) nhân đôi 16 bit biên của các nhóm 4 bit, giúp một bit đầu vào tác động lên hai hộp S-box liền kề.\n(2) Tám hộp S-box là thành phần phi tuyến duy nhất của hàm f; nếu bỏ S-box, toàn bộ DES trở thành phép biến đổi tuyến tính theo XOR.\n(3) Bảng hoán vị cố định P ở cuối hàm f có nhiệm vụ nén 48 bit sau S-box xuống còn 32 bit để khớp kích thước nửa trái L_{i-1}.\n(4) Cả 8 hộp S-box đều dùng chung một bảng tra cứu chuẩn duy nhất, chỉ thay đổi thứ tự đọc hàng và cột theo chỉ số vòng i.\nTổ hợp các nhận định ĐÚNG là gì?",
      "options": [
        "Nhận định (1) và (3)",
        "Nhận định (2) và (4)",
        "Nhận định (1), (2) và (3)",
        "Nhận định (1) và (2)"
      ],
      "correct": 3,
      "explanation": "Trong hàm f, phép mở rộng E và hoán vị P (32→32 bit) đảm nhiệm hiệu ứng khuếch tán (Diffusion), còn 8 hộp S-box độc lập (mỗi hộp 6→4 bit) tạo tính phi tuyến quyết định (Confusion).",
      "optionExplanations": [
        "SAI: Nhận định (3) sai vì 8 hộp S-box đã rút gọn từ 48 bit xuống 32 bit; bảng P chỉ hoán vị 32 bit sang 32 bit để khuếch tán.",
        "SAI: Nhận định (4) sai vì 8 hộp S1..S8 có 8 bảng tra cứu hoàn toàn khác nhau và không đổi theo chỉ số vòng.",
        "SAI: Nhận định (3) mô tả sai kích thước đầu vào của bảng hoán vị P (P nhận 32 bit, không phải 48 bit).",
        "ĐÚNG: Cả (1) và (2) đều chính xác; E tạo lan truyền sang S-box kế cận còn 8 hộp S-box là thành phần phi tuyến duy nhất trong DES."
      ]
    },
    {
      "id": "c5_q57",
      "level": "hard",
      "tag": "Chuẩn mã hóa DES",
      "question": "Trong một kịch bản phá mã DES, đối thủ thu thập được hai cặp bản rõ–bản mã (P_1, C_1) và (P_2, C_2) thỏa mãn P_2 = P̄_1 (phần bù từng bit). Dựa vào tính chất bù E_K(P) = C ⇔ E_{K̄}(P̄) = C̄, kết luận kỹ thuật nào sau đây là chính xác?",
      "options": [
        "Mỗi phép thử khóa K với P_1 giúp kiểm chứng đồng thời khóa K̄ với P_2, giảm số phép thử vét cạn từ 2^56 xuống 2^55",
        "Phép XOR giữa C_1 và C_2 triệt tiêu hoàn toàn 16 khóa con vòng, giúp khôi phục trực tiếp khóa gốc K sau 2^28 phép thử",
        "Tính chất bù chỉ phát sinh ở tấn công chỉ biết bản mã (Ciphertext-only), làm giảm một nửa độ dài khối xuống 32 bit",
        "Mỗi phép thử khóa K dừng lại sau 8 vòng Feistel đầu tiên thay vì 16 vòng, giúp giảm độ phức tạp từ 2^56 xuống 2^48"
      ],
      "correct": 0,
      "explanation": "Khi đối thủ có thể chọn cặp bản rõ bù nhau (P_1, P̄_1), mỗi lần tính E_K(P_1) cho phép đối chiếu cả C_1 (kiểm tra K) lẫn C̄_2 (kiểm tra K̄), qua đó giảm một nửa không gian tìm kiếm.",
      "optionExplanations": [
        "ĐÚNG: Với cặp bản rõ bù nhau trong tấn công chọn bản rõ, mỗi phép thử K đồng thời kiểm tra được K̄, giảm độ phức tạp vét cạn từ 2^56 xuống 2^55.",
        "SAI: XOR hai bản mã C_1 ⊕ C_2 không triệt tiêu các khóa vòng qua 8 hộp S-box phi tuyến và không giảm xuống 2^28.",
        "SAI: Tính chất bù đòi hỏi tấn công chọn bản rõ (biết cả P và P̄) và không làm thay đổi kích thước khối 64 bit.",
        "SAI: Mỗi phép thử khóa vẫn phải thực hiện đủ cả 16 vòng Feistel, nên chỉ giảm 1 bit (2^56 → 2^55) chứ không phải 2^48."
      ]
    },
    {
      "id": "c5_q58",
      "level": "hard",
      "tag": "Chuẩn mã hóa DES",
      "question": "Xét 4 khóa yếu (weak keys) và 6 cặp khóa nửa yếu (semi-weak keys) của thuật toán DES. Nhận định kỹ thuật nào sau đây là SAI?",
      "options": [
        "Với mọi khóa yếu K, quá trình mã hóa DES trùng với giải mã DES, tức E_K(E_K(P)) = P với mọi khối P",
        "Với mỗi cặp khóa nửa yếu (K_1, K_2), mã hóa bằng K_1 tương đương giải mã bằng K_2, tức E_{K_2}(E_{K_1}(P)) = P",
        "Nguyên nhân tồn tại khóa yếu là dãy khóa con sinh ra thỏa mãn K_i = K_{17-i} do thanh ghi C_0, D_0 toàn bit 0 hoặc 1",
        "Khi dùng khóa yếu K, bản mã luôn trùng với bản rõ ngay sau một lần mã hóa, tức E_K(P) = P với mọi khối P"
      ],
      "correct": 3,
      "explanation": "Khóa yếu DES có tính chất tự nghịch đảo (mã hóa hai lần trả về bản rõ) do lịch khóa đối xứng, chứ không biến phép mã hóa thành ánh xạ đồng nhất sau một lần mã hóa.",
      "optionExplanations": [
        "SAI: Đây là nhận định ĐÚNG về khóa yếu (E_K = D_K nên mã hóa 2 lần liên tiếp khôi phục bản rõ P).",
        "SAI: Đây là nhận định ĐÚNG về 6 cặp khóa nửa yếu (dãy khóa con của K_2 là đảo ngược của K_1 nên E_{K_2} = D_{K_1}).",
        "SAI: Đây là nhận định ĐÚNG giải thích cơ chế sinh 4 khóa yếu từ 4 tổ hợp (C_0, D_0) toàn 0 hoặc toàn 1.",
        "ĐÚNG: Đây là nhận định SAI — khóa yếu không cho E_K(P) = P sau 1 lần mã hóa, mà khôi phục P sau 2 lần mã hóa E_K(E_K(P)) = P."
      ]
    },
    {
      "id": "c5_q59",
      "level": "hard",
      "tag": "Chuẩn mã hóa DES",
      "question": "Chuẩn Triple-DES (3DES) sử dụng cấu trúc mã hóa C = E_{K_1}(D_{K_2}(E_{K_3}(P))) thay vì ba bước mã hóa liên tiếp E_{K_1}(E_{K_2}(E_{K_3}(P))). Lý do kiến trúc chính xác nhất của việc đặt phép giải mã D_{K_2} ở bước giữa là gì?",
      "options": [
        "Vô hiệu hóa hiệu quả tấn công gặp nhau ở giữa (Meet-in-the-Middle), giữ nguyên độ an toàn đủ 168 bit hiệu dụng",
        "Cho phép phần cứng tái sử dụng các hộp S-box nghịch đảo riêng biệt nhằm giảm một nửa độ trễ xử lý so với E–E–E",
        "Đảm bảo tương thích ngược với DES đơn khi đặt K_1 = K_2 = K_3 (hoặc K_1 = K_2 ở 2-key 3DES) mà không làm yếu cấu trúc",
        "Triệt tiêu tính chất bù của DES đơn ở tầng trung gian, đồng thời mở rộng kích thước khối dữ liệu từ 64 lên 128 bit"
      ],
      "correct": 2,
      "explanation": "Với K_1 = K_2 = K_3 (hoặc K_1 = K_2), cặp D_{K_2}(E_{K_3}(P)) tự triệt tiêu về P nên toàn bộ chuỗi E–D–E suy biến chính xác về một lần mã hóa DES chuẩn.",
      "optionExplanations": [
        "SAI: Tấn công Meet-in-the-Middle vẫn áp dụng được cho 3DES nên độ an toàn hiệu dụng của 3-key 3DES chỉ đạt 112 bit, không phải 168 bit.",
        "SAI: Mạng Feistel của DES không dùng hộp S-box nghịch đảo riêng và cấu trúc E–D–E có tốc độ tương đương E–E–E.",
        "ĐÚNG: Đặt D_{K_2} ở giữa đảm bảo tương thích ngược với phần cứng DES đơn khi chọn K_1 = K_2 = K_3 vì E_{K_1}(D_{K_1}(E_{K_1}(P))) = E_{K_1}(P).",
        "SAI: 3DES vẫn giữ nguyên kích thước khối 64 bit và vẫn kế thừa tính chất bù từ thuật toán DES."
      ]
    },
    {
      "id": "c5_q60",
      "level": "hard",
      "tag": "Thực tiễn",
      "question": "Một ứng dụng nhắn tin dùng mã dòng XOR với cùng một dòng khóa Z để mã hóa hai bản rõ P_1, P_2 có cùng độ dài thành C_1, C_2. Kẻ tấn công chặn được C_1, C_2 và đoán biết một đoạn từ ngữ phổ biến xuất hiện trong P_1. Bước phân tích nào giúp đối thủ khai thác trực tiếp lỗ hổng này?",
      "options": [
        "Tính C_1 ⊕ C_2 để triệt tiêu Z thu được P_1 ⊕ P_2, rồi XOR đoạn đoán của P_1 tại các vị trí để kiểm tra ngữ nghĩa P_2",
        "Tính C_1 AND C_2 để cô lập các bit 1 của dòng khóa Z, từ đó khôi phục trực tiếp toàn bộ hạt giống của bộ sinh TRNG",
        "Thực hiện phép cộng modulo 26 giữa C_1 và C_2 để tìm chu kỳ lặp của dòng khóa Z theo phương pháp chỉ số trùng khớp",
        "Đảo ngược thứ tự bit của C_1 rồi XOR với C_2 nhằm tái tạo lại khóa công khai dùng trong phiên trao đổi khóa trước đó"
      ],
      "correct": 0,
      "explanation": "Do Z ⊕ Z = 0, phép XOR hai bản mã loại bỏ hoàn toàn dòng khóa (C_1 ⊕ C_2 = P_1 ⊕ P_2), cho phép thực hiện kỹ thuật kéo mẫu từ (crib-dragging) để khôi phục đồng thời cả hai bản rõ.",
      "optionExplanations": [
        "ĐÚNG: C_1 ⊕ C_2 = (P_1 ⊕ Z) ⊕ (P_2 ⊕ Z) = P_1 ⊕ P_2; khi XOR đoạn đoán đúng của P_1 vào sẽ làm lộ đoạn văn bản có nghĩa tương ứng của P_2.",
        "SAI: Phép AND giữa hai bản mã không cô lập được bit của Z và nguồn TRNG thực không có hạt giống tất định để khôi phục.",
        "SAI: Mã dòng nhị phân hoạt động trên Z_2 bằng phép XOR, không dùng cộng modulo 26 hay tìm chu kỳ kiểu Vigenère.",
        "SAI: Đảo bit C_1 rồi XOR với C_2 không triệt tiêu được Z và không liên quan đến khóa công khai của phiên trao đổi."
      ]
    },
    {
      "id": "c5_q61",
      "level": "hard",
      "tag": "Kinh tế - Xã hội",
      "question": "Trong hạ tầng thẻ chip EMV và thanh toán liên ngân hàng, quá trình chuyển dịch từ DES sang 3DES rồi sang AES diễn ra theo lộ trình bắt buộc. Nhận định nào phản ánh ĐÚNG nhất hạn chế khiến 3DES cuối cùng vẫn phải nhường chỗ cho AES?",
      "options": [
        "3DES chỉ hỗ trợ tối đa một khóa 56 bit cố định trong chuẩn ngân hàng, nên không cải thiện được không gian khóa so với DES",
        "3DES vẫn giữ kích thước khối 64 bit (dễ bị tấn công sinh nhật sau ~2^32 khối) và có tốc độ thực thi chậm gấp ba lần DES",
        "3DES không thể hoạt động trên các vi mạch thẻ chip 8-bit và 32-bit do đòi hỏi bộ nhớ RAM tối thiểu hàng megabyte mỗi khối",
        "3DES thuộc nhóm mật mã bất đối xứng nên không thể dùng để mã hóa đường truyền dữ liệu giữa máy POS và máy chủ thanh toán"
      ],
      "correct": 1,
      "explanation": "Bên cạnh chi phí tính toán gấp ba lần DES, giới hạn khối 64 bit khiến 3DES dễ bị va chạm khối (tấn công Sweet32) khi lưu lượng giao dịch lớn, trong khi AES dùng khối 128 bit và nhanh hơn nhiều.",
      "optionExplanations": [
        "SAI: 3DES mở rộng không gian khóa lên 112 bit (2 khóa) hoặc 168 bit (3 khóa), cải thiện đáng kể so với 56 bit của DES.",
        "ĐÚNG: Khối 64 bit của 3DES có ngưỡng va chạm sinh nhật thấp (~2^32 khối, ~32 GB) và hiệu năng chậm gấp 3 lần DES, buộc chuyển sang AES khối 128 bit.",
        "SAI: 3DES thực tế đã chạy phổ biến hàng thập kỷ trên các vi mạch thẻ chip EMV có bộ nhớ RAM rất nhỏ.",
        "SAI: 3DES là chuẩn mã khối đối xứng chứ không phải mật mã bất đối xứng."
      ]
    },
    {
      "id": "c5_q62",
      "level": "hard",
      "tag": "Thực tiễn",
      "question": "Trong một phiên giao dịch thương mại điện tử sử dụng giao thức HTTPS/TLS theo kiến trúc mã hóa lai (Hybrid Cryptography), sự phân công vai trò giữa các thành phần mật mã nào sau đây là chính xác?",
      "options": [
        "Dùng mã hóa đối xứng để xác thực danh tính máy chủ qua chứng chỉ X.509; dùng RSA để mã hóa toàn bộ luồng dữ liệu HTTP",
        "Dùng mật mã bất đối xứng để xác thực và thỏa thuận khóa phiên; dùng mã hóa đối xứng tốc độ cao để bảo mật dữ liệu truyền tải",
        "Dùng hàm băm một chiều để mã hóa hai chiều nội dung giỏ hàng; dùng Diffie-Hellman để kiểm tra toàn vẹn từng gói tin TCP",
        "Dùng mã hóa đối xứng AES để ký số chứng chỉ máy chủ; dùng mã hóa bất đối xứng RSA để sinh khóa con cho từng bản ghi TLS"
      ],
      "correct": 1,
      "explanation": "Kiến trúc lai trong TLS giải quyết đồng thời hai bài toán: mật mã bất đối xứng xử lý xác thực và trao đổi khóa qua kênh công cộng, còn mật mã đối xứng đảm bảo thông lượng cao cho dữ liệu phiên.",
      "optionExplanations": [
        "SAI: Bị đảo ngược vai trò — chứng chỉ X.509 dùng mật mã bất đối xứng để xác thực, còn dữ liệu HTTP dài dùng mã hóa đối xứng.",
        "ĐÚNG: TLS dùng bất đối xứng (RSA/ECDHE + chứng chỉ) để xác thực và thỏa thuận khóa phiên, rồi dùng đối xứng (AES/ChaCha20) mã hóa dữ liệu lớn.",
        "SAI: Hàm băm không thể mã hóa hai chiều để giải mã ngược, và Diffie-Hellman dùng để trao đổi khóa chứ không kiểm tra toàn vẹn gói tin.",
        "SAI: Ký số chứng chỉ dùng mật mã bất đối xứng (không dùng AES), còn khóa phiên được dẫn xuất qua hàm KDF từ bí mật chung."
      ]
    },
    {
      "id": "c5_q63",
      "level": "expert",
      "tag": "Kinh tế - Xã hội",
      "question": "Đánh giá tác động của máy tính lượng tử quy mô lớn đối với các hệ mật hiện hành, xét 4 nhận định sau:\n(1) Thuật toán lượng tử (như Shor) phá vỡ nền tảng toán học của mật mã khóa công khai RSA và Diffie-Hellman trong thời gian đa thức.\n(2) Thuật toán tìm kiếm lượng tử (như Grover) làm giảm một nửa độ dài khóa hiệu dụng của mã đối xứng, buộc tăng kích thước khóa (như lên AES-256).\n(3) One-Time Pad sử dụng nguồn ngẫu nhiên thực (TRNG) cũng mất hoàn toàn độ an toàn vì máy tính lượng tử vét cạn được mọi khóa tức thời.\n(4) Mọi hàm băm mật mã một chiều sẽ trở thành phép mã hóa hai chiều khả nghịch, cho phép khôi phục duy nhất thông điệp gốc.\nTổ hợp các nhận định ĐÚNG là gì?",
      "options": [
        "Nhận định (1) và (3)",
        "Nhận định (2) và (4)",
        "Nhận định (1) và (2)",
        "Nhận định (1), (2) và (3)"
      ],
      "correct": 2,
      "explanation": "Máy tính lượng tử đánh sập bài toán phân tích thừa số/logarit rời rạc (thúc đẩy mật mã hậu lượng tử PQC) và rút ngắn căn bậc hai không gian tìm kiếm mã đối xứng, nhưng không phá vỡ được an toàn không điều kiện của OTP.",
      "optionExplanations": [
        "SAI: Nhận định (3) sai vì OTP dùng TRNG đạt an toàn không điều kiện, bất khả phá kể cả trước năng lực tính toán lượng tử vô hạn.",
        "SAI: Nhận định (4) sai vì hàm băm là ánh xạ nhiều-một nên về mặt toán học không thể trở thành phép mã hóa song ánh hai chiều.",
        "ĐÚNG: Cả (1) và (2) đều chính xác — Shor đe dọa RSA/Diffie-Hellman (cần PQC) còn Grover giảm một nửa độ dài khóa hiệu dụng mã đối xứng.",
        "SAI: Nhận định (3) sai vì ngay cả máy tính lượng tử cũng không thể phá vỡ One-Time Pad tuân thủ đúng điều kiện TRNG dùng một lần."
      ]
    },
    {
      "id": "c5_q64",
      "level": "expert",
      "tag": "Kinh tế - Xã hội",
      "question": "Khi triển khai bảo mật cho mạng cảm biến IoT gồm 10.000 thiết bị chạy pin nhỏ kết nối về cổng trung tâm, xét bài toán đánh đổi giữa chi phí năng lượng và chi phí quản lý khóa. Giải pháp kiến trúc nào phản ánh đúng nguyên lý kỹ thuật – kinh tế?",
      "options": [
        "Dùng thuần túy RSA 2048-bit cho mọi gói dữ liệu cảm biến vì phép lũy thừa modulo tiêu thụ ít năng lượng hơn AES-128",
        "Dùng mã hóa đối xứng nhẹ để truyền dữ liệu định kỳ, kết hợp cơ chế trao đổi/cấp phát khóa riêng từng thiết bị theo chu kỳ",
        "Dùng khóa đối xứng chia sẻ chung một giá trị cố định cho cả 10.000 nút để tối ưu năng lượng và giảm rủi ro rò rỉ",
        "Thay toàn bộ mã hóa dữ liệu bằng hàm băm SHA-256 ở tầng ứng dụng nhằm tiết kiệm pin mà vẫn giải mã được ở máy chủ"
      ],
      "correct": 1,
      "explanation": "Trong môi trường hạn chế năng lượng quy mô lớn, mã hóa đối xứng giảm mạnh tiêu thụ pin khi truyền dữ liệu liên tục, còn cấp khóa riêng từng nút ngăn sụp đổ dây chuyền khi một thiết bị bị chiếm đoạt vật lý.",
      "optionExplanations": [
        "SAI: Phép lũy thừa số nguyên lớn của RSA tiêu tốn chu kỳ CPU và năng lượng gấp hàng trăm lần so với mã hóa đối xứng AES.",
        "ĐÚNG: Kết hợp mã hóa đối xứng tiết kiệm năng lượng cho dữ liệu định kỳ với quản lý khóa riêng từng thiết bị giúp cân bằng hiệu năng và cô lập rủi ro.",
        "SAI: Dùng chung một khóa cố định cho 10.000 nút tạo ra Điểm nối yếu nhất — chỉ cần lộ một cảm biến là toàn mạng bị giải mã.",
        "SAI: Hàm băm SHA-256 có tính một chiều nên máy chủ không thể giải mã lại dữ liệu đo đạc gốc từ giá trị băm."
      ]
    },
    {
      "id": "c5_q65",
      "level": "expert",
      "tag": "Kinh tế - Xã hội",
      "question": "Một công ty fintech tự thiết kế thuật toán mã hóa nội bộ đóng kín (không công bố để cộng đồng thẩm định) và cấp chung một khóa chủ (master key) cho toàn bộ 15 nhân viên vận hành. Xét 4 nhận định sau về rủi ro của mô hình này:\n(1) Vi phạm Luật Kirchoff vì đặt niềm tin bảo mật vào việc che giấu thuật toán thay vì bí mật của khóa.\n(2) Vi phạm nguyên tắc Least Privilege và khuếch đại rủi ro từ đối tượng bên trong (Insider).\n(3) Tạo ra Điểm nối yếu nhất (Weakest Link) vì chỉ cần một nhân viên sơ suất là toàn bộ dữ liệu bị xâm phạm.\n(4) Đáp ứng tốt chiến lược Đa dạng bảo vệ (Diversity of Defense) nhờ thuật toán độc quyền khác biệt chuẩn mở.\nTổ hợp các nhận định ĐÚNG là gì?",
      "options": [
        "Nhận định (1), (2) và (4)",
        "Nhận định (1), (3) và (4)",
        "Nhận định (1), (2), (3) và (4)",
        "Nhận định (1), (2) và (3)"
      ],
      "correct": 3,
      "explanation": "Thuật toán đóng kín không qua phản biện công khai dễ ẩn chứa lỗ hổng chí mạng, còn chia sẻ khóa chủ rộng rãi biến nhân sự nội bộ thành điểm rủi ro tập trung trái với nguyên tắc quản trị an toàn.",
      "optionExplanations": [
        "SAI: Nhận định (4) sai vì thuật toán tự chế chưa kiểm chứng là 'bảo mật qua che giấu' (security through obscurity), không phải Đa dạng bảo vệ.",
        "SAI: Thiếu nhận định (2) và chứa nhận định (4) sai bản chất về Diversity of Defense.",
        "SAI: Nhận định (4) sai vì Đa dạng bảo vệ yêu cầu kết hợp nhiều lớp/cơ chế phòng thủ đã kiểm chứng chứ không phải viết thuật toán đóng kín.",
        "ĐÚNG: Mô hình này đồng thời vi phạm Luật Kirchoff (1), Least Privilege & rủi ro Insider (2), và tạo ra Điểm nối yếu nhất (3)."
      ]
    },
    {
      "id": "c5_q66",
      "level": "expert",
      "tag": "Thực tiễn",
      "question": "Xét hai phép hoán vị cố định IP (Initial Permutation) ở đầu vào và IP^-1 ở đầu ra của thuật toán DES. Nhận định kỹ thuật nào sau đây là CHÍNH XÁC?",
      "options": [
        "IP và IP^-1 cố định và không phụ thuộc khóa nên không tăng sức mạnh phá mã, chủ yếu hỗ trợ nạp/xuất bit phần cứng",
        "IP và IP^-1 là nguồn tạo tính phi tuyến quyết định giúp DES chống lại các tấn công phá mã tuyến tính và vi sai hiện đại",
        "IP thay đổi bảng ánh xạ theo 8 bit kiểm tra chẵn lẻ của khóa 64 bit, buộc đối thủ phải dò thêm 2^8 trạng thái hoán vị",
        "Nếu loại bỏ đồng thời cả IP và IP^-1 thì mạng Feistel 16 vòng ở giữa không thể giải mã bằng dãy khóa đảo ngược K_16..K_1"
      ],
      "correct": 0,
      "explanation": "Theo Luật Kirchoff, mọi bảng hoán vị cố định và công khai đều có thể bị đối thủ hoàn tác tức thì với chi phí bằng không; IP và IP^-1 được IBM đưa vào chủ yếu để tối ưu nạp byte trên phần cứng thập niên 1970.",
      "optionExplanations": [
        "ĐÚNG: IP và IP^-1 cố định, công khai và không phụ thuộc khóa nên không trực tiếp tăng độ khó phá mã mà chủ yếu phục vụ tổ chức nạp/xuất bit phần cứng.",
        "SAI: Nguồn tạo tính phi tuyến duy nhất của DES nằm ở 8 hộp S-box bên trong hàm vòng f, không phải ở IP hay IP^-1.",
        "SAI: Bảng hoán vị IP hoàn toàn cố định theo chuẩn, không phụ thuộc khóa hay 8 bit kiểm tra chẵn lẻ.",
        "SAI: Bỏ đồng thời cả IP và IP^-1 thì mạng Feistel 16 vòng vẫn hoàn toàn khả nghịch khi giải mã với thứ tự khóa K_16..K_1."
      ]
    },
    {
      "id": "c5_q67",
      "level": "expert",
      "tag": "Thực tiễn",
      "question": "Trong lịch sinh khóa của DES, hai thanh ghi 28 bit C_i và D_i được dịch trái vòng 1 bit ở các vòng 1, 2, 9, 16 và dịch trái vòng 2 bit ở 12 vòng còn lại. Ý nghĩa kỹ thuật trực tiếp của tổng số bit dịch trái sau 16 vòng là gì?",
      "options": [
        "Tổng dịch 16 bit giúp mỗi khóa con 48 bit chứa đúng 24 bit từ nửa C_i và 24 bit luân phiên từ 8 bit kiểm tra chẵn lẻ",
        "Tổng dịch đúng 28 bit đưa C_16 = C_0 và D_16 = D_0, giúp phần cứng dịch phải ngược chiều để sinh K_16..K_1 khi giải mã",
        "Tổng dịch đúng 56 bit bằng chiều dài khóa hiệu dụng, đảm bảo toàn bộ 56 bit khóa gốc xuất hiện đúng một lần ở mỗi vòng",
        "Tổng dịch đúng 48 bit trùng với kích thước đầu ra của bảng nén PC-2, cho phép bỏ qua bước hoán vị PC-2 ở vòng cuối cùng"
      ],
      "correct": 1,
      "explanation": "Với 4 vòng dịch 1 bit và 12 vòng dịch 2 bit, tổng độ dịch bằng 4×1 + 12×2 = 28 bit (đúng bằng kích thước thanh ghi C_i, D_i), giúp trạng thái khóa quay về vị trí gốc để sinh khóa giải mã trực tiếp bằng phép dịch phải.",
      "optionExplanations": [
        "SAI: Tổng độ dịch là 28 bit (không phải 16 bit) và 8 bit kiểm tra chẵn lẻ đã bị loại bỏ hoàn toàn ngay từ bước PC-1.",
        "ĐÚNG: Tổng độ dịch trái bằng 4×1 + 12×2 = 28 bit đưa C_16 = C_0, D_16 = D_0, cho phép phần cứng dịch phải ngược chiều tạo ngay K_16..K_1 khi giải mã.",
        "SAI: Mỗi thanh ghi C_i, D_i chỉ dài 28 bit nên tổng dịch trên mỗi thanh ghi là 28 bit, và mỗi khóa con chỉ chọn 48/56 bit qua PC-2.",
        "SAI: 48 bit là kích thước đầu ra của bảng nén PC-2, không phải tổng số vị trí dịch trái, và vòng 16 vẫn phải đi qua PC-2."
      ]
    },
    {
      "id": "c5_q68",
      "level": "expert",
      "tag": "Thực tiễn",
      "question": "Hệ mã thay thế đơn bảng trên bảng chữ cái tiếng Anh có không gian khóa 26! ≈ 4 × 10^26 (lớn hơn hàng tỷ lần so với 2^56 ≈ 7,2 × 10^16 của DES), nhưng thực tế lại bị phá nhanh hơn DES rất nhiều. Nguyên nhân mật mã học cốt lõi là gì?",
      "options": [
        "Mã thay thế đơn bảng không tồn tại phép nghịch đảo modulo 26 nên không thể xây dựng hàm giải mã tất định cho văn bản dài",
        "Không gian khóa 26! chỉ đạt được khi độ dài văn bản nhỏ hơn 26 ký tự, còn với văn bản dài thì số khóa giảm xuống còn 26",
        "Mã thay thế giữ nguyên tần suất thống kê của ngôn ngữ, còn DES xóa cấu trúc thống kê nhờ Confusion và Diffusion 16 vòng",
        "DES sử dụng hai khóa độc lập cho mã hóa và giải mã theo cơ chế khóa công khai, còn mã thay thế chỉ dùng một khóa cố định"
      ],
      "correct": 2,
      "explanation": "Kích thước không gian khóa lớn chỉ ngăn vét cạn thuần túy; một hệ mật sẽ sụp đổ nhanh chóng trước phân tích tần suất nếu không kết hợp làm rối (Confusion) và khuếch tán (Diffusion) như DES.",
      "optionExplanations": [
        "SAI: Mọi phép hoán vị trên bảng 26 chữ cái đều là song ánh nên luôn có hàm giải mã ngược duy nhất và tất định.",
        "SAI: Không gian khóa 26! của mã thay thế là hằng số cố định, không phụ thuộc vào độ dài văn bản đầu vào.",
        "ĐÚNG: Mã thay thế đơn bảng bảo toàn tần suất ký tự/cặp ký tự nên dễ bị phá bằng phân tích thống kê, còn DES xóa dấu vết thống kê nhờ Confusion và Diffusion qua 16 vòng.",
        "SAI: Cả mã thay thế đơn bảng lẫn DES đều là hệ mật mã đối xứng sử dụng chung một khóa bí mật."
      ]
    },
    {
      "id": "c5_q69",
      "level": "expert",
      "tag": "Kinh tế - Xã hội",
      "question": "Một doanh nghiệp triển khai cổng ký hợp đồng điện tử xuyên biên giới bằng cách: mã hóa kênh truyền qua HTTPS/TLS, xác thực đăng nhập bằng mật khẩu kèm OTP SMS và sao lưu dữ liệu đa vùng. Tuy nhiên, hệ thống KHÔNG áp dụng chữ ký số gắn chứng chỉ X.509 cho nội dung tệp hợp đồng. Mục tiêu bảo mật nào bị thiếu hụt nghiêm trọng nhất về mặt pháp lý?",
      "options": [
        "Tính bí mật (Confidentiality) trên đường truyền Internet giữa trình duyệt khách hàng và máy chủ ứng dụng",
        "Tính sẵn dùng (Availability) của kho lưu trữ hợp đồng khi một trung tâm dữ liệu gặp sự cố mất điện diện rộng",
        "Tính xác thực phiên đăng nhập (Session Authentication) nhằm ngăn truy cập trái phép bằng mật khẩu bị lộ",
        "Tính không thể chối bỏ (Non-repudiation) và bằng chứng toàn vẹn lâu dài gắn với danh tính pháp lý bên ký"
      ],
      "correct": 3,
      "explanation": "HTTPS/TLS chỉ bảo vệ dữ liệu trên đường truyền, OTP SMS chỉ xác thực phiên đăng nhập, còn sao lưu đảm bảo tính sẵn dùng; thiếu chữ ký số X.509 đồng nghĩa không có bằng chứng mật mã chống chối bỏ sau khi hợp đồng được lưu trữ.",
      "optionExplanations": [
        "SAI: Tính bí mật trên đường truyền đã được giao thức HTTPS/TLS bảo vệ bằng mã hóa lai.",
        "SAI: Tính sẵn dùng khi sự cố trung tâm dữ liệu đã được xử lý nhờ cơ chế sao lưu phân tán đa vùng.",
        "SAI: Xác thực phiên đăng nhập đã được tăng cường bằng cơ chế hai yếu tố mật khẩu kết hợp OTP SMS.",
        "ĐÚNG: Không có chữ ký số gắn chứng chỉ X.509 trên tệp hợp đồng sẽ thiếu tính không thể chối bỏ (Non-repudiation) và bằng chứng toàn vẹn pháp lý lâu dài."
      ]
    },
    {
      "id": "c5_q70",
      "level": "expert",
      "tag": "Kinh tế - Xã hội",
      "question": "One-Time Pad (OTP) là hệ mật duy nhất được chứng minh đạt độ an toàn không điều kiện theo lý thuyết thông tin của Shannon, nhưng hoàn toàn không thể thay thế AES trong hạ tầng ngân hàng và đám mây hiện đại. Nguyên nhân quyết định nhất là gì?",
      "options": [
        "Bài toán sinh khóa TRNG, lưu trữ và phân phối khóa dài bằng toàn bộ dữ liệu qua kênh bí mật có chi phí bất khả thi",
        "Phép toán XOR trên từng bit của OTP tiêu tốn chu kỳ CPU và năng lượng cao hơn nhiều lần so với 14 vòng biến đổi của AES",
        "OTP chỉ áp dụng được cho văn bản thuần bảng chữ cái Latinh Z_26 nên không tương thích với dữ liệu nhị phân đa phương tiện",
        "OTP không có khả năng chống lại máy tính lượng tử do thuật toán Grover rút ngắn độ dài khóa hiệu dụng xuống còn một nửa"
      ],
      "correct": 0,
      "explanation": "OTP chuyển toàn bộ độ khó bảo mật sang bài toán hậu cần quản lý khóa: phải sinh khóa ngẫu nhiên thực (TRNG), không bao giờ tái sử dụng và vận chuyển an toàn khối lượng khóa ngang bằng hàng terabyte/petabyte dữ liệu.",
      "optionExplanations": [
        "ĐÚNG: Nhu cầu sinh khóa ngẫu nhiên thực (TRNG), lưu trữ và phân phối khóa dài bằng toàn bộ dung lượng dữ liệu qua kênh bí mật riêng là bất khả thi về chi phí và vận hành.",
        "SAI: Phép XOR từng bit của OTP cực kỳ nhẹ và nhanh hơn nhiều lần so với 10–14 vòng mã hóa của AES.",
        "SAI: OTP hoạt động trực tiếp trên chuỗi bit nhị phân Z_2 nên mã hóa được mọi định dạng dữ liệu số.",
        "SAI: Độ an toàn không điều kiện của OTP dùng TRNG đứng vững trước mọi năng lực tính toán, kể cả máy tính lượng tử."
      ]
    }
  ]
});
