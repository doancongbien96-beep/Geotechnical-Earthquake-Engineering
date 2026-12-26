'use strict'
// The explanation uses the very same input as the graph.
function readPlot(id,v){
 const d=dec,x=d(v,3),a=v*PI/180
 switch(id){
 case 1:{
 const r=Math.hypot(40,v)
 return [`Chiếu chấn tiêu lên mặt đất. Cạnh ngang bằng 40 km, cạnh đứng bằng ${x} km.`,`Rhyp² = 40² + ${x}² = ${d(r*r)} km². Lấy căn được ${d(r,3)} km.`,`Sóng P đi thẳng mất ${d(r,3)} / 5 ≈ ${d(r/5,3)} s. Không dùng khoảng cách này thay cho khoảng cách gần nhất đến mặt vỡ khi mô hình yêu cầu Rrup.`]}
 case 2:{
 const c=200-v,p=c-50
 return [`Tâm vòng ứng suất hữu hiệu C′ = (300 + 100)/2 − ${x} = ${d(c)} kPa. Bán kính vẫn bằng 100 kPa vì cả hai ứng suất chính cùng giảm u.`,`Góc trên vòng tròn bằng 2 × 60° = 120°. Đọc σ′n = ${d(c)} + 100 cos 120° = ${d(p)} kPa và |τ| = 100 sin 120° ≈ 86,60 kPa.`,`Sức kháng trên mặt xét là 10 + ${d(p)} tan 30° ≈ ${d(10+p/sq(3))} kPa. Tăng u đẩy vòng sang trái, làm giảm thành phần ma sát.`]}
 case 3:return [`Đo phương đường thứ nhất từ Bắc theo chiều kim đồng hồ, được ${x}°. Hai đầu đường kính cách nhau 180°.`,`Phương mặt thứ hai là (${x}° + 90°) lấy theo chu kỳ 180°, được ${(v+90)%180}°. Bốn góc phần tư xen kẽ nén và giãn.`,`Giả sử một đứt gãy đã lập bản đồ có phương ${x}°. Đây là căn cứ ưu tiên mặt thứ nhất. Riêng cực tính sóng P vẫn cho hai khả năng.`]
 case 4:return [`Thông số tia p = sin(${x}°) / 300 ≈ ${d(1000*sin(a)/300,4)} s/km. Đại lượng này liên tục qua biên phẳng.`,`sin r = 600p với p theo s/m, tức 2 sin(${x}°) ≈ ${d(2*sin(a),4)}. Góc tới hạn bằng arcsin(300/600) = 30°.`,v<30?'Dùng hàm arcsin để tìm r. Vì lớp dưới nhanh hơn nên tia lệch xa pháp tuyến khi góc tới khác 0.':v===30?'Tia truyền nằm dọc biên. Thành phần thông lượng năng lượng pháp tuyến của tia này bằng 0.':'Không có góc thực thỏa mãn. Trường sóng phía dưới suy giảm theo chiều sâu trong mô hình SH đàn hồi.']
 case 5:return [`Lấy chênh lệch độ lớn ΔMw = ${x} − 6 = ${d(v-6)}.`,`Khi trừ hai phương trình log₁₀E, hằng số 4,8 bị khử. Còn log₁₀(E/E₆) = 1,5 × (${d(v-6)}) = ${d(1.5*(v-6))}.`,`Lấy 10 lũy thừa giá trị này để được tỷ số. Tỷ số năng lượng tại nguồn không cho biết trực tiếp tỷ số PGA tại mỏ.`]
 case 6:{
 const w=2*PI*v
 return [`Đổi PGA = 0,20 × 9,81 = 1,962 m/s². Tần số góc ω = 2π × ${x} ≈ ${d(w,3)} rad/s.`,`Tích phân sóng sin một lần chia biên độ cho ω. PGV = 1,962 / ${d(w,3)} ≈ ${d(1.962/w,5)} m/s.`,`Tích phân lần nữa cho PGD = 1,962 / ${d(w,3)}² ≈ ${d(1962/(w*w),3)} mm sau đổi đơn vị. Thử tăng tần số gấp đôi để thấy PGD còn một phần tư.`]}
 case 7:return [`Tại t = 0,125 s, thành phần thứ nhất bằng 0,15 sin(π/2) = 0,15 g.`,`Thành phần thứ hai bằng 0,06 sin(2π × ${x} × 0,125) ≈ ${d(.06*sin(PI*v/4),4)} g. Giá trị cộng tại mẫu này là ${d(.15+.06*sin(PI*v/4),4)} g.`,`Phổ biên độ cho biết độ cao hai vạch. Muốn dựng lại đúng từng mẫu phải giữ cả pha, kể cả khi pha ban đầu như ví dụ này bằng 0.`]
 case 8:return [`Chia gia tốc cho g trước khi bình phương. Diện tích chuẩn hóa của hai cụm là 0,1² × 2 + 0,2² × 3 = 0,14 s. Cụm đầu chiếm 0,02/0,14 = 14,29%.`,`Mốc 5% nằm trong cụm đầu nên t₅ = 0,05 × 0,14 / 0,01 = 0,70 s. Mốc 75% nằm sau khoảng nghỉ, t₇₅ = 2 + ${x} + (0,75 × 0,14 − 0,02)/0,04 = ${d(4.125+v,3)} s.`,`Tương tự t₉₅ = 2 + ${x} + (0,95 × 0,14 − 0,02)/0,04 = ${d(4.825+v,3)} s. Trừ t₅ để được thời lượng. Khoảng nghỉ làm tăng thời lượng nhưng không làm tăng tích phân Arias.`]
 case 9:return [`Dùng lại hai cụm ở Bài 08. CAV ban đầu bằng (0,1 × 2 + 0,2 × 3) × 9,81 = 7,848 m/s. IA ban đầu bằng π × 9,81 × 0,14/2 ≈ 2,157 m/s.`,`CAV sau nhân biên độ = 7,848 × ${x} ≈ ${d(7.848*v,3)} m/s. IA mới = (π × 9,81 × 0,14/2) × ${x}² ≈ ${d(PI*9.81*.07*v*v,3)} m/s.`,`Nếu tính CAV chuẩn hóa, bước chọn các cửa sổ 1 giây phải làm lại sau khi nhân biên độ. Một số cửa sổ có thể đổi trạng thái vượt ngưỡng.`]
 case 10:{
 const b=1/(1+v**8)
 return [`Đọc tại f = 1 Hz. Tỷ số fc/f = ${x}. Với bậc 4, số mũ trong mẫu bình phương là 2 × 4 = 8.`,`Qua một lượt, |H| = 1/√(1 + ${x}⁸) ≈ ${d(sq(b),5)}. Lọc thêm lượt ngược làm biên độ còn |H|² ≈ ${d(b,5)}.`,`Nếu sóng vào ở 1 Hz có biên độ 0,20 g thì biên độ ra khoảng ${d(.2*b,5)} g. Kiểm tra cả dải tần của công trình trước khi chấp nhận bản ghi.`]}

 case 11:{
 const rate=10**(-1-v)
 return [`Tại M = 5, log₁₀ ν = log₁₀ 0,1 = −1. Dạng qua điểm cố định là log₁₀ ν = −1 − ${x}(M − 5).`,`Đặt M = 6, suy ra ν = 10^(${d(-1-v)}) ≈ ${d(rate,6)} lần/năm. Dùng chính suất này để tính khoảng lặp 1/ν.`,`Ở M = 7, ν còn ${d(rate*10**(-v),7)} lần/năm. Thử thay b trong khi giữ mốc M = 5 để thấy phần đuôi thay đổi mạnh thế nào.`]}
 case 12:{
 const y=.2*Math.exp(.5*v)
 return [`Chuyển ε sang độ lệch logarit. ΔlnPGA = σ × ε = 0,50 × (${x}) = ${d(.5*v,3)}.`,`PGA = 0,20 exp(${d(.5*v,3)}) ≈ ${d(y,5)} g. Tại ε = 0, giá trị này trở về trung vị.`,`Vùng tô là tích phân mật độ chuẩn từ ε đến phía phải, xấp xỉ bằng tổng các lát mỏng đến 8. Để chuyển sang suất vượt hằng năm còn cần tần suất xuất hiện các kịch bản.`]}
 case 13:{
 const scale=Math.exp(v*.5)
 return [`Hệ số chung exp(0,5 × ${x}) ≈ ${d(scale,4)}. Phép nhân này áp dụng cho cả A và B vì hai nguồn được gán cùng độ lệch chuẩn.`,`Tại 0,2 s, A cho 0,65 × ${d(scale,4)} ≈ ${d(.65*scale,4)} g, B cho ${d(.42*scale,4)} g. Chọn A cho tung độ này.`,`Tại 1 s, A chỉ cho ${d(.22*scale,4)} g, B cho ${d(.36*scale,4)} g. Vì vậy phổ bao đổi nguồn chi phối. Tính thêm các chu kỳ trung gian nếu muốn xác định điểm chuyển.`]}
 case 14:{
 const b=Math.cbrt(.0021*v)
 return [`Khoảng lặp ${x} năm tương ứng λ = 1/${x} ≈ ${d(1/v,7)} lần/năm. Tung độ đang đọc là log₁₀ λ ≈ ${d(-Math.log10(v),4)}.`,`Đảo phương trình bằng cách lấy căn bậc ba. y/0,25 = ∛(0,0021 × ${x}) ≈ ${d(b,5)}. Nhân 0,25 để trở lại đơn vị g.`,`Thử kiểm tra xác suất vượt trong 50 năm. Với mô hình Poisson, 1 − exp(−50/${x}) ≈ ${d(-100*Math.expm1(-50/v),3)}%.`]}
 case 15:return [`Lấy đường Tᵣ = 2.475 năm làm ví dụ. Số lần vượt kỳ vọng trong ${x} năm là ${x}/2.475 ≈ ${d(v/2475,6)}.`,`Xác suất không có lần vượt nào bằng exp(−${x}/2.475) ≈ ${d(100*Math.exp(-v/2475),4)}%. Phần bù đến 100% là xác suất có ít nhất một lần vượt.`,`Hai đường còn lại thay 2.475 bằng 475 và 10.000. Các mốc này dùng để so sánh xác suất. Muốn chọn tải thiết kế phải xét phân loại hậu quả, giai đoạn và tiêu chí áp dụng.`]
 case 16:return [`Tại pha θ = ${x}°, lấy chuyển vị nền ug = 10 sin θ = ${d(10*sin(a),3)} mm và chuyển vị tương đối u = 15 cos θ = ${d(15*cos(a),3)} mm.`,`Cộng đại số tại cùng thời điểm, x = ug + u ≈ ${d(10*sin(a)+15*cos(a),3)} mm. Khi trái dấu, hai thành phần bù nhau.`,`Nếu k = 2 MN/m thì lực lò xo tác dụng lên khối là −ku ≈ ${d(-30*cos(a),3)} kN. Chọn 90° để quan sát trường hợp nền đang dịch chuyển khỏi gốc nhưng lò xo chưa biến dạng.`]
 case 17:{
 const z=v/100,w=2*PI,r=sq(Math.abs(1-z*z))
 return [`Từ Tₙ = 1 s, tính ωₙ = 2π rad/s. Tỷ số cản ξ = ${x}/100 = ${d(z,3)}. Dấu của ξ² − 1 quyết định loại nghiệm.`,z<1?`ωd = ωₙ√(1 − ξ²) ≈ ${d(w*r,4)} rad/s. Thỏa v₀ = 0 bằng u(t) = 10 exp(−ξωₙt) [cos(ωdt) + (ξωₙ/ωd) sin(ωdt)] mm.`:z===1?'Hai nghiệm trùng nhau. Với v₀ = 0, u(t) = 10(1 + 2πt) exp(−2πt) mm.':'Hai nghiệm thực là '+d(w*(-z+r),4)+' và '+d(w*(-z-r),4)+' s⁻¹. Gọi chúng là s₁ và s₂, khi đó u = 10[s₂ exp(s₁t) − s₁ exp(s₂t)]/(s₂ − s₁) mm.',`Thế t = 1 s để đối chiếu giá trị dưới hình. Tăng ξ qua 1 sẽ làm mất dao động. Nếu tăng tiếp, nghiệm suy giảm chậm sẽ chi phối phần cuối.`]}
 case 18:{
 const w=2*PI,r=sq(1-.05**2),c=Math.exp(-.05*w*v)
 return [`Đúng cộng hưởng, biên độ xác lập chia cho P₀/k là 1/(2ξ) = 10. Để hệ xuất phát từ nghỉ phải cộng thêm phần dao động tự do.`,`Ngắt tải ở t = ${x} s. Đặt θ = 2πt√(1 − 0,05²). Hệ số suy giảm exp(−0,05 × 2πt) ≈ ${d(c,5)}. Đúng lúc đó phần xác lập bằng −10, phần tự do là 10 exp(−0,05 × 2πt)[cos θ + 0,05 sin θ/√(1 − 0,05²)].`,`Tổng chuyển vị lúc ngắt tải bằng ${d(10*(-1+c*(cos(w*r*v)+.05/r*sin(w*r*v))),4)} lần P₀/k. Lấy cả chuyển vị và vận tốc ở đây làm điều kiện đầu cho đoạn tiếp theo, rồi tìm đỉnh tuyệt đối trên cả hai đoạn.`]}
 case 19:return [`Máy lấy 20 mẫu/giây nên Δt = 0,05 s. Tại mẫu n = 1, cos(2π × ${x} × 0,05) ≈ ${d(cos(2*PI*v*.05),5)}.`,`Xét tần số đối xứng 20 − ${x} = ${d(20-v)} Hz. Tại cùng mẫu, cos[2π(20 − ${x}) × 0,05] ≈ ${d(cos(2*PI*(20-v)*.05),5)}. Với n nguyên, hai kết quả vẫn bằng nhau.`,v===10?'Đúng Nyquist, các mẫu cos đổi dấu liên tiếp nhưng một sin cùng tần số và pha đầu bằng 0 lại cho mẫu toàn 0. Cần chừa dải chuyển tiếp cho bộ lọc.':'Chỉ nhìn chuỗi mẫu không thể phân biệt hai sóng. Lọc chống chồng phổ trước khi lấy mẫu hay giảm tần số lấy mẫu.']
 case 20:{
 const w=2*PI/.66,[p,b]=response(.66,v/100),sd=9.81*p/(w*w)
 return [`Đọc một điểm cố định trên phổ, T = 0,66 s. Ta có ωₙ = 2π/0,66 ≈ ${d(w,4)} rad/s, c/m = 2 × ${d(v/100,2)} × ωₙ ≈ ${d(2*v/100*w,4)} s⁻¹.`,`Sau 1.600 bước tích phân, chuyển vị tương đối lớn nhất về trị tuyệt đối là Sd ≈ ${d(sd*1000,3)} mm. Suy ra PSV = ωₙSd ≈ ${d(sd*w,4)} m/s và PSA = ωₙ²Sd/9,81 ≈ ${d(p,4)} g.`,`Lấy max |ü + ag| theo từng bước được Sa tuyệt đối ≈ ${d(b,4)} g. Đây là kết quả ở 0,66 s. Đỉnh của cả phổ còn phụ thuộc những chu kỳ khác.`]}

 case 21:{
 const t=10/v+20/300
 return [`Lớp trên mất 10/${x} ≈ ${d(10/v,5)} s. Lớp dưới mất 20/300 ≈ 0,06667 s. Sóng phải đi lần lượt qua cả hai lớp.`,`Lấy 30 m chia cho tổng thời gian ${d(t,5)} s, thu được Vs30 ≈ ${d(30/t,2)} m/s. Thử đặt lớp trên bằng 300 m/s để kiểm tra trường hợp đồng nhất.`,`Nếu đúng 30 m đất này nằm trên đá rất cứng, ước lượng sơ bộ theo một phần tư bước sóng cho T₀ ≈ 4 × ${d(t,5)} = ${d(4*t,4)} s. Vs30 riêng lẻ không cho biết đá gốc thực sự ở đâu.`]}
 case 22:{
 const r=v/.10
 return [`Chia biến dạng cho giá trị tham chiếu theo cùng đơn vị. γ/γr = ${x}% / 0,10% = ${d(r)}. Khi tính ứng suất phải đổi γ về ${d(v/100,5)}.`,`Gsec = 80/(1 + ${d(r)}) ≈ ${d(80/(1+r),3)} MPa. Nhân Gsec với γ và đổi MPa sang kPa, thu được τ ≈ ${d(800*v/(1+r),3)} kPa.`,`Lấy đạo hàm của τ theo γ được Gtan = 80/(1 + ${d(r)})² ≈ ${d(80/(1+r)**2,3)} MPa. Tại γr, hai mô đun lần lượt bằng một nửa và một phần tư Gmax.`]}
 case 23:return [`Đổi γa = 0,1% = 0,001. Diện tích tam giác đàn hồi Ws = ½ × 50.000 Pa × 0,001 = 25 J/m³.`,`Ứng suất lệch pha tại γ = 0 có biên độ 2ξ × 50 = ${x} kPa. Diện tích elip bằng π × 0,001 × ${d(v*1000)} Pa ≈ ${d(PI*v,4)} J/m³.`,`Kiểm tra ngược ξ = diện tích elip / (4π × 25) = ${d(v/100,4)}. Khi đọc số liệu thí nghiệm, tính diện tích trực tiếp từ chuỗi điểm đo vì vòng thực có thể khác hình elip.`]
 case 24:{
 const cs=.8-.06*Math.log(2)
 return [`Tại p′ = 200 kPa, lấy ln(200/100) = 0,6931. Đường trạng thái tới hạn cho e ở mức 0,80 − 0,06 × 0,6931 ≈ ${d(cs,5)}.`,`Giữ nguyên p′ rồi lấy hiệu theo phương đứng. ψ = ${x} − ${d(cs,5)} ≈ ${d(v-cs,5)}. Không đo khoảng cách vuông góc đến đường cong.`,`Chuyển từ e = 0,75 sang 0,77 để quan sát ψ đổi dấu. Cần xét thêm đường tải, ứng suất cắt ban đầu và thoát nước trước khi suy luận về khả năng mất ổn định.`]}
 case 25:{
 const [[n,c],[m,b]]=(v<=10?[[5,.28],[10,.23]]:v<=20?[[10,.23],[20,.18]]:[[20,.18],[40,.15]])
 const w=Math.log(v/n)/Math.log(m/n)
 return [`Hai điểm dùng để nội suy là (${n} chu kỳ, ${d(c)}) và (${m} chu kỳ, ${d(b)}). Chỉ so các thí nghiệm có cùng tiêu chí đạt ngưỡng.`,`Trọng số t = ln(${x}/${n}) / ln(${m}/${n}) ≈ ${d(w,5)}. Trong hệ log–log, CRR = ${d(c)} × (${d(b)}/${d(c)})^t ≈ ${d(c*(b/c)**w,5)}.`,`Theo quy ước DSS, nhân CRR với ứng suất đứng hữu hiệu ban đầu để ra biên độ cắt. Không lấy trực tiếp biên độ lệch trục của thí nghiệm ba trục để thay thế.`]}
 case 26:{
 const b=2*PI*v*40/200
 return [`Thời gian cắt qua lớp là 40/200 = 0,20 s. Góc pha kH = 2π × ${x} × 0,20 ≈ ${d(b,4)} rad.`,`Với cản bằng 0, mẫu số của biên độ hàm truyền là √[cos²(kH) + 0,152² sin²(kH)] ≈ ${d(1/oneLayer(v).gain,5)}. Lấy nghịch đảo để được đường thứ nhất.`,`Đổi G thành G(1 + 0,10i) cho cản 5%. Phải tính lại cả vận tốc sóng phức và trở kháng. Với đá lộ 0,05 g, biên độ mặt ở tần số này xấp xỉ ${d(.05*oneLayer(v,76,.05).gain,5)} g.`]}
 case 27:{
 const arr=iterate(v),r=arr[0],last=arr.at(-1)
 return [`Vòng 1 giữ G = 76 MPa và ξ = 2%. Hệ số khuếch đại bằng 5,4494. Nhân với ${x} g được ${d(r[4],5)} g tại mặt. Từ gradient chuyển vị, γmax ở giữa lớp bằng ${d(r[3],5)}%.`,`γeff = 0,65 × ${d(r[3],5)}% ≈ ${d(.65*r[3],6)}%. Với R = 1/(1 + γeff/0,10%), ta có G₂ = 76R ≈ ${d(arr[1][1],3)} MPa và ξ₂ = 2% + 15% × (1 − R) ≈ ${d(arr[1][2],3)}%.`,`Giải lại sóng với bộ thông số mới. Đến vòng ${last[0]}, tỷ số biên độ mặt trên đá lộ bằng ${d(last[4],5)} / ${x} ≈ ${d(last[4]/v,4)}. Các hàng trong bảng là lần cập nhật thông số, không phải chu kỳ tải.`]}
 case 28:{
 const w=sq(.4*76e6*sq(1-v)/1900)
 return [`Áp lực nước tăng Δu = ${x} × 200 = ${d(v*200)} kPa. Trừ Δu khỏi 200 kPa được ứng suất đứng hữu hiệu còn lại.`,`Gmax mới = 76√(1 − ${x}) ≈ ${d(76*sq(1-v),3)} MPa. Dùng hệ số suy giảm 0,40 cho Gsec ≈ ${d(.4*76*sq(1-v),3)} MPa.`,`Vs = √(Gsec/ρ) với Gsec tính theo Pa, ρ = 1.900 kg/m³. Thế vào T ≈ 4H/Vs cho H = 40 m, được T ≈ 160/${d(w,2)} = ${d(160/w,4)} s. Đây là chu kỳ ước tính tại trạng thái đang chọn.`]}
 case 29:{
 const b=2*PI*v*40/200,h=oneLayer(v)
 return [`Tính kH = 2π × ${x} × 40/200 ≈ ${d(b,5)} rad. Hàm truyền từ đá lộ lên mặt có mô đun 1/|cos(kH) + 0,152i sin(kH)| ≈ ${d(h.gain,5)}.`,`Cần biên độ đá lộ O = 0,30 / ${d(h.gain,5)} ≈ ${d(.3/h.gain,5)} g. Chia O cho 2 để lấy sóng tới khi dùng đúng quy ước SH đá lộ.`,`Trong cột đất, W = 0,30 × |cos(kH)| ≈ ${d(.3*h.within,5)} g. Đây là mô đun của tổng phức sóng tới và phản xạ. Tại 1,25 Hz, W triệt tiêu trong mô hình lý tưởng dù sóng tới vẫn khác 0.`]}
 case 30:{
 const A=.12+.105*cos(a/2)+.05*cos(a),B=.105*sin(a/2)+.05*sin(a)
 return [`Nhân biên độ từng vùng với tỷ phần khối lượng. Ba đóng góp có biên độ lần lượt 0,120 g, 0,105 g và 0,050 g, có pha 0°, ${d(v/2)}° và ${x}°.`,`Khai triển sin tổng góc. Hệ số của sin(2πt) là A = 0,120 + 0,105 cos(${d(v/2)}°) + 0,050 cos(${x}°) ≈ ${d(A,5)} g. Hệ số của cos(2πt) là B = 0,105 sin(${d(v/2)}°) + 0,050 sin(${x}°) ≈ ${d(B,5)} g.`,`Đỉnh thực của tổng điều hòa là √(A² + B²) ≈ ${d(Math.hypot(A,B),5)} g. Trung bình đỉnh riêng bỏ qua pha, chênh khoảng ${d(.275-Math.hypot(A,B),5)} g so với đỉnh của tổng.`]}
 }
}
function stepsForPlot(id,value){
 return `<div class="plotSteps extended"><h3>Tính theo thông số đang chọn</h3><ol>${readPlot(id,value).map(s=>`<li>${escapeText(s)}</li>`).join('')}</ol></div>`
}


// Companion drawings for the quantities otherwise hidden inside a transfer function.
function moreDrawing(id,v){
 if(id===8)return lines('Thời gian (s)','|a| / g',[0,14],[0,.24],[['Cụm 1 và cụm 2',[[0,.1],[2,.1],[2,0],[2+v,0],[2+v,.2],[5+v,.2],[5+v,0],[14,0]]],['Ngưỡng 0,05 g',t=>.05,'6 5']])
 if(id===9){
  const b=.981,acc=Math.max(0,.2*v*9.81-b),top=.2*acc,ts=.2+top/b
  const D=1000*.5*top*ts
  return `<p class="minihead">Cùng hệ số nhân, khối trượt dịch chuyển bao xa?</p>`+
   lines('Thời gian (s)','Vận tốc trượt (m/s)',[0,1.2],[0,1.04],[['Khối trượt một chiều',[[0,0],[.2,top],[ts,0],[1.2,0]]]],{marker:.2,shade:(x,y)=>poly([[x(0),238],[x(.2),y(top)],[x(ts),238]],'none',0,'var(--shade)')})+
   `<p>Thử một xung riêng có gia tốc dẫn động 0,20 g × ${dec(v)} trong 0,20 s và ngưỡng trượt 0,10 g. ${top?'Cuối xung, vận tốc trượt đạt '+dec(top,4)+' m/s. Diện tích tam giác là ½ × '+dec(ts,4)+' × '+dec(top,4)+' ≈ '+dec(D,2)+' mm sau khi đổi đơn vị.':'Tải chưa vượt ngưỡng nên không phát sinh chuyển vị trượt.'} Chọn hệ số 1 để đối chiếu với bài tập cuối bài.</p>`
 }
 if(id===27){
  const [,G,D]=iterate(v).at(-1),{profile}=oneLayer(1.25,G,D/100,v)
  const series=seq(101,j=>{const [A,y]=profile(j*.4);return[A,y*100,G*1e3*Math.hypot(1,D/50)*y]})
  let body=slabel(30,26,'z (m)')
  for(let z=0;z<=40;z+=10)body+=slabel(44,57+z*5,d(z),inkC,'end')+sline(53,52+z*5,602,52+z*5,gridC,1.4)
  function d(x){return dec(x,3)}
  for(let i=0;i<3;i++){
   let x=68+184*i,cap=Math.ceil(Math.max(...series.map(a=>a[i]))*100)/100
   body+=slabel(x+72,26,['A (g)','γ (%)','τ (kPa)'][i],C[i])+sline(x,52,x,252,inkC,1.5)+sline(x+143,52,x+143,252,gridC,1.4)+slabel(x,277,'0')+slabel(x+143,277,d(cap))
   body+=poly(series.map((row,j)=>[x+143*row[i]/cap,52+2*j]),C[i])
   for(let j=0;j<=100;j+=25)body+=spoint(x+143*series[j][i]/cap,52+2*j,C[i],4)
  }
  return `<p class="minihead">Đọc dọc theo cột đất từ 0 đến 40 m</p>`+graph(body)+`<p>Ba trục ngang có thang đo riêng. Tại mặt tự do, đường ứng suất cắt về 0. Đường gia tốc không có ràng buộc đó.</p>`
 }
 if(id===29){
  const h=oneLayer(v),o=.3/h.gain,f=2*PI*v*.2
  let body=slabel(147,25,'Cột đất trên đá')+slabel(465,25,'Đá lộ giả định')+
  `<rect x="17" y="74" width="265" height="105" fill="var(--tint)"/><rect x="17" y="179" width="265" height="106" fill="var(--soft)"/><rect x="331" y="179" width="265" height="106" fill="var(--soft)"/>`+
  sline(17,179,282,179)+sline(331,179,596,179)+sline(17,74,282,74,tealC,3)+slabel(150,61,'Mặt đất  ·  0,30 g',tealC)+slabel(43,132,'40 m',inkC,'start')+
  poly(seq(61,i=>[250-93*Math.abs(cos(i*f/60)),74+105*i/60]),ochreC,3)+sline(250,74,250,179,inkC,1,'4 5')+
  slabel(465,146,'Mặt tự do trên đá')+slabel(465,168,'O = '+dec(o,5)+' g',tealC)+slabel(150,202,'W = '+dec(.3*h.within,5)+' g',ochreC)
  for(const xx of [150,465]){
   body+=sline(xx-31,256,xx-31,217,tealC,3)+poly([[xx-37,224],[xx-31,215],[xx-25,224]],tealC)+slabel(xx-45,240,'I',tealC)+sline(xx+31,217,xx+31,256,purpleC,3)+poly([[xx+25,249],[xx+31,258],[xx+37,249]],purpleC)+slabel(xx+48,240,xx===150?'R':'I',purpleC)+slabel(xx,279,'I = '+dec(o/2,5)+' g')
  }
  return graph(body,['Sóng tới','Biên độ trong đất','Sóng phản xạ'])+'<p>Hai cột dùng cùng sóng đi lên. Mũi tên chỉ hướng truyền. Sóng đi xuống bên phải bằng sóng tới tại mặt đá tự do, còn bên trái phải thỏa điều kiện liên tục đất–đá.</p>'
 }
 if(id===30){
  let body=slabel(141,24,'Mỏ lộ thiên')+slabel(463,24,'Đập và hồ quặng đuôi')
  const polyFill=(pts,c)=>poly(pts,inkC,1.6,c)
  body+=polyFill([[11,75],[74,75],[102,121],[135,121],[163,168],[193,168],[220,215],[291,215],[291,262],[11,262],[11,75]],'var(--soft)')
  body+=polyFill([[325,216],[400,216],[463,72],[499,72],[586,216],[610,216],[610,262],[325,262],[325,216]],'var(--soft)')+
  polyFill([[325,113],[445,113],[400,216],[325,216],[325,113]],'var(--tint)')+sline(325,112,445,112,tealC,3)+slabel(370,139,'Hồ',tealC)+slabel(142,245,'Đá nền')+slabel(472,245,'Nền đập')
  const phase=(xx,yy,i)=>spoint(xx,yy,C[i],7)+slabel(xx,yy-15,'V'+(i+1),C[i])
  body+=phase(68,75,0)+phase(154,168,1)+phase(233,215,2)+phase(483,72,0)+phase(546,150,1)+phase(594,216,2)
  body+=sline(309,51,309,268,gridC,1.5,'5 5')
  return graph(body,['V1 · 0°','V2 · '+dec(v/2)+'°','V3 · '+dec(v)+'°'],275)+'<p>Ba vị trí minh họa cách lấy lịch sử gia tốc đại diện cho vùng đỉnh, vùng giữa và vùng chân. Trọng số phải tính theo khối lượng của từng vùng trong cơ chế đang xét. Không gán trọng số theo số cảm biến. Hai mặt cắt giả định không theo tỷ lệ.</p>'
 }
 return ''
}

