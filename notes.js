const notes = [
{
 "id": 1,
 "title": "Từ chấn tiêu đến bản ghi ở chân và đỉnh bờ",
 "blocks": [
  [
   "P",
   "Nguồn động đất có kích thước",
   "Đặt chấn tiêu ở sâu 8 km, cách trạm 15 km theo phương ngang. Vết vỡ lan từ đó lên một điểm ngay dưới trạm ở sâu 3 km. Khoảng cách đến chấn tiêu là 17 km nhưng khoảng cách tới mặt vỡ không quá 3 km. Phải đọc đúng định nghĩa khoảng cách trước khi nhập số vào mô hình.",
   "Chấn tiêu chỉ đánh dấu nơi bắt đầu vỡ. Nếu vết vỡ lan về trạm, các pha phát muộn hơn có đường đi ngắn hơn, có thể dồn thành một xung vận tốc mạnh. Hiện tượng này gọi là tính định hướng của quá trình vỡ (rupture directivity)."
  ],
  [
   "M",
   "Thời gian đến từ từng phần mặt vỡ",
   "t_j=t_0+\\frac{s_j}{V_r}+\\frac{R_j}{V_s}",
   "sⱼ là quãng đường vỡ đã lan với tốc độ Vr. Rⱼ là khoảng cách từ phần vỡ j đến trạm. Giả thiết vận tốc không đổi trên từng đường."
  ],
  [
   "P",
   "Tách ảnh hưởng của nền",
   "Trong miền tần số, chuyển động ghi tại trạm là tích phổ nguồn, hàm truyền đường đi, nền và đáp ứng máy trong giới hạn tuyến tính. Hai trạm gần nhau, cùng loại máy đã hiệu chỉnh, có thể có phần nguồn và đường đi gần như nhau. Lấy tỷ số phổ sẽ giảm đóng góp chung."
  ],
  [
   "M",
   "Tỷ số phổ trạm đỉnh trên trạm chân",
   "A(f)=\\frac{|\\hat a_{\\mathrm{crest}}(f)|}{|\\hat a_{\\mathrm{toe}}(f)|}",
   "So sánh cùng phương, cùng cửa sổ, có kiểm tra đồng bộ thời gian và dải tần có tín hiệu đủ mạnh."
  ],
  [
   "Q",
   "Chân bờ có luôn là đá gốc tham chiếu tốt không?",
   "Chân bờ cũng có thể chịu phản xạ từ mặt dốc, ảnh hưởng nền phong hóa hoặc rung thiết bị. So với trạm trường tự do trên đá, kiểm tra vị trí lắp và so nhiều sự kiện trước khi gán toàn bộ tỷ số cho địa hình."
  ],
  [
   "E",
   "Hai phần vỡ cách nhau 6 km. Vết vỡ tiến về trạm với Vr = 2,5 km/s, Vs = 3,5 km/s. Chênh lệch thời gian nhận hai xung bằng bao nhiêu?",
   "Phần thứ hai phát muộn 6/2,5 = 2,40 s.",
   "Khi nguồn tiến thẳng về trạm, sóng thứ hai tiết kiệm 6/3,5 = 1,714 s. Hai xung tới cách nhau khoảng 0,686 s.",
   "Nếu mặt vỡ tiến xa trạm, cộng hai số hạng cho 4,114 s. Cùng chiều dài vỡ nhưng độ rộng cụm xung khác hẳn."
  ]
 ]
},
{
 "id": 2,
 "title": "Ứng suất chính, vòng tròn Mohr và góc phá hoại",
 "blocks": [
  [
   "P",
   "Vì sao góc trên vòng Mohr gấp đôi góc thật?",
   "Trong mặt phẳng hai ứng suất chính cực trị, đặt pháp tuyến n = (cos θ, sin θ) với θ đo từ σ₁. Vectơ ứng suất mặt có hai thành phần σ₁ cos θ và σ₃ sin θ. Chiếu lên n được σ₁ cos²θ + σ₃ sin²θ. Chiếu lên tiếp tuyến theo chiều đã chọn được (σ₁ − σ₃) sin θ cos θ.",
   "Dùng công thức góc đôi rồi đặt C = (σ₁ + σ₃)/2 và R = (σ₁ − σ₃)/2. Trừ tâm, bình phương và cộng hai hình chiếu cho phương trình đường tròn."
  ],
  [
   "M",
   "Biến đổi ứng suất trên một mặt",
   "\\sigma_n=C+R\\cos 2\\theta,\\quad \\tau=R\\sin 2\\theta",
   "Khi θ = 0°, ứng suất pháp bằng σ₁ và ứng suất tiếp bằng 0. Khi θ = 45°, độ lớn ứng suất tiếp đạt R."
  ],
  [
   "M",
   "Vòng tròn Mohr hữu hiệu",
   "(\\sigma'_n-C+u_w)^2+\\tau^2=R^2",
   "Với áp lực lỗ rỗng đẳng hướng u và tổng ứng suất cố định, tâm dịch trái một đoạn u, bán kính không đổi."
  ],
  [
   "P",
   "Tiếp xúc với bao bền",
   "Tại tiếp điểm với đường τ = c′ + σ′ tan φ′, bán kính vuông góc đường bao. Góc cực của bán kính là 90° + φ′ nên pháp tuyến quay 45° + φ′/2. Mặt trượt vuông góc pháp tuyến và hợp với σ₁ góc 45° − φ′/2."
  ],
  [
   "T",
   "Ba trạng thái Anderson khi φ′ = 30°",
   "Trạng thái~Trục đứng~Hình học lý tưởng",
   "Thuận~σ₁~Dốc khoảng 60°",
   "Nghịch~σ₃~Dốc khoảng 30°",
   "Trượt bằng~σ₂~Mặt gần đứng"
  ],
  [
   "Q",
   "Khi khai đào làm giảm σ₃, vòng tròn thay đổi ra sao?",
   "Nếu σ₁ giữ nguyên, tâm dịch trái và bán kính tăng. Trường hợp này khác với tăng áp lực nước vì cả kích thước vòng lẫn vị trí tâm đều đổi. Trong bờ thực, các trục chính còn có thể xoay."
  ],
  [
   "E",
   "Với σ₁ = 300 kPa, σ₃ = 100 kPa, θ = 60°, c′ = 10 kPa và φ′ = 30°, tìm áp lực nước gây trượt trên mặt đó.",
   "C = 200 và R = 100 kPa. Góc trên vòng là 120°, nên σₙ = 150 kPa và τ = 86,60 kPa.",
   "Đặt 86,60 = 10 + (150 − u) tan 30°. Giải được u ≈ 17,32 kPa.",
   "Đây là ngưỡng trên mặt đã chọn với ứng suất tổng cố định. Mặt yếu sẵn có theo hướng khác cần một phép chiếu riêng."
  ]
 ]
},
{
 "id": 3,
 "title": "Beachball, ma sát Byerlee và trượt dính",
 "blocks": [
  [
   "P",
   "Từ strike, dip và rake đến cơ chế chấn tiêu",
   "Rake xấp xỉ −90° mô tả trượt thuận, +90° trượt nghịch, 0° hoặc ±180° trượt bằng theo quy ước địa chấn thông dụng. Với nguồn ngẫu lực kép (double couple), biểu đồ beachball biểu diễn các miền cực tính sóng P trên bán cầu tiêu cự. Hai mặt nút chia các miền nén và giãn.",
   "Đối chiếu phân bố dư chấn, vết đứt gãy và dịch chuyển quan trắc để phân biệt mặt thực sự trượt với mặt phụ. Trục P và T của một cơ chế đơn lẻ chỉ là thông tin động học để suy luận trường ứng suất."
  ],
  [
   "M",
   "Tensor mô men của nguồn trượt kép",
   "M_{ij}=M_0(s_i n_j+n_i s_j)",
   "n là pháp tuyến đơn vị, s là hướng trượt đơn vị trong mặt. Đổi vai trò s và n giữ nguyên tensor, giải thích sự mơ hồ của hai mặt nút."
  ],
  [
   "P",
   "Từ ma sát tĩnh đến mất ổn định",
   "Trong thí nghiệm của Byerlee, sức kháng trượt của nhiều loại đá xấp xỉ 0,85σ′ₙ ở dải áp lực đến khoảng 200 MPa và 50 + 0,6σ′ₙ ở dải cao hơn khi mọi ứng suất tính bằng MPa. Độ nhám, sét lấp khe và mức ép rất thấp có thể cho kết quả khác xa. Cần số liệu cắt khe đại diện trước khi dùng cho bờ mỏ.",
   "Trong mô hình lò xo kéo khối, khi trượt thêm dδ, ứng suất dẫn động giảm kₛdδ. Nếu sức kháng giảm nhanh hơn mức giảm tải thì chênh lệch thúc đẩy trượt lớn lên. Sau khi trượt, mặt có thể khóa lại và bắt đầu chu kỳ tích lũy mới (stick–slip)."
  ],
  [
   "M",
   "Độ sụt ứng suất tĩnh",
   "\\Delta\\tau=\\tau_{\\mathrm{before}}-\\tau_{\\mathrm{after}}",
   "Chênh lệch ứng suất cắt trước và sau vỡ trên cùng diện. Giá trị tĩnh này khác với mức giảm sức kháng trong quá trình trượt."
  ],
  [
   "Q",
   "Tại sao bơm nước có thể làm tái hoạt động đứt gãy?",
   "Nếu chỉ tăng áp lực nước, thay đổi Coulomb thuận chiều dự kiến là μΔu. Thay đổi ứng suất tổng do bơm, khai đào hoặc tích nước phải được cộng riêng. Sự trùng thời điểm chưa đủ để kết luận động đất kích thích."
  ],
  [
   "E",
   "Cho Δτ theo chiều trượt = 0,06 MPa, Δσₙ = 0,15 MPa, Δu = 0,08 MPa và μ = 0,6. Xu hướng trượt thay đổi thế nào?",
   "Ứng suất ép hữu hiệu tăng 0,15 − 0,08 = 0,07 MPa.",
   "ΔCFS = 0,06 − 0,6 × 0,07 = +0,018 MPa, tức +18 kPa.",
   "Nếu bỏ qua nước, kết quả sẽ là −30 kPa và đảo dấu kết luận. Dấu dương chỉ xu hướng thay đổi, chưa xác định thời điểm vỡ."
  ]
 ]
},
{
 "id": 4,
 "title": "Phân cực, vận tốc sóng và khúc xạ",
 "blocks": [
  [
   "P",
   "Phân biệt phương truyền với chuyển động hạt",
   "Đặt một dãy mốc thẳng hàng trên đường truyền. Sóng P làm khoảng cách dọc giữa các mốc co giãn. Sóng S làm các mốc lệch ngang tương đối, sinh biến dạng cắt. Với SH, chuyển động vuông góc mặt phẳng tới. Với SV, chuyển động nằm trong mặt phẳng này và vuông góc phương truyền.",
   "Sóng Rayleigh kết hợp chuyển động đứng và ngang trong mặt phẳng truyền, biên độ giảm theo sâu trong bán không gian đồng nhất. Sóng Love cần cấu trúc dẫn sóng phù hợp, có dao động ngang và thường tán sắc. Khác biệt vận tốc pha theo tần số là cơ sở của MASW."
  ],
  [
   "M",
   "Hai vận tốc trong môi trường đàn hồi",
   "V_P^2=\\frac{K+4G/3}{\\rho},\\qquad V_S^2=\\frac{G}{\\rho}",
   "Sóng dọc trong khối liên quan biến dạng thể tích và phần lệch. Sóng ngang chỉ cần độ cứng chống cắt. Chất lỏng có G gần 0 vẫn truyền được sóng áp lực."
  ],
  [
   "P",
   "Tại sao một tia bị bẻ cong?",
   "Viết pha dọc ranh giới là kₓx − ωt. Hai môi trường phải có cùng ω và kₓ tại mọi điểm trên mặt tiếp xúc. Thay kₓ = (ω/V)sin i cho định luật Snell. Nếu môi trường thứ hai nhanh hơn, có góc mà tia truyền cùng mode nằm dọc ranh giới."
  ],
  [
   "M",
   "Góc tới hạn của một mode",
   "i_c=\\arcsin\\left(\\frac{V_1}{V_2}\\right),\\quad V_2>V_1",
   "Khi vượt góc này không còn tia truyền khối cùng mode theo hình học tia đơn giản. Sóng tắt dần gần biên hoặc chuyển mode vẫn có thể xuất hiện."
  ],
  [
   "Q",
   "Vì sao không dùng Vp để suy ngay Vs của đuôi quặng bão hòa?",
   "Vp nhạy với độ cứng thể tích của hỗn hợp nước–khung hạt. Hai lớp có Vp tương tự có thể có độ cứng tiếp xúc hạt rất khác. Đo Vs trực tiếp hoặc kiểm chứng quan hệ theo địa tầng."
  ],
  [
   "E",
   "Sóng SH đi từ lớp Vs = 300 m/s sang đá Vs = 600 m/s. Tính góc truyền khi góc tới 20° và kiểm tra trường hợp 35°.",
   "Góc tới hạn = arcsin(300/600) = 30°.",
   "Ở 20°, sin i₂ = 2 sin 20° ≈ 0,684. Góc truyền ≈ 43,16° đo từ pháp tuyến.",
   "Ở 35°, 2 sin 35° ≈ 1,147, vượt miền của sin. Mô hình tia không cho sóng SH truyền khối đi xa trong môi trường thứ hai."
  ]
 ]
},
{
 "id": 5,
 "title": "Từ mô men đến năng lượng và tần suất lặp",
 "blocks": [
  [
   "P",
   "Các phép đo nhấn mạnh các dải sóng khác nhau",
   "ML dựa vào biên độ hiệu chỉnh suy giảm theo khoảng cách trên máy chuẩn tương đương. mb nhấn mạnh sóng khối chu kỳ ngắn, Ms dùng sóng mặt chu kỳ dài hơn. Khi nguồn lớn lên, cùng dải tần quan sát có thể không còn phản ánh đủ phần trượt trên toàn mặt vỡ. Mw dùng mô men vô hướng nên phù hợp khi so sánh nguồn lớn."
  ],
  [
   "M",
   "Tỷ số mô men của hai sự kiện",
   "\\frac{M_{0,2}}{M_{0,1}}=10^{1.5(M_{w,2}-M_{w,1})}",
   "Trừ hai biểu thức Mw để loại hằng số đơn vị. Tăng 0,2 đơn vị gần như nhân đôi mô men. Tăng 1 đơn vị cho tỷ số khoảng 31,62."
  ],
  [
   "P",
   "Ứng suất biểu kiến và sụt ứng suất",
   "Đặt năng lượng bức xạ thực đo là Es. Tỷ số Es/M₀ cho biết phần năng lượng bức xạ trên một đơn vị mô men. Nhân với độ cứng cắt để đưa về thứ nguyên ứng suất. Hai sự kiện cùng Mw có thể khác Es do tốc độ vỡ và hiệu suất bức xạ. Nếu tính cả Es và M₀ từ cùng một quan hệ kinh nghiệm Mw, ta đã áp đặt một tỷ số gần cố định."
  ],
  [
   "M",
   "Ứng suất biểu kiến",
   "\\sigma_a=\\mu\\frac{E_s}{M_0}",
   "Đại lượng năng lượng quy đổi theo mô men. Muốn suy độ sụt ứng suất tĩnh cần thêm mô hình nguồn và kích thước vùng vỡ."
  ],
  [
   "P",
   "Độ lớn và suất vượt là hai câu hỏi khác nhau",
   "Nếu b = 1 trong mô hình Gutenberg–Richter, tăng ngưỡng từ 6 lên 7 làm số trận vượt ngưỡng giảm mười lần. Mức chuyển động nền cụ thể còn có phân bố điều kiện theo độ lớn, khoảng cách và nền. Bài 14 cộng các đóng góp đó để tìm suất vượt tại công trình."
  ],
  [
   "Q",
   "Hai trận Mw 6 có tương đương một trận Mw 7 không?",
   "Cộng mô men vô hướng của hai trận bằng nhau làm Mw tương đương tăng (2/3)log₁₀2 ≈ 0,201. Giá trị quy đổi khoảng 6,20 chỉ dùng so tổng mô men, chưa mô tả hai lịch sử rung riêng."
  ],
  [
   "E",
   "Đá có μ = 30 GPa. Hai nguồn cùng M₀ = 3 × 10¹⁸ N·m, năng lượng đo lần lượt là 1,5 × 10¹⁴ J và 3 × 10¹⁴ J. So sánh hai nguồn.",
   "Cả hai cho Mw ≈ 6,25 vì M₀ bằng nhau.",
   "Nguồn A cho σa = 30 × 10⁹ × 1,5 × 10¹⁴/(3 × 10¹⁸) = 1,5 MPa. Nguồn B cho 3,0 MPa.",
   "Nguồn B có năng lượng bức xạ gấp đôi. Để suy mức rung tại mỏ vẫn phải xét đường truyền, hướng và nền."
  ]
 ]
},
{
 "id": 6,
 "title": "Tích phân từng mẫu và phân biệt các loại đỉnh",
 "blocks": [
  [
   "P",
   "Tại sao đường gia tốc trở về 0 nhưng vận tốc vẫn khác 0?",
   "Gia tốc đo độ dốc của đường vận tốc. Khi gia tốc về 0, vận tốc chỉ ngừng thay đổi. Muốn vận tốc cuối bằng đầu, diện tích dương và diện tích âm của gia tốc phải triệt tiêu. Để chuyển vị cũng trở về ban đầu cần thêm một điều kiện trên diện tích của đường vận tốc.",
   "Xét chuyển động bắt đầu ở trạng thái nghỉ. Thay tích phân gia tốc vào tích phân vận tốc rồi đổi thứ tự tích phân. Mẫu gia tốc xuất hiện sớm góp vào chuyển vị trong khoảng thời gian dài hơn. Vì vậy một sai số nhỏ ở đầu bản ghi có thể tạo ra độ trôi đáng kể."
  ],
  [
   "M",
   "Chuyển vị từ tích phân có trọng số",
   "u(t)=u_0+v_0t+\\int_0^t(t-s)a(s)\\,ds",
   "Trọng số t − s có đơn vị giây. Khi a là hằng số thì tích phân bằng at²/2."
  ],
  [
   "P",
   "Phương chuyển động quyết định giá trị đỉnh",
   "Nếu trục x dọc phương Đông và y dọc phương Bắc, để tìm tải theo phương nghiêng θ từ x về y, chiếu từng cặp mẫu đồng bộ lên phương đó. Lấy đỉnh sau khi chiếu. Phân biệt với căn bậc hai tích hai PGA thành phần, đại lượng không giữ pha."
  ],
  [
   "M",
   "Chiếu gia tốc theo phương quan tâm",
   "a_\\theta(t)=a_x(t)\\cos\\theta+a_y(t)\\sin\\theta",
   "Đối với một bờ mỏ, cần khai báo hướng dương. Đảo dấu có thể làm thay đổi kết quả tích phân trượt một chiều."
  ],
  [
   "Q",
   "PGA và gia tốc giả tĩnh có thể dùng thay nhau không?",
   "PGA là một đỉnh rất ngắn ở vị trí đo. Hệ số kh đại diện một tải quán tính tương đương cho cơ chế trượt và mục tiêu biến dạng đã chọn. Cần xét chiều cao, độ cứng, phân bố khối lượng, thời lượng và phương pháp đánh giá. Xem thêm Bài 20 và 30."
  ],
  [
   "E",
   "Lấy Δt = 0,1 s, gia tốc tại ba mẫu là 0, 2, 0 m/s². Bắt đầu từ nghỉ. Tính bằng hình thang.",
   "Đoạn đầu cho v₁ = (0 + 2) × 0,1/2 = 0,10 m/s. Đoạn sau cho v₂ = 0,20 m/s.",
   "u₁ = (0 + 0,10) × 0,1/2 = 0,005 m. u₂ = 0,005 + (0,10 + 0,20) × 0,1/2 = 0,020 m.",
   "Cuối đoạn a = 0 nhưng v vẫn bằng 0,20 m/s. Ba mẫu mới mô tả một xung dương. Không suy chuyển vị dư của nền từ phần bản ghi này."
  ]
 ]
},
{
 "id": 7,
 "title": "Pha, tần số trội và cách đọc bản ghi Kobe",
 "blocks": [
  [
   "P",
   "Khi các đỉnh phổ giống nhau",
   "Xét hai thành phần cos có cùng biên độ A ở 1 và 2 Hz. Nếu cùng pha tại t = 0, tổng bằng 2A. Đổi pha của thành phần thứ hai đi π, tổng ở thời điểm đó bằng 0. Biên độ Fourier hai thành phần vẫn giữ nguyên. Đây là lý do hai chuyển động có FAS gần giống nhau vẫn có thể tạo xung khác nhau.",
   "Để xác định dải chi phối chứ không chỉ một ô phổ, có thể lập chu kỳ trung bình có trọng số theo bình phương biên độ. Phải công bố dải tần, cách làm trơn và quy tắc xử lý các ô nhiễu."
  ],
  [
   "M",
   "Chu kỳ trung bình có trọng số",
   "T_m=\\frac{\\sum_k C_k^2/f_k}{\\sum_k C_k^2}",
   "Cₖ là biên độ Fourier trên lưới tần số đều trong dải đã chọn, loại tần số 0. Trung bình của 1/f khác nghịch đảo của tần số trung bình."
  ],
  [
   "P",
   "Thực hành đọc bản ghi Kobe 1995",
   "Trong kho COSMOS, KJMA và Takatori là hai trạm của cùng sự kiện nhưng vị trí và nền khác nhau. Chọn một trạm, đọc phương thành phần, đơn vị, khoảng lấy mẫu và trạng thái hiệu chỉnh. Đánh dấu khoảng có xung vận tốc mạnh trước khi xem FAS.",
   "Lập hai bản so sánh theo cùng cách xử lý. Bản thứ nhất giữ biên độ thật. Bản thứ hai chuẩn hóa về cùng PGA để cô lập khác biệt dạng sóng. So PGV, D5–95 và PSA trên dải chu kỳ công trình. Con số trong bài tập sau dùng tín hiệu tổng hợp."
  ],
  [
   "T",
   "Ba đỉnh dễ bị đọc lẫn",
   "Đỉnh~Trục ngang~Câu hỏi",
   "PGA~Thời gian~Khi nào nền đạt gia tốc lớn nhất?",
   "FAS~Tần số sóng~Thành phần nào nổi trội trong tín hiệu?",
   "PSA~Chu kỳ dao động tử~Hệ nào có đáp ứng đàn hồi lớn?"
  ],
  [
   "Q",
   "Tăng gấp đôi số điểm FFT có làm tách được hai tần số gần nhau không?",
   "Nếu chỉ chèn thêm số 0, ta nội suy phổ của cùng thời lượng. Để cải thiện khả năng phân biệt các đỉnh gần nhau cần thêm thời gian quan sát hữu ích và cửa sổ phù hợp."
  ],
  [
   "E",
   "Cho hai thành phần 2 Hz và 7 Hz, biên độ lần lượt 0,15 và 0,06 g. Tính Tm.",
   "Tổng trọng số bằng 0,15² + 0,06² = 0,0261.",
   "Tổng có nhân chu kỳ là 0,0225/2 + 0,0036/7 = 0,0117643. Tm = 0,4507 s.",
   "Chu kỳ ứng với đỉnh FAS là 0,50 s. Tm nhỏ hơn vì thành phần 7 Hz cũng đóng góp."
  ]
 ]
},
{
 "id": 8,
 "title": "Từ gia tốc đồ đến D5–75, D5–95 và chu kỳ tương đương",
 "blocks": [
  [
   "P",
   "Đọc đường tích lũy bằng tay",
   "Trong hình tương tác, giá trị tuyệt đối của gia tốc theo đơn vị g bằng 0,1 trong 2 s, nghỉ một khoảng rồi bằng 0,2 trong 3 s. Vì bình phương gia tốc không phụ thuộc dấu, diện tích tích lũy chưa nhân hệ số lần lượt tăng 0,02 và 0,12 g²·s. Cụm thứ hai chỉ dài hơn 50% nhưng đóng góp năng lượng theo chỉ số này gấp sáu lần.",
   "Chia từng diện tích tích lũy cho 0,14. Ngay trước cụm sau, tỷ lệ đạt 14,29%. Mốc 5% nằm trong cụm đầu. Mốc 75% và 95% phải tìm từ phần còn thiếu trong cụm sau."
  ],
  [
   "M",
   "Nội suy thời điểm đạt phân vị",
   "t_p=t_j+\\frac{p-F_j}{F_{j+1}-F_j}\\Delta t",
   "Chọn đoạn tăng có Fⱼ ≤ p < Fⱼ₊₁. Nếu p trùng một đoạn nằm ngang, dùng quy ước lần đầu chạm mức p để tránh chia 0."
  ],
  [
   "T",
   "Tính thời điểm với khoảng nghỉ 4 s",
   "Mốc~Diện tích yêu cầu~Phép tính~Thời điểm",
   "5%~0,007~0,007/0,01~0,70 s",
   "75%~0,105~6 + 0,085/0,04~8,125 s",
   "95%~0,133~6 + 0,113/0,04~8,825 s"
  ],
  [
   "P",
   "Đếm tải theo cơ chế vật liệu",
   "Từ τ(t), tách thành phần tĩnh trước khi nhận diện các điểm đảo chiều. Đếm các vòng đóng và nửa vòng còn lại theo cùng quy tắc. Nếu Nf = C/τᵐ, tổng tỷ phần tổn thương nᵢ/Nf,ᵢ cho phép quy về số chu kỳ ở một biên độ chuẩn. Quy luật cộng tuyến tính này không giữ thứ tự tải và sự tiêu tán áp lực nước trong khoảng nghỉ."
  ],
  [
   "M",
   "Cộng tỷ phần tổn thương",
   "\\mathcal D=\\sum_i\\frac{n_i}{N_{f,i}}=\\frac{N_{\\mathrm{eq}}}{N_{f,\\mathrm{ref}}}",
   "Đường sức kháng dùng để suy Nf phải có cùng tiêu chí phá hoại, trạng thái ứng suất và điều kiện thoát nước với bài toán."
  ],
  [
   "Q",
   "Kéo dài khoảng yên có làm tăng mọi chỉ số thời lượng không?",
   "Với ví dụ này, tăng khoảng yên 3 s làm bracketed và D5–95 cùng dài thêm 3 s. Uniform quanh ngưỡng 0,05 g giữ nguyên. IA cũng giữ nguyên vì đoạn thêm có a = 0."
  ],
  [
   "E",
   "Có 2 chu kỳ 60 kPa, 8 chu kỳ 30 kPa. Lấy τref = 60 kPa. So sánh m = 2 và m = 4.",
   "Với m = 2, Neq = 2 + 8 × 0,5² = 4 chu kỳ.",
   "Với m = 4, Neq = 2 + 8 × 0,5⁴ = 2,5 chu kỳ.",
   "Cùng một lịch sử ứng suất có số chu kỳ tương đương khác nhau khi đường sức kháng đổi dốc. Ghi rõ cả m và τref khi báo cáo."
  ]
 ]
},
{
 "id": 9,
 "title": "Từ một xung đơn đến Arias, CAV và trượt Newmark",
 "blocks": [
  [
   "P",
   "Dẫn xuất từ tích phân theo từng đoạn",
   "Nếu gia tốc biểu diễn bằng b(t) lần g, thay a = gb vào IA. Một thừa số g bị khử, còn lại πg/2 nhân diện tích dưới b². Với đoạn b không đổi, diện tích bằng b² nhân thời gian. Khi b biến thiên tuyến tính giữa hai mẫu, tích phân bình phương có thể tính chính xác thay cho hình thang trên a²."
  ],
  [
   "M",
   "Tích phân chính xác cho một đoạn gia tốc tuyến tính",
   "\\int_{t_i}^{t_{i+1}}a^2dt=\\frac{\\Delta t}{3}(a_i^2+a_i a_{i+1}+a_{i+1}^2)",
   "Viết a = aᵢ + (aᵢ₊₁ − aᵢ)s rồi tích phân s từ 0 đến 1. Nếu a đổi dấu, tính CAV bằng cách tách tại điểm 0."
  ],
  [
   "P",
   "Kiểm tra năng lượng trong lớp đất",
   "Đường τ–γ cho công tiêu tán trên một đơn vị thể tích. Chia công tích lũy cho ứng suất hữu hiệu ban đầu tạo đại lượng không thứ nguyên. Đối chiếu với thí nghiệm ở cùng trạng thái và cùng tiêu chí ru hay biến dạng để đánh giá xu hướng. Không đổi trực tiếp IA tính bằng m/s thành công tiêu tán của đất."
  ],
  [
   "M",
   "Công trễ chuẩn hóa",
   "W^*=\\frac{\\sum_j\\left|\\oint_j\\tau\\,d\\gamma\\right|}{\\sigma'_{v0}}",
   "Cần thống nhất cách tách vòng và trạng thái tham chiếu. Khi vòng hở, tích phân công còn chứa thay đổi năng lượng dự trữ."
  ],
  [
   "P",
   "Khi nào có chuyển vị trượt?",
   "Trong mô hình khối trượt một chiều, chọn gia tốc quán tính dương theo chiều trượt. Khi khối nghỉ, nó chỉ khởi động nếu tải vượt gia tốc chảy ay. Khi đã trượt, tích phân a − ay kể cả phần giảm tốc cho đến khi vận tốc về 0. Các hồi quy dùng IA để sàng lọc có độ phân tán và phạm vi hiệu chỉnh riêng."
  ],
  [
   "Q",
   "Hai xung đối dấu có cùng IA và CAV có cho cùng chuyển vị không?",
   "Đổi dấu toàn lịch sử giữ cả hai tích phân. Với khối trượt một chiều đang nghỉ, đổi từ xung thuận sang xung nghịch có thể ngăn khối khởi động. Hướng và trình tự tải vẫn quan trọng."
  ],
  [
   "E",
   "Lấy ay = 0,10 g. Gia tốc dẫn động bằng 0,20 g trong 0,20 s rồi về 0. Tính chuyển vị một chiều đến khi dừng.",
   "Trong 0,20 s đầu, gia tốc tương đối = 0,981 m/s². Vận tốc cuối xung = 0,1962 m/s và quãng trượt = 0,01962 m.",
   "Sau xung, khối giảm tốc 0,981 m/s² trong 0,20 s. Diện tích tam giác vận tốc còn lại bằng 0,01962 m.",
   "Tổng trượt = 39,24 mm. Nếu chỉ tích phân trong thời gian vượt ngưỡng, kết quả bị thiếu một nửa ở ví dụ này."
  ]
 ]
},
{
 "id": 10,
 "title": "Hiệu chỉnh đường nền, chọn tần số cắt và khớp phổ",
 "blocks": [
  [
   "P",
   "Xác định lỗi trước khi lọc",
   "Vẽ a, v và u trên cùng trục thời gian. Nếu v trôi tuyến tính ở đoạn yên sau sự kiện, kiểm tra độ lệch hằng của gia tốc. Nếu dốc v thay đổi đột ngột, kiểm tra sự đổi điểm 0 khi rung mạnh. Một đường thẳng khớp trên toàn bản ghi có thể loại cả chuyển động dài chu kỳ thực.",
   "Trong miền tần số, lấy tích phân tương ứng chia cho iω ngoài tần số 0. Khi tích phân hai lần, sai số gia tốc cùng biên độ tại 0,1 Hz gây sai số chuyển vị gấp 100 lần tại 1 Hz. Đây là cơ sở vật lý của kiểm tra đường nền."
  ],
  [
   "M",
   "Biến đổi từ phổ gia tốc sang chuyển vị",
   "\\hat u(\\omega)=-\\frac{\\hat a(\\omega)}{\\omega^2},\\qquad \\omega\\ne0",
   "Giả thiết biên thời gian được xử lý phù hợp. Thành phần DC và điều kiện đầu cần xử lý riêng."
  ],
  [
   "P",
   "Từ mục tiêu phổ đến hệ số tối ưu",
   "Trên một dải chu kỳ, đặt sai số bằng ln(s Saᵢ) − ln(Stᵢ). Tối thiểu hóa tổng bình phương có trọng số theo ln s. Đạo hàm bằng 0 cho ln s là trung bình có trọng số của log tỷ số mục tiêu trên bản ghi. Đây là một hệ số chung, nên các chỗ lệch hình dạng vẫn còn."
  ],
  [
   "M",
   "Tỷ lệ hóa nhiều chu kỳ",
   "\\ln s=\\frac{\\sum_i w_i\\ln(S_{t,i}/S_{a,i})}{\\sum_i w_i}",
   "Áp dụng cho tung độ dương ở cùng cản và cùng quy ước phương. Khi chọn bản ghi cần xét thêm độ lớn, khoảng cách, nền và thời lượng."
  ],
  [
   "T",
   "Kiểm tra trước và sau xử lý",
   "Thao tác~So sánh~Dấu hiệu cần xem lại",
   "Baseline~Đoạn trước và sau rung~v tiếp tục trôi",
   "Band-pass~FAS tín hiệu và nhiễu~Mất dải chu kỳ quan tâm",
   "Lọc hai lượt~Xung đầu và cuối~Dao động giả ở biên",
   "Spectral matching~PSA, PGV, IA, D5–95~Xuất hiện xung hoặc năng lượng bất thường"
  ],
  [
   "Q",
   "Vì sao cần đệm tín hiệu trước khi lọc zero-phase?",
   "Lọc xuôi và ngược lan ảnh hưởng của đầu mút vào cả hai phía. Đệm thích hợp và kiểm tra phần chuyển tiếp giúp nhận diện hiệu ứng biên. Không có một cặp tần số cắt cố định cho mọi bản ghi."
  ],
  [
   "E",
   "Tại hai chu kỳ, tỷ số phổ mục tiêu trên phổ bản ghi bằng 2,0 và 1,125 với trọng số bằng nhau. Hệ số nào tối ưu trong miền log?",
   "ln s = [ln 2 + ln 1,125]/2. Suy ra s = √(2 × 1,125) = 1,5.",
   "Sau nhân, phổ bằng 75% và 133,33% mục tiêu. Sai số log có độ lớn bằng nhau và trái dấu.",
   "Nếu dải sai số cho phép không thỏa, xem lại lựa chọn bản ghi hoặc khớp phổ có kiểm soát và đánh giá lại đặc trưng thời gian."
  ]
 ]
},
{
 "id": 11,
 "title": "Làm sạch danh mục, cắt phân bố Mw và tính suất theo ô",
 "blocks": [
  [
   "P",
   "Khi nào danh mục đủ để suy tần suất?",
   "Một mạng trạm mới có thể ghi thêm nhiều sự kiện nhỏ mà không có thay đổi kiến tạo. Vẽ số sự kiện tích lũy theo thời gian cho từng khoảng độ lớn, so với lịch sử thay đổi mạng và đường log tần suất–độ lớn. Chọn ngưỡng đầy đủ Mc riêng cho từng khoảng thời gian. Độ lớn lớn nhất quan trắc chỉ là một mẫu của quá trình nguồn.",
   "Gộp bản ghi trùng, thống nhất Mw kèm độ phân tán chuyển đổi, gắn cờ nổ mìn và thử nhiều cách tách cụm. Nếu sự kiện M ≥ 4 chỉ được ghi đủ 20 năm còn M ≥ 6 đủ 100 năm, không lấy số sự kiện M ≥ 4 chia cho 100."
  ],
  [
   "M",
   "Ước lượng b cho danh mục phân lớp đều",
   "b\\simeq\\frac{\\log_{10}e}{\\bar M-(M_c-\\Delta M/2)}",
   "Dạng cực đại hợp lý xấp xỉ với độ lớn làm tròn bước ΔM, ngưỡng đầy đủ Mc và đuôi mũ chưa cắt trên. Kiểm tra độ ổn định khi thay Mc."
  ],
  [
   "P",
   "Chuẩn hóa phân bố có giới hạn",
   "Chia số trận vượt m cho số trận vượt Mmin trong quan hệ Gutenberg–Richter. Đặt β = b ln 10 để đưa về dạng mũ. Loại khối lượng xác suất vượt Mmax, rồi chia phần còn lại cho tổng mới để tích phân mật độ bằng 1."
  ],
  [
   "M",
   "Mật độ Mw cắt hai đầu",
   "f_M(m)=\\frac{\\beta e^{-\\beta(m-M_{\\min})}}{1-e^{-\\beta(M_{\\max}-M_{\\min})}}",
   "Áp dụng khi Mmin ≤ m ≤ Mmax. Ngoài đoạn này mật độ bằng 0. Nhân xác suất trong mỗi ô với suất sự kiện của cả nguồn."
  ],
  [
   "T",
   "Khoảng cách nào đi với dữ liệu nào?",
   "Ký hiệu~Điểm hoặc mặt đo tới~Ghi chú",
   "Repi~Chấn tâm~Chiếu trên mặt bằng",
   "Rhyp~Chấn tiêu~Khoảng cách trong không gian",
   "Rjb~Hình chiếu mặt vỡ~Có thể bằng 0",
   "Rrup~Mặt vỡ hữu hạn~Phụ thuộc hình học và độ sâu",
   "Rx~Vết kéo dài của cạnh trên~Khoảng cách có dấu theo quy ước GMM"
  ],
  [
   "Q",
   "Nếu chưa biết đứt gãy nào hoạt động tại Việt Nam thì đặt nguồn vùng thế nào?",
   "Rà soát hệ kiến tạo, địa chấn đã định vị và sai số, loại nguồn, mức độ đầy đủ. Xây các phương án ranh giới và mức phân bổ suất cho đứt gãy đã mô hình hóa riêng. So tổng suất theo cấp độ lớn với danh mục để phát hiện thiếu hoặc đếm đôi."
  ],
  [
   "E",
   "Giả sử b = 1, Mmin = 5, Mmax = 7 và suất nguồn 0,11/năm. Chia thành hai ô 5–6 và 6–7.",
   "Khối lượng còn lại đến M7 là 1 − 10⁻² = 0,99.",
   "Ô đầu có xác suất (1 − 0,1)/0,99 = 0,9091. Ô sau có xác suất (0,1 − 0,01)/0,99 = 0,0909.",
   "Nhân 0,11 cho hai suất lần lượt 0,10 và 0,01/năm. Tổng hai ô trở lại đúng 0,11/năm."
  ]
 ]
},
{
 "id": 12,
 "title": "Dẫn xuất dạng GMPE và tính từ nguồn tới phân vị",
 "blocks": [
  [
   "P",
   "Từ lan truyền đến phương trình hồi quy",
   "Với sóng khối lan đều trong không gian, năng lượng phân bố trên mặt cầu có diện tích tỷ lệ R². Khi thông lượng tỷ lệ bình phương biên độ, biên độ giảm gần 1/R. Sóng mặt trong mô hình đơn giản lan trên chu vi nên có thể gần 1/√R. Hấp thụ bên trong lại làm giảm biên độ theo hàm mũ, mạnh hơn ở tần số cao nếu Q không đổi."
  ],
  [
   "M",
   "Suy giảm biên độ ở một tần số",
   "A(f,R)=A_0(f)\\left(\\frac{R}{R_0}\\right)^{-b}\\exp\\left[-\\frac{\\pi f(R-R_0)}{Q V}\\right]",
   "R₀ và R dùng cùng đơn vị chiều dài, V là vận tốc cùng hệ đơn vị. Lấy ln tạo một hạng ln R và một hạng tuyến tính theo R."
  ],
  [
   "P",
   "Hiệu ứng độ lớn và bão hòa gần nguồn",
   "Hàm độ lớn có thể dùng độ dốc khác nhau hai phía một độ lớn bản lề. Với R hiệu dụng bằng căn của R² + h², h giữ mô hình hữu hạn gần nguồn. GMM hiện đại có thể cho h phụ thuộc độ lớn. Tham số h kinh nghiệm không nhất thiết bằng độ sâu chấn tiêu.",
   "Ví dụ mô hình học tập sau có A₀ tính bằng g tại M6, R hiệu dụng 10 km và Vs30 = 760 m/s. Dùng A₀ = 0,25 g cho PGA hoặc 0,50 g cho PSA tại 0,8 s. Hệ số được chọn để học cách thay số, không lấy từ NGA-West2."
  ],
  [
   "M",
   "Mô hình minh họa có thành phần nền",
   "\\ln\\frac{Y_{50}}{A_0}=0.9(M-6)-\\ln\\frac{R_e}{10}-0.003(R_e-10)-0.25\\ln\\frac{V_{S30}}{760}",
   "Rₑ = √(R² + 6²) tính bằng km. Cơ chế trượt bằng được dùng làm mốc. Một mô hình thực phải dùng đúng hệ số riêng cho từng chu kỳ và chức năng hiệu chỉnh nền phi tuyến."
  ],
  [
   "T",
   "Bốn mô hình NGA-West2 thường được đối chiếu",
   "Mô hình~Khoảng cách cần chú ý~Kiểm tra thêm khi triển khai",
   "ASK14~Rrup, Rjb, Rx~Cánh treo, hình học đứt gãy, nền",
   "BSSA14~Rjb~Cơ chế, vùng, hiệu ứng nền",
   "CB14~Rrup, Rjb, Rx~Độ sâu bồn và cánh treo",
   "CY14~Rrup, Rjb, Rx~Đỉnh mặt vỡ, nền, hình học"
  ],
  [
   "Q",
   "Có thể lấy bốn mô hình, gán đều 25% để áp dụng cho Việt Nam không?",
   "Trọng số cần cơ sở về miền kiến tạo, giới hạn M–R–Vs30, dữ liệu nền và phần dư địa phương. Kiểm tra phần dư theo sự kiện và trạm để tránh một trận có nhiều trạm chi phối. Gán đều có thể là bài thử độ nhạy, chưa phải lập luận chọn mô hình."
  ],
  [
   "E",
   "Với Mw = 6,5, R = 8 km, Vs30 = 380 m/s, τ = 0,3 và φ = 0,4, tính PGA và PSA trong ví dụ.",
   "Rₑ = √(8² + 6²) = 10 km nên hai hạng khoảng cách bằng 0. Hạng độ lớn = 0,45. Hạng nền = −0,25 ln(0,5) = 0,1733.",
   "Hệ số = exp(0,6233) ≈ 1,865. PGA trung vị ≈ 0,466 g và PSA(0,8 s) ≈ 0,933 g.",
   "σln = 0,5. Ở ε = 1, nhân thêm exp(0,5) cho 0,769 g và 1,538 g. Các con số chỉ thuộc phương trình minh họa."
  ]
 ]
},
{
 "id": 13,
 "title": "Khi kịch bản chi phối thay đổi theo chu kỳ và phân vị",
 "blocks": [
  [
   "P",
   "Quy trình xây phổ tất định",
   "Với từng đứt gãy khả tín, lập tổ hợp hình học, độ lớn và vị trí vỡ có thể cùng xảy ra. Từ đó tính Rrup và các khoảng cách phụ. Không ghép độ lớn của đoạn xa với khoảng cách của một đoạn gần nếu hai điều kiện loại trừ nhau.",
   "Ở mỗi chu kỳ, tính trung vị và độ phân tán cho từng kịch bản với cùng cản, nền và phương ngang. Áp phân vị trước, lấy bao sau. Lưu kèm tên kịch bản chi phối để chọn các bản ghi có phổ và thời lượng phù hợp."
  ],
  [
   "M",
   "Epsilon tại chỗ đổi nguồn chi phối",
   "\\varepsilon_*=\\frac{\\ln(Y_{50,A}/Y_{50,B})}{\\sigma_B-\\sigma_A}",
   "Đặt hai giá trị ln Y bằng nhau. Khi hai sigma bằng nhau, thứ tự trung vị được giữ ở mọi ε chung."
  ],
  [
   "T",
   "Tại sao không thể nhân một hệ số chung cho cả bao?",
   "T (s)~Trung vị A / B (g)~σln A / B~A / B tại ε = 1 (g)~Chi phối",
   "PGA~0,28 / 0,19~0,45 / 0,65~0,439 / 0,364~A",
   "0,2~0,65 / 0,42~0,50 / 0,60~1,072 / 0,765~A",
   "0,8~0,34 / 0,31~0,40 / 0,65~0,507 / 0,594~B",
   "1,0~0,22 / 0,36~0,50 / 0,60~0,363 / 0,656~B"
  ],
  [
   "P",
   "Đọc hai phép so sánh",
   "Đồ thị tương tác giữ sigma đồng nhất để quan sát hiệu ứng phân vị. Bảng này đổi sigma theo nguồn và chu kỳ. Tại 0,8 s, A có trung vị cao hơn nhưng B có đuôi trên rộng hơn nên B có thể chi phối phân vị lớn."
  ],
  [
   "Q",
   "Có nên ép một bản ghi khớp toàn bộ đường bao không?",
   "Đường bao có thể gồm phần ngắn chu kỳ của nguồn gần và phần dài chu kỳ của nguồn lớn ở xa. Khi thời lượng hay xung vận tốc quan trọng, giữ từng họ kịch bản, phân tích riêng và lập bao các đáp ứng kỹ thuật phù hợp."
  ],
  [
   "E",
   "Tại 0,8 s trong bảng, tìm ε khiến A và B bằng nhau. Nếu dùng trung vị của A và σA cho cả hai thì sai bao nhiêu tại ε = 1?",
   "ε* = ln(0,34/0,31)/(0,65 − 0,40) ≈ 0,369.",
   "Ở ε = 1, A cho 0,507 g còn B cho 0,594 g. Chọn A theo trung vị sẽ bỏ sót kịch bản B.",
   "Chênh lệch tương đối so với bao đúng khoảng (0,594 − 0,507)/0,594 = 14,6%."
  ]
 ]
},
{
 "id": 14,
 "title": "Tích phân Cornell–McGuire, cây logic, UHS và phân rã",
 "blocks": [
  [
   "P",
   "Từ một trận đến số lần vượt",
   "Trong một khoảng thời gian ngắn dt, xác suất xảy ra một trận của nguồn i gần bằng νᵢdt. Với mỗi ô độ lớn và khoảng cách, nhân lần lượt với xác suất nằm trong ô và xác suất vượt y trong ô đó. Cộng tất cả xác suất bậc nhất, chia dt rồi cho dt về 0 để được suất vượt. Dùng f(R theo M) khi kích thước vỡ chi phối khoảng cách.",
   "Với quá trình Poisson, chia t thành n khoảng ngắn. Xác suất không vượt xấp xỉ (1 − λt/n)ⁿ. Lấy giới hạn n tăng vô hạn được exp(−λt). Đây là bước chuyển từ số lần kỳ vọng sang xác suất có ít nhất một lần vượt."
  ],
  [
   "M",
   "Phân rã theo ô nguồn, độ lớn và khoảng cách",
   "w_{ijk}=\\frac{\\nu_i p_{ij}\\,p_{ik\\mid j}\\,P(Y>y\\mid m_j,r_k,i)}{\\lambda(y)}",
   "Tổng trọng số các ô đóng góp bằng 1. Khi chia thêm theo ε, tích phân mật độ chuẩn từ ngưỡng ε gây vượt đến giới hạn trên của từng ô."
  ],
  [
   "P",
   "Đọc UHS bằng nội suy log–log",
   "Tại từng T, chọn hai điểm y₁, y₂ trên đường hiểm họa có suất λ₁ và λ₂ bao quanh λ mục tiêu. Nội suy theo logarit của cả hai trục. Lặp lại ở các chu kỳ khác. Đường UHS giữ cố định suất vượt của từng tung độ, chưa mô tả tương quan phổ trong một trận đơn lẻ."
  ],
  [
   "M",
   "Nội suy đường hiểm họa",
   "\\ln y_*=\\ln y_1+\\frac{\\ln(\\lambda_*/\\lambda_1)}{\\ln(\\lambda_2/\\lambda_1)}\\ln\\frac{y_2}{y_1}",
   "Chỉ nội suy trong khoảng có đường cong xác định và hai suất khác nhau. Đơn vị của mọi tung độ cùng một cặp phải thống nhất."
  ],
  [
   "T",
   "Ba đường hiểm họa giả định",
   "Đại lượng~λ = 0,004/năm~λ = 0,001/năm~λ = 0,002/năm",
   "PGA~0,16 g~0,36 g~0,24 g",
   "PSA(0,2 s)~0,36 g~0,81 g~0,54 g",
   "PSA(1 s)~0,12 g~0,27 g~0,18 g"
  ],
  [
   "P",
   "Mean và fractile trên cây logic",
   "Chọn nhánh cho mô hình nguồn, Mmax và GMM. Trọng số đường đi là tích các trọng số có điều kiện. Tại cùng y, suất trung bình là tổng suất nhánh nhân trọng số. Với phân vị, sắp xếp theo suất rồi cộng dồn trọng số. Đảo đường mean hazard nhìn chung khác trung bình các mức chuyển động sau khi đảo từng nhánh."
  ],
  [
   "Q",
   "Phân vị 84% của GMPE và phân vị 84% của hazard tree có cùng ý nghĩa không?",
   "GMPE cho một phân vị của chuyển động ngẫu nhiên có điều kiện theo kịch bản. Phân vị cây logic mô tả bất định nhận thức giữa các mô hình. Ví dụ, một nhánh trung vị của cây vẫn tích phân cả phần dư ngẫu nhiên của GMM."
  ],
  [
   "E",
   "Ở PGA 0,25 g, ba nhánh cho λ = 0,001, 0,002 và 0,005/năm với trọng số 0,2, 0,5 và 0,3. Tính mean, median và phân vị 84%.",
   "Mean = 0,2 × 0,001 + 0,5 × 0,002 + 0,3 × 0,005 = 0,0027/năm.",
   "Trọng số tích lũy là 0,2, 0,7 và 1. Theo phân vị rời rạc, median bằng 0,002/năm, phân vị 84% bằng 0,005/năm.",
   "Ở bảng UHS, 0,002 là trung bình nhân của 0,004 và 0,001. Vì thế tung độ cũng là trung bình nhân, ví dụ √(0,16 × 0,36) = 0,24 g."
  ]
 ]
},
{
 "id": 15,
 "title": "Từ phổ hiểm họa đến ma trận kiểm tra đập và bờ mỏ",
 "blocks": [
  [
   "P",
   "Đặt câu hỏi về chức năng trước khi chọn tải",
   "Tách ba quyết định. Thứ nhất là hậu quả nếu một cơ chế hư hỏng xảy ra. Thứ hai là mức tác động cần đánh giá cho từng thời kỳ. Thứ ba là trạng thái sau rung nào có thể chấp nhận được. Một giá trị PGA đơn lẻ không trả lời đồng thời ba câu hỏi này.",
   "Với một TSF tại Việt Nam, lập hồ sơ phạm vi áp dụng. Đối chiếu phân cấp theo hậu quả trong GISTM, mục tiêu chọn tham số địa chấn của ICOLD Bulletin 148, hướng dẫn đập của CDA và ANCOLD cùng quy định được chọn cho công trình. Ghi phiên bản, định nghĩa, giai đoạn và việc ai phê duyệt tiêu chí. Không suy ra cấp đập từ tên của công trình."
  ],
  [
   "T",
   "Từ câu hỏi vận hành tới bằng chứng cần kiểm tra",
   "Trường hợp~Đầu vào cần xác định~Kết quả để đối chiếu",
   "Vận hành sau OBE~Phổ, trạng thái nước, tổ hợp tải~Hư hỏng sửa được, đường vận hành, chức năng thiết bị",
   "Đánh giá SEE hoặc MDE~Kịch bản và thời sử đại diện~Biến dạng dư, ổn định sau rung, khả năng giữ vật liệu",
   "Đóng cửa thụ động~Hình học cuối, nước dài hạn~Xói tràn, thoát nước, độ bền theo thời gian",
   "Bờ mỏ theo giai đoạn~Cơ chế, thời gian phơi lộ, đường vận tải~Dịch chuyển, vùng ảnh hưởng, khả năng tiếp cận"
  ],
  [
   "M",
   "Khoảng dự trữ hình học sau khi trừ yêu cầu",
   "M_F=F_0-\\Delta s-\\Delta z_w-F_{\\mathrm{req}}",
   "F₀ là khoảng cách đỉnh đến nước ban đầu. Δs dương khi lún, Δzw dương khi nước dâng. Freq phải phản ánh các yêu cầu được duyệt và tránh trừ trùng dự phòng."
  ],
  [
   "P",
   "Đọc PGA 0,33 g thế nào?",
   "Trong ví dụ giả định, đây là 3,2373 m/s² tại cao độ và loại nền đã chỉ định. Để chạy động lực học cần phổ, thành phần, cản, thời sử và vị trí nhập. Để làm giả tĩnh cần căn cứ chọn kh theo cơ chế và mức chuyển vị chấp nhận. Để đánh giá tải chu kỳ cần lịch sử ứng suất tại vùng vật liệu."
  ],
  [
   "Q",
   "Một trận có xác suất vượt 2% trong 50 năm có đồng nghĩa đập có xác suất vỡ 2% không?",
   "Đó là xác suất vượt một mức tải. Xác suất xảy ra trạng thái hư hỏng còn phụ thuộc tính dễ tổn thương theo các mức tải, trạng thái nước, vật liệu và thiết kế. Hậu quả tiếp tục phụ thuộc mức phơi lộ hạ lưu."
  ],
  [
   "E",
   "Giả sử khoảng vượt cao ban đầu 2,0 m, lún đỉnh 0,35 m, nước dâng 0,20 m. Yêu cầu hình học giả định sau tổ hợp là 1,25 m. Tính dự trữ.",
   "Khoảng cách còn lại = 2,0 − 0,35 − 0,20 = 1,45 m.",
   "Dự trữ theo phép kiểm này bằng 1,45 − 1,25 = 0,20 m. Nếu lún cục bộ thêm 0,25 m thì dự trữ xuống −0,05 m.",
   "Kiểm tra điểm thấp nhất dọc đỉnh, nứt và chức năng lọc thoát nước. Không kết luận an toàn công trình từ phép trừ cao độ."
  ]
 ]
},
{
 "id": 16,
 "title": "Sơ đồ lực, hệ quy chiếu và tích phân Duhamel",
 "blocks": [
  [
   "P",
   "Vẽ vật thể tự do trước khi viết phương trình",
   "Tách khối m khỏi nền và lấy chiều dương sang phải. Khi khối dịch sang phải tương đối với nền, lò xo kéo ngược lại với lực −k(x − ug). Bộ cản tác dụng lực −c(ẋ − v_g). Newton dùng gia tốc tuyệt đối ẍ. Viết tổng hai lực cùng ngoại lực bằng m ẍ, rồi thay x = u + ug.",
   "Ở hệ gắn nền, cùng phương trình có tải hiệu dụng p − m a_g. Dấu âm giải thích tại sao khối có xu hướng tụt lại khi nền tăng tốc. Nếu cả nền và vật chuyển động đều với cùng vận tốc, biến dạng lò xo và lực cản đều bằng 0."
  ],
  [
   "M",
   "Gia tốc tuyệt đối tính từ nội lực",
   "a_{\\mathrm{abs}}=\\frac{p}{m}-2\\xi\\omega_n\\dot u-\\omega_n^2u",
   "Chia phương trình cho m và cộng a_g. Đây là phép kiểm tra độc lập với cách cộng gia tốc tương đối vào gia tốc nền."
  ],
  [
   "P",
   "Từ một xung lực đến mọi lịch sử kích động",
   "Một lực rất ngắn có xung lượng J làm vận tốc thay đổi J/m. Sau xung, khối dao động tự do từ điều kiện đầu vận tốc ấy. Với tải bất kỳ, thay J bằng p_eff(s)ds cho từng lát thời gian rồi cộng các nghiệm trễ. Tính chồng chất chỉ đúng với hệ tuyến tính có thông số cố định."
  ],
  [
   "M",
   "Tích phân Duhamel do nền rung",
   "u(t)=-\\int_0^t a_g(s)\\frac{e^{-\\xi\\omega_n(t-s)}\\sin[\\omega_d(t-s)]}{\\omega_d}\\,ds",
   "Hệ dưới tới hạn, ban đầu nghỉ và không có lực ngoài khác. Nếu có điều kiện đầu khác 0, cộng nghiệm tự do của Bài 17."
  ],
  [
   "Q",
   "Nếu tăng cả m và k gấp đôi thì đáp ứng có giống nhau không?",
   "ωₙ giữ nguyên. Nếu giữ ξ, phải tăng c cùng tỷ lệ. Với cùng gia tốc nền và điều kiện đầu, lịch sử u giống nhau nhưng lực ku tăng gấp đôi. Với cùng lực ngoài p, tải p/m lại giảm một nửa."
  ],
  [
   "E",
   "Tại một thời điểm hệ có ωₙ = 10 rad/s, ξ = 5%, u = 0,02 m, u̇ = −0,10 m/s và nền đang có gia tốc +0,30 g. Bỏ ngoại lực.",
   "Thành phần lò xo trên mỗi đơn vị khối lượng bằng −10² × 0,02 = −2,00 m/s². Thành phần cản bằng −2 × 0,05 × 10 × (−0,10) = +0,10 m/s².",
   "Gia tốc tuyệt đối = −1,90 m/s². Gia tốc tương đối = −1,90 − 2,943 = −4,843 m/s².",
   "Kiểm tra dấu bằng cách cộng lại −4,843 + 2,943 = −1,900 m/s². Không cộng trị tuyệt đối của hai đỉnh."
  ]
 ]
},
{
 "id": 17,
 "title": "Nghiệm đặc trưng, góc pha và bốn chế độ cản",
 "blocks": [
  [
   "P",
   "Vì sao xuất hiện số mũ và sin?",
   "Đặt u = exp(st). Sau khi chia cho exp(st), phương trình rút về đa thức bậc hai. Hoàn thành bình phương cho (s + ξωₙ)² = ωₙ²(ξ² − 1). Dấu của vế phải quyết định hệ có dao động qua lại hay không.",
   "Khi 0 < ξ < 1, hai nghiệm là liên hợp phức. Công thức Euler tách số mũ âm chung khỏi cặp sin và cos. Thay t = 0 tìm hệ số cos bằng u₀. Lấy đạo hàm rồi thay vận tốc đầu để tìm hệ số sin B = (v₀ + ξωₙu₀)/ωd."
  ],
  [
   "M",
   "Nghiệm của phương trình đặc trưng",
   "s_{1,2}=-\\xi\\omega_n\\pm\\omega_n\\sqrt{\\xi^2-1}",
   "Khi ξ = 1 có nghiệm kép, nghiệm độc lập thứ hai là t exp(−ωₙt). Khi ξ > 1, cả hai nghiệm thực đều âm."
  ],
  [
   "M",
   "Góc pha của dao động dưới tới hạn",
   "u=A e^{-\\xi\\omega_n t}\\cos(\\omega_dt-\\theta),\\quad \\theta=\\operatorname{atan2}(B,u_0)",
   "A = √(u₀² + B²). Dùng atan2 để nhận đúng góc phần tư. Khi vận tốc ban đầu khác 0, u₀ thường chưa phải là cực trị."
  ],
  [
   "T",
   "Nghiệm tự do theo tỷ số cản",
   "ξ~Dạng nghiệm~Cách nhận biết",
   "0~A cos ωₙt + B sin ωₙt~Không mất năng lượng",
   "0 < ξ < 1~Hàm điều hòa nhân bao mũ~Các đỉnh cùng phía nhỏ dần",
   "1~[u₀ + (v₀ + ωₙu₀)t] exp(−ωₙt)~Nghiệm kép",
   "ξ > 1~A exp(s₁t) + B exp(s₂t)~Hai tốc độ suy giảm"
  ],
  [
   "P",
   "Cản 5% không có nghĩa là mất 5% năng lượng mỗi chu kỳ",
   "Tỷ số hai đỉnh cách nhau một chu kỳ là exp(−δ). Năng lượng tại cực trị tỷ lệ bình phương biên độ nên phần còn lại là exp(−2δ). Ở ξ = 0,05, δ ≈ 0,3146. Sau một chu kỳ, biên độ còn khoảng 73%, năng lượng ở đỉnh còn khoảng 53%."
  ],
  [
   "Q",
   "Vì sao hay thấy cản 5% trong báo cáo phổ?",
   "Đây là mức tham chiếu thường gặp để so đáp ứng các dao động tử đàn hồi. Cản của vật liệu từng lớp, cản của mode toàn đập và cản dùng dựng phổ có mục đích riêng. Phải kiểm tra chú thích từng hình."
  ],
  [
   "E",
   "Hệ không cản có u₀ = 3 mm, v₀ = 40 mm/s, ωₙ = 10 rad/s. Tìm biên độ và thời điểm đạt đỉnh dương đầu tiên.",
   "Hệ số sin = 40/10 = 4 mm. Biên độ A = √(3² + 4²) = 5 mm.",
   "θ = atan2(4,3) = 0,9273 rad. Khi 10t − θ = 0, khối đạt đỉnh đầu tại t = 0,09273 s.",
   "Tại thời điểm này v = 0 và toàn bộ cơ năng của hệ không cản nằm ở lò xo."
  ]
 ]
},
{
 "id": 18,
 "title": "Từ độ cứng động đến cộng hưởng hữu hạn",
 "blocks": [
  [
   "P",
   "Giải bằng số phức",
   "Biểu diễn lực điều hòa bằng phần thực của P₀ exp(iωt), tìm nghiệm riêng cùng tần số. Mỗi đạo hàm tạo thêm iω. Thế vào phương trình, nhóm theo biên độ U được [k − mω² + icω]U = P₀. Chia cả hai vế cho k, thay r = ω/ωₙ và c = 2mξωₙ.",
   "Lấy mô đun để tìm DMF, lấy góc số phức để tìm độ trễ. Khi r nhỏ, đáp ứng gần cùng pha với tải. Khi r = 1, độ trễ bằng 90°. Khi r rất lớn, khối dao động gần ngược pha với lực."
  ],
  [
   "M",
   "Biên độ phức chuẩn hóa",
   "\\frac{U}{P_0/k}=\\frac{1}{1-r^2+2i\\xi r}",
   "Mẫu số chứa phần thực do độ cứng và quán tính cùng phần ảo do cản. Tại r = 1 và ξ dương, chỉ còn phần cản."
  ],
  [
   "P",
   "Đỉnh DMF nằm ở đâu?",
   "Để cực đại DMF, tìm cực tiểu của mẫu bình phương B = (1 − r²)² + 4ξ²r². Đạo hàm cho 4r(r² − 1 + 2ξ²) = 0. Nghiệm dương khác 0 chỉ tồn tại khi ξ nhỏ hơn 1/√2. Tần số này khác tần số dao động tự do có cản ωd."
  ],
  [
   "M",
   "Hệ không cản tại cộng hưởng",
   "u(t)=\\frac{P_0}{2k}\\left[\\sin(\\omega_nt)-\\omega_nt\\cos(\\omega_nt)\\right]",
   "Tải P₀ sin(ωₙt), trạng thái đầu nghỉ. Biên độ tăng theo thời gian chừng nào tải còn tác dụng. Khi dừng tải, dùng u và v hiện tại làm điều kiện đầu của dao động tự do."
  ],
  [
   "P",
   "Hệ chịu chuyển động cưỡng bức ở nền",
   "Từ X = U + Ug, giải trực tiếp được X/Ug = (1 + 2iξr)/(1 − r² + 2iξr). Khi lấy mô đun, hệ số truyền bằng 1 tại r = √2. Đây là mốc của truyền chuyển động tuyệt đối, khác với đỉnh DMF do lực ngoài."
  ],
  [
   "Q",
   "Tại sao một đoạn tải gần cộng hưởng vẫn có thể cho đỉnh nhỏ?",
   "Cần đủ thời gian để các chu kỳ tiếp năng lượng đồng pha. Đoạn tải ngắn, pha đổi, độ cứng giảm hoặc cản tăng đều ảnh hưởng đỉnh. So sánh thanh trượt 1 chu kỳ và 15 chu kỳ trong hình."
  ],
  [
   "E",
   "Tại r = 1, ξ = 5%, tải hình sin từ trạng thái nghỉ tác dụng đúng một chu kỳ. So độ võng cuối chu kỳ với dự báo xác lập.",
   "Với r = 1, nghiệm chuẩn hóa là 10[−cos ωₙt + exp(−0,05ωₙt)(cos ωdt + 0,05ωₙ sin ωdt/ωd)].",
   "Thay ωₙt = 2π và ωdt ≈ 6,2753 cho u/(P₀/k) ≈ −2,70.",
   "Độ lớn tại cuối chu kỳ chỉ khoảng 27% biên độ xác lập 10. Tiếp tục tính dao động tự do để tìm đỉnh sau ngắt tải."
  ]
 ]
},
{
 "id": 19,
 "title": "Dẫn xuất DFT, hệ số chuẩn hóa và phổ công suất",
 "blocks": [
  [
   "P",
   "Vì sao chiếu lên một tần số tách được thành phần đó?",
   "Nhân số mũ phức bậc k với liên hợp bậc m. Nếu k = m, tích bằng 1 trong cả chu kỳ. Nếu k khác m, vectơ pha quay đủ số vòng nguyên nên các phần dương và âm triệt tiêu khi tích phân. Nhân chuỗi Fourier với hàm cơ sở liên hợp và lấy trung bình chỉ còn hệ số của bậc m."
  ],
  [
   "M",
   "Hệ số chuỗi Fourier phức",
   "c_m=\\frac{1}{L}\\int_0^L x(t)e^{-i2\\pi mt/L}\\,dt",
   "Khi L lớn dần, Δf = 1/L nhỏ dần. Tích Lcₘ tương ứng với giá trị biến đổi Fourier trên lưới tần số."
  ],
  [
   "P",
   "Từ tổng Riemann đến DFT",
   "Thay t bằng nΔt và f bằng k/(NΔt). Hai thừa số Δt khử trong số mũ. Tổng xấp xỉ tích phân bằng Δt nhân DFT. Vì vậy FAS có thể được ghi theo đơn vị gia tốc nhân giây, trong khi phổ biên độ điều hòa chuẩn hóa theo 2/N có cùng đơn vị với gia tốc."
  ],
  [
   "M",
   "Tách chỉ số chẵn và lẻ của FFT",
   "X_k=E_k+e^{-i2\\pi k/N}O_k,\\qquad X_{k+N/2}=E_k-e^{-i2\\pi k/N}O_k",
   "E và O là hai DFT dài N/2. Tái sử dụng chúng cho cả hai nửa phổ là ý tưởng của FFT radix-2."
  ],
  [
   "M",
   "Hàm truyền theo phổ chéo và coherence",
   "H_1=\\frac{S_{yx}}{S_{xx}},\\qquad \\gamma^2_{xy}=\\frac{|S_{yx}|^2}{S_{xx}S_{yy}}",
   "Quy ước Syx là trung bình Y nhân liên hợp X. Cần trung bình các cửa sổ hoặc các lần đo. Với chỉ một tích phổ đơn, coherence có thể bằng 1 một cách máy móc."
  ],
  [
   "T",
   "Sửa ảnh hưởng cửa sổ khi có N mẫu",
   "Đại lượng~Mẫu chữ nhật~Hann hoặc cửa sổ w",
   "Biên độ sin đúng ô~2∣Xₖ∣/N~2∣Xwₖ∣/Σwₙ",
   "PSD hai phía~∣Xₖ∣²/(fs N)~∣Xwₖ∣²/(fs Σwₙ²)",
   "DC và Nyquist~Không nhân 2~Không nhân 2"
  ],
  [
   "Q",
   "Làm thế nào kiểm tra FFT bằng Parseval và Arias?",
   "Tính S = Δt Σaₙ² trong miền thời gian và S = (Δt/N) Σ∣Xₖ∣² trên DFT hai phía của cùng dãy. Hai giá trị phải bằng nhau trong sai số số học. Nhân với π/(2g) được IA theo quy tắc tổng chữ nhật. Không so một phía đã nhân đôi biên độ bằng cách bình phương trực tiếp mà thiếu hệ số bù."
  ],
  [
   "E",
   "Lấy mẫu 20 Hz một dao động cos 13 Hz. Tại sao kết quả giống hệt 7 Hz?",
   "Tại mẫu n, pha bằng 2π × 13n/20 = 2πn − 2π × 7n/20.",
   "Cos có chu kỳ 2π và là hàm chẵn nên giá trị bằng cos(2π × 7n/20) ở mọi mẫu.",
   "Trên hình, hai đường tách nhau giữa các dấu chấm nhưng trùng tại từng mẫu. Lọc sau lấy mẫu không phục hồi được tần số gốc."
  ]
 ]
},
{
 "id": 20,
 "title": "Từ gia tốc đồ đến Sd, Sv, Sa, PSV, PSA và năng lượng",
 "blocks": [
  [
   "P",
   "Tính từng tung độ phổ như thế nào?",
   "Hình tương tác dùng hai thành phần 1,5 Hz và 4 Hz có biên độ 0,16 và 0,085 g, cùng nhân sin²(πt/4) trong 4 s đầu. Sau đó đặt gia tốc nền bằng 0 thêm 4 s. Với mỗi T từ 0,04 đến 2 s, lấy m = 1, k = ωₙ², c = 2ξωₙ. Khởi tạo u và v bằng 0, tính gia tốc tương đối từ cân bằng.",
   "Tại một bước h, dùng nghiệm bước cũ dự báo u* = u + hv + h²a/4 và v* = v + ha/2. Phần còn lại phụ thuộc a mới. Thay u mới = u* + h²a mới/4 và v mới = v* + ha mới/2 vào cân bằng để được công thức bên dưới."
  ],
  [
   "M",
   "Bước Newmark gia tốc trung bình",
   "a_{n+1}=\\frac{-a_{g,n+1}-2\\xi\\omega_n v_*- \\omega_n^2u_*}{1+\\xi\\omega_n h+\\omega_n^2 h^2/4}",
   "Sau khi cập nhật u, v, so đỉnh của từng dãy riêng. Hình tính bằng đơn vị gia tốc g chuẩn hóa. Khi tìm chuyển vị theo mét phải đưa đầu vào về m/s²."
  ],
  [
   "P",
   "Tại sao gọi là phổ giả?",
   "Tại cực trị chuyển vị bên trong khoảng tính, vận tốc tương đối bằng 0 nên lực cản nhớt lúc ấy bằng 0. Tuy nhiên gia tốc tuyệt đối có thể đạt cực trị ở một thời điểm khác. Vì thế PSA có thể khác Sa tuyệt đối. Tương tự, PSV dựa vào năng lượng đàn hồi tại Sd, còn Sv đến từ đỉnh của vận tốc tương đối thực."
  ],
  [
   "M",
   "Lực đàn hồi lớn nhất",
   "F_{s,\\max}=kS_d=m\\omega_n^2 S_d=m\\,PSA",
   "Đây là lực phục hồi do biến dạng lò xo. Chiều lực ngược chiều u. Không có một nguồn ngoại lực riêng tên PSA tác dụng để kéo công trình về vị trí cũ."
  ],
  [
   "M",
   "Năng lượng đàn hồi lớn nhất",
   "E_{s,\\max}=\\tfrac12 k S_d^2=\\tfrac12 m\\,PSV^2",
   "Biểu thức này không phải tổng năng lượng tiêu tán hoặc động năng cực đại thực của hệ chịu kích động bất kỳ."
  ],
  [
   "T",
   "Ví dụ cùng T = 0,66 s, hai cách cho dữ liệu",
   "Dữ liệu gốc~Sd~PSV~PSA",
   "Cho Sd = 80 mm~80,0 mm~0,762 m/s~0,739 g",
   "Cho PSA = 0,80 g~86,6 mm~0,824 m/s~0,800 g"
  ],
  [
   "P",
   "Đọc đồ thị ba trục và phổ phi đàn hồi",
   "Trên trục log T và log PSV, đường Sd cố định có phương trình log PSV = log(2πSd) − log T. Đường PSA cố định có log PSV = log(PSA/2π) + log T. Giao điểm xác định ba đại lượng của cùng một dao động tử.",
   "Với hệ đàn dẻo có chuyển vị chảy uy, hệ số dẻo yêu cầu là μ = max∣u∣/uy. Để dựng phổ đẳng dẻo, thử sức kháng, giải lại lịch sử và lặp tới μ mục tiêu ở mỗi chu kỳ. Cần luật dỡ tải để suy chuyển vị dư."
  ],
  [
   "Q",
   "Lực phục hồi có đưa đập TSF trở về hoàn toàn sau động đất không?",
   "Mô hình đàn hồi có cản sẽ trở dần về vị trí cân bằng ban đầu nếu nền ngừng và tải không đổi. Đập thật có thể lún, phát sinh biến dạng dẻo, trượt và tái cố kết. Phổ đàn hồi không cho trực tiếp các thành phần dư này."
  ],
  [
   "Q",
   "Có thể lấy PSA/g làm kh của bờ mỏ không?",
   "PSA/g biểu thị lực đàn hồi chuẩn hóa của một dao động tử tại T và ξ cho trước. kh gắn với tải tương đương trên khối trượt và tiêu chí chấp nhận. Cần xem lịch sử gia tốc trung bình đồng thời như Bài 30 cùng mô hình chuyển vị."
  ],
  [
   "E",
   "Một dao động tử có m = 1.000 tấn, T = 0,66 s và Sd = 80 mm. Tìm lực và năng lượng đàn hồi lớn nhất.",
   "m = 10⁶ kg, ωₙ = 9,51998 rad/s. PSV = 9,51998 × 0,08 = 0,7616 m/s.",
   "PSA = 9,51998² × 0,08 = 7,250 m/s² ≈ 0,739 g. Fmax ≈ 7,25 MN.",
   "Es,max = ½ × 10⁶ × 0,7616² ≈ 290 kJ. Kiểm tra chéo bằng ½ × 7,25 MN × 0,08 m cho cùng 0,290 MJ."
  ]
 ]
},
{
 "id": 21,
 "title": "Đo Vs, suy các hằng số đàn hồi và kiểm tra chất lượng",
 "blocks": [
  [
   "P",
   "Một phép đo thời gian nhỏ có thể gây sai số lớn",
   "Với mẫu Bender Element, xác định khoảng cách giữa hai đầu dò sau cố kết. Trừ thời gian trễ thiết bị. So tín hiệu thuận và đảo cực để nhận diện thành phần S, kiểm tra nhiều tần số phát và hiệu ứng trường gần. Sai số thời điểm đến đi vào mẫu số của Vs, sau đó được bình phương khi tính Gmax."
  ],
  [
   "M",
   "Độ nhạy của Gmax với sai số đo",
   "\\frac{dG_{\\max}}{G_{\\max}}\\simeq\\frac{d\\rho}{\\rho}+2\\frac{dL}{L}-2\\frac{dt}{t}",
   "Lấy vi phân logarit của Gmax = ρ(L/t)². Đây là thay đổi có dấu bậc nhất, chưa phải cách tổ hợp độ lệch chuẩn độc lập."
  ],
  [
   "P",
   "Suy E, K và ν từ hai vận tốc",
   "Nhân bình phương vận tốc P với ρ thu K + 4G/3. Trừ 4/3 lần kết quả từ Vs để tìm K. Dùng quan hệ E = 9KG/(3K + G) rồi thế vào E = 2G(1 + ν) để suy ν. Kiểm tra K dương và điều kiện hai vận tốc đại diện cùng thể tích, hướng và trạng thái thoát nước."
  ],
  [
   "M",
   "Mô đun khối và hệ số Poisson",
   "K=\\rho(V_P^2-\\tfrac43V_S^2),\\quad \\nu=\\frac{V_P^2-2V_S^2}{2(V_P^2-V_S^2)}",
   "Quan hệ đàn hồi đẳng hướng. Trong đất bão hòa, hệ số gần 0,5 suy từ Vp có thể phản ánh đáp ứng ngắn hạn gần không thoát nước."
  ],
  [
   "P",
   "Chọn tương quan khi thiếu phép đo",
   "Có thể thử hàm rỗng F(e) = (a − e)²/(1 + e) trong họ quan hệ Hardin, với a và các hệ số phải hiệu chuẩn. Khi dùng SPT hoặc CPT, thống nhất hiệu chỉnh năng lượng, áp lực và đơn vị của quan hệ gốc. So kết quả trên các khoảng có Vs độc lập để phát hiện sai lệch theo loại đất."
  ],
  [
   "T",
   "Từ tín hiệu đến kiểm tra độc lập",
   "Phương pháp~Đại lượng trung gian~Điểm phải kiểm tra",
   "Bender Element~Thời gian truyền đầu–đầu~Tiếp xúc đầu dò, trễ và cực tính",
   "Resonant Column~Tần số cộng hưởng xoắn~Quán tính đầu máy, điều kiện kẹp",
   "MASW / SASW~Đường cong phân tán~Chọn mode và nghiệm nghịch đảo không duy nhất",
   "Downhole / SCPTu~Chênh thời gian giữa cao độ~Góc tia, vị trí nguồn và độ sâu",
   "Crosshole~Khoảng cách và thời gian liên lỗ~Độ lệch lỗ, ghép nối và phương truyền"
  ],
  [
   "Q",
   "G tính từ đoạn đầu của một vòng CDSS có phải Gmax không?",
   "Đoạn đầu có thể đã chịu biến dạng hữu hạn, ảnh hưởng độ mềm của máy, sai số điểm 0 và lịch sử cố kết. Chỉ gọi là Gmax khi có đủ bằng chứng về miền biến dạng rất nhỏ, ưu tiên đối chiếu phép đo sóng hoặc cộng hưởng."
  ],
  [
   "E",
   "Mẫu dài hữu hiệu 0,10 m, thời gian đến 0,55 ms, trễ thiết bị 0,05 ms. Cho ρ = 1.800 kg/m³ và Vp = 500 m/s.",
   "Thời gian đã sửa = 0,0005 s. Vs = 0,10/0,0005 = 200 m/s. Gmax = 72 MPa.",
   "K = 1.800 × (500² − 4 × 200²/3) = 354 MPa. ν = 170.000/420.000 ≈ 0,405. E = 2 × 72 × 1,405 ≈ 202,3 MPa.",
   "Nếu bỏ trễ, Vs chỉ là 181,82 m/s và Gmax ≈ 59,50 MPa, thấp hơn khoảng 17,4%."
  ]
 ]
},
{
 "id": 22,
 "title": "Từ Hardin–Drnevich đến đường cong Darendeli và Menq",
 "blocks": [
  [
   "P",
   "Suy ngược điểm tham chiếu",
   "Ở nhánh dương, đặt x = γ/γr. Từ τ = Gmax γ/(1 + x), chia cho γ cho độ cứng cát tuyến. Áp quy tắc đạo hàm thương, tử số sau rút gọn là Gmax, mẫu số là (1 + x)². Do đó tại cùng biến dạng, độ cứng tiếp tuyến thấp hơn độ cứng cát tuyến khi x > 0."
  ],
  [
   "M",
   "Từ tỷ số G/Gmax đến biến dạng tham chiếu",
   "\\gamma_r=\\frac{\\gamma}{(1/R-1)^{1/a}},\\quad R=\\frac{1}{1+(\\gamma/\\gamma_r)^a}",
   "Hyperbol hiệu chỉnh có số mũ a. Khi a = 1 thu mô hình cơ bản. Khi a khác 1, không tự suy sức kháng tiệm cận bằng Gmax γr."
  ],
  [
   "P",
   "Darendeli và vai trò của p′",
   "Dạng minh họa của Darendeli dùng PI theo điểm phần trăm, OCR dưới dạng tỷ số, áp lực hữu hiệu trung bình chuẩn hóa bằng áp suất khí quyển. Số mũ a thường lấy xấp xỉ 0,92 trong biểu thức bên dưới. Cần giữ đúng chuẩn hóa ứng suất của bộ hệ số đang dùng."
  ],
  [
   "M",
   "Biến dạng tham chiếu theo Darendeli",
   "\\gamma_r[\\%]=(0.0352+0.0010\\,PI\\,OCR^{0.3246})(p'/p_a)^{0.3483}",
   "p′ là áp lực hữu hiệu trung bình trong quy ước ở đây. Giá trị trả về theo phần trăm. pₐ xấp xỉ 101,3 kPa. Đối chiếu tài liệu phần mềm nếu dùng ứng suất đứng thay thế."
  ],
  [
   "T",
   "Chọn họ đường cong theo dữ liệu",
   "Họ đường cong~Thông tin chi phối~Hạn chế cần kiểm tra",
   "Hardin–Drnevich~Gmax, γr~Khớp đồng thời cản và sức kháng",
   "Vucetic & Dobry~PI và họ đường cong thí nghiệm~Khả năng đại diện trạng thái cụ thể",
   "Darendeli~p′, PI, OCR, f và N cho cản~Phạm vi hiệu chỉnh và đơn vị",
   "Menq~Độ không đều Cu, kích thước hạt, p′~Mẫu hạt thô, ảnh hưởng cỡ hạt lớn"
  ],
  [
   "P",
   "Nội suy để đưa vào SHAKE",
   "Đổi biến dạng về cùng đơn vị. Nếu trục hoành là log γ, lấy tỷ lệ khoảng cách theo log, rồi nội suy R và cản trên cùng khoảng. Không ngoại suy đường về biến dạng rất lớn mà chưa kiểm tra τ = Gsec γ với sức kháng phù hợp và giới hạn mô hình."
  ],
  [
   "Q",
   "Tại sao Gsec có thể giảm dù biến dạng và ứng suất cùng tăng?",
   "Độ cứng là tỷ số. Khi biến dạng tăng gấp đôi nhưng ứng suất chỉ tăng 30%, Gsec mới còn 1,3/2 = 65% giá trị trước. Cần phân biệt mềm hóa theo biên độ và suy giảm qua các chu kỳ ở cùng biên độ."
  ],
  [
   "E",
   "Cho PI = 20, OCR = 1, p′ = pₐ, Gmax = 76 MPa và γ = 0,10%. Tính mô đun theo ví dụ Darendeli.",
   "γr = 0,0352 + 0,001 × 20 = 0,0552%. Tỷ số γ/γr = 1,8116.",
   "R = 1/[1 + (1,8116)^0,92] ≈ 0,367. Gsec ≈ 27,9 MPa.",
   "Ứng suất huy động trên xương sống là 27.900 × 0,001 ≈ 27,9 kPa. Dùng 0,10% cho phép chia hai biến dạng, dùng 0,001 khi tính ứng suất."
  ]
 ]
},
{
 "id": 23,
 "title": "Xử lý một vòng CDSS từ dữ liệu thô đến Gsec và cản",
 "blocks": [
  [
   "P",
   "Bước 1 · Chọn đúng một chu kỳ",
   "Vẽ τ(t), γ(t) và đường τ–γ có thứ tự thời gian. Tách một vòng từ đỉnh dương đến đỉnh dương kế tiếp hoặc hai lần qua mốc cùng chiều. Kiểm tra trôi tâm, cắt đỉnh và lệch pha do kênh đo. Nếu biến dạng tích lũy lớn, diện tích khép vòng nhân tạo có thể làm sai cản tương đương."
  ],
  [
   "M",
   "Biên độ và mô đun từ hai đầu vòng",
   "\\gamma_a=\\frac{\\gamma_+-\\gamma_-}{2},\\quad \\tau_a=\\frac{\\tau_+-\\tau_-}{2},\\quad G_{\\mathrm{sec}}=\\frac{\\tau_a}{\\gamma_a}",
   "Chọn ứng suất tại hai điểm đảo chiều biến dạng để lập cát tuyến nhất quán. Với vòng lệch pha, cực trị ứng suất có thể không cùng thời điểm với cực trị biến dạng."
  ],
  [
   "P",
   "Bước 2 · Tích phân theo thứ tự thời gian",
   "Công trong một khoảng nhỏ là ứng suất trung bình nhân gia số biến dạng có dấu. Cộng hết vòng rồi mới lấy trị tuyệt đối. Sắp xếp các điểm theo γ trước khi tính sẽ phá thứ tự gia tải và dỡ tải. Nếu vòng thực khép kín, có thể nối điểm cuối với điểm đầu."
  ],
  [
   "M",
   "Tích phân hình thang của vòng trễ",
   "\\Delta W\\simeq\\left|\\sum_{j=1}^{n}\\frac{\\tau_j+\\tau_{j+1}}{2}(\\gamma_{j+1}-\\gamma_j)\\right|",
   "Với vòng khép kín, điểm n+1 là điểm 1. τ theo kPa và γ dạng tỷ số cho ΔW theo kJ/m³. Lấy trị tuyệt đối sau khi cộng."
  ],
  [
   "T",
   "Hai vòng giả lập của cùng một mẫu",
   "Chu kỳ~γa~τa~ΔW (kJ/m³)~Gsec~ξeq",
   "1~0,40%~40 kPa~0,120~10 MPa~11,94%",
   "9~2,00%~36 kPa~0,720~1,80 MPa~15,92%"
  ],
  [
   "P",
   "Bước 3 · Masing, Darendeli và Rayleigh",
   "Sau điểm đảo chiều (γc, τc), Masing đặt τ − τc = 2F[(γ − γc)/2] với F là xương sống có dấu. Các vòng lồng nhau cần quy tắc nhớ điểm đảo chiều. Non-Masing hiệu chỉnh nhánh để khớp diện tích thật. Họ Darendeli cộng cản nhỏ Dmin với phần trễ đã hiệu chỉnh theo độ cứng và số chu kỳ."
  ],
  [
   "M",
   "Dạng hiệu chỉnh cản Darendeli",
   "D=D_{\\min}+b\\,R^{0.1}D_{\\mathrm{Masing}},\\quad b=0.6329-0.0057\\ln N",
   "R = G/Gmax. Dmin và DMasing dùng cùng đơn vị. N là số chu kỳ trong mô hình hiệu chỉnh, không tự gán bằng tổng số điểm đảo chiều."
  ],
  [
   "M",
   "Cản nhỏ theo mô hình Darendeli",
   "D_{\\min}[\\%]=(0.8005+0.0129\\,PI\\,OCR^{-0.1069})(p'/p_a)^{-0.2889}(1+0.2919\\ln f)",
   "f nhập theo Hz, dùng trong phạm vi hiệu chuẩn. Ví dụ PI = 20, OCR = 1, p′ = pₐ, f = 1 Hz cho Dmin = 1,0585%."
  ],
  [
   "M",
   "Chọn hai hệ số Rayleigh khi cùng cản mục tiêu",
   "\\alpha=\\frac{2\\xi\\omega_1\\omega_2}{\\omega_1+\\omega_2},\\qquad\\beta=\\frac{2\\xi}{\\omega_1+\\omega_2}",
   "Đặt ξ(ω₁) = ξ(ω₂) và giải hệ hai ẩn. Với f₁ = 1 Hz, f₂ = 5 Hz, ξ = 2%, thu α ≈ 0,2094 s⁻¹ và β ≈ 0,001061 s."
  ],
  [
   "Q",
   "Nếu vòng thứ 9 rộng hơn sáu lần, cản có tăng sáu lần không?",
   "Cản phụ thuộc cả diện tích vòng và năng lượng cát tuyến. Ở bảng này, Ws tăng từ 0,08 lên 0,36 kJ/m³, làm cản tăng từ 11,94 lên 15,92%. Gsec giảm 82% nhưng chưa thể gán toàn bộ thay đổi cho suy giảm vật liệu vì biên độ cũng tăng."
  ],
  [
   "E",
   "Tự tính lại vòng thứ 9 trong bảng và phân biệt Gsec/G₁ với Gsec/Gmax.",
   "γa = 0,02. Gsec = 36/0,02 = 1.800 kPa. Ws = ½ × 36 × 0,02 = 0,36 kJ/m³.",
   "ξeq = 0,72/(4π × 0,36) = 0,1592 = 15,92%. Tỷ số G₉/G₁ = 1,8/10 = 0,18.",
   "Nếu Gmax đo độc lập bằng 60 MPa, R₉ = 1,8/60 = 0,03. Hai tỷ số khác nhau do mẫu số khác nhau."
  ]
 ]
},
{
 "id": 24,
 "title": "Đường ứng suất dạng cánh bướm và suy giảm sức kháng",
 "blocks": [
  [
   "P",
   "Theo dõi p′, q và biến dạng trong cùng chu kỳ",
   "Trong ba trục đối xứng, p′ là trung bình ba ứng suất chính hữu hiệu, q là ứng suất lệch có dấu theo trục đứng và trục ngang quy ước. Vẽ p′ nằm ngang, q thẳng đứng. Khi mẫu bão hòa có xu hướng co mà không thoát nước, áp lực dư tăng và quỹ đạo tiến về bên trái. Khi biến dạng lớn gây giãn nở, p′ có thể phục hồi.",
   "Tải đảo chiều lặp lại quá trình ở nửa mặt phẳng q ngược dấu. Các nhánh mở rồi thu có thể tạo đường dạng cánh bướm điển hình của cyclic mobility. Trong CDSS thường dùng τ–σ′v thay vì tự nhận σ′v là p′. Cần đo đủ các thành phần để suy p′ thực."
  ],
  [
   "M",
   "Đại lượng trong ba trục đối xứng",
   "p'=\\frac{\\sigma'_a+2\\sigma'_r}{3},\\qquad q=\\sigma'_a-\\sigma'_r",
   "Chỉ số a là dọc trục và r là hướng kính. Ở nhánh kéo trục q có thể âm. Không đổi thứ tự trục khi đang theo dõi dấu."
  ],
  [
   "M",
   "Mất độ cứng theo chu kỳ",
   "I_G(N)=\\frac{G_{{\\mathrm{sec}},N}}{G_{{\\mathrm{sec}},1}},\\qquad D_G=1-I_G",
   "So ở biên độ tương đương nếu muốn tách suy giảm theo chu kỳ khỏi phi tuyến do thay đổi biến dạng."
  ],
  [
   "T",
   "Phân biệt cơ chế qua đường đo",
   "Cơ chế~Quan sát điển hình~Câu hỏi tiếp theo",
   "Cyclic softening~Tích lũy biến dạng, giảm sức kháng~Sức kháng sau chu kỳ còn bao nhiêu?",
   "Cyclic mobility~p′ giảm mạnh rồi phục hồi từng đoạn~Biến dạng tăng bao nhiêu mỗi lần đảo chiều?",
   "Flow liquefaction~Tải duy trì lớn hơn sức kháng suy yếu và mất ổn định~Có cơ chế dòng và khối lượng huy động không?",
   "Ratcheting~Tâm vòng dịch dần một phía~Vai trò của ứng suất cắt tĩnh là gì?"
  ],
  [
   "P",
   "Ảnh hưởng ứng suất cắt ban đầu",
   "Đặt τ(t) = τs + τa sin ωt. Nếu τa > ∣τs∣, tải đổi dấu mỗi chu kỳ. Nếu nhỏ hơn, tải duy trì một phía. Hai mẫu cùng CSR nhưng khác α có thể tích lũy biến dạng theo hai cách khác nhau. Ảnh hưởng lên sức kháng còn phụ thuộc trạng thái co giãn và đường tải."
  ],
  [
   "Q",
   "Đất không đạt ru = 1 có thể mất khả năng làm việc trước đó không?",
   "Có. Một giới hạn biến dạng hay tốc độ tích lũy có thể bị vượt trước khi ứng suất hữu hiệu giảm về 0. Báo cáo đồng thời ru, biến dạng một hoặc hai biên, độ lệch tâm vòng và sức kháng sau rung."
  ],
  [
   "E",
   "Thí nghiệm cho Su sau 0, 20 và 50 chu kỳ lần lượt 50, 35 và 25 kPa. Mức ứng suất cắt duy trì là 30 kPa. Diễn giải.",
   "Sau 20 chu kỳ, tỷ lệ giữ sức kháng bằng 35/50 = 70%. Sau 50 chu kỳ còn 25/50 = 50%.",
   "Biên sức kháng cục bộ lần lượt +20, +5 và −5 kPa. Một ngưỡng bị vượt giữa hai lần đo cuối nếu suy giảm liên tục.",
   "Cần mô hình trạng thái ứng suất, phạm vi vùng yếu và cân bằng toàn khối để đánh giá ổn định. Ba mẫu không đủ xác định chính xác chu kỳ vượt ngưỡng."
  ]
 ]
},
{
 "id": 25,
 "title": "Lập đề cương, đọc kết quả và hiệu chỉnh mô hình động",
 "blocks": [
  [
   "P",
   "Tách biến cần đo khỏi biến phải suy",
   "Với CDSS thể tích không đổi, dập chuyển vị đứng bằng hệ điều khiển và theo dõi ứng suất đứng cần thiết. Trong cách mô phỏng không thoát nước bằng thay đổi ứng suất đứng, giảm ứng suất đứng hữu hiệu tương ứng với tăng áp lực nước dư theo giả thiết tương đương. Kiểm tra dấu và cách phần mềm xuất số liệu trước khi tính ru."
  ],
  [
   "M",
   "Áp lực nước tương đương trong DSS thể tích không đổi",
   "\\Delta u_{\\mathrm{eq}}=\\sigma'_{v0}-\\sigma'_v(t),\\quad r_{u,\\mathrm{eq}}=1-\\frac{\\sigma'_v(t)}{\\sigma'_{v0}}",
   "Phép suy này gắn với đường tải tương đương ứng suất tổng đứng không đổi. Nếu có đo trực tiếp áp lực nước trong mẫu kín, ghi rõ kênh đo và điều kiện."
  ],
  [
   "P",
   "Chuyển kết quả ba trục sang thông số cắt",
   "Với ba trục chu kỳ, lập vòng q–εa để suy Esec và công trễ theo quy ước thích hợp. Khi ứng xử gần đẳng hướng và có ν đại diện, Gsec ≈ Esec/[2(1 + ν)]. Nếu biến dạng không thoát nước gần như không đổi thể tích, εr ≈ −εa/2 và biến dạng cắt kỹ thuật cực đại là εa − εr ≈ 1,5εa. Ở biến dạng lớn hoặc đất dị hướng phải đối chiếu với phép đo cắt trực tiếp thích hợp."
  ],
  [
   "M",
   "Biến dạng cắt kỹ thuật cực đại",
   "\\gamma_{\\max}=|\\varepsilon_a-\\varepsilon_r|\\simeq1.5|\\varepsilon_a|",
   "Xấp xỉ cuối dùng giả thiết εa + 2εr = 0. Phân biệt γ kỹ thuật với thành phần biến dạng tensor bằng γ/2."
  ],
  [
   "T",
   "Điểm kiểm soát của chương trình thí nghiệm",
   "Giai đoạn~Thông tin phải lưu~Kiểm tra khi nhận kết quả",
   "Lấy mẫu và chế bị~Độ sâu, phương, e, độ ẩm, phân tầng~Mất hạt mịn, xáo động, mẫu có đại diện không",
   "Bão hòa TX~Back pressure, Δσ₃, Δu và B~Rò rỉ, độ mềm hệ đo, ổn định số đọc",
   "Cố kết~p′, K₀, OCR, thể tích cuối~Mật độ thực khi bắt đầu tải",
   "Gia tải~Tần số, biên độ, α, số chu kỳ~Bám tải, trượt đầu mẫu, lệch pha",
   "Kết thúc~ru, biến dạng, tiêu chí dừng~Cùng quy ước biên độ giữa các mẫu",
   "Sau chu kỳ~Thời gian chờ, thoát nước, hướng cắt~Có tái cố kết trước cắt hay không"
  ],
  [
   "P",
   "Từ thí nghiệm đến tệp thông số",
   "Với mỗi đơn nguyên, so Gmax từ ρVs² với cột cộng hưởng ở cùng ứng suất. Ghép đường G/Gmax và D–γ theo biến dạng. Kiểm tra giao nhau giữa các phép thử và giữ dải bất định. Dùng các mẫu độc lập để kiểm định đường CRR–N và lịch sử ru.",
   "Thí nghiệm ba trục trạng thái tới hạn cần tới đoạn p′, q và thể tích tiến tới ổn định khi tiếp tục cắt. Thí nghiệm ring shear như ASTM D6467 nhằm sức kháng dư thoát nước của đất hạt mịn. Kết quả đó không tự thay cho sức kháng không thoát nước sau hóa lỏng."
  ],
  [
   "Q",
   "Có thể dùng D5311 thay D3999 hoặc D8296 chỉ vì cùng dùng tải chu kỳ không?",
   "D5311 tập trung biểu hiện và sức kháng chu kỳ trong ba trục khống chế tải. D3999 phục vụ mô đun và cản trong thiết bị ba trục. D8296 có đường cắt đơn giản thể tích không đổi. Chọn theo đầu ra, đường ứng suất và mức biến dạng cần tái hiện."
  ],
  [
   "E",
   "Mẫu TX có biên độ q = 60 kPa và εa = 0,10%, giả định gần không đổi thể tích. Mẫu CDSS khác có σ′v0 = 200 kPa và σ′v giảm còn 50 kPa. Đọc hai kết quả.",
   "Ở TX, Esec = 60/0,001 = 60 MPa. Với ν xấp xỉ 0,5, Gsec ≈ 20 MPa.",
   "Kiểm tra qua τmax = q/2 = 30 kPa và γmax ≈ 0,0015. Tỷ số 30/0,0015 cũng cho 20 MPa.",
   "Ở CDSS, Δueq = 150 kPa và ru,eq = 0,75. Không gộp sang mẫu TX nếu trạng thái và lịch sử tải khác nhau."
  ]
 ]
},
{
 "id": 26,
 "title": "Dẫn xuất truyền sóng nhiều lớp từ cặp chuyển vị và ứng suất",
 "blocks": [
  [
   "P",
   "Từ chuyển động của hạt đến ứng suất của sóng chạy",
   "Chọn z dương xuống và phụ thuộc thời gian exp(iωt). Sóng đi lên có u = A exp[i(ωt + kz)]. Lấy đạo hàm theo t cho v = iωu. Đạo hàm theo z cho γ = iku và τ = iGku. Chia hai phương trình, dùng k = ω/Vs và G = ρVs² thu τ/v = Z. Sóng đi xuống đổi dấu k nên đổi dấu tỷ số này.",
   "Tại một điểm trong lớp, cộng vận tốc của hai sóng nhưng lấy hiệu khi tính ứng suất. Đây là cơ sở tách sóng tới và sóng phản xạ nếu biết cả vận tốc lẫn ứng suất đồng thời."
  ],
  [
   "M",
   "Tách hai sóng từ vận tốc và ứng suất",
   "v_i=\\frac12\\left(v+\\frac{\\tau}{Z}\\right),\\quad v_r=\\frac12\\left(v-\\frac{\\tau}{Z}\\right)",
   "Quy ước trong phần này là τ = Z(vi − vr). Đảo trục z hay hướng pháp tuyến mặt biên có thể làm đổi dấu của τ."
  ],
  [
   "P",
   "Vì sao năng lượng tỷ lệ với bình phương vận tốc?",
   "Công suất truyền trên một đơn vị diện tích là tích ứng suất tiếp và vận tốc có dấu thích hợp với hướng pháp tuyến. Với một sóng hình sin biên độ vận tốc V, trung bình cos² trong một chu kỳ bằng 1/2. Thế τ = Zv cho thông lượng trung bình theo độ lớn bằng ZV²/2. Vì trở kháng thay đổi, biên độ truyền lớn hơn biên độ tới vẫn có thể bảo toàn năng lượng."
  ],
  [
   "M",
   "Trạng thái truyền qua lớp dày h",
   "\\begin{bmatrix} U(h) \\\\ \\tau(h) \\end{bmatrix}=\\begin{bmatrix} \\cos kh & \\frac{\\sin kh}{Gk} \\\\ -Gk\\sin kh & \\cos kh \\end{bmatrix}\\begin{bmatrix} U(0) \\\\ \\tau(0) \\end{bmatrix}",
   "Giải U″ + k²U = 0, viết U(z) = C cos kz + D sin kz. Ở đầu lớp C = U(0), D = τ(0)/(Gk). Thế z = h rồi lấy đạo hàm. Mỗi ma trận đàn hồi này có định thức bằng 1."
  ],
  [
   "P",
   "Ghép lớp và áp điều kiện mặt tự do",
   "Tại tiếp giáp hoàn hảo, U và τ liên tục. Nhân lần lượt M₂M₁ cho hai lớp tính từ mặt xuống. Ở mặt tự do đặt τ(0) = 0. Tại đáy, viết U = I + R và τ = iωZᵣ(I − R). Cộng U với τ/(iωZᵣ) cho 2I, chính là chuyển động đá lộ tương đương. Với một lớp, chia hai vế cho U(0) nhận được mẫu số cos kH + iα sin kH."
  ],
  [
   "T",
   "Kiểm tra ba giới hạn của nghiệm một lớp",
   "Điều kiện~Quan hệ pha~Biên độ mặt / đá lộ",
   "f tiến về 0~Cả cột gần đồng pha~1",
   "kH = π/2~Phản xạ tạo bụng ở mặt~1/α",
   "kH = π~Pha đảo dấu tại đáy~1",
   "Z đất = Z đá~Không phản xạ tại tiếp giáp~1 với mọi f khi không cản"
  ],
  [
   "Q",
   "Tại sao mặt tự do có gia tốc lớn mà ứng suất cắt lại bằng 0?",
   "Tại mặt tự do lý tưởng, vận tốc hai sóng cộng cùng dấu còn ứng suất triệt tiêu. Gradient chuyển vị theo sâu bằng 0 ở mặt. Càng xuống dưới, chênh lệch pha có thể làm biến dạng tăng dù gia tốc giảm."
  ],
  [
   "E",
   "Trong đá ρ = 2.500 kg/m³ và Vs = 1.000 m/s, ghi đồng thời v = 0,18 m/s và τ = 150 kPa. Tìm vi, vr và vận tốc đá lộ tương đương.",
   "Z = 2,5 × 10⁶ Pa·s/m. Chia 150.000 Pa cho Z thu 0,06 m/s.",
   "vi = (0,18 + 0,06)/2 = 0,12 m/s. vr = (0,18 − 0,06)/2 = 0,06 m/s.",
   "Vận tốc within là 0,18 m/s, đá lộ tương đương là 2vi = 0,24 m/s. Kiểm tra Z(vi − vr) = 150 kPa."
  ]
 ]
},
{
 "id": 27,
 "title": "Giải bài toán SHAKE một lớp và kiểm tra hội tụ thật",
 "blocks": [
  [
   "P",
   "Bài toán có thể tính lại từng vòng",
   "Đặt H = 40 m, ρ = 1.900 kg/m³, Vs₀ = 200 m/s. Nửa không gian đá có ρᵣ = 2.500 kg/m³ và Vsᵣ = 1.000 m/s. Sóng tới vuông góc. Chuyển động đá lộ điều hòa có biên độ 0,05 g ở 1,25 Hz. Khác với bài lặp giả định ở phần ôn nhanh, hình ở đây giải lại phương trình truyền sóng cho từng vòng.",
   "Bắt đầu từ Gmax = 76 MPa, ξ = 2%. Lấy G* = G(1 + 2iξ), V* = √(G*/ρ), k* = ω/V* và α* = ρV*/Zᵣ. Dùng căn có phần thực dương và cùng quy ước pha như Bài 26. Đặt z = 0 tại mặt và z = H tại đáy."
  ],
  [
   "M",
   "Hàm truyền và biên độ mặt",
   "D=\\cos(k^*H)+i\\alpha^*\\sin(k^*H),\\qquad A_s=\\frac{A_o}{|D|}",
   "Đặt Ao theo m/s² khi tính chuyển vị, hoặc theo g nếu chỉ tính tỷ số gia tốc. Tần số góc ω = 2π × 1,25 = 7,854 rad/s."
  ],
  [
   "M",
   "Gradient chuyển vị và ứng suất theo sâu",
   "U(z)=\\frac{-A_o\\cos(k^*z)}{\\omega^2D},\\quad \\gamma(z)=\\frac{A_o k^*\\sin(k^*z)}{\\omega^2D},\\quad \\tau(z)=G^*\\gamma(z)",
   "U là biên độ phức. Lấy mô đun của từng biểu thức cho đỉnh của một sóng điều hòa. Tại giữa lớp z = 20 m, lấy biến dạng này đại diện cho lớp trong ví dụ."
  ],
  [
   "P",
   "Đọc hai dòng đầu của bảng lặp",
   "Vòng đầu cho ∣H∣ ≈ 5,4494, biên độ mặt 0,27247 g và γmax giữa lớp 0,12025%. Biến dạng hiệu dụng bằng 0,65 × 0,12025% = 0,07816%. Đường R = 1/(1 + γeff/0,10%) trả về R ≈ 0,5613. Lần giải tiếp theo dùng G = 42,658 MPa và ξ = 2% + 15% × (1 − R) = 8,581%.",
   "Vòng hai cho gia tốc 0,08783 g và biến dạng 0,06291%. Độ cứng tăng lại ở vòng sau vì nhu cầu biến dạng đã giảm. Các lần giải qua lại quanh nghiệm. Điều kiện dừng của hình yêu cầu thay đổi tương đối cả G và ξ dưới 0,01%, tối đa 50 vòng. Đây là lựa chọn tính minh họa, không phải tiêu chí mặc định cho mọi chương trình."
  ],
  [
   "P",
   "Vì sao kết quả cuối không bằng 0,05 g nhân 6,58?",
   "6,58 là hệ số đỉnh lý tưởng không cản ở trạng thái ban đầu. Nghiệm tương đương có G khoảng 51,29 MPa và Vs ≈ 164,3 m/s. Tần số một phần tư bước sóng chuyển từ 1,25 xuống khoảng 1,03 Hz. Tại tần số tải cố định, cả lệch cộng hưởng và cản lớn hơn đều làm giảm đáp ứng."
  ],
  [
   "T",
   "Đọc kết quả của một bài thực hành SHAKE với bản ghi Yerba Buena",
   "Bước~Cần xuất~Phép kiểm",
   "Khai báo cột~Chiều dày, Vs và trọng lượng thể tích~90 ft = 27,432 m, 3.000 ft/s = 914,4 m/s",
   "Gán bản ghi~Đá lộ hoặc within và hệ số scale~Đối chiếu đỉnh sau đổi đơn vị",
   "So hai lần chạy~PGA và phổ cản 5% tại đá và mặt~So trên cùng lưới chu kỳ",
   "Đọc tại sâu 30 ft~τ(t), γ(t), ứng suất hữu hiệu ban đầu~30 ft = 9,144 m, xác định đúng lớp và điểm xuất",
   "Rà soát phi tuyến~Biến dạng lớn nhất, G, ξ của từng lớp~Đánh dấu các lớp vượt miền đường cong"
  ],
  [
   "Q",
   "Nếu PGA đá lộ 0,20 g và PGA mặt đất 0,50 g thì mọi chu kỳ đều khuếch đại 2,5 lần?",
   "2,5 chỉ là tỷ số hai PGA. Để biết đáp ứng ở T = 0,66 s, phải giải dao động tử cùng cản trên cả hai bản ghi rồi chia hai PSA tại T đó. Để tìm hàm truyền Fourier lại phải dùng biên độ phức theo tần số."
  ],
  [
   "Q",
   "Tại sao lớp sát mặt có biến dạng nhỏ trong khi lớp sâu có biến dạng lớn?",
   "Tại mặt tự do lực cắt bằng 0. Xuống sâu, sức quán tính của khối vật liệu phía trên tạo ứng suất cắt lớn hơn. Biến dạng còn phụ thuộc độ cứng tại chỗ. Với γmax giả định 0,000916% và 0,2715%, các tỷ số thập phân tương ứng là 0,00000916 và 0,002715. Không nhập nguyên con số phần trăm làm tỷ số."
  ],
  [
   "E",
   "Tự kiểm tra nghiệm hội tụ khi γmax = 0,07414%. Tính G, ξ, Vs và tỷ số khuếch đại mặt trên đá lộ.",
   "γeff = 0,048191%. R = 1/(1 + 0,48191) ≈ 0,6748.",
   "G ≈ 51,29 MPa. ξ ≈ 0,02 + 0,15 × 0,3252 = 0,06878. Vs ≈ 164,3 m/s.",
   "Biên độ mặt khoảng 0,1201 g cho hệ số 0,1201/0,05 ≈ 2,40. Sai khác nhỏ giữa bảng và tính tay đến từ làm tròn và dung sai."
  ]
 ]
},
{
 "id": 28,
 "title": "Từ một phần tử phi tuyến tới biến dạng dư của thân đập",
 "blocks": [
  [
   "P",
   "Cách một bước thời gian được giải",
   "Bắt đầu từ trạng thái ứng suất hữu hiệu, áp lực nước và các biến nhớ sau xây dựng. Từ chuyển vị nút suy biến dạng tại điểm tích phân. Luật vật liệu trả lại ứng suất và biến trạng thái sau gia số tải. Tích phân ứng suất theo thể tích để lập nội lực. Kiểm tra chênh lệch giữa ngoại lực và tổng lực quán tính, lực cản, nội lực.",
   "Với thuật toán ẩn, dùng ma trận tiếp tuyến để hiệu chỉnh chuyển vị, giữ trạng thái đầu bước cho đến khi cân bằng đạt yêu cầu. Với thuật toán hiện, cập nhật từ thông tin đã biết và tuân giới hạn bước ổn định. Sai số tích phân thời gian và sai số mô hình vật liệu là hai nguồn sai số riêng."
  ],
  [
   "M",
   "Nội lực phần tử và phần dư cân bằng",
   "\\mathbf f_{\\mathrm{int}}=\\int_V\\mathbf B^T\\boldsymbol\\sigma\\,dV,\\quad \\mathbf r=\\mathbf p-\\mathbf M\\ddot{\\mathbf u}-\\mathbf C\\dot{\\mathbf u}-\\mathbf f_{\\mathrm{int}}",
   "B liên hệ chuyển vị nút và biến dạng. Biểu thức minh họa bài toán cơ học với ứng suất tổng nhất quán. Trong mô hình ghép cần thêm phương trình cân bằng nước và liên kết áp lực."
  ],
  [
   "P",
   "Tách mềm hóa theo trạng thái và theo biên độ",
   "Xét lớp 40 m có Gmax,0 = 76 MPa, σ′v0 = 200 kPa. Với tổng ứng suất đứng cố định, ru = 0,75 cho σ′v còn 50 kPa. Giả định trong bài sàng lọc rằng tỷ số p′/p′₀ cũng bằng 0,25. Áp quy luật Gmax tỷ lệ căn p′ trước khi nhân tiếp tỷ số Gsec/Gmax hiện tại.",
   "Không áp thêm hệ số giảm độ cứng này vào một luật ứng suất hữu hiệu đã tự cập nhật G theo p′ và sinh áp lực nước. Làm như vậy sẽ tính hai lần cùng cơ chế."
  ],
  [
   "M",
   "Chu kỳ khi áp lực nước và biến dạng cùng thay đổi",
   "G_{\\mathrm{sec}}=G_{\\max,0}\\left(\\frac{p'}{p'_0}\\right)^nR,\\quad T_{\\mathrm{eq}}\\simeq4H\\sqrt{\\frac{\\rho}{G_{\\mathrm{sec}}}}",
   "n = 0,5 và R = 0,40 trong hình. Đây là phép ước lượng tức thời. Không suy lịch sử biến dạng dư từ một giá trị ru."
  ],
  [
   "T",
   "Mỗi cấp độ mô hình cần một phép kiểm",
   "Mô hình~Đầu vào quyết định~Đầu ra cần kiểm chứng",
   "Xương sống MKZ hoặc GQ/H~Gmax, đường suy giảm, sức kháng~Biên độ τ ở γ nhỏ và lớn",
   "Trễ Masing hoặc non-Masing~Quy tắc đảo chiều~Diện tích vòng, trôi tâm, cản",
   "Ứng suất hữu hiệu~Trạng thái ban đầu, giãn nở, co thể tích~ru–N, CRR–N, biến dạng tích lũy",
   "Sau rung và tái cố kết~Hệ số thấm, điều kiện thoát nước~Áp lực nước theo thời gian, lún bổ sung"
  ],
  [
   "P",
   "Cách đọc biến dạng dư",
   "Theo dõi độ dịch chuyển tương đối giữa đỉnh và điểm nền tham chiếu. Sau khi tải dừng, tiếp tục cho dao động tắt và kiểm tra vận tốc, cân bằng lực. Tách chuyển vị nền chung, chuyển vị tương đối còn lại ngay sau rung và lún bổ sung khi tiêu tán áp lực nước. Đối chiếu cả cao độ thấp nhất dọc đỉnh và chức năng hệ thoát nước."
  ],
  [
   "Q",
   "Một biến dạng cắt dư 1% trên lớp dày 5 m có nghĩa đập lún 50 mm không?",
   "Trong trường cắt đơn giản đồng đều, Δu ngang = 0,01 × 5 = 0,05 m. Đó là chuyển vị ngang tương đối. Muốn tính lún phải có biến dạng đứng tích phân theo sâu hoặc chuyển vị đứng trực tiếp trong mô hình thích hợp."
  ],
  [
   "E",
   "Với ví dụ 40 m, n = 0,5 và R = 0,40, tìm chu kỳ hiện tại. Nếu sức kháng sau chu kỳ 20 kPa và tải cắt duy trì 25 kPa thì cần xem gì?",
   "Gmax hiện tại = 76√(50/200) = 38 MPa. Gsec = 0,4 × 38 = 15,2 MPa.",
   "Vs = √(15,2 × 10⁶/1.900) = 89,44 m/s. T ≈ 160/89,44 = 1,789 s, so với 0,8 s ban đầu.",
   "Biên sức kháng cục bộ là −5 kPa. Cần xác định tính liên tục của vùng suy yếu và phân tích ổn định sau rung. Con số cục bộ không cho khoảng chạy trượt hay kết luận toàn đập."
  ]
 ]
},
{
 "id": 29,
 "title": "Giải chập 1 Hz và chọn đúng tải cho bốn phần mềm",
 "blocks": [
  [
   "P",
   "Đặt đúng điểm tham chiếu trước khi tính",
   "Đặt mặt đất tại z = 0, đáy lớp đất tại z = H trên nửa không gian đá. Chọn exp(iωt) và sóng SH thẳng đứng. Gọi S là biên độ phức tại mặt đất, O là đá lộ tương đương ở cao độ đáy, I là sóng tới, W là tổng chuyển động thực tại đáy. Mọi đại lượng trong một phương trình đều cùng loại, chẳng hạn đều là gia tốc phức.",
   "Từ Bài 26 có S/O = 1/D. Nhân ngược lại để tìm O. Vì bề mặt lớp đất có ứng suất cắt bằng 0, chuyển động trong lớp tỷ lệ với cos kz nên ngay đáy W = S cos kH. Điều kiện O = 2I chỉ dùng trên đá lộ tương đương."
  ],
  [
   "M",
   "Quan hệ nghịch cho một lớp đàn hồi",
   "O=S(\\cos kH+i\\alpha\\sin kH),\\quad I=O/2,\\quad W=S\\cos kH",
   "α = Zđất/Zđá. Các đại lượng phức giữ cả biên độ và pha. Đổi quy ước Fourier có thể đảo dấu pha nhưng không đổi mô đun."
  ],
  [
   "T",
   "Thay số tại 1 Hz với S = 0,30 g pha 0°",
   "Bước~Phép tính~Kết quả",
   "Trở kháng~1.900 × 200 / (2.500 × 1.000)~α = 0,152",
   "Bề dày pha~2π × 1 × 40/200~1,25664 rad = 72°",
   "Mẫu số~cos 72° + i 0,152 sin 72°~0,30902 + 0,14456i",
   "Hàm truyền~1/∣D∣~2,93119",
   "Đá lộ~0,30 × D~0,10235 g, pha +25,07°",
   "Sóng tới~O/2~0,05117 g, pha +25,07°",
   "Within~0,30 cos 72°~0,09271 g, pha 0°"
  ],
  [
   "P",
   "Vì sao tải ứng suất cho quiet boundary có hệ số 2?",
   "Với diện tích nút quy đổi A, bộ cản tiếp tuyến tạo phản lực −ZAv. Sóng tới đơn độc cần lực truyền ZAvᵢ, đồng thời bộ cản lấy đi ZAvᵢ. Ngoại lực phải bù cả hai phần. Khi có phản xạ, thay v = vi + vr vào 2Zvi − Zv thu Z(vi − vr), đúng ứng suất tổng ở Bài 26."
  ],
  [
   "M",
   "Bộ cản nhớt và tải nút",
   "c_s=\\rho V_s A,\\quad F_d=-c_s v,\\quad F_{\\mathrm{app}}=2c_s v_i",
   "cₛ theo N·s/m. Khi nhập ứng suất thì không nhân thêm diện tích. Phương pháp tuyến dùng Vp theo giả thiết sóng P tới vuông góc."
  ],
  [
   "P",
   "Biên bên free-field",
   "Dùng ứng suất của cột trường tự do cộng lực cản tỷ lệ vận tốc tương đối. Với một quy ước pháp tuyến, τb = τff − Z(vmodel − vff). Ví dụ Z = 2,5 MPa·s/m, vận tốc miền chính cao hơn trường tự do 0,004 m/s tạo hiệu chỉnh −10 kPa. Khi hai vận tốc trùng nhau, chỉ phần cản chênh lệch bằng 0."
  ],
  [
   "T",
   "Đối chiếu trước khi chạy cùng một bản ghi",
   "Công cụ~Bài toán đang xét~Điểm phải xác minh",
   "SHAKE / SHAKE91~Cột 1D, giải thuận hoặc ngược~Chỉ rõ lớp, cao độ, outcrop hay within và phương xuất",
   "FLAC / FLAC3D~Đáy rigid hoặc quiet~Within cho đáy áp chuyển động. Ở đáy quiet dùng vận tốc tới đổi thành ứng suất theo quy ước của chương trình",
   "PLAXIS~Compliant base trong ví dụ hướng dẫn 3D 2024.3~Ví dụ đặt một nửa chuyển động outcrop. Kiểm tra cả giá trị tham chiếu và multiplier để tránh chia đôi lần nữa",
   "QUAKE/W~Mô hình phần tử hữu hạn 2D~Xác nhận loại biên, lịch sử đặt ở đáy và phiên bản. Kiểm tra bằng cột tham chiếu trước khi áp dụng mặt cắt"
  ],
  [
   "P",
   "Kiểm chứng bằng cách chạy thuận",
   "Giải chập riêng từng tần số trong dải hữu ích. Kiểm tra đơn vị, pha, khoảng lấy mẫu và trôi vận tốc trước khi đổi thành tải. Chạy lại với cùng cột và đối chiếu a(t), v(t), phổ Fourier và PSA tại điểm mục tiêu. Với mô hình phi tuyến, dùng lặp mô phỏng thuận thay cho một hàm truyền cố định."
  ],
  [
   "Q",
   "Nếu bản ghi đá lộ có PGA 0,33 g, có lấy 0,165 g đặt cho đáy cứng không?",
   "0,165 g là đỉnh của sóng tới theo giả thiết SH đá lộ. Đáy cứng cần chuyển động tổng tương thích. Phải biết sóng phản xạ, hoặc giải ngược W từ điều kiện mục tiêu. Trong ví dụ 1 Hz, I = 0,05117 g còn W = 0,09271 g."
  ],
  [
   "Q",
   "Đổi gia tốc thành ứng suất bằng cách nhân trực tiếp với ρVs được không?",
   "ρVs nhân vận tốc mới có đơn vị Pa. Với sóng điều hòa, biên độ vận tốc bằng A/ω. Với bản ghi thực, phải tích phân gia tốc đã hiệu chỉnh rồi áp dụng phép biến đổi cho mọi mẫu."
  ],
  [
   "E",
   "Bản ghi outcrop điều hòa 0,20 g, f = 2 Hz, đá có Z = 2,5 MPa·s/m. Tính ứng suất nhập đáy quiet và phản lực của bộ cản có diện tích 2 m² khi v = +0,08 m/s.",
   "A = 1,962 m/s². Vout = 1,962/(4π) = 0,15613 m/s. Vi = 0,07807 m/s.",
   "τapp = 2 × 2,5 × 10⁶ × 0,07807 ≈ 390,33 kPa. Dùng giá trị chưa làm tròn cho kết quả cuối.",
   "cₛ = 2,5 × 10⁶ × 2 = 5 MN·s/m. Phản lực cản tại vận tốc đã cho là −5 × 10⁶ × 0,08 = −400 kN. Đây là lực cản tức thời, khác tải kích thích cực đại."
  ]
 ]
},
{
 "id": 30,
 "title": "Biến dạng phẳng, khuếch đại đỉnh và chuyển động của cả khối",
 "blocks": [
  [
   "P",
   "Từ phần tử thể tích đến phương trình hai chiều",
   "Cân bằng động theo phương x lấy chênh ứng suất σxx giữa hai mặt đứng, chênh τxz giữa hai mặt ngang và lực thể tích bx. Chia cho thể tích rồi cho kích thước tiến về 0. Theo phương z làm tương tự. Các đạo hàm ngang chính là phần bị lược đi khi giả thiết cột đất 1D."
  ],
  [
   "M",
   "Cân bằng trong mặt x–z",
   "\\rho\\ddot u_x=\\frac{\\partial\\sigma_{xx}}{\\partial x}+\\frac{\\partial\\tau_{xz}}{\\partial z}+b_x,\\quad \\rho\\ddot u_z=\\frac{\\partial\\tau_{xz}}{\\partial x}+\\frac{\\partial\\sigma_{zz}}{\\partial z}+b_z",
   "Ở phần này y là phương ngoài mặt cắt. Khi chuyển từ hình vẽ dùng trục x–y sang x–z, phương bị ràng buộc cũng phải đổi tên."
  ],
  [
   "P",
   "Plane strain và plane stress khác nhau ở đâu?",
   "Mặt cắt x–z qua đoạn đập dài đồng đều có thể lấy εyy = γxy = γyz = 0. Áp định luật Hooke 3D cho phương y thu 0 = [σyy − ν(σxx + σzz)]/E. Với tấm mỏng hai mặt tự do, điều kiện phù hợp hơn là σyy = 0 và biến dạng ngoài mặt được phép phát triển."
  ],
  [
   "M",
   "Phản lực ngoài mặt khi biến dạng phẳng",
   "\\sigma_{yy}=\\nu(\\sigma_{xx}+\\sigma_{zz}),\\qquad \\varepsilon_{yy}=0",
   "Đàn hồi đẳng hướng, không có biến dạng riêng. Nếu là ứng suất phẳng thì σyy = 0 và εyy = −ν(σxx + σzz)/E. Với bài toán đất bão hòa cần phân biệt ứng suất tổng và hữu hiệu."
  ],
  [
   "T",
   "Ví dụ với E = 100 MPa, ν = 0,30 và biến dạng nhỏ",
   "Đại lượng~Giá trị~Cách kiểm tra",
   "Biến dạng vào~εxx = 0,001, εzz = −0,0005, γxz = 0,0004~Quy ước kéo dương cho ví dụ đàn hồi",
   "Hằng số Lamé~G = 38,462 MPa, λ = 57,692 MPa~Từ E và ν",
   "Ứng suất ngoài mặt σyy~28,85 kPa~λ(εxx + εzz)",
   "σxx và σzz~105,77 và −9,62 kPa~2Gεii + λ tr(ε)",
   "τxz~15,38 kPa~Gγxz"
  ],
  [
   "P",
   "Một cột, hai trạng thái độ cứng",
   "Xét đuôi quặng 25 m, nền đất 15 m và đá phong hóa 20 m trên đá có Vs = 1.200 m/s. Vận tốc ban đầu lần lượt 180, 300, 600 m/s. Lấy bốn lần thời gian truyền một chiều để ước lượng T₀. Khi rung mạnh, dùng bộ vận tốc tương thích giả định 110, 230 và 520 m/s để thấy độ dịch phổ."
  ],
  [
   "M",
   "Chu kỳ gần đúng của cột phân lớp",
   "T_0\\simeq4\\sum_i\\frac{h_i}{V_{s,i}}",
   "Ban đầu T ≈ 4(25/180 + 15/300 + 20/600) = 0,889 s. Sau giảm cứng T ≈ 1,324 s. Cần kiểm tra đỉnh thực bằng hàm truyền khi tương phản giữa các lớp lớn."
  ],
  [
   "P",
   "Từ cột đất đến bờ mỏ và bồn trầm tích",
   "Bờ cao 150 m có Vs đại diện 600 m/s. Ở 4 Hz, λ = 150 m nên H/λ = 1. Hình học có thể ảnh hưởng rõ khi bước sóng cùng bậc kích thước địa hình. Nếu PGA tham chiếu 0,33 g còn đỉnh 0,60 g, tỷ số là 1,82. Không suy hệ số 1,82 chỉ từ H/λ.",
   "Ở lòng chảo, phản xạ nhiều lần và sóng mặt phát sinh từ rìa có thể kéo dài rung. So các cặp mô hình cùng vật liệu và đầu vào, lần lượt thay mặt phẳng bằng địa hình thật và thay cấu trúc ngang bằng bồn. So biên độ, pha, thời lượng và biến dạng. Nếu hình học thay đổi dọc trục, kiểm tra thêm 3D."
  ],
  [
   "T",
   "Kiểm tra độ nhạy có thể lặp lại",
   "Thử nghiệm~Giữ cố định~So kết quả",
   "Giảm kích thước ô một nửa~Vật liệu, đầu vào, vị trí xuất~PGA, PSA, τ và γ",
   "Giảm Δt~Lưới và điều kiện biên~Pha và thời điểm đỉnh",
   "Đưa biên xa hơn~Miền gần công trình~Xung phản xạ và thời lượng",
   "So 1D, 2D, 3D~Trạng thái, cao độ và đơn vị~Đỉnh, chân, vai, vùng biến dạng và trung bình khối"
  ],
  [
   "Q",
   "Vì sao chỉ một nút ở đỉnh có PGA rất cao?",
   "Đỉnh có thể chịu giao thoa thực hoặc chịu ảnh hưởng góc lưới, phản xạ biên và vị trí nút. Kiểm tra lân cận, phổ và độ nhạy lưới. Nếu quan tâm toàn khối, tích phân gia tốc có dấu theo khối lượng tại từng bước rồi lấy đỉnh."
  ],
  [
   "Q",
   "Với ô lưới 2 m và Vs nhỏ nhất 150 m/s, giữ được đến khoảng bao nhiêu Hz?",
   "Dùng tiêu chí khởi đầu 10 ô trên bước sóng cho fmax ≈ 150/(10 × 2) = 7,5 Hz. Bước thời gian của sơ đồ hiện còn cần kiểm tra vận tốc lớn nhất và hình dạng phần tử. Đạt điều kiện ổn định chưa bảo đảm truyền sóng chính xác."
  ],
  [
   "E",
   "Giữ cùng σxx = 105,77 kPa và σzz = −9,62 kPa trong hai mô hình lý tưởng. Tính đại lượng ngoài mặt với E = 100 MPa và ν = 0,30.",
   "Biến dạng phẳng cho σyy = 0,30(105,77 − 9,62) = 28,85 kPa và εyy = 0.",
   "Ứng suất phẳng cho σyy = 0 nhưng εyy = −28,845/100.000 = −0,00028845, tức −0,02885%.",
   "Vì các điều kiện ràng buộc khác nhau, không thể dùng cùng kết quả ứng suất ngoài mặt cho đập dài và tấm mỏng."
  ]
 ]
},
];
