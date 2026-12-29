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
      "question": "Trong hàm vòng f của DES, phép mở rộng E (32 → 48 bit) nhân đôi 16 bit kết hợp với 8 hộp S-box và hoán vị P đóng vai trò mật mã học gì?",
      "options": [
        "Chỉ nhằm làm tăng dung lượng bản mã từ 64 bit lên 96 bit sau mỗi vòng",
        "Chỉ dùng để kiểm tra lỗi đường truyền tương tự 8 bit chẵn lẻ của khóa",
        "Đảm bảo hàm f luôn là phép biến đổi tuyến tính thuần túy để dễ giải phương trình",
        "Tạo hiệu ứng lan truyền (Diffusion) nhờ E và P, đồng thời tạo tính phi tuyến (Confusion) quyết định nhờ các hộp S-box"
      ],
      "correct": 3,
      "explanation": "Nếu thiếu tính phi tuyến của S-box, toàn bộ cấu trúc DES chỉ gồm các phép hoán vị và XOR tuyến tính nên rất dễ bị giải ngược bằng đại số tuyến tính.",
      "optionExplanations": [
        "SAI: Đầu ra của hàm f luôn rút gọn về đúng 32 bit nên kích thước khối DES giữ nguyên 64 bit.",
        "SAI: Mở rộng E và S-box phục vụ bảo mật (khuếch tán & phi tuyến), không phải cơ chế kiểm lỗi đường truyền.",
        "SAI: Nếu hàm f tuyến tính thuần túy thì DES sẽ bị phá ngay bằng giải hệ phương trình tuyến tính.",
        "ĐÚNG: E và P tạo hiệu ứng lan truyền bit (Diffusion), còn 8 hộp S-box tạo tính phi tuyến quyết định (Confusion)."
      ]
    },
    {
      "id": "c5_q57",
      "level": "hard",
      "tag": "Chuẩn mã hóa DES",
      "question": "Tính chất bù của DES được phát biểu là E_K(P) = C ⇔ E_{K̄}(P̄) = C̄ (với Ā là phần bù từng bit của A). Hệ quả trực tiếp của tính chất này trong phá mã là gì?",
      "options": [
        "Giảm độ phức tạp tấn công vét cạn khóa đi 2 lần (tương ứng giảm 1 bit từ 2^56 xuống 2^55) khi kẻ tấn công có khả năng chọn bản rõ",
        "Cho phép khôi phục ngay lập tức khóa K 56 bit chỉ từ một bản mã duy nhất",
        "Làm vô hiệu hóa hoàn toàn tác dụng của cả 8 hộp S-box trong mọi vòng lặp",
        "Tăng gấp đôi số khóa hiệu dụng của DES lên 2^57 khóa"
      ],
      "correct": 0,
      "explanation": "Khi biết hai bản mã ứng với bản rõ P và phần bù P̄, mỗi phép thử khóa K trong quá trình vét cạn đồng thời kiểm tra được cả khóa bù K̄.",
      "optionExplanations": [
        "ĐÚNG: Với tấn công chọn bản rõ biết cặp (P, C) và (P̄, C̄), mỗi phép thử khóa K kiểm tra đồng thời cả K̄, giảm nửa số phép thử (2^56 → 2^55).",
        "SAI: Tính chất bù chỉ giảm 1 bit độ phức tạp tìm kiếm, không khôi phục ngay khóa từ một bản mã.",
        "SAI: Các hộp S-box vẫn hoạt động đầy đủ tính phi tuyến; tính chất bù xuất phát từ việc phép XOR triệt tiêu hai dấu bù.",
        "SAI: Tính chất bù làm giảm (chứ không tăng) độ phức tạp vét cạn khóa hiệu dụng."
      ]
    },
    {
      "id": "c5_q58",
      "level": "hard",
      "tag": "Chuẩn mã hóa DES",
      "question": "Sự khác nhau giữa 4 khóa yếu (weak keys) và 6 cặp khóa nửa yếu (semi-weak keys) của thuật toán DES được biểu diễn chính xác bằng hệ thức nào?",
      "options": [
        "Khóa yếu làm bản mã trùng hệt bản rõ E_K(P) = P; khóa nửa yếu làm bản mã toàn bit 0",
        "Khóa yếu thỏa E_K(E_K(P)) = P (tức E_K = D_K); cặp khóa nửa yếu (K1, K2) thỏa E_{K1}(E_{K2}(P)) = P (tức E_{K1} = D_{K2})",
        "Khóa yếu chỉ chạy 8 vòng Feistel; khóa nửa yếu chỉ sử dụng 4 hộp S-box đầu tiên",
        "Khóa yếu không thể giải mã được; khóa nửa yếu chỉ giải mã được một nửa khối 32 bit"
      ],
      "correct": 1,
      "explanation": "Do cấu trúc sinh lịch khóa dịch trái hai nửa 28 bit, một số khóa đặc biệt tạo dãy khóa con đối xứng hoặc đảo chiều nhau, nhưng rất dễ tránh khi chọn khóa ngẫu nhiên.",
      "optionExplanations": [
        "SAI: Khóa yếu không làm bản mã trùng bản rõ sau 1 lần mã hóa, mà khôi phục bản rõ sau 2 lần mã hóa liên tiếp.",
        "ĐÚNG: Tài liệu nêu rõ 4 khóa yếu thỏa E_K(E_K(P)) = P (E_K = D_K) và 6 cặp khóa nửa yếu thỏa E_{K1}(E_{K2}(P)) = P (E_{K1} = D_{K2}).",
        "SAI: Mọi khóa DES kể cả khóa yếu vẫn chạy đủ 16 vòng và đủ 8 hộp S-box.",
        "SAI: Khóa yếu vẫn giải mã hoàn toàn bình thường (thậm chí dùng chính hàm mã hóa để giải mã)."
      ]
    },
    {
      "id": "c5_q59",
      "level": "hard",
      "tag": "Chuẩn mã hóa DES",
      "question": "Trong mô hình Triple-DES (3DES) sử dụng hai khóa 56 bit K1 và K2 theo trình tự Mã hóa K1 → Giải mã K2 → Mã hóa K1, vì sao bước ở giữa lại dùng phép giải mã DES thay vì mã hóa?",
      "options": [
        "Vì thuật toán DES không cho phép thực hiện hai phép mã hóa liên tiếp nhau",
        "Vì bước giải mã ở giữa làm giảm kích thước khối dữ liệu từ 64 bit xuống 32 bit",
        "Để đảm bảo khả năng tương thích ngược với hệ thống DES đơn khi chọn K1 = K2 (khi đó E_{K1}(D_{K1}(E_{K1}(P))) = E_{K1}(P))",
        "Để triệt tiêu hoàn toàn độ trễ tính toán so với mã hóa DES đơn"
      ],
      "correct": 2,
      "explanation": "Cấu trúc E–D–E giữ nguyên độ tăng cường khóa khi K1 ≠ K2, đồng thời suy biến trơn tru về DES tiêu chuẩn nếu cần giao tiếp với thiết bị phần cứng cũ.",
      "optionExplanations": [
        "SAI: Về mặt thuật toán, hoàn toàn có thể mã hóa DES liên tiếp hai hay ba lần.",
        "SAI: Bước giải mã ở giữa vẫn xử lý nguyên khối 64 bit, không làm giảm kích thước khối.",
        "ĐÚNG: Cấu trúc E–D–E đảm bảo tương thích ngược với DES đơn khi đặt K1 = K2 vì E_{K1}(D_{K1}(E_{K1}(P))) = E_{K1}(P).",
        "SAI: 3DES thực hiện 3 lần DES nên tốc độ chậm gấp khoảng 3 lần DES đơn chứ không triệt tiêu độ trễ."
      ]
    },
    {
      "id": "c5_q60",
      "level": "hard",
      "tag": "Thực tiễn",
      "question": "Trong mã dòng XOR (hoặc khi vi phạm quy tắc dùng một lần của One-Time Pad), nếu cùng một dòng khóa Z được dùng để mã hóa hai bản rõ P1 và P2 thành C1 và C2 thì rủi ro mật mã nào xảy ra?",
      "options": [
        "Hai bản mã C1 và C2 sẽ luôn giống hệt nhau bất kể nội dung P1 và P2",
        "Kẻ tấn công không thể thu thêm thông tin vì phép XOR luôn giữ bí mật tuyệt đối",
        "Hệ thống giải mã sẽ bị treo vì dòng khóa Z bị mất tính khả nghịch",
        "Khi XOR hai bản mã C1 ⊕ C2, dòng khóa Z tự triệt tiêu tạo ra P1 ⊕ P2, làm lộ mối quan hệ giữa hai bản rõ"
      ],
      "correct": 3,
      "explanation": "Do tính chất Z ⊕ Z = 0, tái sử dụng keystream loại bỏ hoàn toàn lớp bảo vệ của khóa và cho phép phân tích trực tiếp chồng chập hai bản rõ.",
      "optionExplanations": [
        "SAI: Chỉ khi P1 = P2 thì C1 mới bằng C2; với P1 ≠ P2 thì hai bản mã khác nhau.",
        "SAI: Tái sử dụng dòng khóa là lỗi nghiêm trọng làm sụp đổ hoàn toàn tính bí mật của mã dòng XOR.",
        "SAI: Hệ thống giải mã vẫn chạy bình thường, rủi ro nằm ở việc lộ thông tin cho kẻ nghe lén.",
        "ĐÚNG: Vì C1 ⊕ C2 = (P1 ⊕ Z) ⊕ (P2 ⊕ Z) = P1 ⊕ P2, dòng khóa Z tự triệt tiêu và làm lộ trực tiếp mối liên hệ hai bản rõ."
      ]
    },
    {
      "id": "c5_q61",
      "level": "hard",
      "tag": "Kinh tế - Xã hội",
      "question": "Nguyên nhân cốt lõi thúc đẩy hệ thống tài chính – ngân hàng toàn cầu (thẻ chip EMV, mạng lưới ATM, thanh toán liên ngân hàng) phải chuyển dịch dần từ DES sang 3DES và sau đó là AES là gì?",
      "options": [
        "Không gian khóa 56 bit của DES trở nên quá nhỏ trước tốc độ phát triển phần cứng chuyên dụng, khiến chi phí phá mã giảm thấp hơn giá trị giao dịch tài chính cần bảo vệ",
        "Thuật toán DES bị phát hiện không thể giải mã chính xác trên máy tính 64 bit",
        "DES không hỗ trợ mã hóa dữ liệu số mà chỉ mã hóa được văn bản chữ cái",
        "Chi phí bản quyền phần mềm của DES cao hơn nhiều lần so với AES"
      ],
      "correct": 0,
      "explanation": "Khi năng lực tính toán tăng theo thời gian, ngưỡng an toàn tính toán dịch chuyển, buộc hạ tầng tài chính nâng kích thước khóa và khối (như AES 128/192/256 bit) để bảo toàn an toàn.",
      "optionExplanations": [
        "ĐÚNG: Khóa 56 bit của DES dễ bị vét cạn bằng phần cứng chuyên dụng khiến chi phí phá mã thấp hơn giá trị giao dịch, buộc chuyển sang 3DES và AES.",
        "SAI: DES vẫn giải mã chính xác 100% trên mọi kiến trúc CPU 64 bit.",
        "SAI: DES hoạt động ở mức bit nhị phân nên mã hóa được mọi loại dữ liệu số.",
        "SAI: DES là chuẩn mở công bố rộng rãi, lý do loại bỏ là giới hạn bảo mật 56 bit chứ không phải chi phí bản quyền."
      ]
    },
    {
      "id": "c5_q62",
      "level": "hard",
      "tag": "Thực tiễn",
      "question": "Trong các giao dịch thương mại điện tử qua giao thức HTTPS/TLS, vì sao hệ thống không dùng thuần túy mã hóa bất đối xứng (RSA) cho toàn bộ dữ liệu phiên mà lại kết hợp cả bất đối xứng và đối xứng?",
      "options": [
        "Vì mã hóa đối xứng không đảm bảo được tính bí mật cho dữ liệu văn bản dài",
        "Để tận dụng mã hóa bất đối xứng cho bài toán xác thực và phân phối khóa phiên an toàn, sau đó dùng mã hóa đối xứng tốc độ cao để mã hóa khối lượng dữ liệu lớn",
        "Vì mã hóa bất đối xứng không thể hoạt động qua môi trường mạng Internet công cộng",
        "Để loại bỏ hoàn toàn vai trò của chứng chỉ số X.509 và hàm băm"
      ],
      "correct": 1,
      "explanation": "Kiến trúc mã hóa lai kết hợp ưu thế phân phối khóa công khai của mật mã bất đối xứng với hiệu năng vượt trội của mật mã đối xứng trên luồng dữ liệu lớn.",
      "optionExplanations": [
        "SAI: Mã hóa đối xứng (như AES) đảm bảo tính bí mật rất tốt cho dữ liệu dài ở tốc độ cao.",
        "ĐÚNG: Mã hóa lai (Hybrid) dùng bất đối xứng để xác thực & trao đổi khóa phiên, sau đó dùng đối xứng tốc độ cao để mã hóa dữ liệu lớn.",
        "SAI: Mã hóa bất đối xứng sinh ra chính để giao tiếp an toàn qua kênh công cộng như Internet.",
        "SAI: HTTPS/TLS vẫn bắt buộc sử dụng chứng chỉ số X.509 và hàm băm để xác thực máy chủ và toàn vẹn dữ liệu."
      ]
    },
    {
      "id": "c5_q63",
      "level": "expert",
      "tag": "Kinh tế - Xã hội",
      "question": "Sự phát triển của máy tính lượng tử đặt ra thách thức chiến lược nào đối với hạ tầng mật mã hiện đại trong lĩnh vực tài chính, chính phủ và thương mại điện tử?",
      "options": [
        "Máy tính lượng tử chỉ phá vỡ được mã cổ điển Caesar và Vigenère, không ảnh hưởng đến RSA hay AES",
        "Máy tính lượng tử xóa bỏ hoàn toàn độ an toàn không điều kiện của One-Time Pad sử dụng TRNG",
        "Đe dọa trực tiếp nền tảng toán học của mật mã khóa công khai hiện hành (như RSA, Diffie-Hellman) và làm suy giảm độ dài khóa hiệu dụng của mã đối xứng, buộc chuyển dịch sang mật mã hậu lượng tử và tăng kích thước khóa",
        "Làm cho mọi hàm băm một chiều trở thành phép mã hóa hai chiều có thể giải mã tức thì"
      ],
      "correct": 2,
      "explanation": "Năng lực tính toán lượng tử phá vỡ giả định độ phức tạp của bài toán phân tích thừa số/logarit rời rạc và tăng tốc tìm kiếm khóa đối xứng, thúc đẩy lộ trình mật mã hậu lượng tử (PQC).",
      "optionExplanations": [
        "SAI: Mã cổ điển đã bị máy tính thường phá từ lâu; mối đe dọa của máy tính lượng tử nhắm thẳng vào mật mã hiện đại.",
        "SAI: Độ an toàn không điều kiện của OTP dùng TRNG không dựa vào giả định tính toán nên ngay cả máy tính lượng tử cũng không phá được.",
        "ĐÚNG: Thuật toán lượng tử đe dọa trực tiếp RSA/Diffie-Hellman và giảm một nửa độ dài khóa hiệu dụng mã đối xứng, thúc đẩy mật mã hậu lượng tử (PQC) và khóa lớn hơn.",
        "SAI: Hàm băm một chiều (nhiều-một) không thể trở thành phép mã hóa song ánh hai chiều."
      ]
    },
    {
      "id": "c5_q64",
      "level": "expert",
      "tag": "Kinh tế - Xã hội",
      "question": "Xét bài toán tối ưu chi phí năng lượng, năng lực tính toán và hạ tầng máy chủ trong thanh toán số quy mô lớn hoặc mạng cảm biến IoT, nhận định kinh tế – kỹ thuật nào sau đây là chính xác nhất?",
      "options": [
        "Mã hóa bất đối xứng tiêu tốn năng lượng và chu kỳ CPU ít hơn nhiều lần so với mã hóa đối xứng",
        "Mã hóa đối xứng có tốc độ cao và chi phí năng lượng thấp hơn rất nhiều, nhưng phát sinh chi phí quản lý và phân phối khóa bí mật; do đó cần cân bằng kiến trúc lai tùy quy mô hệ thống",
        "Dùng hàm băm một chiều để thay thế cả mã hóa đối xứng lẫn bất đối xứng giúp tiết kiệm 100% chi phí bảo mật",
        "Tăng số vòng lặp vô hạn luôn giúp giảm chi phí vận hành mà không ảnh hưởng tính sẵn dùng"
      ],
      "correct": 1,
      "explanation": "Chi phí mật mã không chỉ là thuật toán mà là sự đánh đổi giữa năng lượng/độ trễ tính toán (ưu thế của đối xứng) và bài toán mở rộng phân phối khóa (ưu thế của bất đối xứng).",
      "optionExplanations": [
        "SAI: Ngược lại: phép toán lũy thừa số nguyên lớn của mã hóa bất đối xứng tốn CPU và năng lượng hơn mã hóa đối xứng hàng trăm đến hàng nghìn lần.",
        "ĐÚNG: Mã hóa đối xứng nhanh và tiết kiệm năng lượng nhưng tốn chi phí quản lý/phân phối khóa; thực tế cần kiến trúc lai tối ưu theo quy mô.",
        "SAI: Hàm băm một chiều không thể giải mã lại dữ liệu gốc nên không thể thay thế mã hóa bảo mật nội dung.",
        "SAI: Tăng số vòng lặp quá mức gây trễ lớn, tốn tài nguyên và ảnh hưởng trực tiếp đến tính sẵn dùng."
      ]
    },
    {
      "id": "c5_q65",
      "level": "expert",
      "tag": "Kinh tế - Xã hội",
      "question": "Một doanh nghiệp công nghệ tài chính tự thiết kế thuật toán mã hóa đóng kín, không kiểm định công khai và cấp quyền quản trị khóa chung cho nhiều nhân viên vận hành. Cách làm này đồng thời vi phạm những nguyên tắc cốt lõi nào?",
      "options": [
        "Chỉ vi phạm chuẩn kích thước khối 64 bit của DES và không liên quan đến quản trị an toàn",
        "Chỉ ảnh hưởng đến tốc độ xử lý giao dịch chứ không ảnh hưởng độ an toàn bảo mật",
        "Vi phạm tính không thể chối bỏ của hàm băm MD5 và cấu trúc hoán vị PC-2",
        "Vi phạm Luật Kirchoff (dựa vào bí mật thuật toán thay vì bí mật khóa), nguyên tắc Least Privilege và làm trầm trọng rủi ro từ Điểm nối yếu nhất cũng như mối đe dọa nội bộ (Insider)"
      ],
      "correct": 3,
      "explanation": "Che giấu thuật toán ngăn cộng đồng phát hiện lỗi thiết kế, còn chia sẻ quyền quản trị khóa rộng rãi biến yếu tố con người nội bộ thành mắt xích dễ bị khai thác nhất.",
      "optionExplanations": [
        "SAI: Thuật toán không nhất thiết phải dùng khối 64 bit của DES; lỗi ở đây thuộc nguyên lý thiết kế mật mã và quản trị khóa.",
        "SAI: Sai lầm này ảnh hưởng trực tiếp và nghiêm trọng đến độ an toàn bảo mật của hệ thống tài chính.",
        "SAI: Không liên quan trực tiếp đến cấu trúc bảng PC-2 của DES hay tính chống chối bỏ của MD5.",
        "ĐÚNG: Tự đóng kín thuật toán vi phạm Luật Kirchoff, còn chia sẻ khóa quản trị chung vi phạm Least Privilege, tạo Weakest Link và rủi ro Insider."
      ]
    },
    {
      "id": "c5_q66",
      "level": "expert",
      "tag": "Thực tiễn",
      "question": "Nhận định kỹ thuật nào sau đây giải thích đúng bản chất của hai phép hoán vị khởi tạo IP và hoán vị cuối IP^-1 trong chuẩn mã hóa DES?",
      "options": [
        "IP và IP^-1 là hai phép hoán vị cố định, không phụ thuộc khóa nên không trực tiếp tăng cường độ an toàn mật mã chống phá mã mà chủ yếu phục vụ tổ chức nạp/xuất dữ liệu trên phần cứng",
        "IP và IP^-1 là thành phần tạo tính phi tuyến duy nhất giúp DES chống lại tấn công phân tích tuyến tính",
        "IP phụ thuộc vào 8 bit kiểm tra chẵn lẻ của khóa nên thay đổi ngẫu nhiên sau mỗi phiên",
        "Bỏ qua IP và IP^-1 sẽ khiến thuật toán DES không thể giải mã ngược bằng khóa K16..K1"
      ],
      "correct": 0,
      "explanation": "Vì bảng IP và IP^-1 cố định và công khai theo Luật Kirchoff, đối thủ có thể hoàn tác chúng tức thì; giá trị chính của chúng nằm ở tối ưu hóa mạch nạp bit phần cứng.",
      "optionExplanations": [
        "ĐÚNG: IP và IP^-1 cố định, công khai và không phụ thuộc khóa nên không tăng độ khó phá mã mà chủ yếu hỗ trợ nạp/xuất bit trên mạch phần cứng.",
        "SAI: Tính phi tuyến của DES nằm duy nhất ở 8 hộp S-box, không phải ở IP hay IP^-1.",
        "SAI: Bảng hoán vị IP hoàn toàn cố định, không thay đổi theo khóa hay bit chẵn lẻ.",
        "SAI: Bỏ cả IP và IP^-1 đi thì mạng Feistel 16 vòng ở giữa vẫn giải mã ngược hoàn toàn chính xác bằng K16..K1."
      ]
    },
    {
      "id": "c5_q67",
      "level": "expert",
      "tag": "Thực tiễn",
      "question": "Trong lịch khóa DES, hai thanh ghi 28 bit C_i và D_i được dịch trái 1 bit ở các vòng 1, 2, 9, 16 và dịch trái 2 bit ở 12 vòng còn lại. Tổng số vị trí dịch trái sau 16 vòng mang lại ý nghĩa thiết kế gì?",
      "options": [
        "Tổng số bit dịch bằng 16, khiến mỗi khóa con chỉ chứa các bit ở vị trí chẵn của khóa gốc",
        "Tổng số bit dịch bằng 28 (bằng đúng độ dài mỗi nửa C_i, D_i), đưa C_16 = C_0 và D_16 = D_0 để phần cứng dễ dàng dịch phải ngược chiều sinh khóa K16..K1 khi giải mã",
        "Tổng số bit dịch bằng 56, giúp tự động tạo lại 8 bit kiểm tra chẵn lẻ ở vòng cuối",
        "Tổng số bit dịch bằng 48, trùng khớp trực tiếp với kích thước đầu ra của bảng nén PC-2"
      ],
      "correct": 1,
      "explanation": "Tổng độ dịch tròn bằng đúng kích thước thanh ghi 28 bit giúp trạng thái khóa quay về vị trí ban đầu sau 16 vòng, tối ưu hóa việc đảo ngược lịch khóa ngay trên mạch phần cứng.",
      "optionExplanations": [
        "SAI: Tổng độ dịch là 4×1 + 12×2 = 28 bit (không phải 16), và các khóa con lấy bit rải đều qua PC-2.",
        "ĐÚNG: Tổng độ dịch trái bằng 4×1 + 12×2 = 28 bit (đúng độ dài mỗi nửa C_i, D_i), nên C_16 = C_0, D_16 = D_0, cho phép phần cứng dịch phải ngược chiều trực tiếp khi giải mã.",
        "SAI: Tổng độ dịch của mỗi nửa là 28 bit chứ không phải 56, và 8 bit chẵn lẻ không được tạo lại ở lịch khóa.",
        "SAI: 48 bit là kích thước đầu ra của PC-2, không phải tổng số vị trí dịch trái."
      ]
    },
    {
      "id": "c5_q68",
      "level": "expert",
      "tag": "Thực tiễn",
      "question": "Tại sao hệ mã thay thế đơn bảng có không gian khóa 26! ≈ 4 × 10^26 (lớn hơn rất nhiều so với 2^56 ≈ 7.2 × 10^16 của DES), nhưng trên thực tế lại yếu hơn DES hàng bậc độ lớn?",
      "options": [
        "Vì 26! là số lẻ nên không tồn tại phép nghịch đảo modulo trên máy tính nhị phân",
        "Vì không gian khóa của mã thay thế chỉ lớn khi văn bản dài dưới 26 ký tự",
        "Vì độ an toàn không chỉ đo bằng kích thước không gian khóa chống vét cạn mà còn phụ thuộc khả năng che giấu cấu trúc thống kê: mã thay thế bảo toàn tần suất ngôn ngữ, còn DES kết hợp Confusion và Diffusion qua 16 vòng",
        "Vì DES sử dụng hai khóa khác nhau trong khi mã thay thế dùng chung một khóa"
      ],
      "correct": 2,
      "explanation": "Không gian khóa lớn chỉ là điều kiện cần chứ chưa đủ; một hệ mật dễ dàng bị phá bằng phân tích thống kê nếu không xóa được tính dư thừa của bản rõ như các vòng S-box/hoán vị trong DES.",
      "optionExplanations": [
        "SAI: 26! là số chẵn (chứa thừa số 2) và độ an toàn của mã thay thế không phụ thuộc vào tính chẵn lẻ của 26!.",
        "SAI: Không gian khóa 26! không phụ thuộc vào độ dài văn bản (dù văn bản dài hơn giúp phá dễ hơn).",
        "ĐÚNG: Không gian khóa lớn chỉ ngăn vét cạn; mã thay thế giữ nguyên cấu trúc thống kê ngôn ngữ nên dễ bị phá, còn DES xóa cấu trúc thống kê nhờ Confusion và Diffusion qua 16 vòng.",
        "SAI: Cả mã thay thế đơn bảng lẫn DES đều là hệ mật đối xứng dùng chung một khóa."
      ]
    },
    {
      "id": "c5_q69",
      "level": "expert",
      "tag": "Kinh tế - Xã hội",
      "question": "Để một giao dịch hợp đồng thương mại điện tử xuyên biên giới tại Việt Nam đáp ứng đồng thời cả 5 mục tiêu bảo mật (Bí mật, Toàn vẹn, Sẵn dùng, Xác thực, Không thể chối bỏ), kiến trúc phối hợp nào dưới đây là toàn diện nhất?",
      "options": [
        "Chỉ cần mã hóa tệp hợp đồng bằng mật khẩu chia sẻ qua điện thoại và lưu trên một máy chủ đơn lẻ",
        "Chỉ cần băm tài liệu bằng MD5 rồi gửi công khai qua email để mọi bên đối chiếu",
        "Chỉ triển khai tường lửa chu vi mà không cần chứng chỉ số hay chữ ký điện tử",
        "Kết hợp mã hóa truyền tải SSL/TLS (đối xứng + bất đối xứng), chữ ký số gắn chứng chỉ X.509 cùng hàm băm mạnh, và hạ tầng quản trị dự phòng – sao lưu theo chiều sâu"
      ],
      "correct": 3,
      "explanation": "Không một cơ chế mật mã đơn lẻ nào đáp ứng đủ cả 5 mục tiêu; cần kết hợp mã hóa bảo mật kênh, chữ ký số/PKI cho xác thực và chống chối bỏ, cùng quản trị hạ tầng cho tính sẵn dùng.",
      "optionExplanations": [
        "SAI: Chia sẻ mật khẩu qua điện thoại dễ bị nghe lén, còn lưu máy chủ đơn lẻ không đảm bảo tính sẵn dùng và chống chối bỏ.",
        "SAI: Gửi công khai kèm MD5 không có tính bí mật, không xác thực người ký và MD5 không đủ mạnh cho hợp đồng hiện đại.",
        "SAI: Tường lửa chu vi không tạo được chữ ký pháp lý, không chống chối bỏ và không mã hóa nội dung hợp đồng đầu cuối.",
        "ĐÚNG: Phối hợp SSL/TLS (bí mật truyền tải), chữ ký số X.509 + hàm băm mạnh (toàn vẹn, xác thực, chống chối bỏ) và dự phòng/sao lưu (sẵn dùng) đáp ứng đủ cả 5 mục tiêu."
      ]
    },
    {
      "id": "c5_q70",
      "level": "expert",
      "tag": "Kinh tế - Xã hội",
      "question": "Phân tích nghịch lý giữa lý thuyết và triển khai kinh tế – xã hội của One-Time Pad (OTP): vì sao hệ mật duy nhất đạt an toàn không điều kiện lại không thể thay thế các hệ mật tính toán (như AES/TLS) trong chuyển đổi số hiện đại?",
      "options": [
        "Vì bài toán sinh khóa bằng TRNG, lưu trữ an toàn và phân phối khóa dài bằng đúng tổng dung lượng dữ liệu (hàng terabyte/petabyte) trên kênh bí mật riêng tạo chi phí vận hành và rủi ro hậu cần bất khả thi",
        "Vì thuật toán OTP quá phức tạp về mặt toán học khiến các CPU hiện đại không thể thực hiện phép XOR",
        "Vì OTP chỉ bảo vệ được văn bản tiếng Anh và không tương thích với dữ liệu nhị phân",
        "Vì pháp luật quốc tế cấm sử dụng phép toán XOR trong các hệ thống thương mại điện tử"
      ],
      "correct": 0,
      "explanation": "Dù OTP bất khả xâm phạm về lý thuyết thông tin, yêu cầu khóa ngẫu nhiên thực dùng một lần dài bằng bản rõ chuyển gánh nặng bảo mật sang bài toán phân phối khóa không thể mở rộng ở quy mô xã hội số.",
      "optionExplanations": [
        "ĐÚNG: Nhu cầu tạo khóa ngẫu nhiên thực (TRNG), lưu trữ và vận chuyển khóa dài bằng toàn bộ dữ liệu (hàng TB/PB) qua kênh bí mật riêng là bất khả thi về chi phí và hậu cần.",
        "SAI: Phép XOR của OTP cực kỳ đơn giản và nhanh nhất trên mọi CPU hiện đại.",
        "SAI: OTP hoạt động trực tiếp trên mức bit nhị phân nên mã hóa được mọi định dạng dữ liệu số.",
        "SAI: Không có luật quốc tế nào cấm phép toán XOR; hạn chế của OTP hoàn toàn đến từ bài toán quản lý và phân phối khóa."
      ]
    }
  ]
});
