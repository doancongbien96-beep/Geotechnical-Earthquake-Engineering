const lessons = [
{
  "id": 1,
  "vi": "Động đất bắt đầu từ đâu?",
  "en": "Earthquake Fundamentals",
  "intro": "Vì sao hai vị trí cùng cách một trận động đất 30 km lại có thể rung rất khác nhau?",
  "concepts": [
    [
      "Nguồn phát và bật hồi đàn hồi",
      "Hai phía của đứt gãy vẫn chuyển động kiến tạo trong khi một đoạn tiếp xúc bị khóa. Đá lân cận biến dạng đàn hồi, tích lũy năng lượng. Khi trượt bắt đầu và lan truyền, một phần năng lượng đi vào sóng địa chấn, phần còn lại phục vụ phá hủy và sinh nhiệt. Điểm bắt đầu phá vỡ là chấn tiêu (hypocenter). Hình chiếu thẳng đứng của nó lên mặt đất là chấn tâm (epicenter)."
    ],
    [
      "Đường truyền và nền tại chỗ",
      "Nguồn hữu hạn có hướng lan truyền và phân bố trượt. Sóng mất biên độ do lan tỏa hình học và tiêu tán nội tại. Tại vị trí nhận, địa tầng, độ cứng và hình dạng địa hình lại thay đổi biên độ và pha. Có thể hình dung phổ tại trạm là tích của phổ nguồn, hàm truyền đường đi và hàm truyền nền khi hệ tuyến tính."
    ],
    [
      "Từ hiểm họa đến rủi ro",
      "Hiểm họa (hazard) mô tả khả năng xuất hiện một mức rung. Rủi ro (risk) còn phụ thuộc đối tượng phơi lộ, tính dễ tổn thương và hậu quả. Một sườn dốc trống và một sườn có đường vận tải đông xe có thể chịu cùng gia tốc nhưng có hậu quả khác nhau."
    ]
  ],
  "math": [
    [
      "Khoảng cách chấn tiêu",
      "R_hyp = √(R_epi² + h²)",
      "Mô hình nguồn điểm và địa hình phẳng. R_epi là khoảng cách ngang đến chấn tâm, h là độ sâu, dùng cùng đơn vị."
    ],
    [
      "Thời gian truyền",
      "t = R / V",
      "Vận tốc V không đổi dọc đường truyền thẳng. Với môi trường phân lớp cần tích phân ds/V theo tia."
    ]
  ],
  "ex": [
    "Từ bản đồ đến thời điểm sóng tới",
    "Giả sử R_epi = 24 km và độ sâu h = 7 km.",
    "Theo tam giác vuông, R_hyp = √(24² + 7²) = 25 km.",
    "Với Vp = 5 km/s, trạm nhận sóng P sau 25/5 = 5 s kể từ lúc phát.",
    "Hai trạm cùng khoảng cách vẫn có thể khác biên độ do điều kiện nền và hướng phát xạ."
  ],
  "pit": "So sánh một trạm trên đá ở chân bờ với trạm ở đỉnh tầng. Ghi rõ cao độ, hướng trục đo và điều kiện móng trước khi suy luận khuếch đại.",
  "tsf": "Tách chuyển động đá gốc đầu vào, chuyển động tại nền đập và chuyển động đỉnh đập. Mỗi bản ghi trả lời một câu hỏi khác nhau.",
  "warn": "Với đứt gãy dài, khoảng cách tới mặt vỡ gần nhất có thể nhỏ hơn nhiều so với khoảng cách chấn tiêu.",
  "q": [
    "Mốc nào là hình chiếu chấn tiêu lên mặt đất?",
    "Đỉnh bờ mỏ",
    "Chấn tâm",
    "Điểm trượt lớn nhất",
    "1",
    "Chấn tâm là hình chiếu thẳng đứng. Điểm trượt lớn nhất có thể nằm xa nơi bắt đầu vỡ."
  ]
},
{
  "id": 2,
  "vi": "Kiến tạo mảng và trường ứng suất",
  "en": "Plate Tectonics & Anderson’s Theory",
  "intro": "Hướng nào của ứng suất chính giúp phân biệt đứt gãy thuận, nghịch và trượt bằng?",
  "concepts": [
    [
      "Biên mảng và nội mảng",
      "Ở biên tách giãn, hai mảng rời nhau. Ở biên hội tụ, nén ép có thể tạo hút chìm hoặc va chạm. Biên biến dạng trượt bằng chủ yếu có chuyển động ngang. Các cấu trúc yếu trong nội mảng cũng có thể tái hoạt động dưới trường ứng suất hiện tại."
    ],
    [
      "Lập luận Anderson",
      "Quy ước ứng suất nén dương và σ₁ ≥ σ₂ ≥ σ₃. Mặt đất ngang tự do gần như không có ứng suất tiếp, nên phương thẳng đứng là một phương chính tại biên. Giả thiết Anderson kéo dài cấu hình này xuống sâu. Khi σᵥ là σ₁, chế độ thuận chiếm ưu thế. Khi σᵥ là σ₂, chế độ trượt bằng thuận lợi. Khi σᵥ là σ₃, chế độ nghịch thuận lợi."
    ],
    [
      "Từ ứng suất đến hướng phá hoại",
      "Tiếp điểm giữa vòng tròn Mohr và bao Coulomb cho góc giữa pháp tuyến mặt trượt mới và σ₁ bằng 45° + φ/2. Góc giữa chính mặt trượt và σ₁ là góc phụ. Khe nứt có sẵn có thể trượt theo hướng khác."
    ]
  ],
  "math": [
    [
      "Ứng suất thẳng đứng",
      "σᵥ ≈ Σ γᵢ hᵢ",
      "Tích phân trọng lượng cột địa tầng. γ tính bằng kN/m³, h tính bằng m cho σᵥ tính bằng kPa."
    ],
    [
      "Góc mặt phá hoại mới",
      "θ = 45° − φ/2",
      "θ đo từ phương σ₁ tới mặt trượt trong mặt phẳng σ₁–σ₃, theo mô hình Mohr–Coulomb."
    ]
  ],
  "ex": [
    "Nhận dạng chế độ ứng suất",
    "Xét lớp đá dày 400 m với γ = 25 kN/m³, σH = 8 MPa và σh = 6 MPa.",
    "σᵥ = 25 × 400 = 10.000 kPa = 10 MPa, lớn nhất trong ba giá trị.",
    "Chế độ thuận được dự báo. Với φ = 30°, θ = 30° so với phương đứng, tương ứng góc dốc khoảng 60° so với mặt ngang."
  ],
  "pit": "Sau đào, dỡ tải và mặt bờ nghiêng có thể xoay phương ứng suất chính. Đối chiếu với bản đồ khe nứt và phương dịch chuyển thực tế.",
  "tsf": "Trong đánh giá nền đập, tách bằng chứng đứt gãy kiến tạo đang hoạt động với biến dạng cục bộ do đắp tải hoặc lún.",
  "warn": "Mô hình Anderson giả thiết một trường ứng suất lý tưởng. Hướng dốc lớp địa chất riêng lẻ chưa cho biết chế độ kiến tạo.",
  "q": [
    "Nếu σH > σᵥ > σh, Anderson gợi ý cơ chế nào?",
    "Thuận",
    "Nghịch",
    "Trượt bằng",
    "2",
    "Phương đứng là phương ứng suất chính trung gian. Hai ứng suất cực trị nằm ngang."
  ]
},
{
  "id": 3,
  "vi": "Cơ học đứt gãy và điều kiện trượt",
  "en": "Fault Mechanics",
  "intro": "Vì sao áp lực nước có thể kích hoạt trượt dù tổng tải nén giữ nguyên?",
  "concepts": [
    [
      "Đọc hình học đứt gãy",
      "Strike là phương đường nằm ngang trên mặt đứt gãy. Dip là góc dốc lớn nhất của mặt so với phương ngang. Rake chỉ hướng trượt trong mặt, đo từ đường phương theo quy ước đã chọn. Cần nhất quán quy tắc bàn tay phải khi chuyển từ bản đồ sang mô hình."
    ],
    [
      "Phân giải lực trên mặt",
      "Với pháp tuyến đơn vị n, vectơ ứng suất mặt là t = σn. Chiếu t lên n cho ứng suất pháp tổng σₙ. Phần còn lại là vectơ ứng suất tiếp. Nước tác dụng theo pháp tuyến, làm giảm lực ép hữu hiệu giữa hai thành khe và do đó giảm sức kháng ma sát."
    ],
    [
      "Từ trượt cục bộ đến động đất",
      "Khi sức kháng giảm theo trượt nhanh hơn khả năng hệ xung quanh nhả tải, trượt có thể trở nên bất ổn. Điều kiện Coulomb chỉ mô tả khả năng bắt đầu trượt tại điểm xét. Muốn đánh giá quá trình lan truyền cần thêm quy luật ma sát và độ cứng hệ."
    ]
  ],
  "math": [
    [
      "Ứng suất hữu hiệu",
      "σ′ₙ = σₙ − u",
      "u là áp lực nước trên khe thông nước. Dùng cùng hệ quy chiếu áp lực và cùng đơn vị với σₙ."
    ],
    [
      "Sức kháng Coulomb",
      "τ_f = c′ + σ′ₙ tan φ′",
      "c′ là lực dính quy đổi theo ứng suất, tan φ′ là hệ số ma sát. Xét mặt còn tiếp xúc chịu nén."
    ],
    [
      "Biên thay đổi xu hướng trượt",
      "ΔCFS = Δτ − μ(Δσₙ − Δu)",
      "Nén dương, Δτ dương theo chiều trượt đang xét và μ không đổi. Giá trị dương thuận lợi cho trượt hơn trước."
    ]
  ],
  "ex": [
    "Giảm ứng suất kẹp do nước",
    "Cho σₙ = 250 kPa, c′ = 10 kPa, φ′ = 30° và τ = 95 kPa.",
    "Khi u = 60 kPa, τ_f = 10 + 190 tan 30° ≈ 119,7 kPa.",
    "Khi u = 120 kPa, τ_f ≈ 85,1 kPa. Biên sức kháng τ_f − τ chuyển từ +24,7 sang −9,9 kPa.",
    "Giải τ_f = τ thu được u tới hạn khoảng 102,8 kPa trong mô hình đã chọn."
  ],
  "pit": "Đối chiếu áp lực đo bằng piezometer với mức nước trong khe dẫn nước, độ liên tục và đầu ra mặt bờ. Kiểm tra ứng suất tác dụng trên đúng mặt có thể trượt.",
  "tsf": "Tại tiếp giáp đất đắp và nền đá, cần xét độ nhám, vật liệu lấp nhét và đường thoát nước. Lựa chọn sức kháng theo trạng thái dịch chuyển.",
  "warn": "Khi σ′ₙ về 0 hoặc âm, phải kiểm tra khả năng mở khe trước khi kéo dài đường ma sát tuyến tính.",
  "q": [
    "Nếu u tăng 40 kPa và μ = 0,6, sức kháng đổi bao nhiêu khi các yếu tố khác giữ nguyên?",
    "Giảm 24 kPa",
    "Tăng 24 kPa",
    "Giảm 40 kPa",
    "0",
    "Đạo hàm của τ_f theo u là −μ. Tích −0,6 × 40 bằng −24 kPa."
  ]
},
{
  "id": 4,
  "vi": "Các loại sóng địa chấn",
  "en": "Seismic Wave Propagation",
  "intro": "Tín hiệu đến sớm nhất trên địa chấn đồ mang thông tin gì về khoảng cách tới nguồn?",
  "concepts": [
    [
      "Phân cực và môi trường",
      "Sóng P nén giãn theo hướng truyền. Sóng S gây chuyển động vuông góc tia, gồm SH và SV theo mặt phẳng tới. Chất lỏng lý tưởng có mô đun cắt bằng 0 nên không truyền sóng S trong khối. Sóng Rayleigh có quỹ đạo elip trong mặt phẳng đứng. Sóng Love là chuyển động ngang bị dẫn trong cấu trúc phân lớp thích hợp."
    ],
    [
      "Bước sóng và khúc xạ",
      "Trong một chu kỳ T, một đỉnh sóng đi được VT. Tại ranh giới phẳng, pha dọc biên phải khớp nên độ chậm ngang sin i/V được bảo toàn. Góc i đo từ pháp tuyến. Khi đi vào lớp chậm hơn, tia truyền cùng loại lệch về phía pháp tuyến."
    ],
    [
      "Ước lượng khoảng cách",
      "Trừ hai thời điểm đến để loại bỏ thời điểm phát chưa biết. Trong môi trường đồng nhất, S đến sau P một khoảng bằng quãng đường nhân chênh lệch nghịch đảo vận tốc. Một trạm chỉ cho một khoảng cách ước lượng."
    ]
  ],
  "math": [
    [
      "Bước sóng",
      "λ = V / f = VT",
      "V tính bằng m/s và f tính bằng Hz, λ tính bằng m. Tần số cao tạo bước sóng ngắn."
    ],
    [
      "Định luật Snell",
      "sin i₁ / V₁ = sin i₂ / V₂",
      "Tia tới và tia truyền qua hai môi trường. Với chuyển đổi mode dùng vận tốc của từng mode."
    ],
    [
      "Khoảng cách từ S–P",
      "R = (t_S − t_P) / (1/V_S − 1/V_P)",
      "Giả thiết hai tia cùng chiều dài, V_P > V_S và vận tốc đại diện đã biết."
    ]
  ],
  "ex": [
    "Đọc chênh lệch thời gian đến",
    "Một trạm ghi P lúc 3,2 s và S lúc 6,2 s. Giả sử Vp = 6 km/s, Vs = 3,5 km/s.",
    "Δt = 3 s. Độ chậm chênh lệch 1/3,5 − 1/6 ≈ 0,11905 s/km.",
    "R ≈ 25,2 km. Khi sóng S 5 Hz đi vào đất Vs = 250 m/s, bước sóng tại đó là 50 m."
  ],
  "pit": "So sánh bước sóng với chiều cao bờ và khoảng cách khe nứt để nhận diện tán xạ. Chọn hướng ghi vuông góc và song song bờ.",
  "tsf": "Sóng SH thẳng đứng là giả thiết khởi đầu của cột đất 1D. Vai đập và lòng thung lũng có thể tạo sóng mặt và sóng tới xiên.",
  "warn": "Vận tốc lan truyền Vs của môi trường và vận tốc dao động hạt v(t) là hai đại lượng khác nhau, dù cùng đơn vị m/s.",
  "q": [
    "Khi tần số tăng gấp đôi trong môi trường không tán sắc, λ thay đổi thế nào?",
    "Tăng gấp đôi",
    "Giảm một nửa",
    "Giữ nguyên",
    "1",
    "Vận tốc giữ nguyên nên λ = V/f giảm theo tỷ lệ nghịch."
  ]
},
{
  "id": 5,
  "vi": "Độ lớn, cường độ và năng lượng",
  "en": "Magnitude, Intensity & Energy",
  "intro": "Một trận động đất có một giá trị Mw nhưng vì sao bản đồ cường độ lại có nhiều vùng?",
  "concepts": [
    [
      "Mô men địa chấn",
      "Độ cứng cắt μ nhân độ trượt trung bình D cho quy mô tác động trên một dải đứt gãy. Tích phân μD trên diện tích vỡ cho mô men vô hướng M₀. Thang độ lớn mô men Mw nén dải giá trị rất rộng này theo logarit. ML, mb và Ms dùng các dải sóng khác, có thể bão hòa ở sự kiện lớn."
    ],
    [
      "Cường độ tại địa điểm",
      "Modified Mercalli Intensity (MMI) dùng các cấp I–XII mô tả cảm nhận và tác động quan sát. Khoảng cách, nền và khả năng chịu lực của công trình ảnh hưởng cấp quan sát. PGA và phổ gia tốc là các đại lượng đo hoặc tính từ bản ghi."
    ],
    [
      "Năng lượng bức xạ",
      "Mô men có đơn vị N·m nhưng biểu diễn độ lớn nguồn. Năng lượng sóng bức xạ phụ thuộc cả quá trình phá vỡ. Quan hệ logarit theo Mw chỉ đưa ra quy mô gần đúng, có độ phân tán."
    ]
  ],
  "math": [
    [
      "Mô men địa chấn",
      "M₀ = μ A D",
      "μ tính bằng Pa, diện tích vỡ A bằng m², độ trượt trung bình D bằng m. Kết quả tính bằng N·m."
    ],
    [
      "Độ lớn mô men",
      "M_w = (2/3)(log₁₀ M₀ − 9,1)",
      "Hằng số 9,1 dùng khi nhập trị số M₀ bằng N·m. Mw không có đơn vị."
    ],
    [
      "Năng lượng bức xạ xấp xỉ",
      "log₁₀ E ≈ 1,5 M_w + 4,8",
      "E tính bằng joule. Tăng một đơn vị độ lớn cho tỷ số 10^{1,5} ≈ 31,6."
    ]
  ],
  "ex": [
    "Từ diện tích đứt gãy đến Mw",
    "Đoạn vỡ 20 km × 10 km có độ trượt trung bình 0,5 m. Lấy μ = 30 GPa.",
    "A = 2 × 10⁸ m². M₀ = 30 × 10⁹ × 2 × 10⁸ × 0,5 = 3 × 10¹⁸ N·m.",
    "Mw ≈ 6,25. Dùng Mw chưa làm tròn thu E ≈ 1,50 × 10¹⁴ J.",
    "Một sự kiện Mw 7,25 có năng lượng ước tính lớn hơn khoảng 31,6 lần. Tỷ số PGA tại một bờ mỏ còn phụ thuộc đường truyền."
  ],
  "pit": "Khi đối chiếu nổ mìn và động đất, xem thêm thời lượng, phổ và cơ chế nguồn. Cùng một đỉnh vận tốc có thể tạo đáp ứng khác nhau.",
  "tsf": "Khi chọn bộ gia tốc cho phân tích chu kỳ, xem cả Mw và khoảng cách đóng góp vào hiểm họa để giữ đặc trưng thời lượng phù hợp.",
  "warn": "Không chuyển trực tiếp Mw thành một giá trị PGA duy nhất nếu thiếu thông tin đường truyền và nền.",
  "q": [
    "Đại lượng nào có thể khác nhau giữa hai thị trấn sau cùng một sự kiện?",
    "Diện tích vỡ toàn nguồn",
    "Mô men toàn nguồn",
    "Cấp MMI",
    "2",
    "MMI gắn với tác động tại từng địa điểm. M₀ và diện tích vỡ mô tả nguồn chung."
  ]
},
{
  "id": 6,
  "vi": "Gia tốc, vận tốc và chuyển vị đỉnh",
  "en": "Peak Ground Acceleration, Velocity & Displacement",
  "intro": "Vì sao một xung có PGA lớn vẫn có thể tạo ra chuyển vị nhỏ?",
  "concepts": [
    [
      "Từ chuyển vị đến gia tốc",
      "Vận tốc là tốc độ thay đổi chuyển vị. Gia tốc là tốc độ thay đổi vận tốc. Với u(t) = U sin ωt, lấy đạo hàm hai lần thu được v(t) = ωU cos ωt và a(t) = −ω²U sin ωt. Vì thế khi giữ PGA cố định, giảm tần số một nửa làm biên độ chuyển vị tăng bốn lần đối với sóng điều hòa."
    ],
    [
      "Đọc ba đỉnh",
      "Lấy trị tuyệt đối trước khi tìm cực đại trên từng thành phần. PGA thường báo bằng g, PGV bằng cm/s và PGD bằng cm hoặc m. Ba đỉnh của một bản ghi thực thường không đồng thời. Khi so sánh với mô hình dự báo, kiểm tra cách tổng hợp hai phương ngang."
    ],
    [
      "Tích phân bản ghi",
      "Từ gia tốc, cộng diện tích có dấu theo thời gian để tìm v, rồi tích phân v để tìm u. Đặt điều kiện đầu dựa trên phần trước sự kiện. Một sai lệch hằng trong gia tốc làm vận tốc trôi tuyến tính và chuyển vị trôi bậc hai."
    ]
  ],
  "math": [
    [
      "Ba trị số đỉnh",
      "PGA = max ∣a∣  ·  PGV = max ∣v∣  ·  PGD = max ∣u∣",
      "a(t), v(t), u(t) là các lịch sử đã xử lý trên cùng trục. 1 g ≈ 9,81 m/s²."
    ],
    [
      "Đỉnh của một sóng điều hòa",
      "PGV = PGA / ω  ·  PGD = PGA / ω²",
      "ω = 2πf tính bằng rad/s. Dùng gia tốc theo m/s² và nghiệm điều hòa không có thành phần trôi."
    ]
  ],
  "ex": [
    "Cùng PGA, khác chuyển vị",
    "Xét gia tốc điều hòa 0,20 g tương đương 1,962 m/s².",
    "Với f = 2 Hz, ω = 12,57 rad/s. PGV ≈ 0,156 m/s và PGD ≈ 12,4 mm.",
    "Với f = 5 Hz, PGV ≈ 0,0625 m/s và PGD ≈ 1,99 mm.",
    "Tỷ số PGD là (5/2)² = 6,25 dù hai PGA bằng nhau."
  ],
  "pit": "Đổi trục ngang về phương trượt quan tâm, sau đó so sánh biên độ và độ dài xung. Phân biệt PGV động đất với quy ước PPV của hệ đo nổ mìn.",
  "tsf": "Đọc thời sử vận tốc trước khi quy đổi thành ứng suất cho biên hấp thụ. Theo dõi PGD để phát hiện trôi đường nền.",
  "warn": "PGD của nền và chuyển vị dư tương đối của khối trượt là hai kết quả khác nhau.",
  "q": [
    "Với một sóng sin cùng PGA, f giảm từ 4 xuống 2 Hz làm PGD thay đổi thế nào?",
    "Tăng 2 lần",
    "Giảm một nửa",
    "Tăng 4 lần",
    "2",
    "Biên độ chuyển vị tỷ lệ nghịch với bình phương tần số khi giữ gia tốc đỉnh."
  ]
},
{
  "id": 7,
  "vi": "Thành phần tần số của bản ghi",
  "en": "Frequency Content & FFT",
  "intro": "Khi nào năng lượng của chuyển động nền có thể tập trung gần chu kỳ riêng của nền hoặc công trình?",
  "concepts": [
    [
      "Từ thời gian sang tần số",
      "Một bản ghi có thể được biểu diễn thành các dao động điều hòa với biên độ và pha khác nhau. Phổ biên độ Fourier (FAS) cho biết thành phần mạnh ở đâu. Pha cho biết các thành phần kết hợp thế nào theo thời gian. Chỉ giữ biên độ sẽ mất thông tin về vị trí xung."
    ],
    [
      "Đọc trục tần số",
      "Khoảng lấy mẫu quyết định tần số Nyquist. Tổng thời gian quan sát chi phối khả năng tách hai tần số gần nhau. Để so sánh phổ, cần cùng quy ước chuẩn hóa, độ làm trơn và cửa sổ phân tích. Bài 19 trình bày DFT và PSD."
    ],
    [
      "Tương tác với lớp đất",
      "Trong lớp tương đối mềm trên đá cứng, đáy gần nút chuyển vị còn mặt tự do gần bụng. Khoảng nút đến bụng bằng một phần tư bước sóng. Thay λ = 4H vào V = fλ cho tần số cơ bản xấp xỉ. Cản và phân lớp làm đỉnh thực thay đổi."
    ]
  ],
  "math": [
    [
      "Tần số và chu kỳ",
      "T = 1/f  ·  ω = 2πf",
      "f là số chu kỳ mỗi giây, T tính bằng s. Đọc nhãn trục trước khi so sánh các đỉnh."
    ],
    [
      "Lưới tần số FFT",
      "Δf = 1/(N Δt)  ·  f_Ny = 1/(2Δt)",
      "N là số mẫu cách đều. Độ dài cửa sổ DFT là NΔt, thời gian từ mẫu đầu tới mẫu cuối là (N−1)Δt."
    ],
    [
      "Tần số một phần tư bước sóng",
      "f₀ ≈ V_S/(4H)",
      "Một lớp ngang đồng nhất dày H, tương phản trở kháng đáng kể, sóng SH truyền thẳng đứng."
    ]
  ],
  "ex": [
    "Đọc phổ và nhận diện dải quan tâm",
    "Cho 4.000 mẫu, Δt = 0,01 s và đỉnh FAS tại 1,25 Hz.",
    "Tần số lấy mẫu bằng 100 Hz, Nyquist bằng 50 Hz và Δf = 0,025 Hz. Đỉnh thuộc ô thứ k = 50 tính từ k = 0.",
    "Lớp H = 40 m, Vs = 200 m/s có f₀ ≈ 1,25 Hz hay T₀ = 0,8 s. Cần tính hàm truyền và phổ đáp ứng để định lượng."
  ],
  "pit": "So phổ ở chân và đỉnh bờ theo từng hướng. Một đỉnh chỉ có ở một trạm cũng có thể do gá cảm biến hoặc nhiễu thiết bị.",
  "tsf": "So sánh dải tần trội với chu kỳ của lớp đuôi quặng và thân đập. Xét khả năng chu kỳ kéo dài khi mô đun giảm.",
  "warn": "Đỉnh FAS của bản ghi đầu vào chưa xác định được đỉnh của phổ đáp ứng 5% cản.",
  "q": [
    "Giữ Δt và tăng gấp đôi số mẫu thực quan sát thì Δf ra sao?",
    "Giảm một nửa",
    "Tăng gấp đôi",
    "Không đổi",
    "0",
    "Khoảng cách ô phổ bằng nghịch đảo độ dài cửa sổ thực."
  ]
},
{
  "id": 8,
  "vi": "Thời lượng rung và số chu kỳ",
  "en": "Earthquake Duration & Number of Loading Cycles",
  "intro": "Hai bản ghi cùng PGA có thể gây số chu kỳ tải hữu hiệu rất khác nhau như thế nào?",
  "concepts": [
    [
      "Ba cách đo thời lượng",
      "Bracketed duration là khoảng từ lần đầu đến lần cuối vượt ngưỡng trị tuyệt đối gia tốc, kể cả khoảng yên ở giữa. Uniform duration cộng thời gian thực sự vượt ngưỡng. Significant duration dùng các phân vị của cường độ Arias tích lũy nên tránh phụ thuộc một ngưỡng gia tốc tuyệt đối."
    ],
    [
      "Tìm các phân vị",
      "Bình phương gia tốc từng mẫu, tích phân lũy kế bằng hình thang rồi chia tổng cuối bản ghi. Tìm lần đầu đường chuẩn hóa chạm 5%, 75% và 95%, nội suy giữa hai mẫu. Hệ số π/(2g) triệt tiêu trong tỷ số. Nếu tổng bằng 0, thời lượng theo phân vị không xác định."
    ],
    [
      "Chu kỳ tương đương",
      "Rút lịch sử ứng suất cắt tại lớp quan tâm, đếm biên độ theo quy tắc đã chọn, có thể dùng rainflow. Nếu tổn thương tỷ lệ lũy thừa bậc m của biên độ, đặt tổn thương toàn lịch sử bằng N_eq lần tổn thương tại biên độ tham chiếu. Giá trị m cần hiệu chuẩn theo vật liệu và tiêu chí."
    ]
  ],
  "math": [
    [
      "Arias chuẩn hóa",
      "F(t) = ∫₀ᵗ a² dt / ∫₀ᴰ a² dt",
      "D là thời gian toàn bản ghi. F tăng từ 0 đến 1, không mang đơn vị."
    ],
    [
      "Thời lượng đáng kể",
      "D5–75 = t₇₅ − t₅  ·  D5–95 = t₉₅ − t₅",
      "Đơn vị giây. Chỉ số sau t là phần trăm tích lũy, không phải số giây."
    ],
    [
      "Chu kỳ cùng mức tổn thương",
      "N_eq = Σ nᵢ (τᵢ/τ_ref)^{m}",
      "nᵢ là số chu kỳ ở biên độ τᵢ. Dùng cùng đại lượng ứng suất hoặc tỷ số ứng suất ở tử và mẫu."
    ]
  ],
  "ex": [
    "Một bản ghi có hai cụm rung",
    "Giả sử vượt 0,05 g ở 2–5 s và 9–11 s. Bracketed = 11 − 2 = 9 s. Uniform = 3 + 2 = 5 s.",
    "Từ đường Arias, t₅ = 2,4 s, t₇₅ = 8,6 s và t₉₅ = 10,8 s. D5–75 = 6,2 s và D5–95 = 8,4 s.",
    "Lịch sử ứng suất có 4 chu kỳ 40 kPa và 8 chu kỳ 20 kPa. Với τ_ref = 40 kPa và m = 2, N_eq = 4 + 8 × 0,5² = 6 chu kỳ."
  ],
  "pit": "Đối với khe đá có xu hướng tích lũy trượt, kiểm tra các cụm xung mạnh và thời gian nghỉ giữa chúng.",
  "tsf": "Khi xây dựng thí nghiệm cyclic DSS, ghép cặp N_eq với biên độ CSR tham chiếu. Ghi rõ cách quy đổi trước khi so với đường sức kháng.",
  "warn": "Không suy số chu kỳ gây hư hại chỉ bằng cách nhân tần số trội với D5–95. Hai đại lượng đó bỏ qua phân bố biên độ.",
  "q": [
    "Khi có khoảng nghỉ dài giữa hai lần vượt ngưỡng, thời lượng nào tính cả khoảng nghỉ theo định nghĩa?",
    "Uniform",
    "Bracketed",
    "Chỉ phần thời gian có a dương",
    "1",
    "Bracketed tính trọn khoảng từ lần vượt đầu đến lần vượt cuối."
  ]
},
{
  "id": 9,
  "vi": "Cường độ Arias và CAV",
  "en": "Arias Intensity & Cumulative Absolute Velocity",
  "intro": "Nếu nhân toàn bộ gia tốc với 2, chỉ số nào tăng gấp 4 và chỉ số nào tăng gấp 2?",
  "concepts": [
    [
      "Hai cách cộng tác động",
      "Gia tốc có dấu dương và âm nên tích phân trực tiếp có thể gần 0. CAV cộng trị tuyệt đối. Cường độ Arias bình phương gia tốc để nhấn mạnh xung lớn, với hệ số chuẩn hóa π/(2g) từ cách mô tả theo tập hợp dao động tử. Cả hai có thứ nguyên vận tốc trong hệ SI nhưng đo đặc trưng tích lũy."
    ],
    [
      "CAV chuẩn hóa và SED",
      "Theo quy ước EPRI, chia từng thành phần thành các cửa sổ một giây và chỉ cộng toàn bộ tích phân trị tuyệt đối của cửa sổ có đỉnh đạt ngưỡng khoảng 0,025 g. Ghi rõ cách xử lý dấu bằng và cửa sổ cuối. SED tích phân bình phương vận tốc, do đó nhạy với xử lý dải tần thấp."
    ],
    [
      "Từ chỉ số đến cơ chế",
      "Diện tích vòng ứng suất–biến dạng là công tiêu tán trên đơn vị thể tích. Đánh giá hóa lỏng theo năng lượng cần so nhu cầu trong lớp đất với sức kháng hiệu chuẩn bằng thí nghiệm, cùng chuẩn hóa ứng suất. IA có thể xuất hiện trong hồi quy chuyển vị Newmark, nhưng tích phân trượt còn cần gia tốc theo phương trượt, ngưỡng chảy và điều kiện dừng."
    ]
  ],
  "math": [
    [
      "Cường độ Arias",
      "I_A(t) = π/(2g) ∫₀ᵗ a²(τ) dτ",
      "a theo m/s², g = 9,81 m/s², IA theo m/s. Khi dữ liệu biểu diễn theo g, đổi sang SI trước khi bình phương."
    ],
    [
      "Vận tốc tuyệt đối tích lũy",
      "CAV = ∫₀ᴰ ∣a(t)∣ dt",
      "Kết quả có thể ghi bằng m/s hoặc g·s. CAV chuẩn hóa có thêm điều kiện chọn cửa sổ thời gian."
    ],
    [
      "Mật độ năng lượng riêng của bản ghi",
      "SED = ∫₀ᴰ v²(t) dt",
      "Theo định nghĩa xử lý chuyển động nền, đơn vị m²/s. Cần kiểm tra đường nền của v(t)."
    ],
    [
      "Năng lượng trễ",
      "W_D = ∣∮ τ dγ∣",
      "Diện tích một vòng, đơn vị J/m³ nếu τ tính bằng Pa và γ là tỷ số. Có thể cộng nhiều vòng."
    ]
  ],
  "ex": [
    "Bốn xung gia tốc dạng bậc",
    "Bốn đoạn dài 0,5 s có gia tốc +0,10 g, −0,10 g, +0,02 g, −0,02 g. Xem gia tốc không đổi trên từng đoạn.",
    "CAV = 0,12 g·s = 1,1772 m/s. Cửa sổ thứ hai có đỉnh 0,02 g nên CAV chuẩn hóa = 0,10 g·s.",
    "IA = π × 9,81/2 × (0,10² + 0,02²) ≈ 0,1603 m/s.",
    "Nhân gia tốc với 2 cho IA ≈ 0,641 m/s. Khi đó cửa sổ thứ hai đã vượt ngưỡng, nên CAV chuẩn hóa mới là 0,24 g·s."
  ],
  "pit": "Khi sàng lọc nhiều bản ghi có cùng PGA, đối chiếu IA cùng thời lượng và hướng chuyển động trước khi đánh giá trượt.",
  "tsf": "So sánh tổng công tiêu tán và quá trình tăng áp lực nước trong thí nghiệm với kết quả phần tử đất trong mô hình.",
  "warn": "Không dùng trực tiếp ngưỡng CAV của ngành hạt nhân làm tiêu chí an toàn đập hoặc bờ mỏ.",
  "q": [
    "Khi nhân a(t) với 3 và giữ thời lượng, IA tăng mấy lần?",
    "3",
    "6",
    "9",
    "2",
    "Hệ số nhân xuất hiện trong bình phương gia tốc, nên IA tăng 3² lần."
  ]
},
{
  "id": 10,
  "vi": "Xử lý và hiệu chỉnh bản ghi",
  "en": "Ground Motion Processing, Filtering & Baseline Correction",
  "intro": "Vì sao một đường gia tốc nhìn hợp lý có thể tạo ra chuyển vị cuối bản ghi lên đến hàng mét?",
  "concepts": [
    [
      "Sai lệch đường nền",
      "Kiểm tra đơn vị, trục, khoảng lấy mẫu, gián đoạn và bão hòa cảm biến. Dùng đoạn trước sóng tới để ước lượng độ lệch. Detrend loại xu thế đã chọn. Baseline correction có thể cần mô hình trôi theo đoạn nếu thiết bị đổi điểm 0. Luôn lưu bản gốc và các bước xử lý."
    ],
    [
      "Lựa chọn bộ lọc",
      "High-pass giảm trôi tần số thấp, low-pass loại nhiễu cao tần, band-pass giữ dải giữa. Chọn tần số cắt theo tỷ số tín hiệu trên nhiễu và dải chu kỳ cần dùng. Lọc Butterworth xuôi rồi ngược triệt lệch pha trong miền giữa, nhưng bình phương đáp ứng biên độ. Đệm hai đầu và kiểm tra xung giả ở biên."
    ],
    [
      "Tích phân và khớp phổ",
      "Tích phân hình thang hai lần, kiểm tra phần cuối v và u cùng dạng sóng trước và sau lọc. Scaling nhân toàn bộ bản ghi với một số dương. Spectral matching điều chỉnh nội dung theo chu kỳ. So lại phổ, vận tốc, IA, thời lượng và tính hợp lý của các xung sau khớp."
    ]
  ],
  "math": [
    [
      "Tích phân hình thang",
      "vᵢ₊₁ = vᵢ + (aᵢ + aᵢ₊₁) Δt / 2",
      "Đổi a thành v trong biểu thức gia số để tích phân tiếp ra chuyển vị. Phải xác định v₀ và u₀."
    ],
    [
      "Butterworth thông thấp",
      "∣H(f)∣ = 1 / √[1 + (f/f_c)^{2n}]",
      "Dạng tương tự một lượt, bậc n. Tại f_c biên độ bằng 0,707. Hai lượt lý tưởng còn 0,5. Thông cao đổi tỷ số thành f_c/f."
    ],
    [
      "Hệ số tỷ lệ tại một chu kỳ",
      "s = S_a,target(T) / S_a,record(T)",
      "Dùng cùng cản và cùng định nghĩa thành phần. Với hệ tuyến tính, a mới bằng s nhân a cũ và IA mới bằng s² nhân IA cũ."
    ]
  ],
  "ex": [
    "Phát hiện trôi và tỷ lệ hóa",
    "Sai lệch hằng 0,002 m/s² trong 40 s tạo vận tốc giả 0,08 m/s và chuyển vị giả ½ × 0,002 × 40² = 1,6 m.",
    "Sau xử lý, PSA tại 0,8 s bằng 0,32 g. Mục tiêu 0,48 g cho s = 1,50.",
    "Nếu PGA ban đầu sau xử lý là 0,20 g và IA = 0,40 m/s, bản ghi mới có PGA = 0,30 g và IA = 0,90 m/s. Kiểm tra lại cả dải phổ."
  ],
  "pit": "Tránh cắt mất xung dài nếu mục tiêu là vận tốc và chuyển vị. Đối chiếu hướng cảm biến, nhiễu vận hành và thời gian nổ mìn.",
  "tsf": "Giữ dải chu kỳ gồm cả trạng thái nền mềm đi. Kiểm tra gia tốc, vận tốc đầu vào và đáp ứng cột đất sau mọi phép chuyển đổi.",
  "warn": "Không ép chuyển vị cuối bằng 0 một cách máy móc. Một số bản ghi gần đứt gãy có chuyển vị vĩnh viễn thực.",
  "q": [
    "Lọc xuôi rồi ngược bằng cùng một bộ lọc có tác động gì trong miền lý tưởng?",
    "Pha triệt tiêu, biên độ đáp ứng bị bình phương",
    "Mọi tần số đều được giữ nguyên",
    "Khôi phục tín hiệu đã bị aliasing",
    "0",
    "Hai lượt cho tích H và liên hợp của H, bằng bình phương mô đun của H."
  ]
},
{
  "id": 11,
  "vi": "Đặc trưng nguồn động đất",
  "en": "Seismic Source Characterization",
  "intro": "Làm thế nào biến thông tin đứt gãy và danh mục động đất thành mô hình cho phân tích hiểm họa?",
  "concepts": [
    [
      "Xây dựng mô hình nguồn",
      "Dùng nguồn đứt gãy khi có ràng buộc về vị trí, hình học và tốc độ trượt. Dùng nguồn vùng hoặc phân bố trơn cho địa chấn nền khó gắn với từng đứt gãy. Xem địa mạo, dịch chuyển trầm tích trẻ và địa chấn cổ. Cần quy định rõ tiêu chí thời gian để gọi một đứt gãy là hoạt động."
    ],
    [
      "Làm sạch danh mục",
      "Đồng nhất độ lớn về Mw với sai số chuyển đổi, loại bản ghi trùng và nhận diện nổ mìn. Đánh giá ngưỡng đầy đủ Mc theo thời kỳ và không gian. Nếu dùng quá trình Poisson độc lập, xem xét tách cụm dư chấn và kiểm tra độ nhạy. Mmax phải dựa trên hình học và bằng chứng khu vực, có thể lớn hơn sự kiện lớn nhất từng ghi."
    ],
    [
      "Tần suất và khoảng cách",
      "Gutenberg–Richter mô tả số trận tích lũy giảm theo độ lớn. Giới hạn phân bố trong khoảng Mmin–Mmax trước khi tích phân. Mô hình tái diễn đặc trưng hoặc phụ thuộc thời gian cần dữ liệu riêng. Rrup là khoảng cách ngắn nhất trong không gian đến mặt vỡ, Rjb là khoảng cách ngang đến hình chiếu mặt vỡ."
    ]
  ],
  "math": [
    [
      "Bậc độ lớn và tần suất",
      "log₁₀ ν(M ≥ m) = a − bm",
      "ν là số sự kiện trung bình mỗi năm trong mô hình chưa cắt trên. a phụ thuộc vùng và đơn vị thời gian. b mô tả độ dốc."
    ],
    [
      "Ngân sách mô men",
      "dM₀/dt ≈ μ A V_slip η",
      "V_slip là vận tốc trượt dài hạn, η là phần tích lũy được giải phóng địa chấn. Đơn vị N·m/năm nếu dùng m/năm."
    ],
    [
      "Chu kỳ lặp đặc trưng",
      "T_rep ≈ D / V_slip",
      "Giả thiết toàn bộ độ trượt được giải phóng bởi các sự kiện lặp cùng độ trượt D, η = 1."
    ]
  ],
  "ex": [
    "Hai cách ước lượng tần suất",
    "Giả sử a = 4, b = 1. Khi m = 5, ν = 0,1/năm. Khi m = 6, ν = 0,01/năm.",
    "Một đoạn đứt gãy khác trượt trung bình 2 mm/năm, mỗi lần giải phóng 1 m. Ước tính chu kỳ lặp 1.000/2 = 500 năm.",
    "Giá trị 500 năm cho đoạn đứt gãy riêng và 100 năm cho M ≥ 6 của cả vùng mô tả hai tập sự kiện khác nhau."
  ],
  "pit": "Đối chiếu danh mục với nhật ký nổ mìn. Kiểm tra mối liên hệ giữa cấu trúc khống chế trượt tại mỏ và cấu trúc nguồn động đất khu vực.",
  "tsf": "Xét cả khả năng đứt gãy cắt nền và rung do nguồn ở xa. Ghi riêng bất định nhận thức về phân đoạn đứt gãy với biến thiên ngẫu nhiên của sự kiện tới.",
  "warn": "Cộng cơ học suất hoạt động của nguồn vùng và các đứt gãy đã nằm trong danh mục vùng có thể đếm đôi.",
  "q": [
    "Một điểm nằm trên hình chiếu của mặt vỡ chôn sâu có thể có cặp khoảng cách nào?",
    "Rjb > 0 và Rrup = 0",
    "Rjb = 0 và Rrup > 0",
    "Luôn bằng 0 cả hai",
    "1",
    "Rjb chỉ xét hình chiếu ngang, còn Rrup vẫn bao gồm chiều sâu."
  ]
},
{
  "id": 12,
  "vi": "Mô hình chuyển động nền",
  "en": "Ground Motion Models & Attenuation Relationships",
  "intro": "Một GMM dự báo một con số hay một phân bố của gia tốc?",
  "concepts": [
    [
      "Vật lý của hàm suy giảm",
      "Nguồn lớn hơn thường phát sóng mạnh hơn, nhưng độ tăng thay đổi theo chu kỳ và khoảng cách. Mặt sóng mở rộng tạo suy giảm hình học dạng lũy thừa. Tổn hao nội tại tạo thừa số mũ theo khoảng cách. Lấy logarit biến tích các thừa số này thành tổng các số hạng."
    ],
    [
      "Từ nguồn đến nền",
      "Trong một dạng minh họa, thay R bằng √(R² + h²) để làm bão hòa gần nguồn. Các mô hình thực có thêm cơ chế đứt gãy, bên cánh treo, độ sâu bồn và hiệu ứng nền phi tuyến theo Vs30. Kiểm tra đơn vị, loại khoảng cách và thành phần ngang như RotD50."
    ],
    [
      "Phân bố và lựa chọn mô hình",
      "Với ln Y gần chuẩn, exp(μ) là trung vị. Phần dư giữa các sự kiện có độ lệch chuẩn τ và phần dư nội sự kiện có độ lệch chuẩn φ. NGA-West2 gồm ASK14, BSSA14, CB14, CY14 và Idriss 2014 cho môi trường vỏ nông hoạt động. Khi dùng ở Việt Nam cần chứng minh tương thích kiến tạo và kiểm tra phần dư theo dữ liệu khu vực."
    ]
  ],
  "math": [
    [
      "Dạng GMM minh họa",
      "μ = F_M − b ln(R_eff/R₀) − c R_eff + F_fault + F_site",
      "μ là trung bình của ln Y theo quy ước đơn vị đã chọn. R₀ là khoảng cách chuẩn, b và c là hệ số suy giảm. Đây là cấu trúc minh họa."
    ],
    [
      "Độ phân tán toàn phần",
      "σ = √(τ² + φ²)",
      "Giả thiết hai phần dư độc lập và cùng cơ số logarit. Độ lệch chuẩn log thường không mang đơn vị."
    ],
    [
      "Phân vị và epsilon",
      "Y_p = exp(μ + ε_p σ)",
      "ε_p là phân vị chuẩn hóa Φ⁻¹(p). ε = 0 cho trung vị, ε = 1 cho phân vị khoảng 84,13%."
    ]
  ],
  "ex": [
    "Hai chu kỳ, hai độ phân tán",
    "Một GMM giả định cho PGA trung vị 0,20 g, τ = 0,30 và φ = 0,40. Suy ra σ = 0,50.",
    "PGA tại ε = 1 bằng 0,20 exp(0,50) ≈ 0,330 g.",
    "Tại T = 0,8 s, trung vị PSA = 0,45 g và σ = 0,60. Cùng ε = 1 cho PSA ≈ 0,820 g.",
    "PGA quan sát 0,30 g ứng với ε = ln(0,30/0,20)/0,50 ≈ 0,81."
  ],
  "pit": "Kiểm tra GMM mô tả đá lộ hay nền phong hóa. Hiệu ứng hình học đỉnh bờ cần đánh giá riêng nếu chưa có trong mô hình.",
  "tsf": "Khi chạy đáp ứng nền riêng, chọn điều kiện đá tham chiếu tương thích để tránh nhân hiệu ứng nền hai lần.",
  "warn": "Không cộng 0,5 g vào trung vị khi σ = 0,5 trong miền ln. Kiểm tra cả trường hợp tài liệu dùng log₁₀.",
  "q": [
    "Với μ cố định, σ tăng thì phân vị 50% thay đổi thế nào?",
    "Không đổi",
    "Luôn tăng",
    "Luôn giảm",
    "0",
    "Ở phân vị 50%, ε bằng 0 nên Y₅₀ = exp(μ)."
  ]
},
{
  "id": 13,
  "vi": "Phân tích hiểm họa tất định",
  "en": "Deterministic Seismic Hazard Analysis · DSHA",
  "intro": "Nguồn gần nhất có nhất thiết chi phối ở tất cả các chu kỳ?",
  "concepts": [
    [
      "Xây dựng kịch bản",
      "Chọn nguồn có khả năng ảnh hưởng, hình học phần vỡ, độ lớn có cơ sở địa chất, khoảng cách phù hợp GMM và trạng thái nền. MCE trong nghĩa Maximum Credible Earthquake phải có luận cứ về khả năng xảy ra vật lý theo khung dự án. Nêu rõ cách hiểu vì cùng chữ viết tắt có thể mang nghĩa khác."
    ],
    [
      "Tính từng phổ",
      "Với mỗi cặp M–R khả dĩ, tính PGA và các tung độ phổ cùng mức cản. Tạo phổ trung vị hoặc phân vị yêu cầu bằng σ theo từng chu kỳ. Nguồn chi phối tại T là nguồn cho tung độ lớn nhất khi dùng cùng quy tắc so sánh."
    ],
    [
      "Đọc đường bao",
      "Lấy cực đại theo từng cột chu kỳ để xây dựng đường bao. Phần ngắn và phần dài có thể thuộc các kịch bản khác nhau. Khi chọn bản ghi, giữ thông tin về nguồn và thời lượng tương ứng thay vì buộc một gia tốc đồ phải đồng thời đại diện mọi kịch bản."
    ]
  ],
  "math": [
    [
      "Phổ tại một kịch bản",
      "Sᵢ(T) = exp[μᵢ(T) + ε σᵢ(T)]",
      "μ và σ thuộc miền ln tại chu kỳ T. Lựa chọn ε theo cơ sở thiết kế được phê duyệt."
    ],
    [
      "Đường bao phổ",
      "S_env(T) = maxᵢ Sᵢ(T)",
      "Đảm bảo các phổ cùng cản, thành phần chuyển động, điều kiện nền và đơn vị."
    ]
  ],
  "ex": [
    "Tìm nguồn chi phối bằng ba tung độ",
    "A có Mw 6,3 và Rrup 12 km. B có Mw 7,1 và Rrup 40 km. Theo thứ tự PGA, PSA(0,2 s), PSA(1,0 s), giả sử trung vị A = (0,28, 0,65, 0,22) g và B = (0,19, 0,42, 0,36) g.",
    "Đường bao trung vị = (0,28, 0,65, 0,36) g. A chi phối PGA và 0,2 s. B chi phối 1,0 s.",
    "Nếu σ = 0,5 cho cả hai nguồn tại mọi điểm, đường bao ε = 1 bằng (0,462, 1,072, 0,594) g. Khi σ khác, phải tính phân vị trước khi lấy bao."
  ],
  "pit": "So kịch bản gần nguồn ở dải tần cao với kịch bản giàu xung dài ảnh hưởng đến chuyển động cả bờ.",
  "tsf": "Đánh giá kịch bản có thời lượng dài để kiểm tra tích lũy biến dạng và áp lực nước dù PGA thấp hơn.",
  "warn": "DSHA tự nó không gán một chu kỳ lặp cho đường bao. Một phân vị có điều kiện cũng không cho xác suất vượt hằng năm.",
  "q": [
    "Trong ví dụ, nguồn nào chi phối PSA ở T = 1 s tại trung vị?",
    "A",
    "Hai nguồn bằng nhau",
    "B",
    "2",
    "Ở 1 s, B cho 0,36 g lớn hơn 0,22 g của A dù Rrup lớn hơn."
  ]
},
{
  "id": 14,
  "vi": "Phân tích hiểm họa xác suất",
  "en": "Probabilistic Seismic Hazard Analysis · PSHA",
  "intro": "Một mức rung có xác suất vượt 10% trong 50 năm tương ứng với suất vượt hằng năm bao nhiêu?",
  "concepts": [
    [
      "Khung Cornell–McGuire",
      "Chia mỗi nguồn thành các tổ hợp độ lớn và khoảng cách. Nhân suất xuất hiện mỗi tổ hợp với xác suất có điều kiện để Y vượt mức y. Cộng mọi tổ hợp và nguồn. Khi chia ô nhỏ dần, tổng trở thành tích phân xác suất toàn phần. Dùng phân bố khoảng cách có điều kiện theo M khi kích thước vỡ phụ thuộc độ lớn."
    ],
    [
      "Đường cong và UHS",
      "Lặp theo y tạo hazard curve. Chọn một suất vượt và đọc ngược mức PGA hoặc Sa ở từng chu kỳ. Nối các tung độ có cùng suất vượt thu phổ hiểm họa đồng đều (UHS). Mỗi tung độ có thể do các sự kiện khác nhau chi phối."
    ],
    [
      "Phân rã và cây logic",
      "Deaggregation chia phần đóng góp của từng ô M–R–ε cho tổng suất vượt tại mức đã chọn. Biến thiên ngẫu nhiên (aleatory) đi vào xác suất có điều kiện. Bất định nhận thức (epistemic) được biểu diễn bằng các nhánh mô hình có trọng số. Trung bình có trọng số và phân vị có trọng số của suất vượt tại cùng y là các thống kê khác nhau."
    ]
  ],
  "math": [
    [
      "Phương trình PSHA",
      "λ(y) = Σᵢ νᵢ ∬ P(Y > y ∣ m,r,i) fᵢ(m,r) dm dr",
      "νᵢ là suất sự kiện từ ngưỡng Mmin của nguồn i. Mật độ chung fᵢ chuẩn hóa về 1. λ tính bằng lần/năm."
    ],
    [
      "Xác suất vượt theo GMM",
      "P(Y > y ∣ m,r) = 1 − Φ[(ln y − μ)/σ]",
      "Áp dụng với Y lognormal chưa cắt, Φ là hàm phân phối chuẩn tích lũy. μ, σ phụ thuộc tổ hợp nguồn và nền."
    ],
    [
      "Mô hình Poisson",
      "P_t = 1 − exp(−λt)  ·  T_R = 1/λ",
      "Xác suất không vượt trong t năm là exp(−λt). Giả thiết suất không đổi và số lần vượt độc lập trên các khoảng rời nhau."
    ],
    [
      "Đảo xác suất vượt",
      "T_R = −t / ln(1 − P_t)",
      "T_R là khoảng lặp trung bình của mức chuyển động bị vượt. Nhập xác suất dưới dạng tỷ số."
    ]
  ],
  "ex": [
    "Tích phân bằng hai ô rời rạc",
    "Ở y = 0,25 g, ô A có 0,020 sự kiện/năm và xác suất vượt điều kiện 0,08. Ô B có 0,005 sự kiện/năm và xác suất 0,10.",
    "λ = 0,020 × 0,08 + 0,005 × 0,10 = 0,0021/năm. Khoảng lặp = 476,2 năm.",
    "P₅₀ = 1 − exp(−0,105) ≈ 9,97%. Đóng góp của A là 0,0016/0,0021 ≈ 76,2%.",
    "Theo chiều ngược lại, 10% trong 50 năm cho T_R ≈ 474,6 năm, thường làm tròn 475 năm."
  ],
  "pit": "Chọn khoảng phơi lộ theo giai đoạn khai thác cần xem xét. Phân rã hiểm họa tại chu kỳ nhạy của từng cơ chế để hỗ trợ chọn bản ghi.",
  "tsf": "So phân rã ở PGA với chu kỳ cơ bản của đập, đồng thời xem các nguồn có thể chi phối giai đoạn sau đóng cửa.",
  "warn": "Chu kỳ lặp 475 năm không có nghĩa cứ đúng 475 năm mới có một trận động đất. Xác suất vượt một mức rung cũng khác xác suất vỡ đập.",
  "q": [
    "Nếu λ = 0,01/năm, xác suất vượt ít nhất một lần trong 100 năm theo Poisson là bao nhiêu?",
    "100%",
    "63,2%",
    "1%",
    "1",
    "1 − exp(−1) ≈ 0,632. Suất vượt nhân thời gian cho số lần kỳ vọng."
  ]
},
{
  "id": 15,
  "vi": "Mức động đất và tiêu chí thiết kế",
  "en": "Design Earthquake Levels & Seismic Design Criteria",
  "intro": "Trước khi chọn PGA, công trình phải duy trì chức năng gì trong và sau động đất?",
  "concepts": [
    [
      "Định nghĩa theo mục tiêu",
      "OBE (Operating Basis Earthquake) thường gắn với khả năng vận hành và hư hỏng hạn chế. MDE (Maximum Design Earthquake) là mức thiết kế cực đại theo quy ước dự án. SEE (Safety Evaluation Earthquake) dùng kiểm tra mục tiêu an toàn. MCE theo nghĩa Maximum Credible Earthquake mô tả kịch bản nguồn. Cần trích định nghĩa trong cơ sở thiết kế trước khi đồng nhất các tên gọi."
    ],
    [
      "Hậu quả và vòng đời TSF",
      "Đánh giá kịch bản mất khả năng lưu giữ, dân cư có thể bị ảnh hưởng, môi trường, hạ tầng và sinh kế. Bảng 3, Phụ lục 2 GISTM 2020 nêu AEP địa chấn cho Low, Significant, High, Very High, Extreme ở giai đoạn vận hành và đóng cửa có chăm sóc chủ động lần lượt là 1/200, 1/1.000, 1/2.475, 1/5.000 và 1/10.000. Giai đoạn chăm sóc thụ động nêu 1/10.000 cho cả năm cấp. Đọc cả chú thích 2 và 3 về lựa chọn phương pháp và công trình hiện hữu."
    ],
    [
      "Áp dụng tại Việt Nam",
      "Lập bảng đối chiếu yêu cầu pháp lý, phạm vi TCVN 9386-1:2025 và TCVN 9386-5:2025, hướng dẫn chuyên ngành và cơ sở thiết kế. ICOLD, CDA và ANCOLD có hệ thuật ngữ và phân cấp riêng. Một nhãn như High B cần đối chiếu tiêu chí hậu quả gốc trước khi quy về GISTM. Không áp trực tiếp bảng TSF cho bờ mỏ."
    ],
    [
      "Lập bộ đầu vào",
      "Với từng mục tiêu, xác định địa tầng tham chiếu, thành phần ngang và đứng, mức cản, PGA, phổ mục tiêu, bộ thời sử và tiêu chí đánh giá sau rung. Ghi cách xử lý nếu DSHA và PSHA cho các phổ cắt nhau. Kiểm tra biến dạng, ổn định sau rung và khả năng duy trì chức năng."
    ]
  ],
  "math": [
    [
      "Xác suất từ AEP",
      "P_t = 1 − (1 − p)^{t}",
      "p là xác suất vượt trong một năm, các năm độc lập và cùng p. Suất Poisson tương ứng λ = −ln(1 − p) gần bằng p khi p nhỏ."
    ],
    [
      "Độ vượt cao hình học sau lún",
      "F_sau = z_đỉnh − Δs − z_nước",
      "Độ lún Δs lấy dương xuống. Chỉ là khoảng cách hình học tĩnh, chưa xét sóng leo, nước dềnh, lún lệch và các dự phòng."
    ]
  ],
  "ex": [
    "Từ mục tiêu xác suất đến phép kiểm",
    "Một TSF giả định được phân loại High theo GISTM, đang vận hành. Dùng p = 1/2.475 để minh họa. Trong 50 năm, P ≈ 2,00%.",
    "Giả sử kết quả phân tích biến dạng độc lập cho lún đỉnh 0,35 m. Cao trình ban đầu 102,0 m và mực nước 100,0 m cho F_sau = 1,65 m.",
    "Cần so với yêu cầu tổng hợp đã phê duyệt và đánh giá cả nứt, thấm, ổn định sau rung. Xác suất vượt không tự cho độ lún."
  ],
  "pit": "Tách tiêu chí an toàn con người ở đường vận tải, khả năng tiếp cận sau rung và mức hư hỏng cho phép của từng tầng khai thác.",
  "tsf": "Lập ma trận cho từng đợt nâng đập, vận hành và đóng cửa, gồm tình trạng bão hòa, khả năng mất sức kháng và chức năng thoát nước.",
  "warn": "Các con số của ví dụ thuộc công trình giả định. Không thể suy cấp hậu quả, tải trọng thiết kế hoặc kết luận an toàn cho một TSF thực từ bài học.",
  "q": [
    "Thông tin nào còn thiếu nếu hồ sơ chỉ ghi PGA = 0,30 g?",
    "Chỉ cần đổi sang m/s²",
    "Không cần thêm gì",
    "Mức hiểm họa, nền tham chiếu, phổ và mục tiêu làm việc",
    "2",
    "Cùng một PGA có thể đi kèm các phổ, thời lượng, điều kiện nền và yêu cầu sau rung khác nhau."
  ]
},
{
  "id": 16,
  "vi": "Hệ một bậc tự do",
  "en": "Single Degree of Freedom System · SDOF",
  "intro": "Khi nền và vật cùng chuyển động, đại lượng nào làm lò xo biến dạng?",
  "concepts": [
    [
      "Chọn tọa độ",
      "Xét khối lượng m nối với nền qua lò xo độ cứng k và bộ cản nhớt c. Gọi u_g là chuyển vị nền, x là chuyển vị tuyệt đối của khối và u = x − u_g là chuyển vị tương đối. Lò xo chịu ku và bộ cản chịu c u̇, đều phụ thuộc chuyển động tương đối."
    ],
    [
      "Dẫn xuất phương trình",
      "Theo định luật II Newton, m ẍ = p(t) − c u̇ − ku. Thay ẍ = ü + ü_g và chuyển hạng tử nền sang phải. Gia tốc nền tương đương một tải quán tính ngược dấu. Khi bỏ tải và cản, thử u = A sin ωt dẫn đến k − mω² = 0 nếu A khác 0."
    ],
    [
      "Điều kiện đầu",
      "Cho u(0) và u̇(0), tính ü(0) từ phương trình cân bằng. Trạng thái nghỉ chỉ hợp lý nếu bản ghi bắt đầu trước khi sóng tới. Kết quả gia tốc tuyệt đối cần cộng gia tốc nền tại cùng thời điểm."
    ]
  ],
  "math": [
    [
      "Cân bằng động",
      "m ü + c u̇ + ku = p(t) − m a_g(t)",
      "m theo kg, k theo N/m, c theo N·s/m và a_g theo m/s². Mọi hạng tử có đơn vị N."
    ],
    [
      "Tần số và chu kỳ riêng",
      "ωₙ = √(k/m)  ·  fₙ = ωₙ/(2π)  ·  Tₙ = 2π√(m/k)",
      "Hệ tuyến tính một bậc tự do không cản. Tăng độ cứng làm chu kỳ ngắn lại."
    ],
    [
      "Tỷ số cản nhớt",
      "ξ = c/(2mωₙ)",
      "Cản tới hạn c_cr = 2√(km). Nhập 5% dưới dạng 0,05."
    ]
  ],
  "ex": [
    "Xác định hệ và gia tốc ban đầu",
    "Cho m = 20.000 kg, k = 8 MN/m, ξ = 5%.",
    "ωₙ = √(8.000.000/20.000) = 20 rad/s, fₙ ≈ 3,18 Hz, Tₙ ≈ 0,314 s.",
    "c = 2 × 0,05 × 20.000 × 20 = 40.000 N·s/m.",
    "Nếu u = u̇ = 0, p = 0 và nền đột ngột có a_g = 0,20 g thì ü = −0,20 g. Ngay thời điểm đó ẍ = 0 vì lò xo và bộ cản chưa truyền lực."
  ],
  "pit": "Có thể quy một khối đá liên kết qua khe đàn hồi về hệ một bậc tự do để ước lượng dải tần quan tâm. Kiểm tra tiếp xúc và khả năng mở khe.",
  "tsf": "Dùng dao động tử tương đương cho mode đầu để diễn giải phổ. Khối lượng và độ cứng phải nhất quán với dạng dao động và tọa độ tổng quát.",
  "warn": "Khi phân tích nền kích động, dùng chuyển vị tuyệt đối trong lực lò xo sẽ tạo lực giả nếu cả hệ tịnh tiến như vật rắn.",
  "q": [
    "Nếu k tăng 4 lần còn m giữ nguyên thì chu kỳ riêng thay đổi thế nào?",
    "Tăng 4 lần",
    "Giảm một nửa",
    "Tăng 2 lần",
    "1",
    "Tỷ lệ Tₙ với 1/√k làm chu kỳ giảm một nửa."
  ]
},
{
  "id": 17,
  "vi": "Dao động tự do và lực cản",
  "en": "Free Vibration & Damping",
  "intro": "Từ các đỉnh rung suy giảm sau kích động, làm thế nào ước lượng cản?",
  "concepts": [
    [
      "Nghiệm không cản",
      "Chia phương trình tự do cho m. Khi ξ = 0, nghiệm là u₀ cos ωₙt + (v₀/ωₙ) sin ωₙt. Viết dưới dạng A cos(ωₙt − θ) cho A = √[u₀² + (v₀/ωₙ)²] và θ = atan2(v₀/ωₙ, u₀). Năng lượng chuyển đổi giữa động năng và thế năng."
    ],
    [
      "Nghiệm có cản",
      "Thử nghiệm mũ exp(st) cho s² + 2ξωₙs + ωₙ² = 0. Khi ξ nhỏ hơn 1, nghiệm phức tạo dao động trong một đường bao giảm theo hàm mũ. Khi ξ bằng 1 có nghiệm kép và u = (A + Bt) exp(−ωₙt). Khi ξ lớn hơn 1 có hai số mũ thực âm và hệ trở về cân bằng không dao động tuần hoàn."
    ],
    [
      "Cách đo trên dữ liệu",
      "Chọn các đỉnh cùng phía quanh giá trị cân bằng sau khi ngoại lực đã ngừng. Lấy logarit tỷ số biên độ tại hai đỉnh cách n chu kỳ để khử biên độ ban đầu. Nếu nhiều mode cùng tồn tại hoặc độ cứng thay đổi theo biên độ, cần phân tích theo từng dải và từng đoạn."
    ]
  ],
  "math": [
    [
      "Tần số có cản",
      "ω_d = ωₙ √(1 − ξ²)",
      "Áp dụng cho 0 ≤ ξ < 1. Chu kỳ có cản T_d = 2π/ω_d."
    ],
    [
      "Nghiệm dưới tới hạn",
      "u(t) = exp(−ξωₙt) [u₀ cos(ω_d t) + B sin(ω_d t)]",
      "B = (v₀ + ξωₙu₀)/ω_d từ điều kiện vận tốc ban đầu."
    ],
    [
      "Độ suy giảm logarit",
      "δ = ln(A₀/Aₙ)/n  ·  ξ = δ/√(4π² + δ²)",
      "Đường bao suy giảm cho δ = ξωₙT_d. A₀ và Aₙ là biên độ dương cùng pha."
    ],
    [
      "Cân bằng năng lượng tự do",
      "E = m u̇²/2 + k u²/2  ·  dE/dt = −c u̇²",
      "Nhân phương trình bởi u̇. Công cản luôn lấy năng lượng ra khỏi hệ khi c dương."
    ]
  ],
  "ex": [
    "Suy cản từ tín hiệu tắt dần",
    "Hai đỉnh dương cách nhau 3 chu kỳ, lần lượt 10 mm và 4 mm. Khoảng thời gian giữa hai đỉnh là 1,8 s.",
    "δ = ln(10/4)/3 ≈ 0,3054. Tỷ số cản ξ ≈ 0,0486 hay 4,86%.",
    "T_d = 0,60 s và Tₙ = T_d √(1 − ξ²) ≈ 0,5993 s."
  ],
  "pit": "Đo đoạn dao động tắt sau một kích động riêng lẻ, kiểm tra xem nổ vi sai hay nhiều phản xạ còn tiếp tục kích thích bờ hay không.",
  "tsf": "Tỷ số cản suy từ chuyển động toàn đập có thể chứa cả cản bức xạ. Đối chiếu với cản vật liệu đo trên mẫu trước khi gán tham số.",
  "warn": "Hai cực trị trái dấu kế tiếp thường cách nửa chu kỳ. Thay chúng vào công thức một chu kỳ sẽ làm sai kết quả.",
  "q": [
    "Dữ liệu nào phù hợp với phương pháp suy giảm logarit đơn mode?",
    "Hai đỉnh cùng pha trong đoạn dao động tự do",
    "Hai đỉnh bất kỳ trong lúc còn ngoại lực",
    "Hai đỉnh FFT ở tần số khác nhau",
    "0",
    "Sau khi kích thích dừng, đường bao của đáp ứng dưới tới hạn tuân theo hàm mũ nếu hệ tuyến tính đơn mode."
  ]
},
{
  "id": 18,
  "vi": "Dao động cưỡng bức và cộng hưởng",
  "en": "Forced Vibration & Resonance",
  "intro": "Khi tần số kích thích bằng tần số riêng, vì sao độ khuếch đại thực tế có thể thấp hơn giá trị ổn định?",
  "concepts": [
    [
      "Tách nghiệm",
      "Với p = P₀ sin ωt, nghiệm gồm phần quá độ thỏa điều kiện đầu và phần xác lập cùng tần số với tải. Thay dạng phức U exp(iωt) vào phương trình cho độ cứng động k − mω² + icω. Mô đun nghịch đảo cho hệ số đáp ứng, còn góc pha cho độ trễ."
    ],
    [
      "Cộng hưởng và thời lượng",
      "Khi r = ω/ωₙ gần 1, thành phần đàn hồi và quán tính gần triệt tiêu. Với lực điều hòa, đỉnh chuyển vị xác lập ở r = √(1 − 2ξ²) nếu ξ < 1/√2. Đường bao quá độ có hằng số thời gian 1/(ξωₙ). Kích động vài chu kỳ thường chưa đủ đạt mức xác lập."
    ],
    [
      "Kích động nền",
      "Khi nền có biên độ gia tốc A_g, tải tương đương có biên độ mA_g. Chuyển vị tương đối bằng A_g nhân DMF chia ωₙ². Để tính đáp ứng tuyệt đối, phải cộng các đại lượng phức có pha hoặc cộng theo từng thời điểm."
    ]
  ],
  "math": [
    [
      "Hàm đáp ứng tần số",
      "H(ω) = 1/(k − mω² + i cω)",
      "FRF từ lực điều hòa tới chuyển vị, đơn vị m/N. Biên độ chuyển vị xác lập là P₀∣H∣."
    ],
    [
      "Hệ số khuếch đại động",
      "DMF = 1/√[(1 − r²)² + (2ξr)²]",
      "Tỷ số biên độ chuyển vị xác lập trên chuyển vị tĩnh P₀/k. Pha trễ θ = atan2(2ξr, 1 − r²)."
    ],
    [
      "Hệ số truyền tuyệt đối",
      "T_abs = √[1 + (2ξr)²] × DMF",
      "Tỷ số biên độ gia tốc tuyệt đối của vật trên gia tốc nền điều hòa, cùng tần số."
    ]
  ],
  "ex": [
    "So sánh biên độ và thời gian xây dựng đáp ứng",
    "Cho fₙ = 2 Hz, f = 2 Hz, ξ = 5% và A_g = 0,05 g.",
    "r = 1 nên DMF = 1/(2ξ) = 10. Chuyển vị xác lập tương đối = 0,4905 × 10/(4π)² ≈ 31,1 mm.",
    "T_abs ≈ 10,05. Gia tốc tuyệt đối xác lập ≈ 0,5025 g. Hằng số thời gian ≈ 1,59 s.",
    "Một xung kéo dài 0,5 s chỉ tương ứng một chu kỳ. Muốn biết đỉnh thực phải giải phương trình theo thời gian."
  ],
  "pit": "So dải tải có tính chu kỳ với tần số của khối đá hoặc kết cấu phụ trợ. Xét cả số nhịp và cản tại liên kết.",
  "tsf": "Khi nền mềm đi, r thay đổi ngay trong trận động đất. Kiểm tra nhiều trạng thái độ cứng thay vì chỉ tính với Gmax.",
  "warn": "Giá trị 1/(2ξ) ứng với r = 1 của hệ chịu điều hòa xác lập. Không nhân trực tiếp PGA bản ghi động đất với giá trị này.",
  "q": [
    "Tại r = 1, tăng cản từ 5% lên 10% làm DMF xác lập đổi thế nào?",
    "Từ 10 lên 20",
    "Từ 10 xuống 5",
    "Vẫn bằng 10",
    "1",
    "DMF tại r = 1 tỷ lệ nghịch với 2ξ."
  ]
},
{
  "id": 19,
  "vi": "Biến đổi Fourier và FFT",
  "en": "Fourier Transform & FFT in Earthquake Engineering",
  "intro": "Làm thế nào kiểm tra phổ tính được có giữ đúng năng lượng của bản ghi?",
  "concepts": [
    [
      "Cơ sở trực giao",
      "Công thức Euler exp(iθ) = cos θ + i sin θ gom biên độ và pha vào số phức. Với tín hiệu tuần hoàn chu kỳ L, biểu diễn x(t) = Σ cₖ exp(i2πkt/L). Nhân với hàm mũ liên hợp và tích phân trên một chu kỳ làm các số hạng khác tần số triệt tiêu. Do đó cₖ là tích phân chiếu chia cho L."
    ],
    [
      "Từ liên tục đến rời rạc",
      "Khi L tăng vô hạn, khoảng tần số tiến về 0, tổng chuyển thành tích phân Fourier. Lấy N mẫu cách đều thu được DFT. FFT nhóm lại các phép cộng nhân để tính cùng kết quả với chi phí điển hình N log N. Biên độ là mô đun số phức, pha là atan2(phần ảo, phần thực)."
    ],
    [
      "Lấy mẫu và rò phổ",
      "Tần số trên Nyquist có thể gập vào dải thấp, gọi là aliasing. Cần lọc trước khi giảm tần số lấy mẫu. Cửa sổ hữu hạn ngầm lặp tín hiệu, gây leakage nếu hai đầu không nối khớp. Hann giảm búp phụ nhưng mở rộng đỉnh và cần hiệu chỉnh hệ số cửa sổ. Thêm mẫu 0 chỉ nội suy lưới phổ."
    ],
    [
      "PSD và hàm truyền",
      "PSD phân bố bình phương trung bình trên mỗi Hz. Tích phân PSD đúng chuẩn bằng bình phương trung bình của đoạn đang xét. Với hệ tuyến tính, H = Y/X chỉ đáng tin khi đầu vào đủ mạnh. Với dữ liệu nhiễu nên xem phổ chéo, làm trơn và độ nhất quán coherence."
    ]
  ],
  "math": [
    [
      "Biến đổi Fourier liên tục",
      "X(f) = ∫ x(t) exp(−i2πft) dt",
      "Tích phân từ −∞ đến +∞. Biến đổi ngược dùng dấu dương và tích phân theo f tính bằng Hz."
    ],
    [
      "DFT và tần số rời rạc",
      "Xₖ = Σₙ xₙ exp(−i2πkn/N)  ·  fₖ = k/(NΔt)",
      "n từ 0 đến N−1. DFT ngược dùng dấu dương và chia N. Biên độ một phía là 2∣Xₖ∣/N trừ DC và ô Nyquist nếu có."
    ],
    [
      "Định lý Parseval",
      "Σₙ ∣xₙ∣² = (1/N) Σₖ ∣Xₖ∣²",
      "Áp dụng cho DFT hai phía theo chuẩn trên. Nhân cả hai vế với Δt để xấp xỉ tích phân theo thời gian."
    ],
    [
      "Mật độ phổ công suất",
      "S₂(fₖ) = ∣Xₖ∣²/(N f_s)",
      "Periodogram hai phía với cửa sổ chữ nhật. PSD một phía của tín hiệu thực gộp cặp tần số đối xứng. Với cửa sổ w thay N ở mẫu số bằng Σwₙ²."
    ]
  ],
  "ex": [
    "Tính tay một DFT ngắn",
    "Bốn mẫu x = [0, 1, 0, −1] m/s², Δt = 0,25 s cho f_s = 4 Hz và Δf = 1 Hz.",
    "Tính tổng phức cho X = [0, −2i, 0, 2i]. Thành phần 1 Hz có biên độ một phía 2 × 2/4 = 1 m/s² và pha −π/2.",
    "Parseval cho 0² + 1² + 0² + (−1)² = 2, bằng (4 + 4)/4. PSD một phía tại 1 Hz bằng 0,5 (m/s²)²/Hz."
  ],
  "pit": "Đo đồng bộ hai trạm và kiểm tra sai số đồng hồ trước khi dùng tỷ số phổ đỉnh/chân bờ. Sai lệch thời gian làm sai pha.",
  "tsf": "So đỉnh hàm truyền giữa các trận rung nhẹ và mạnh để tìm dấu hiệu thay đổi độ cứng. Xét nhiễu và thay đổi đặc trưng đầu vào.",
  "warn": "Khi mẫu số phổ rất nhỏ, tỷ số Y/X có thể tạo đỉnh giả. Không diễn giải mọi đỉnh như cộng hưởng thực.",
  "q": [
    "Nối thêm các mẫu 0 vào cuối bản ghi có tác dụng gì?",
    "Khôi phục tần số đã bị gập",
    "Tạo thêm thông tin vật lý",
    "Làm lưới tần số hiển thị dày hơn",
    "2",
    "Zero padding lấy mẫu phổ tại nhiều điểm hơn. Khả năng phân giải hai đỉnh vẫn phụ thuộc thời lượng dữ liệu thực."
  ]
},
{
  "id": 20,
  "vi": "Phổ đáp ứng động đất",
  "en": "Response Spectrum Analysis",
  "intro": "Một tung độ PSA bằng 0,80 g có nghĩa là nền đã ghi nhận gia tốc 0,80 g hay không?",
  "concepts": [
    [
      "Xây dựng phổ",
      "Chọn tỷ số cản ξ và dãy chu kỳ T. Với mỗi T, đặt ωₙ = 2π/T rồi giải ü + 2ξωₙu̇ + ωₙ²u = −a_g(t), thường bắt đầu từ trạng thái nghỉ. Lưu cực đại trị tuyệt đối của từng đại lượng trong cả thời gian rung và đoạn tắt dần. Lặp để dựng đường phổ."
    ],
    [
      "Đại lượng thực và giả",
      "Sd là đỉnh chuyển vị tương đối. Sv là đỉnh vận tốc tương đối. Sa tuyệt đối là đỉnh của ü + a_g. Nhân Sd với ωₙ hoặc ωₙ² cho PSV hoặc PSA. Từ phương trình cân bằng, gia tốc tuyệt đối còn phụ thuộc vận tốc qua lực cản. Khi ξ = 0 thì Sa tuyệt đối bằng PSA."
    ],
    [
      "Đọc phổ ba trục",
      "Trên đồ thị log–log PSV theo T, đường Sd không đổi có độ dốc −1 còn đường PSA không đổi có độ dốc +1. Với hệ rất cứng, PSA tiến gần PGA nếu bản ghi được lấy mẫu và xử lý đủ tốt. Kiểm tra nhãn phổ vì nhiều tài liệu ghi Sa để chỉ PSA."
    ],
    [
      "Phổ phục vụ thiết kế",
      "Phổ đàn hồi giả thiết không chảy dẻo. Phổ phi đàn hồi cần quy định sức kháng chảy, quy luật dỡ tải và độ dẻo. Phổ thiết kế thường được làm trơn theo mục tiêu. UHS là tập tung độ có cùng suất vượt. Phổ của một bản ghi riêng giữ đặc trưng riêng của trận đó."
    ]
  ],
  "math": [
    [
      "Các đỉnh thực",
      "S_d = max ∣u∣  ·  S_v = max ∣u̇∣  ·  S_a,abs = max ∣ü + a_g∣",
      "Đơn vị lần lượt là m, m/s, m/s². Các cực đại thường xuất hiện ở thời điểm khác nhau."
    ],
    [
      "Phổ giả vận tốc và gia tốc",
      "PSV = ωₙ S_d  ·  PSA = ωₙ² S_d",
      "PSV liên hệ với thế năng đàn hồi cực đại. m × PSA là biên độ lớn nhất của lực đàn hồi."
    ],
    [
      "Chuyển đổi ngược",
      "S_d = PSA × (T/2π)²",
      "Đổi PSA từ g sang m/s² trước khi tính Sd bằng m. Dùng cùng cản và cùng chu kỳ."
    ]
  ],
  "ex": [
    "Đọc phổ tại một chu kỳ",
    "Giả sử phổ đàn hồi cản 5% cho PSA = 0,80 g tại T = 0,66 s.",
    "ωₙ = 2π/0,66 ≈ 9,52 rad/s và PSA = 7,848 m/s².",
    "Sd = 7,848/9,52² ≈ 0,0866 m = 86,6 mm. PSV ≈ 0,824 m/s.",
    "Đó là biên độ tương đối lớn nhất của dao động tử. Để suy lún đỉnh đập phải mô hình hóa biến dạng không hồi phục của vật liệu."
  ],
  "pit": "So dải chu kỳ của khối đá và kết cấu gần bờ với phổ phù hợp vị trí. PSA của một dao động tử không tự động trở thành hệ số kháng chấn ngang.",
  "tsf": "Đọc phổ đầu vào đá gốc, nền đập và đỉnh đập ở cùng cản. Đánh giá cả dải chu kỳ kéo dài khi mô đun suy giảm.",
  "warn": "Phổ giữ các đỉnh nhưng làm mất trình tự thời gian. Không thể khôi phục duy nhất một thời sử từ đường phổ.",
  "q": [
    "Biết Sd và T, tính được chính xác đại lượng nào theo định nghĩa?",
    "PSA",
    "PGA của nền ở mọi T",
    "Chuyển vị dư đập",
    "0",
    "PSA được định nghĩa bằng (2π/T)² Sd. Hai kết quả còn lại cần thêm thông tin."
  ]
},
{
  "id": 21,
  "vi": "Vận tốc sóng cắt và độ cứng ban đầu",
  "en": "Shear Wave Velocity, Small-Strain Stiffness & Gmax",
  "intro": "Một phép đo thời gian truyền sóng có thể cho biết độ cứng của đất ở mức biến dạng nào?",
  "concepts": [
    [
      "Từ cân bằng đến vận tốc",
      "Xét lát đất có chuyển vị ngang u thay đổi theo độ sâu z. Chênh lệch ứng suất cắt giữa hai mặt bằng khối lượng nhân gia tốc, nên ρü = ∂τ/∂z. Ở biến dạng rất nhỏ, τ = Gmax ∂u/∂z. Với đất đồng nhất, thay u = F(z − Vst) vào phương trình được ρVs² = Gmax."
    ],
    [
      "Liên hệ các mô đun",
      "Đàn hồi tuyến tính đẳng hướng chỉ cần hai hằng số độc lập. Vp chịu ảnh hưởng của mô đun khối K và mô đun cắt G. Trong đất bão hòa, độ cứng thể tích của hệ đất–nước có thể làm Vp lớn. So sánh các đại lượng tại cùng trạng thái ứng suất và điều kiện thoát nước."
    ],
    [
      "Các yếu tố ảnh hưởng",
      "Áp lực hữu hiệu trung bình p′ tăng thường làm tiếp xúc hạt cứng hơn. Hệ số rỗng e, lịch sử cố kết OCR, liên kết xi măng, cấu trúc và nứt nẻ đều có thể làm thay đổi Vs. Dạng tương quan A·F(e)·pₐ·(p′/pₐ)ⁿ·OCRᵏ cần hiệu chỉnh A, n và k theo vật liệu và đơn vị."
    ],
    [
      "Xây dựng hồ sơ Vs",
      "Bender Element đo thời gian truyền qua mẫu, Resonant Column suy độ cứng từ cộng hưởng. MASW và SASW nghịch đảo đường cong phân tán sóng mặt. Downhole, Crosshole và SCPTu đo thời gian đến theo đường truyền có hình học xác định. Kết hợp địa tầng, độ phân giải theo sâu và so sánh thời gian truyền tổng."
    ]
  ],
  "math": [
    [
      "Mô đun cắt cực đại",
      "G_max = ρ V_S²",
      "ρ là khối lượng thể tích tại chỗ tính bằng kg/m³, không dùng trọng lượng riêng kN/m³. Kết quả bằng Pa, chia 10⁶ để được MPa."
    ],
    [
      "Hằng số đàn hồi đẳng hướng",
      "E = 2G(1 + ν)  ·  K = E/[3(1 − 2ν)]",
      "ν là hệ số Poisson. K rất nhạy với ν khi ν gần 0,5."
    ],
    [
      "Vận tốc sóng nén",
      "V_P = √[(K + 4G/3)/ρ]",
      "Có thể suy ν = (Vp² − 2Vs²)/[2(Vp² − Vs²)] nếu các giả thiết đàn hồi và môi trường tương thích."
    ],
    [
      "Vận tốc trung bình 30 m",
      "V_S30 = 30 / Σ(hᵢ/V_Sᵢ)",
      "Mỗi hᵢ là bề dày tính trong 30 m đầu. Mẫu số là tổng thời gian truyền một chiều, tính bằng s."
    ]
  ],
  "ex": [
    "Hai lớp có độ cứng khác nhau",
    "Lớp trên dày 10 m có Vs = 150 m/s, lớp dưới dày 20 m có Vs = 300 m/s. Cả hai có ρ = 1.900 kg/m³.",
    "Gmax lớp trên = 1.900 × 150² = 42,75 MPa. Lớp dưới có Gmax = 171 MPa.",
    "Tổng thời gian truyền = 10/150 + 20/300 = 0,1333 s. Vs30 = 225 m/s. Trung bình cộng theo bề dày sẽ cho 250 m/s và không bảo toàn thời gian truyền."
  ],
  "pit": "Dùng nhiều tuyến đo qua đới phong hóa và đứt gãy. Vs mẫu lõi đá nguyên có thể cao hơn nhiều so với Vs khối đá nứt nẻ.",
  "tsf": "Phân lớp đuôi quặng theo lịch sử lắng đọng và cố kết. Đối chiếu SCPTu với Bender Element ở mức p′ gần hiện trường.",
  "warn": "Độ cứng biến dạng nhỏ chỉ là điểm xuất phát. Khi rung mạnh, cần đường suy giảm mô đun và cản tương ứng.",
  "q": [
    "Vs tăng 20% và ρ không đổi thì Gmax tăng bao nhiêu?",
    "20%",
    "40%",
    "44%",
    "2",
    "1,2² = 1,44 nên mức tăng là 44%."
  ]
},
{
  "id": 22,
  "vi": "Suy giảm mô đun cắt và phi tuyến",
  "en": "Shear Modulus Reduction & Nonlinear Soil Stiffness",
  "intro": "Tại cùng một biến dạng, vì sao độ cứng tiếp tuyến thường thấp hơn độ cứng cát tuyến?",
  "concepts": [
    [
      "Đường xương sống",
      "Ở biến dạng nhỏ, độ dốc ban đầu của quan hệ τ–γ bằng Gmax. Khi tiếp xúc hạt bắt đầu trượt, độ cứng giảm. Mô hình hyperbol Hardin–Drnevich nội suy giữa đoạn ban đầu và tiệm cận ứng suất τ_lim bằng quan hệ γ/τ = 1/Gmax + γ/τ_lim cho nhánh dương."
    ],
    [
      "Hai cách lấy độ cứng",
      "Đặt γr = τ_lim/Gmax, đảo biểu thức để có đường xương sống. Chia τ cho γ thu độ cứng cát tuyến từ gốc đến điểm đang xét. Đạo hàm tại điểm đó cho độ cứng tiếp tuyến. Ở γr, hai giá trị lần lượt bằng 50% và 25% Gmax với hyperbol cơ bản."
    ],
    [
      "Chọn họ đường cong",
      "Vucetic & Dobry nhấn mạnh chỉ số dẻo PI. Darendeli xét p′, PI và OCR với quan hệ cản có thêm tần số và số chu kỳ. Menq hữu ích cho đất hạt thô với ảnh hưởng cấp phối, kích thước hạt và áp lực. Kiểm tra phạm vi hiệu chỉnh trước khi áp dụng cho đuôi quặng hoặc đá phong hóa."
    ],
    [
      "Tương thích biến dạng",
      "Trong tính tương đương tuyến tính, nội suy G/Gmax và ξ ở cùng biến dạng hiệu dụng của từng lớp. Chạy lại với Vs cập nhật vì chu kỳ và phân bố biến dạng đã thay đổi. Kiểm tra cả ứng suất cắt huy động ở biến dạng lớn."
    ]
  ],
  "math": [
    [
      "Hyperbol Hardin–Drnevich",
      "τ = G_max γ / (1 + ∣γ∣/γ_r)",
      "γ và γr cùng đơn vị. Dùng γ dạng tỷ số khi tính ứng suất. Tiệm cận toán học cần đối chiếu với sức kháng thực."
    ],
    [
      "Mô đun cát tuyến",
      "G_sec/G_max = 1/(1 + ∣γ∣/γ_r)",
      "Gsec = τ/γ trên đường xương sống. Với vòng cân xứng dùng đường nối hai đỉnh."
    ],
    [
      "Mô đun tiếp tuyến",
      "G_tan/G_max = 1/(1 + ∣γ∣/γ_r)²",
      "Gtan = dτ/dγ. Đây là độ cứng gia tăng của nhánh xương sống, không áp dụng nguyên dạng cho mọi nhánh dỡ tải."
    ]
  ],
  "ex": [
    "Tính tại biến dạng 0,15%",
    "Cho Gmax = 80 MPa, γr = 0,10% và γ = 0,15%. Tỷ số biến dạng bằng 1,5.",
    "Gsec = 80/2,5 = 32 MPa. Gtan = 80/2,5² = 12,8 MPa.",
    "τ = 32.000 kPa × 0,0015 = 48 kPa. Với ρ giữ nguyên, Vs tương thích bằng √0,4 ≈ 0,632 lần Vs ban đầu."
  ],
  "pit": "Với lớp phủ phong hóa trên đá, chọn đường cong theo vật liệu. Với khe đá, xem xét độ cứng tiếp xúc và quy luật trượt riêng.",
  "tsf": "So sánh đường cong thực nghiệm với thí nghiệm cyclic DSS, cột cộng hưởng hoặc ba trục trên mẫu có trạng thái tương tự hiện trường.",
  "warn": "Trục biến dạng trên tài liệu có thể ghi phần trăm. Nhập 0,15 thay cho 0,0015 vào quan hệ ứng suất sẽ làm sai hệ số 100.",
  "q": [
    "Tại γ = γr theo hyperbol cơ bản, Gtan/Gmax bằng bao nhiêu?",
    "0,25",
    "0,50",
    "1,00",
    "0",
    "Lấy đạo hàm cho 1/(1 + 1)² = 0,25."
  ]
},
{
  "id": 23,
  "vi": "Cản vật liệu và tiêu tán năng lượng",
  "en": "Material Damping & Energy Dissipation in Soils",
  "intro": "Làm thế nào thay một vòng trễ đất bằng một tỷ số cản nhớt tương đương?",
  "concepts": [
    [
      "Công trong một chu kỳ",
      "Khi biến dạng tăng một lượng dγ, công trên đơn vị thể tích là τ dγ. Tích phân quanh vòng khép kín cho phần năng lượng mất đi ΔW. Lấy diện tích tam giác cát tuyến tại đỉnh làm năng lượng tham chiếu Ws. Tỷ số giữa hai diện tích cho phép so sánh các mẫu khác độ cứng."
    ],
    [
      "Dẫn xuất hệ số 4π",
      "Một phần tử nhớt chịu γ = γa sin ωt sinh ứng suất ηγ̇. Công trong chu kỳ bằng tích phân ηγ̇²dt = πηωγa². Đặt ηω/Gsec = 2ξ tại tần số xét và Ws = Gsec γa²/2 cho ΔW = 4πξWs. Đây là quy đổi theo năng lượng của một chu kỳ ổn định."
    ],
    [
      "Masing và non-Masing",
      "Quy tắc Masing phóng đại đường xương sống hai lần quanh điểm đảo chiều để tạo nhánh dỡ và gia tải lại. Mô hình non-Masing cho phép điều chỉnh hình vòng để khớp cản đo. Trong họ Darendeli, cản gồm phần nhỏ nhất Dmin và thành phần trễ hiệu chỉnh, phụ thuộc trạng thái, biên độ, số chu kỳ và tần số theo từng thành phần."
    ],
    [
      "Phân biệt cơ chế",
      "Cản trễ vật liệu gây mất năng lượng tại chỗ. Cản bức xạ mang năng lượng ra xa miền đang xét. Cản Rayleigh là dạng cản nhớt số theo khối lượng và độ cứng, có thể gây quá cản ở ngoài dải hiệu chỉnh. Tránh cộng lại phần cản đã có trong luật vật liệu hoặc biên."
    ]
  ],
  "math": [
    [
      "Cản từ vòng trễ",
      "ξ_eq = ΔW/(4π W_s)  ·  W_s = τ_a γ_a / 2",
      "Dùng biên độ quanh tâm vòng ổn định, cùng đơn vị năng lượng ở tử và mẫu."
    ],
    [
      "Mô đun phức",
      "G* ≈ G_sec (1 + 2iξ)",
      "Dạng gần đúng cản nhỏ với quy ước exp(iωt). Phần thực liên quan tích trữ, phần ảo mô tả mất mát."
    ],
    [
      "Cản Rayleigh",
      "C = αM + βK  ·  ξ(ω) = α/(2ω) + βω/2",
      "α theo s⁻¹, β theo s. Chọn hai tần số hiệu chỉnh và kiểm tra đường ξ trên toàn dải cần truyền."
    ]
  ],
  "ex": [
    "Từ vòng thí nghiệm đến cản",
    "Cho τa = 50 kPa, γa = 0,10% và diện tích vòng ΔW = 0,018 kJ/m³.",
    "Ws = 50 × 0,001/2 = 0,025 kJ/m³. ξ = 0,018/(4π × 0,025) ≈ 5,73%.",
    "Gsec = 50/0,001 = 50.000 kPa = 50 MPa. G* xấp xỉ (50 + 5,73i) MPa theo quy ước đã chọn."
  ],
  "pit": "Kiểm tra cản do trượt khe và tán xạ do nứt nẻ trước khi hiệu chỉnh Rayleigh để khớp tín hiệu đo.",
  "tsf": "Đối chiếu đường cản theo biến dạng của từng vùng đập. Tách Dmin khỏi phần tiêu tán khi mô hình đã tự sinh vòng trễ.",
  "warn": "Tỷ số cản 5% dùng vẽ phổ đáp ứng là cản của dao động tử tham chiếu. Các lớp đất trong mô hình có thể có cản khác.",
  "q": [
    "Giữ nguyên Ws và tăng gấp đôi diện tích vòng thì ξeq thay đổi thế nào?",
    "Giảm một nửa",
    "Tăng gấp đôi",
    "Không đổi",
    "1",
    "ξeq tỷ lệ thuận với công mất đi trong vòng khi năng lượng tham chiếu giữ nguyên."
  ]
},
{
  "id": 24,
  "vi": "Ứng xử chu kỳ của đất và khối đá",
  "en": "Cyclic Behaviour of Soils & Rock Masses",
  "intro": "Vì sao một tải lặp có biên độ nhỏ hơn sức kháng đơn điệu vẫn có thể gây biến dạng lớn?",
  "concepts": [
    [
      "Điều khiển và thoát nước",
      "Tải đơn điệu đi chủ yếu theo một chiều, tải chu kỳ có các lần tăng giảm hoặc đảo chiều. Trong thí nghiệm khống chế ứng suất, biến dạng có thể tăng theo chu kỳ. Khi khống chế biến dạng, suy giảm thể hiện qua biên độ ứng suất giảm. Mẫu thoát nước biểu hiện co hoặc giãn thể tích. Khi không thoát nước, xu hướng co thường làm tăng áp lực nước dư và giảm ứng suất hữu hiệu."
    ],
    [
      "Trạng thái và xu hướng thể tích",
      "Trên mặt phẳng e–ln p′, so hệ số rỗng e với giá trị ở trạng thái tới hạn tại cùng p′. Với nhiều đất hạt rời, ψ dương gợi ý xu hướng co, ψ âm gợi ý xu hướng giãn khi cắt đủ lớn. Cấu trúc, tính dẻo, đường ứng suất và lịch sử tải cũng chi phối quá trình."
    ],
    [
      "Ba dạng tích lũy",
      "Cyclic degradation là suy giảm độ cứng hoặc sức kháng theo chu kỳ. Cyclic mobility có các đợt biến dạng lớn khi ứng suất hữu hiệu xuống thấp rồi sức kháng phục hồi một phần do giãn nở. Ratcheting là tích lũy biến dạng theo một chiều, hay gặp khi có ứng suất cắt tĩnh ban đầu. Phải phân biệt với mất ổn định dòng khi sức kháng sau suy yếu thấp hơn tải duy trì."
    ],
    [
      "Đường sức kháng",
      "Tại cùng trạng thái và tiêu chí, thí nghiệm nhiều mức CSR để tìm số chu kỳ N đạt ngưỡng. Vẽ CRR theo N rồi so nhu cầu ở đúng số chu kỳ. Xem xét hệ số lệch ứng suất tĩnh α = τ_static/σ′v0 và điều kiện đảo chiều. Không dùng ru riêng lẻ để đại diện mọi kiểu phá hoại."
    ]
  ],
  "math": [
    [
      "Tỷ số ứng suất chu kỳ",
      "CSR_DSS = τ_cyc/σ′_v0  ·  CSR_TX = q_cyc/(2σ′_3c)",
      "DSS dùng biên độ cắt. TX dùng biên độ ứng suất lệch quanh giá trị trung bình với cố kết đẳng hướng. Ghi rõ quy ước biên độ."
    ],
    [
      "Tỷ số áp lực nước dư",
      "r_u = Δu / σ′_v0",
      "Quy ước theo ứng suất hữu hiệu đứng ban đầu. Khi ứng suất tổng đứng cố định, σ′ᵥ = (1 − ru)σ′v0. TX có thể dùng mẫu số khác."
    ],
    [
      "Tham số trạng thái",
      "ψ = e − e_cs(p′)",
      "e_cs xác định trên đường trạng thái tới hạn của chính vật liệu. p′ là ứng suất hữu hiệu trung bình."
    ]
  ],
  "ex": [
    "Tải chu kỳ có thiên lệch",
    "Trong DSS, σ′v0 = 200 kPa, ứng suất cắt tĩnh 30 kPa và biên độ chu kỳ 40 kPa.",
    "CSR = 40/200 = 0,20. α = 30/200 = 0,15. Tải dao động từ −10 đến 70 kPa nên có đảo chiều.",
    "Khi Δu = 150 kPa và ứng suất tổng đứng không đổi, ru = 0,75 và σ′ᵥ còn 50 kPa. Đọc thêm biến dạng và đường ứng suất trước khi kết luận."
  ],
  "pit": "Ở khối đá, tách trượt tích lũy, mài mòn gồ ghề, mở khe và biến dạng của vật liệu lấp nhét. Không áp tiêu chí hóa lỏng cát cho đá nguyên.",
  "tsf": "So sánh trạng thái mẫu theo độ sâu bãi thải, phân vùng vật liệu co hoặc giãn và kiểm tra sức kháng sau chu kỳ trong kịch bản mất ổn định.",
  "warn": "ru gần 1 báo hiệu giảm mạnh ứng suất hữu hiệu theo quy ước đang dùng. Biến dạng lớn cũng có thể phát triển trước ngưỡng này.",
  "q": [
    "Trong DSS, σ′v0 = 150 kPa và τcyc = 30 kPa thì CSR bằng bao nhiêu?",
    "0,10",
    "0,20",
    "0,40",
    "1",
    "Lấy biên độ ứng suất cắt chia cho ứng suất đứng hữu hiệu ban đầu, 30/150 = 0,20."
  ]
},
{
  "id": 25,
  "vi": "Chương trình thí nghiệm động",
  "en": "Dynamic Laboratory & Field Testing Program",
  "intro": "Cần kết hợp phép đo hiện trường và thí nghiệm nào để hiệu chỉnh một mô hình động?",
  "concepts": [
    [
      "Chọn phép thử theo đầu ra",
      "Bender Element (ASTM D8295) đo Vs, cần kiểm tra khoảng cách giữa hai đầu dò và thời điểm đến. Cột cộng hưởng (D4015) dùng tần số cộng hưởng và suy giảm để tìm G, ξ. Ba trục chu kỳ D3999 phục vụ mô đun và cản. D5311 tập trung sức kháng chu kỳ khống chế tải. D8296 dùng cắt đơn giản chu kỳ thể tích không đổi. Kiểm tra phiên bản và phạm vi trước khi lập đề cương."
    ],
    [
      "Mẫu và đường ứng suất",
      "Ghi nguồn, phương, độ ẩm, cấp phối, tỷ trọng, hệ số rỗng và cách chế bị. Khi tái tạo mẫu, xét phân tầng và cấu trúc do lắng. Với TX bão hòa, tăng áp lực ngược có kiểm soát, đo B bằng một bước tăng áp lực buồng khi khóa thoát. Cố kết đến ứng suất và K₀ hoặc tỷ số ứng suất mục tiêu. Chốt biên độ, tải tĩnh, tần số, số chu kỳ và tiêu chí dừng trước khi chạy."
    ],
    [
      "Đo sức kháng và trạng thái",
      "Cyclic DSS mô phỏng cắt đơn giản với xu hướng xoay trục ứng suất. Cắt trực tiếp bằng hộp có mặt cắt cưỡng bức và điều kiện biên khác. Ba trục trạng thái tới hạn dùng nhiều mật độ, p′ và biến dạng đủ lớn để xác lập đường e–ln p′. Cắt sau chu kỳ phải quy định có tái cố kết hay không. Ring shear khảo sát sức kháng dịch chuyển lớn theo cơ chế và điều kiện thoát nước cụ thể."
    ],
    [
      "Đối chiếu và QA/QC",
      "Đối chiếu MASW với Downhole (D7400) và SCPTu. Kiểm tra độ lệch pha kênh đo, độ cứng thiết bị, màng, hiệu chuẩn, nhiệt độ, điều kiện thoát nước và khả năng lặp. Ở DSS giữ thể tích, cần giải thích quy ước suy áp lực nước tương đương từ thay đổi ứng suất đứng. Nộp cả dữ liệu thô, vòng τ–γ, ru–N và tiêu chí xác định CRR."
    ]
  ],
  "math": [
    [
      "Hệ số B của Skempton",
      "B = Δu / Δσ₃",
      "Đo khi tăng đẳng hướng áp lực buồng ở điều kiện không thoát nước. Giá trị gần 1 thường hỗ trợ xác nhận bão hòa cho mẫu mềm, cần xét độ cứng khung và yêu cầu phương pháp."
    ],
    [
      "Vận tốc từ Bender Element",
      "V_S = L_tt / (t_đến − t_trễ)",
      "Ltt là khoảng cách hữu hiệu giữa hai đầu đầu dò sau cố kết. Hiệu chỉnh trễ thiết bị, kiểm tra cực tính và hiệu ứng trường gần."
    ],
    [
      "Ma trận thí nghiệm",
      "N_mẫu = N_{trạng thái} × N_{ứng suất} × N_CSR × N_lặp",
      "Áp dụng khi thiết kế tổ hợp đầy đủ cho một loại phép thử phá hủy, mỗi mẫu chỉ dùng cho một tổ hợp."
    ]
  ],
  "ex": [
    "Thiết kế ma trận DSS minh họa",
    "Chọn 2 trạng thái, 3 mức σ′v0 = 100, 200, 400 kPa và 3 mức CSR = 0,10, 0,15, 0,20. Lặp 2 mẫu mỗi tổ hợp cho 36 mẫu.",
    "Ở 200 kPa, các biên độ τ cần đặt là 20, 30 và 40 kPa. Với tần số giả định 0,5 Hz, 20 chu kỳ kéo dài 40 s.",
    "Một phép kiểm TX riêng có Δσ₃ = 50 kPa và Δu = 48 kPa nên B = 0,96. Đối chiếu tiêu chí chương trình và sự ổn định số đo.",
    "Chạy thử mức trung gian rồi điều chỉnh dải CSR để bao được số chu kỳ mục tiêu. Ghi rõ dạng biến dạng đơn biên hay hai biên khi định nghĩa phá hoại."
  ],
  "pit": "Ưu tiên mặt khe đại diện, hướng cắt, ứng suất pháp và điều kiện khô hoặc ướt. Kết hợp Vs khối đá hiện trường với thí nghiệm vật liệu lấp khe.",
  "tsf": "Bố trí mẫu cho thân đập, nền yếu và các vùng đuôi quặng. Dành một số đường tải độc lập để kiểm định sau hiệu chỉnh.",
  "warn": "Số mẫu trên chỉ minh họa phép lập ma trận. Mức ứng suất, số lần lặp và tiêu chí dừng phải xuất phát từ vấn đề cần kiểm tra.",
  "q": [
    "Muốn xác lập đường CRR–N trong cắt đơn giản chu kỳ, nhóm phép thử nào phù hợp nhất?",
    "Nhiều phép DSS chu kỳ ở các mức CSR khác nhau",
    "Một phép Bender Element",
    "Một phép MASW",
    "0",
    "Cần liên hệ biên độ ứng suất với số chu kỳ đến cùng tiêu chí. Các phép đo Vs không cung cấp trực tiếp quan hệ này."
  ]
},
{
  "id": 26,
  "vi": "Trở kháng và khuếch đại nền",
  "en": "Seismic Wave Propagation, Impedance & Site Amplification",
  "intro": "Vì sao biên độ sóng truyền có thể lớn hơn sóng tới mà năng lượng vẫn bảo toàn?",
  "concepts": [
    [
      "Phương trình sóng SH",
      "Xét chuyển vị ngang u(z,t) trong lớp đồng nhất. Biến dạng γ = ∂u/∂z và τ = Gγ. Cân bằng lực cắt trên lát dz cho ∂τ/∂z = ρ∂²u/∂t². Trong miền điều hòa, nghiệm là tổng hai sóng truyền ngược chiều. Trở kháng Z nối độ lớn ứng suất với vận tốc hạt của một sóng chạy."
    ],
    [
      "Điều kiện qua ranh giới",
      "Lấy sóng tới từ lớp 1 sang 2, chuẩn hóa biên độ vận tốc tới bằng 1. Liên tục vận tốc cho 1 + R = T. Liên tục ứng suất tiếp cho Z₁(1 − R) = Z₂T vì sóng phản xạ đổi hướng. Giải hệ thu hệ số bên dưới. Hệ số phản xạ ứng suất có dấu ngược với hệ số vận tốc."
    ],
    [
      "Mặt tự do và giao thoa",
      "Tại mặt tự do, ứng suất cắt bằng 0, sóng phản xạ cùng dấu chuyển vị với sóng tới nên biên độ mặt bằng hai lần sóng tới. Trong lớp, độ lệch pha tạo giao thoa tăng cường hoặc triệt tiêu. Mô hình nhiều lớp nối trạng thái chuyển vị và ứng suất qua từng lớp bằng ma trận truyền rồi áp điều kiện biên."
    ]
  ],
  "math": [
    [
      "Phương trình sóng cắt",
      "∂²u/∂t² = V_S² ∂²u/∂z²  ·  Z = ρ V_S",
      "Trong lớp đồng nhất đàn hồi, Vs² = G/ρ. Trở kháng có đơn vị Pa·s/m."
    ],
    [
      "Phản xạ và truyền qua",
      "R = (Z₁ − Z₂)/(Z₁ + Z₂)  ·  T = 2Z₁/(Z₁ + Z₂)",
      "Hệ số biên độ chuyển vị hoặc vận tốc của sóng SH tới vuông góc trên biên liên kết hoàn hảo."
    ],
    [
      "Phân chia thông lượng năng lượng",
      "R_E = R²  ·  T_E = (Z₂/Z₁) T²",
      "Trong hai môi trường đàn hồi không tiêu tán, RE + TE = 1 vì thông lượng tỷ lệ với Z nhân bình phương biên độ vận tốc."
    ],
    [
      "Hàm truyền một lớp",
      "H(ω) = 1/[cos(kHₛ) + i (Zₛ/Zᵣ) sin(kHₛ)]",
      "Tỷ số mặt đất trên đá lộ tương đương, Hₛ là chiều dày lớp, k = ω/Vs. Dấu phần ảo tùy quy ước Fourier. Dạng này chưa có cản vật liệu."
    ]
  ],
  "ex": [
    "Sóng đi từ đá vào lớp mềm",
    "Đá có ρ = 2.500 kg/m³, Vs = 1.000 m/s. Đất có ρ = 1.900 kg/m³, Vs = 200 m/s. Z₁ = 2,50 và Z₂ = 0,38 MPa·s/m.",
    "R = 2,12/2,88 ≈ 0,736. T = 5/2,88 ≈ 1,736. Năng lượng phản xạ 54,2% và truyền qua 45,8%.",
    "Với Hₛ = 40 m, f₀ = 200/(4 × 40) = 1,25 Hz. Tại kHₛ = π/2, mô đun hàm truyền lý tưởng = 2,50/0,38 ≈ 6,58.",
    "T = 1,736 mô tả một lần qua biên. H = 6,58 ở cộng hưởng mô tả tổng nhiều lần phản xạ. Không dùng hệ số sau để nhân PGA toàn dải."
  ],
  "pit": "Tại tiếp giáp đá tươi và đới phong hóa, so sánh tỷ số trở kháng với hình dạng nêm phong hóa. Địa hình nghiêng có thể làm sai giả thiết cột đứng.",
  "tsf": "Xem riêng tương phản nền đá–đập và nền đá–đuôi quặng. Dựng cột 1D tham chiếu trước khi phân tích mặt cắt phức tạp.",
  "warn": "Biên độ mặt tự do gấp đôi sóng tới trong bài toán SH lý tưởng. Tỷ số mặt đất trên đá lộ của cột đất thật phụ thuộc tần số.",
  "q": [
    "Nếu Z₁ = Z₂, hệ số phản xạ biên độ bằng bao nhiêu?",
    "1",
    "−1",
    "0",
    "2",
    "Không có tương phản trở kháng nên R = 0 và T = 1."
  ]
},
{
  "id": 27,
  "vi": "Đáp ứng nền tuyến tính và tương đương",
  "en": "Linear & Equivalent-Linear Site Response Analysis",
  "intro": "Làm sao dùng phương pháp tuyến tính khi mô đun và cản lại phụ thuộc biên độ biến dạng?",
  "concepts": [
    [
      "Bài toán tuyến tính",
      "Khai báo chiều dày, khối lượng thể tích, Vs và ξ cho từng lớp. Phân giải bản ghi bằng FFT, giải truyền sóng ở từng tần số với mô đun phức rồi biến đổi ngược. Tính gia tốc tại từng cao độ, biến dạng từ gradient chuyển vị và ứng suất qua quan hệ vật liệu."
    ],
    [
      "Một vòng lặp SHAKE",
      "Khởi tạo Gmax và cản ở biến dạng nhỏ. Tính γmax theo từng lớp rồi chọn γeff đại diện. Từ cùng γeff nội suy đường G/Gmax và đường ξ. Cập nhật cả hai, tính lại Vs và truyền sóng lần nữa. Trong một vòng, mỗi lớp có một bộ thuộc tính cố định cho cả thời sử."
    ],
    [
      "Kiểm tra hội tụ",
      "So sánh G, cản và biến dạng giữa hai vòng tại tất cả lớp. Có thể dùng sai số tương đối cho G và sai số điểm phần trăm cho ξ để tránh chia cho số nhỏ. Đặt dung sai và số vòng tối đa trước, kiểm tra lớp chi phối, nội suy ngoài miền và dao động qua lại. Sau hội tụ, chạy lại với bộ thông số cuối."
    ],
    [
      "Đọc đầu ra",
      "Đối chiếu PGA theo sâu, τmax, γmax, phổ ở đáy và đỉnh, hàm truyền và thời sử. Các đỉnh theo độ sâu có thể không đồng thời. Phép tương đương tuyến tính không trực tiếp dự báo biến dạng dẻo dư hoặc diễn biến áp lực nước theo từng chu kỳ."
    ]
  ],
  "math": [
    [
      "Biến dạng hiệu dụng",
      "γ_eff = r_γ maxₜ ∣γ(t)∣",
      "rγ = 0,65 là một giả thiết thực hành thường gặp để minh họa. Cần kiểm tra phù hợp với tải và phương pháp."
    ],
    [
      "Cập nhật theo biến dạng",
      "G_mới = G_max R(γ_eff)  ·  V_S,mới = √(G_mới/ρ)",
      "R là tỷ số G/Gmax. Cập nhật đồng thời ξ từ đường cản của cùng vật liệu và trạng thái."
    ],
    [
      "Sai số tương đối mô đun",
      "e_G = maxᵢ (∣Gᵢ,mới − Gᵢ,cũ∣ / Gᵢ,cũ)",
      "Lấy cực đại tỷ số theo lớp. Đánh giá đồng thời thay đổi cản và biến dạng, không chỉ số vòng."
    ]
  ],
  "ex": [
    "Lặp một lớp bằng tay",
    "Giả sử ρ = 1.900 kg/m³, Vs ban đầu = 200 m/s. Gmax = 76 MPa. Dùng R = 1/(1 + γeff/0,10%) và ξ = 0,02 + 0,15(1 − R).",
    "Vòng đầu cho γmax = 0,120%. Với rγ = 0,65, γeff = 0,078% nên R = 0,562. G mới ≈ 42,70 MPa và ξ ≈ 8,57%.",
    "Giả sử các lần giải sóng tiếp theo cho γmax lần lượt 0,080%, 0,075% và 0,074%. G cập nhật lần lượt là 50,00, 51,09 và 51,32 MPa.",
    "Hai vòng cuối đổi G khoảng 0,44%, cản từ 6,92% xuống 6,87%. Vs cuối khoảng 164,4 m/s. Chuỗi biến dạng là dữ liệu giả định để minh họa phép lặp."
  ],
  "pit": "Nếu lớp mặt mỏng chịu biến dạng tập trung, thử chia nhỏ lớp và xem biến dạng hội tụ hay chỉ là ảnh hưởng cách chia lớp.",
  "tsf": "Dùng kết quả làm mốc so sánh cho mô hình phi tuyến. Kiểm tra vùng có biến dạng lớn và nhu cầu sinh áp lực nước dư.",
  "warn": "PGA có thể giảm khi nền mềm đi dù biến dạng tăng. Chỉ so PGA có thể bỏ sót vùng chịu biến dạng bất lợi.",
  "q": [
    "Trong một vòng giải tương đương tuyến tính, G và ξ của một lớp thay đổi lúc nào?",
    "Tại mọi bước thời gian",
    "Khi cập nhật giữa các vòng",
    "Chỉ ở đỉnh gia tốc",
    "1",
    "Mỗi lần giải dùng thông số cố định. Hai thông số được chọn lại từ biến dạng đại diện cho vòng kế tiếp."
  ]
},
{
  "id": 28,
  "vi": "Đáp ứng nền phi tuyến",
  "en": "Nonlinear Site Response Analysis",
  "intro": "Điều gì thay đổi khi vật liệu được cập nhật sau từng bước thời gian?",
  "concepts": [
    [
      "Cân bằng rời rạc",
      "Chia cột đất thành phần tử, chuyển cân bằng động sang hệ tọa độ nút. Với kích động nền đồng nhất trong tọa độ tương đối, tải quán tính là −M r a_g. Nội lực được tích phân từ ứng suất tại các điểm vật liệu. Ứng suất phụ thuộc cả biến dạng hiện tại và lịch sử đảo chiều, biến dạng dẻo, áp lực nước."
    ],
    [
      "Tích phân theo thời gian",
      "Sai phân trung tâm dùng chuyển vị hai bước để tính đạo hàm xấp xỉ, hiệu quả khi khối lượng tập trung và bước đủ nhỏ. Newmark-β với β = 1/4 và γ = 1/2 là sơ đồ gia tốc trung bình. Với phi tuyến ẩn cần lặp cân bằng, kiểm tra phần dư lực, độ chính xác và giảm bước khi cần. Phân biệt thuật toán này với mô hình khối trượt Newmark."
    ],
    [
      "Chọn mô hình vật liệu",
      "MKZ và GQ/H mô tả đường xương sống với các ràng buộc khác nhau ở biến dạng lớn. Quy luật Masing hoặc non-Masing xác định vòng dỡ tải. Phân tích tổng ứng suất thông thường mô tả phi tuyến trễ. Nếu cần mô phỏng áp lực nước và suy giảm ứng suất hữu hiệu, chọn mô hình có biến trạng thái và điều kiện thủy lực thích hợp."
    ],
    [
      "Hiệu chỉnh và kiểm định",
      "PM4Sand dành cho cát và đất hạt không dẻo phù hợp. PM4Silt hướng tới bùn và sét ít dẻo trong phạm vi của mô hình. UBCSAND là một họ mô hình cát khác. Hiệu chỉnh bằng thí nghiệm phần tử theo Gmax, CRR–N, vòng τ–γ, ru, co giãn và tải lệch. Kiểm tra độc lập với đường tải chưa dùng để khớp."
    ]
  ],
  "math": [
    [
      "Phương trình động phi tuyến",
      "M ü + C u̇ + f_int(u,s) = −M r a_g(t)",
      "s là tập biến trạng thái, r mô tả hướng kích động. Khi dùng biên ứng suất cần lập tải biên tương thích thay cho dạng kích động nền này."
    ],
    [
      "Sai phân trung tâm",
      "üₙ ≈ (uₙ₊₁ − 2uₙ + uₙ₋₁)/Δt²",
      "Bước thời gian cần thỏa giới hạn ổn định phụ thuộc lưới, vận tốc sóng và sơ đồ. Kiểm tra thêm độ chính xác bằng giảm Δt."
    ],
    [
      "Thay đổi ứng suất hữu hiệu",
      "Δσ′ = Δσ − Δu_w",
      "Viết cho thành phần pháp theo quy ước nén dương, u_w là áp lực nước. Kết hợp cân bằng cơ học với quy luật vật liệu và dòng thấm khi cần."
    ]
  ],
  "ex": [
    "Một bước cập nhật ứng suất",
    "Dùng phần tử đàn dẻo lý tưởng đơn giản có G = 50 MPa, ngưỡng 30 kPa, τ cũ = 20 kPa và Δγ = 0,0004.",
    "Ứng suất thử = 20 + 50.000 × 0,0004 = 40 kPa. Giới hạn về 30 kPa cho phần gia tăng dẻo (40 − 30)/50.000 = 0,0002.",
    "Nếu dỡ tải đàn hồi về ứng suất 0 thì phần biến dạng dẻo tăng thêm 0,02% vẫn còn. Mô hình ví dụ chưa mô tả phát sinh áp lực nước."
  ],
  "pit": "Nếu chuyển động tập trung trên một khe, so mô hình mặt tiếp xúc có trượt và mở khe với giả thiết khối liên tục. Theo dõi dịch chuyển tương đối sau tắt rung.",
  "tsf": "Tạo trạng thái ứng suất và thấm trước rung, kiểm tra biến dạng, áp lực nước, lún và ổn định sau rung. Mô phỏng tái cố kết riêng khi cần.",
  "warn": "Mô hình có vòng trễ đẹp chưa chắc dự báo đúng hóa lỏng hoặc biến dạng dư. Xác định cơ chế nào thực sự được cài trong luật vật liệu.",
  "q": [
    "Để đánh giá sinh áp lực nước dư, thông tin bổ sung nào quan trọng nhất?",
    "Chỉ màu của bản đồ gia tốc",
    "Chỉ phổ đàn hồi 5%",
    "Luật sinh áp lực nước và điều kiện thoát nước đã hiệu chỉnh",
    "2",
    "Cần mô tả đường ứng suất hữu hiệu và cơ chế co giãn của vật liệu theo lịch sử tải."
  ]
},
{
  "id": 29,
  "vi": "Đầu vào động đất và điều kiện biên",
  "en": "Ground Motion Input, Deconvolution & Dynamic Boundary Conditions",
  "intro": "Bản ghi đá lộ 0,30 g có nên gán nguyên dạng vào đáy mô hình hay không?",
  "concepts": [
    [
      "Bốn khái niệm chuyển động",
      "Incident I là sóng đi lên, reflected R là sóng đi xuống. Within W là tổng hai sóng tại một độ sâu trong hệ thật. Outcrop O là chuyển động ở mặt đá lộ giả định khi bỏ lớp phủ. Với SH thẳng đứng trong đá đồng nhất và cùng cao độ tham chiếu, O = 2I. W phụ thuộc phản xạ từ các lớp bên trên."
    ],
    [
      "Truyền thuận và giải ngược",
      "Với hệ tuyến tính, convolution tích chập đầu vào với đáp ứng xung. Trong miền tần số, tích chập thành phép nhân. Deconvolution tìm đầu vào từ chuyển động mục tiêu. Chia cho hàm truyền gần 0 sẽ phóng đại nhiễu. Dùng giới hạn dải tần hoặc điều chuẩn rồi truyền thuận để kiểm chứng. Bài toán phi tuyến thường cần lặp mô phỏng thuận."
    ],
    [
      "Đáy và biên bên",
      "Rigid base áp chuyển động quy định, thường cần chuyển động within tương thích tại độ sâu cắt. Compliant base cho sóng đi ra truyền vào nửa không gian. Quiet boundary dùng bộ cản hấp thụ, gần đúng tốt nhất cho tới vuông góc. Free-field boundary ghép miền chính với cột trường tự do qua chênh vận tốc và lực trường tự do, giúp giảm phản xạ giả ở biên bên."
    ],
    [
      "Kiểm tra trong phần mềm",
      "Trong SHAKE, khai báo đúng lớp và kiểu outcrop hoặc within. Với biên quiet của FLAC, kiểm tra quy tắc vận tốc sang ứng suất và dấu pháp tuyến. Với PLAXIS và QUAKE/W, xác nhận loại chuyển động, hệ số nội bộ và cách đặt biên theo đúng phiên bản. Chạy cột đồng nhất hoặc bài toán một lớp có nghiệm trước khi chuyển sang mặt cắt."
    ]
  ],
  "math": [
    [
      "Sóng tại cao độ tham chiếu",
      "W = I + R  ·  O = 2I",
      "Đại lượng có dấu trong miền thời gian hoặc phức trong miền tần số. Không cộng riêng các trị số đỉnh khác thời điểm."
    ],
    [
      "Truyền ngược có điều chuẩn",
      "Y = H X  ·  X_est = H̅ Y/(∣H∣² + λ²)",
      "H̅ là liên hợp phức, λ dương điều khiển mức giảm khuếch đại nhiễu. Cần kiểm tra sai số tái tạo mục tiêu."
    ],
    [
      "Tải tiếp tuyến ở đáy hấp thụ",
      "τ_app = 2ρ V_S v_inc = ρ V_S v_out",
      "Quy ước tải cho biên nhớt SH tới vuông góc có bộ cản hoạt động. Dấu tùy trục. Đây là lực kích thích trên đơn vị diện tích, chưa trừ phản lực cản."
    ]
  ],
  "ex": [
    "Chuyển vận tốc đá lộ thành ứng suất",
    "Giả sử bản ghi outcrop có PGA = 0,30 g và PGV = 0,25 m/s. Đá tham chiếu có ρ = 2.600 kg/m³, Vs = 1.200 m/s.",
    "Trong giả thiết SH, đỉnh vận tốc sóng tới = 0,125 m/s và đỉnh gia tốc sóng tới = 0,15 g. Hai đỉnh có thể xảy ra khác thời điểm.",
    "Z = 3,12 × 10⁶ Pa·s/m. Đỉnh tải áp vào đáy quiet theo quy ước nêu trên là 2 × 3,12 × 10⁶ × 0,125 = 780 kPa.",
    "Thực hiện phép đổi trên toàn thời sử vận tốc đã xử lý. Đối chiếu chuyển động mặt tự do của cột đá đồng nhất, kể cả thời gian truyền."
  ],
  "pit": "Chọn vị trí đặt đáy tránh vùng đào và đới yếu quan trọng. Thử tăng bề rộng mô hình để đánh giá ảnh hưởng phản xạ bên.",
  "tsf": "Đối chiếu một cột trường tự do ở xa đập với bài toán 1D dùng cùng chuyển động tham chiếu. Kiểm tra trước khi bật phi tuyến.",
  "warn": "Không vừa áp gia tốc cưỡng bức vừa đặt biên quiet lên cùng bậc tự do. Không tự nhân hai lần nếu phần mềm đã đổi từ outcrop.",
  "q": [
    "Nếu O = 2I, có thể kết luận W luôn bằng O/2 không?",
    "Không, W còn phụ thuộc R",
    "Có, ở mọi độ sâu",
    "Có, nếu PGA nhỏ",
    "0",
    "W là tổng I và R có pha. Chỉ khi R bằng 0 tại vị trí xét mới có W = I."
  ]
},
{
  "id": 30,
  "vi": "Chọn mô hình 1D, 2D hay 3D",
  "en": "1D, 2D & 3D Site Response Analysis",
  "intro": "Khi nào sự phức tạp hình học thực sự thay đổi kết quả kỹ thuật?",
  "concepts": [
    [
      "Từ một đến ba chiều",
      "Định luật động lượng cho trường chuyển vị vectơ là ρü = ∇·σ + b. Thay quan hệ ứng suất–biến dạng đàn hồi đẳng hướng và tách biến dạng thể tích với biến dạng cắt thu phương trình Navier–Cauchy. Thu hẹp về chuyển vị ngang chỉ đổi theo chiều sâu sẽ trở lại bài toán SH một chiều."
    ],
    [
      "Chọn lý tưởng hóa",
      "1D phù hợp địa tầng gần ngang, ít biến thiên bên và sóng gần thẳng đứng. 2D biến dạng phẳng (plane strain) cho mặt cắt dài đều theo phương ngoài mặt, với εzz = γxz = γyz = 0 nhưng σzz có thể khác 0. Ứng suất phẳng (plane stress) lại đặt các ứng suất ngoài mặt bằng 0. Sóng SH ngoài mặt là một bài toán 2D riêng. 3D thích hợp khi phương dọc, độ cong hay hai vai cùng chi phối."
    ],
    [
      "Tại sao đỉnh bờ rung mạnh",
      "Phản xạ và nhiễu xạ ở đỉnh, giao thoa giữa sóng tới và sóng tán xạ có thể tăng hoặc giảm đáp ứng tùy hướng và bước sóng. Bồn trầm tích có thể bẫy sóng, tạo sóng mặt từ rìa và kéo dài thời lượng. Đọc tỷ số phổ giữa đỉnh và vị trí tham chiếu theo từng tần số thay vì một hệ số chung."
    ],
    [
      "Kiểm soát sai số số học",
      "Lưới quá thô gây tán sắc số, tức các thành phần tần số truyền với vận tốc pha sai. Chọn fmax cần giữ, Vs thấp nhất tương thích biến dạng và dạng phần tử. Bước thời gian của sơ đồ hiện phụ thuộc kích thước nhỏ nhất và vận tốc lớn nhất, thường liên quan Vp. Kiểm tra bằng tinh lưới, giảm bước, mở rộng biên và so đáp ứng tại cùng tọa độ."
    ]
  ],
  "math": [
    [
      "Phương trình Navier–Cauchy",
      "ρ ü = (λ_L + G) ∇(∇·u) + G ∇²u + b",
      "Vật liệu đồng nhất đàn hồi tuyến tính đẳng hướng. λL là hằng số Lamé, b là lực thể tích. Với phân lớp nên giữ dạng phân kỳ ứng suất."
    ],
    [
      "Kích thước phần tử ban đầu",
      "h ≲ λ_min/10 = V_S,min/(10 f_max)",
      "Quy tắc khởi đầu thường dùng cho phần tử bậc thấp. Cần kiểm tra hội tụ và giới hạn ổn định CFL của thuật toán cụ thể."
    ],
    [
      "Gia tốc trung bình theo khối lượng",
      "a_m(t) = Σ mᵢ aᵢ(t) / Σ mᵢ",
      "Chiếu gia tốc lên cùng phương, giữ dấu và cộng đồng thời tại từng bước. Sau đó mới tìm đỉnh của lịch sử trung bình."
    ],
    [
      "Hệ số khuếch đại phổ đỉnh",
      "A(T) = S_a,đỉnh(T)/S_{a,tham chiếu}(T)",
      "Dùng cùng mức cản, thành phần và loại phổ. Nêu rõ trạm tham chiếu đặt ở đá lộ, trường tự do hay chân đập."
    ]
  ],
  "ex": [
    "Chọn lưới và kiểm tra gia tốc đại diện",
    "Giả sử Vs,min = 150 m/s và muốn giữ đến 10 Hz. Bước sóng nhỏ nhất là 15 m, chọn h ban đầu khoảng 1,5 m hoặc nhỏ hơn.",
    "Nếu tinh lưới còn 0,75 m làm PSA đổi từ 0,54 g sang 0,56 g, chênh lệch so với lưới mịn là 3,57%. Cần so thêm biến dạng, pha và tiêu chí dự án.",
    "Tại một thời điểm, ba vùng có tỷ trọng khối lượng 0,2, 0,3 và 0,5, gia tốc cùng phương 0,60 g, 0,35 g và −0,10 g.",
    "a_m = 0,2 × 0,60 + 0,3 × 0,35 − 0,5 × 0,10 = 0,175 g. Đây là giá trị tức thời. Lặp cho mọi bước để tìm đỉnh."
  ],
  "pit": "Bắt đầu với cột tham chiếu rồi phân tích mặt cắt vuông góc bờ. Xem xét 3D khi có góc lõm của moong, nêm giới hạn theo phương hoặc cấu trúc xiên.",
  "tsf": "So cột giữa thung lũng và mặt cắt cao nhất của đập. Xét 3D nếu vai bất đối xứng, trục cong hoặc chiều dài vùng yếu hữu hạn làm thay đổi cơ chế.",
  "warn": "Gia tốc đỉnh tại một nút, đỉnh trung bình khối lượng và hệ số giả tĩnh là ba đại lượng riêng. Việc lựa chọn hệ số phải xét cơ chế, mức biến dạng cho phép và cơ sở thiết kế.",
  "q": [
    "Điều kiện nào đúng với mặt cắt biến dạng phẳng trong mặt x–y?",
    "σzz luôn bằng 0",
    "εzz bằng 0 nhưng σzz có thể khác 0",
    "Mọi ứng suất cắt trong mặt đều bằng 0",
    "1",
    "Biến dạng ngoài mặt bị ràng buộc có thể sinh ứng suất ngoài mặt. Đây là điểm phân biệt với ứng suất phẳng."
  ]
},
];
