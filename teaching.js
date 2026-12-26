// GeoSeis · Vietnamese guided lessons. Each lesson uses @ for its demonstration and ~ for the documentary image.
const teaching = [
String.raw`Anh thử đứng ở chân một đập chứa quặng đuôi (TSF). Mặt đất dưới chân bỗng rung lên. Một lúc sau anh nhận được thông báo có trận động đất độ lớn 6,25, chấn tâm cách vị trí đập 40 km.
?Với hai con số ấy, anh đã biết đập sẽ rung mạnh đến mức nào chưa?
Mình tạm gác chuyện tính hệ số an toàn. Trước hết anh hãy hình dung chuyện gì đã xảy ra ở dưới sâu, thứ gì truyền đi được 40 km và vì sao nền dưới chân đập có thể chuyển động khác với đỉnh đập. Đó là ba câu hỏi sẽ theo chúng ta suốt sáu học phần.
## Vì sao đá rất cứng mà vẫn tích được năng lượng?
Anh đặt một cuốn sách lên bàn nhám, móc một đầu lò xo vào sách rồi kéo đầu kia thật chậm. Lúc đầu tay anh đã dịch chuyển nhưng cuốn sách vẫn đứng yên. Nếu dừng tay ở đó, anh vẫn cảm thấy một lực kéo ngược lại.
?Cuốn sách chưa đi đâu cả. Vậy công anh vừa thực hiện đi đâu?
Lò xo đã biến dạng. Nếu nó làm việc trong miền đàn hồi tuyến tính, kéo dài thêm x mét cần lực F = kx. Đây là định luật Hooke. Độ cứng k cho biết cần tăng lực bao nhiêu niutơn để tăng độ giãn thêm một mét.
Ở đầu hành trình, lực bằng 0. Cuối hành trình, lực bằng kx. Vì lực tăng đều theo độ giãn, lực trung bình chỉ bằng kx/2. Nhân lực trung bình với quãng đường x, anh có công đã tích vào lò xo.
=W=\int_0^x k s\,ds=\frac{1}{2} kx^2
Dấu tích phân chỉ là một cách cộng. Chia hành trình thành nhiều đoạn rất nhỏ ds, lấy lực tại mỗi đoạn nhân với ds rồi cộng lại. Anh sẽ thấy đúng diện tích tam giác dưới đường lực – độ giãn.
/
?Trong đất đá thì lò xo nằm ở đâu?
Chính vùng đá ở hai bên đứt gãy có thể biến dạng đàn hồi. Ở xa, chuyển động kiến tạo vẫn tiếp diễn. Ngay trên một đoạn đứt gãy bị khóa, ma sát cản hai phía trượt tương đối. Đá xung quanh biến dạng dần, dù mắt thường khó nhận ra.
Để thấy phép so sánh này có cơ sở, hãy thay lò xo bằng một khối đá có diện tích mặt trên A và chiều cao H. Giữ đáy, đẩy mặt trên sang ngang một đoạn nhỏ x. Lực chia diện tích cho ứng suất cắt τ. Độ lệch ngang chia chiều cao cho biến dạng cắt γ.
=\tau=\frac{F}{A},\qquad \gamma\simeq\frac{x}{H}
Lấy công của lực cắt chia thể tích AH. Diện tích A và chiều cao H lần lượt biến lực thành ứng suất và chuyển vị thành biến dạng. Trong đoạn tuyến tính, τ = Gγ với G là mô đun cắt.
=\frac{W}{AH}=\int_0^\gamma \tau\,d\gamma=\frac{1}{2} G\gamma^2
Bây giờ anh có thể tự đọc đồ thị ứng suất – biến dạng. Độ dốc cho biết vật liệu cứng đến đâu. Diện tích dưới nhánh tăng tải đàn hồi cho biết năng lượng tích trên mỗi mét khối. Đơn vị Pa cũng chính là J/m³. Đến Bài 23, ta sẽ xem điều gì xảy ra khi đường dỡ tải không đi ngược đường tăng tải.
## Từ một lần trượt đến rung động ở xa
Kéo thêm một chút, sách bỗng trượt. Lò xo co lại, sách có thể vượt qua vị trí cân bằng rồi chậm dần. Anh kéo rất chậm mà sách lại có thể trượt rất nhanh.
Đứt gãy cũng có thể tích lũy biến dạng trong một thời gian dài, rồi mất ổn định trong thời gian rất ngắn. Vùng trượt lan ra trên mặt đứt gãy. Hai phía hồi phục một phần biến dạng đàn hồi. Cơ chế này gọi là **đàn hồi bật lại** (elastic rebound).
Một phần năng lượng làm nóng mặt trượt, một phần tạo phá hủy và một phần phát đi dưới dạng sóng địa chấn. Đá ngay dưới chân đập nhận chuyển động từ vùng đá lân cận. Khối đá ở nguồn không phải di chuyển suốt 40 km tới mỏ.
## 40 km là khoảng cách nào?
Vị trí dưới sâu nơi quá trình vỡ bắt đầu gọi là **chấn tiêu** (hypocenter). Chiếu thẳng đứng điểm đó lên mặt đất, anh được **chấn tâm** (epicenter). Trên bản đồ, đoạn từ chấn tâm tới trạm ở TSF dài 40 km. Nguồn nằm sâu 15 km.
Hãy dừng một chút và thử vẽ hai đoạn ấy. Một đoạn ngang, một đoạn đứng. Nếu nối thẳng từ chấn tiêu tới trạm, đoạn cần tìm là cạnh huyền. Vì thế ta dùng định lý Pythagore.
=R_{\mathrm{hyp}}=\sqrt{40^2+15^2}=\sqrt{1825}\simeq42{,}72\ \mathrm{km}
@
Để hình dung thời gian, giả sử sóng P đi thẳng với vận tốc 5 km/s. Đi hết 42,72 km mất khoảng 8,54 giây. Nếu anh lấy 40 chia 5, phép chia vẫn đúng nhưng anh vừa bỏ qua độ sâu của nguồn. Trong địa tầng thật, vận tốc có thể thay đổi và tia sóng có thể bị khúc xạ.
?Đứt gãy dài hàng chục kilômét thì phần nào gần mỏ nhất?
Có thể là một đầu của mặt vỡ, cách xa điểm bắt đầu vỡ. Vì thế ở Bài 11 ta sẽ đo thêm khoảng cách ngắn nhất đến toàn bộ mặt vỡ, ký hiệu Rrup. Chọn khoảng cách phải đi cùng mô hình đang dùng.
## Từ độ lớn 6,25 đến gia tốc 0,33 g có bước nào ở giữa?
Độ lớn mô men Mw mô tả quy mô trượt tại nguồn. Ở Bài 05 ta sẽ tính lại 6,25 từ diện tích vỡ, độ trượt và độ cứng đá. Còn máy đặt tại TSF cho ta chuyển động tại đúng vị trí lắp đặt.
~
Giả sử gia tốc ngang lớn nhất ghi được ở chân đập là 0,33 g. Đây là **một dữ kiện riêng** của bài tính. Muốn dự báo nó từ nguồn cần xét cả cơ chế đứt gãy, sự suy giảm dọc đường truyền và nền đất tại trạm. Chỉ với Mw và khoảng cách, chưa có một đáp số duy nhất.
## Tại sao 0,33 g lại tương ứng với 3.300 kN trong bài tính?
Anh hình dung một khối có trọng lượng W = 10.000 kN. Ở phép tính này, W ký hiệu trọng lượng, còn ở phần lò xo W ký hiệu công. Anh phân biệt chúng bằng đơn vị kN và J. Để tách riêng tác dụng của quán tính, giả sử toàn khối cùng có gia tốc ngang tức thời a = 0,33 g. Giá trị g xấp xỉ 9,81 m/s², do đó a xấp xỉ 3,24 m/s².
Theo định luật II Newton, hợp lực theo phương ngang bằng ma. Đề bài cho trọng lượng, nên ta dùng W = mg để tìm m. Thay m = W/g vào, anh sẽ thấy tại sao g triệt tiêu.
=|F|=m|a|=\frac{W}{g}\,(0{,}33g)=0{,}33W
=|F|=0{,}33\times10\,000=3\,300\ \mathrm{kN}
Trong hệ quy chiếu đi cùng khối, lực quán tính quy ước ngược chiều gia tốc. Thử nghĩ lúc xe phanh, người anh có xu hướng lao về phía trước. Đó là cảm giác rất gần với điều ta đang mô tả.
?Vậy phân tích ổn định bờ mỏ cứ nhập hệ số ngang 0,33 được không?
Chưa đủ căn cứ. Ta vừa giả thiết mọi phần của khối cùng gia tốc ở cùng một thời điểm. Trong khối trượt thật, chân và đỉnh có thể chuyển động lệch pha. Hơn nữa, đỉnh gia tốc có thể chỉ xuất hiện trong một lát. Để chọn hệ số giả tĩnh còn cần biết cơ chế trượt, mục tiêu tính và yêu cầu về biến dạng.
!Khi gặp một con số động đất, anh hãy hỏi nó mô tả nguồn, chuyển động ở một điểm hay đáp ứng của cả khối. Trong bài này, 6,25 thuộc về nguồn, 0,33 g thuộc về trạm, còn 3.300 kN thuộc về khối giả định.
>Nếu giữ nguyên trận động đất và chuyển máy từ chân lên đỉnh đập, số nào chắc chắn giữ nguyên?|Mw của trận động đất giữ nguyên. Dạng sóng và PGA tại đỉnh có thể thay đổi. Phải có bản ghi hay mô hình đáp ứng của đập mới biết mức thay đổi.
Ở Bài 02, mình quay lại cái lò xo. Tay anh kéo lò xo trên bàn. Vậy trong tự nhiên, điều gì làm hai bên đứt gãy liên tục bị kéo lệch?`,
String.raw`Ở Bài 01, anh đã thấy một đoạn đứt gãy có thể đứng yên trong khi đá xung quanh tích năng lượng. Bây giờ ta nhìn xa hơn mặt đứt gãy để tìm xem tải ấy đến từ đâu.
## Mảng chuyển động vài milimét mỗi năm thì đáng kể ở chỗ nào?
Thạch quyển gồm nhiều mảng chuyển động tương đối với nhau. Có nơi hai mảng tách xa, có nơi chúng tiến lại gần, cũng có nơi chúng trượt ngang qua nhau. Chuyển động ấy tạo biến dạng ở vùng tiếp giáp và có thể truyền ứng suất vào bên trong mảng.
Anh đặt hai dấu sơn đối diện trên hai khối. Nếu hai khối dịch tương đối 2 mm mỗi năm, sau một năm anh khó nhận ra bằng mắt. Nhưng nếu đoạn tiếp xúc bị khóa hoàn toàn trong 500 năm và toàn bộ chuyển động đó tích lại thành thiếu hụt trượt, ta có
=D=2\ \text{mm/năm}\times 500\ \text{năm}=1\,000\ \mathrm{mm}=1\ \mathrm m
Đây là lượng dịch chuyển còn thiếu so với chuyển động dài hạn. Nếu một phần được giải tỏa bằng trượt chậm, phần còn lại cho trượt động đất sẽ nhỏ hơn.
## Vì sao đứt gãy có thể trượt thuận, nghịch hoặc trượt bằng?
Hãy đặt một phần tử đá dưới mặt đất. Trọng lượng đá phía trên ép nó theo phương đứng. Hai phía xung quanh cũng ép nó theo phương ngang. Ta quy ước ứng suất nén dương và sắp ba ứng suất chính từ lớn đến nhỏ, σ₁ ≥ σ₂ ≥ σ₃.
Ở mặt địa hình nằm ngang tự do, ứng suất tiếp bằng không. Trong mô hình Anderson lý tưởng ta coi phương đứng là một phương chính. Hai phương còn lại nằm ngang, ký hiệu S_{Hmax} và S_{hmin}. Bây giờ chỉ cần hỏi ứng suất đứng S_v xếp thứ mấy.
|Thứ tự từ lớn đến nhỏ|Chế độ|Hình dung chuyển động
|Sv > SHmax > Shmin|Thuận|Khối nằm trên mặt đứt gãy nghiêng đi xuống
|SHmax > Sv > Shmin|Trượt bằng|Hai phía dịch ngang tương đối
|SHmax > Shmin > Sv|Nghịch|Khối nằm trên mặt đứt gãy nghiêng đi lên
?Làm sao tính được ứng suất đứng bằng tay?
Cắt một cột đá cao H, tiết diện A, trọng lượng thể tích γ. Tổng trọng lượng bằng γAH. Chia cho diện tích đáy A thì A mất đi. Nếu γ thay đổi theo độ sâu, ta chia cột thành nhiều lớp rồi cộng.
=S_v=\sum_i\gamma_i H_i
Với 400 m đá có γ = 25 kN/m³, ta được 10.000 kN/m², tức 10 MPa. So với hai ứng suất ngang 8 và 6 MPa, phương đứng chịu nén lớn nhất. Theo Anderson, đây là chế độ thuận. Gần bờ mỏ đã đào, mặt tự do dốc và dỡ tải có thể xoay các phương chính, nên phải kiểm tra riêng.
## Một chế độ ứng suất có làm mọi khe nứt cùng trượt?
Anh thử nghiêng một tấm ván dưới cùng một vật nặng. Nghiêng ván làm thay đổi cả phần lực ép vào ván và phần kéo vật dọc theo ván. Các mặt khe nứt định hướng khác nhau trong đá cũng nhận ứng suất pháp và ứng suất cắt khác nhau. Vòng tròn Mohr giúp ta nhìn hai thành phần cùng lúc.
@
## Nếu toàn bộ một mét thiếu hụt được giải phóng cùng lúc
Giả sử đoạn vỡ dài 30 km, rộng 15 km theo mặt trượt, đá có mô đun cắt 30 GPa. Trước tiên đổi diện tích về mét vuông. Một kilômét vuông chứa một triệu mét vuông nên A = 450 × 10⁶ m².
=M_0=GAD=30\times10^9\times450\times10^6\times1
=M_0=1{,}35\times10^{19}\ \mathrm{N\,m}
Ta sẽ tìm hiểu thang độ lớn ở Bài 05. Thử dùng trước phép đổi với mô men tính theo N·m, anh thu được Mw xấp xỉ 6,69. Chú ý đây là kịch bản giải phóng trượt giả định. Khoảng 500 năm dùng để tích lũy dịch chuyển không hẹn ngày xảy ra trận tiếp theo.
>Nếu vùng tiếp xúc trượt từ từ một nửa lượng dịch chuyển thì sao?|Với các điều kiện còn lại giữ nguyên, thiếu hụt trượt còn 0,5 m và mô men kịch bản giảm một nửa. Độ lớn giảm khoảng 0,20 đơn vị vì thang Mw là logarit.
Để hiểu vì sao cùng một mặt hôm qua đứng yên mà hôm nay lại trượt, ta cần xét sức kháng ngay trên mặt đó. Đó là Bài 03.`,
String.raw`Anh lấy hai viên đá, đặt viên này lên viên kia và đẩy ngang. Giữ nguyên lực đẩy, dùng tay kia ép xuống thật mạnh. Anh sẽ thấy khó đẩy trượt hơn. Bây giờ giảm lực ép. Viên đá có thể trượt dù lực đẩy của anh không tăng.
?Trong bờ mỏ, có quá trình nào làm giảm lực ép giữa hai mặt đá mà vẫn giữ nguyên trọng lượng khối?
## Nước tham gia vào cân bằng lực như thế nào?
Xét một diện tích A của khe nứt ngập nước. Tổng lực ép vuông góc là N. Nếu áp lực nước u tác dụng đều trên diện tích này, nước chịu một phần lực bằng uA. Lực ép truyền qua tiếp xúc của hai thành khe chỉ còn N − uA. Chia cả hai vế cho A.
=\sigma'_n=\frac{N-uA}{A}=\sigma_n-u
Dấu phẩy trên σ′ nhắc anh đang xét ứng suất hữu hiệu. Trong mô hình ma sát Coulomb, lực cản do ma sát tỷ lệ với lực ép hữu hiệu. Viết hệ số ma sát bằng tan φ′ và thêm thành phần dính kết c′ trên mỗi đơn vị diện tích, ta được
=\tau_f=c'+(\sigma_n-u)\tan\varphi'
Đây là sức kháng có thể huy động theo mô hình. Ứng suất cắt đang tác dụng τ do cân bằng tải và hướng mặt quyết định. Hai đại lượng chỉ bằng nhau về độ lớn tại giới hạn trượt.
## Cùng một mặt, thử tính lúc khô hơn và lúc áp lực nước tăng
Ta giữ σₙ = 250 kPa, τ = 95 kPa, c′ = 10 kPa và φ′ = 30°. Anh tính trước tan 30° ≈ 0,577. Mỗi khi mất 1 kPa lực kẹp hữu hiệu, sức kháng ma sát giảm khoảng 0,577 kPa trong mô hình này.
|Đại lượng|u = 60 kPa|u = 120 kPa
|Ứng suất pháp hữu hiệu|250 − 60 = 190 kPa|250 − 120 = 130 kPa
|Sức kháng τf|10 + 190 × 0,577 ≈ 119,7 kPa|10 + 130 × 0,577 ≈ 85,1 kPa
|Phần còn lại τf − τ|+24,7 kPa|−9,9 kPa
?Có thể tính ngược xem áp lực nước nào vừa đủ đưa mặt đến giới hạn?
Đặt τf = 95 kPa. Trừ 10 kPa dính kết, còn 85 kPa phải do ma sát cung cấp. Chia cho tan 30° sẽ ra lực kẹp hữu hiệu cần có. Lấy tổng ứng suất pháp trừ đi kết quả ấy.
=u_{\mathrm{crit}}=250-\frac{95-10}{\tan30^\circ}\simeq102{,}8\ \mathrm{kPa}
Nếu đây là một khe nứt thật, anh còn phải hỏi cảm biến có đo đúng áp lực trên mặt đó không, hai mặt còn tiếp xúc hay đã mở, và sức kháng dùng là đỉnh hay dư. Con số vừa tính phụ thuộc từng giả thiết này.
## Mặt nào đã thực sự trượt?
~
Một tuyến đường bị lệch là dấu vết hình học có thể kiểm tra tại hiện trường. Trong địa chấn học, chiều chuyển động đầu tiên của sóng P tại nhiều trạm cho một dạng thông tin khác. Với nguồn trượt kép lý tưởng, các miền nén và giãn được ngăn bởi hai mặt nút.
@
>Chỉ nhìn hình cầu tiêu cự, anh chọn được mặt đứt gãy thật chưa?|Thông thường vẫn có hai khả năng. Đối chiếu với phương của dấu vết, phân bố dư chấn và địa chất giúp phân biệt mặt trượt với mặt phụ.
!Đạt sức kháng là điều kiện cơ học cục bộ. Để biết trượt diễn ra từ từ hay tăng tốc thành động đất còn cần biết ma sát thay đổi thế nào khi trượt và độ cứng của vùng đá xung quanh.
Sang Bài 04, ta sẽ theo hai loại sóng phát ra từ cùng vùng trượt và dùng chính chênh lệch thời gian đến để tính ngược khoảng cách.`,
String.raw`Ở bài trước, hai phía đứt gãy vừa trượt tương đối. Giả sử lúc ấy anh đứng ở một trạm khá xa. Trên bản ghi, anh thấy một nhóm dao động đến trước, một nhóm khác đến sau. Có phải đứt gãy đã trượt hai lần?
## Phân biệt hướng sóng đi và hướng hạt chuyển động
Anh đặt một lò xo dài trên bàn. Đẩy đầu lò xo một đoạn dọc theo trục rồi thả. Vùng nén chạy về phía trước, còn mỗi vòng lò xo dịch tới rồi lui gần vị trí ban đầu. Đó là hình dung về sóng P.
Bây giờ giữ một sợi dây căng và giật đầu dây sang bên. Đỉnh sóng chạy dọc dây, điểm được đánh dấu trên dây lại dao động ngang. Đó là quan hệ phương chuyển động của sóng S. Trong đá, lực kéo các phần tử về vị trí cũ đến từ sức kháng biến dạng cắt.
?Tại sao P thường đến trước S?
Với vật liệu đàn hồi đẳng hướng, sự nén dọc vừa huy động độ cứng thể tích K vừa huy động độ cứng cắt G. Biến dạng cắt thuần túy chủ yếu huy động G. Cùng khối lượng riêng ρ, anh so hai căn thức dưới đây.
=V_P=\sqrt{\frac{K+4G/3}{\rho}},\qquad V_S=\sqrt{\frac{G}{\rho}}
K và G dương nên Vp lớn hơn Vs. Chất lỏng lý tưởng không có độ cứng cắt tĩnh, vì thế không mang được sóng S dạng khối như đá. Đất bão hòa vẫn có bộ khung hạt chịu cắt, nên vẫn có thể truyền sóng S.
## Đồng hồ ở trạm cho biết khoảng cách thế nào?
Sóng P đến ở giây 3,2 và S ở giây 6,2. Ta không biết đồng hồ tại nguồn chỉ mấy giờ khi vỡ bắt đầu. Gọi thời điểm đó là t₀. Với cùng chiều dài đường đi R trong môi trường đồng nhất, thời điểm đến bằng thời điểm xuất phát cộng thời gian truyền.
=t_P=t_0+\frac{R}{V_P},\qquad t_S=t_0+\frac{R}{V_S}
Trừ phương trình thứ nhất khỏi phương trình thứ hai, t₀ biến mất. Đây là lý do ta đo khoảng cách giữa hai lần sóng đến ngay trên cùng bản ghi.
=R=\frac{t_S-t_P}{1/V_S-1/V_P}
Với Vs = 3,5 và Vp = 6 km/s, chênh thời gian để đi mỗi kilômét là 0,11905 s. Chênh 3 giây ứng với 3/0,11905 ≈ 25,2 km. Khoảng cách này chưa chỉ cho anh nguồn nằm ở hướng nào.
## Sóng đến lớp khác thì đổi hướng hay đổi tần số?
Để hai bên biên luôn khớp chuyển động, nhịp dao động phải giống nhau. Khi vận tốc thay đổi, bước sóng λ = V/f thay đổi. Với tia tới xiên, các điểm cùng pha dọc theo mặt tiếp xúc phải tiếp tục gặp nhau. Điều kiện đó cho sin i/V₁ = sin r/V₂, với góc đo từ pháp tuyến.
@
>Nếu một sóng S tần số 5 Hz vào lớp có Vs = 250 m/s, hai đỉnh liên tiếp cách nhau bao xa?|Một chu kỳ kéo dài 1/5 = 0,2 s. Sóng đi được 250 × 0,2 = 50 m trong thời gian đó. Hạt đất không đi 50 m.
Sóng Love làm hạt dao động ngang vuông góc hướng truyền dọc mặt đất. Sóng Rayleigh thường tạo quỹ đạo elip trong mặt phẳng đứng chứa hướng truyền. Gặp một bản ghi mạnh ở bề mặt, anh còn phải xem những sóng nào đã góp mặt. Bài 05 sẽ tách quy mô nguồn ra khỏi mức rung ở nơi quan sát.`,
String.raw`Bây giờ ta quay lại thông báo đầu tiên, trận động đất Mw 6,25. Anh đứng trên đá, một người khác đứng trên lớp trầm tích mềm. Hai người có thể cảm nhận rất khác nhau. Vậy khi thuật lại trận động đất, ai đúng?
## Một con số cho nguồn, nhiều mức rung tại các địa điểm
**Magnitude** mô tả quy mô nguồn. **Intensity** mô tả mức rung và tác động quan sát được tại một địa điểm, chẳng hạn theo thang Mercalli cải biên. Hai người đang mô tả hai vị trí khác nhau nên cả hai có thể cùng đúng. Gia tốc đỉnh đo bằng máy lại là một đại lượng vật lý khác.
?Muốn đo quy mô nguồn bằng cơ học, ta cần những gì?
Anh hình dung một vết trượt nhỏ trên khe đá và một đứt gãy dài hàng chục kilômét. Cùng trượt 0,5 m nhưng diện tích tham gia khác hẳn. Cùng diện tích và độ trượt, làm biến dạng một khối đá cứng hơn cũng đòi hỏi mức tác động lớn hơn. Ba yếu tố ấy xuất hiện trong định nghĩa mô men địa chấn vô hướng.
=M_0=\int_A G\,D\,dA\simeq G A\bar D
Phép nhân bên phải dùng độ cứng đại diện G và độ trượt trung bình trên diện tích vỡ A. Nếu chia mặt vỡ thành nhiều ô, mỗi ô đóng góp GᵢDᵢAᵢ. Đơn vị Pa × m² × m cho N·m. Dù có cùng thứ nguyên với joule, M₀ đo quy mô nguồn trượt. Chỉ một phần năng lượng giải phóng được bức xạ thành sóng.
## Tự tính lại 6,25
Mặt vỡ dài 20 km, rộng 10 km. Đổi sang mét trước khi nhân, anh được A = 20.000 × 10.000 = 2 × 10⁸ m². Lấy G = 30 GPa = 30 × 10⁹ Pa và độ trượt trung bình 0,5 m.
=M_0=30\times10^9\times2\times10^8\times0{,}5=3\times10^{18}\ \mathrm{N\,m}
Mô men có thể chênh nhau rất nhiều bậc. Thang Mw dùng logarit để biểu diễn gọn và được hiệu chỉnh để gần các thang độ lớn quen dùng trong khoảng chúng phù hợp. Với M₀ nhập bằng N·m, dùng quy ước sau.
=M_w=\frac{2}{3}(\log_{10} M_0-9{,}1)
Vì 10 mũ 18 bằng 10¹⁸, log₁₀(3 × 10¹⁸) bằng log₁₀3 + 18 ≈ 18,477. Trừ 9,1 rồi nhân 2/3, anh được 6,251, làm tròn thành 6,25. Hằng số 9,1 gắn với quy ước đơn vị.
## Tăng một đơn vị thì lớn hơn bao nhiêu lần?
Dùng quan hệ kinh nghiệm log₁₀E ≈ 1,5Mw + 4,8 với E tính bằng J. Khi trừ biểu thức của hai trận, 4,8 triệt tiêu. Tăng một đơn vị Mw tức tăng logarit năng lượng khoảng 1,5. Lấy 10 mũ 1,5 được khoảng 31,6.
@
>Vậy PGA tại chân đập cũng tăng 31,6 lần khi Mw tăng từ 6,25 lên 7,25?|Không thể suy ra như vậy. Đây là tỷ số năng lượng ước tính tại nguồn. Gia tốc tại trạm còn phụ thuộc đặc trưng vỡ, đường truyền, tần số và địa tầng.
Đến đây anh đã đi từ chuyển động mảng đến sóng ở trạm. Học phần 02 bắt đầu ngay tại chỗ máy đo đặt trên nền. Ta sẽ đọc từng đại lượng mà máy và phép xử lý bản ghi có thể cho biết.`,
String.raw`Anh vừa nhận một tệp gia tốc có hàng nghìn dòng, trong khi trang đầu báo cáo chỉ ghi PGA = 0,33 g. Để hiểu con số ấy, mình bắt đầu từ một điểm sơn trên mặt đất.
## Nhìn cùng một điểm theo ba cách
Tại mỗi thời điểm, vị trí điểm sơn so với lúc ban đầu là chuyển vị d. Điểm đó đổi vị trí nhanh hay chậm là vận tốc v. Vận tốc đổi nhanh hay chậm là gia tốc a. Nếu ngồi trong xe chạy thẳng đều anh vẫn đang dịch chuyển, nhưng chỉ khi xe đổi vận tốc anh mới cảm thấy bị giật.
=v(t)=\frac{\mathrm{d}\,d(t)}{\mathrm{d}t},\qquad a(t)=\frac{dv(t)}{dt}
Máy gia tốc cho ta đại lượng cuối. Đi ngược lại, cộng các diện tích aΔt có dấu để có thay đổi vận tốc, rồi cộng vΔt để có thay đổi chuyển vị. Cả hai phép cộng cần điều kiện ban đầu và đường nền đáng tin cậy.
~
?Tại sao phải giữ dấu âm nếu cuối cùng chỉ lấy đỉnh?
Một đoạn tăng vận tốc và một đoạn hãm có thể triệt tiêu nhau. Nếu lấy trị tuyệt đối trước khi tích phân, cả hai đều làm tổng tăng. Anh sẽ tính ra một đại lượng tích lũy khác. Ta chỉ lấy trị tuyệt đối để tìm độ lớn của đỉnh trong từng lịch sử đã xử lý.
=\mathrm{PGA}=\max|a|,\quad\mathrm{PGV}=\max|v|,\quad\mathrm{PGD}=\max|d|
## Hai nền cùng rung 0,20 g có di chuyển xa bằng nhau?
Tưởng tượng điểm sơn dao động qua lại theo d = D sin(ωt). Đạo hàm một lần cho v = ωD cos(ωt). Đạo hàm lần nữa cho a = −ω²D sin(ωt). Khi điểm sơn ở xa nhất, vận tốc tức thời bằng 0 và gia tốc hướng về giữa. Đỉnh vận tốc lại xuất hiện khi điểm đi qua giữa.
=\mathrm{PGV}=\frac{\mathrm{PGA}}{2\pi f},\qquad \mathrm{PGD}=\frac{\mathrm{PGA}}{(2\pi f)^2}
Ta vừa suy ra hai phép chia này cho một dao động điều hòa thuần túy. Đổi 0,20 g thành 1,962 m/s² rồi thử hai tần số.
|Đại lượng|2 Hz|5 Hz
|Tốc độ góc|12,57 rad/s|31,42 rad/s
|Đỉnh vận tốc|0,156 m/s|0,0625 m/s
|Đỉnh chuyển vị|12,4 mm|1,99 mm
@
?Tại sao chuyển động chậm hơn lại đi xa hơn?
Ở cùng biên độ gia tốc, mỗi nửa chu kỳ chậm cho gia tốc cùng chiều tác dụng lâu hơn. Vận tốc có thêm thời gian để thay đổi, chuyển vị lại có thêm thời gian để tích lũy. Đó là lý do tần số xuất hiện hai lần ở mẫu số của PGD.
>Biết PGA = 0,33 g của một bản ghi động đất thật, anh tìm ngay được PGD không?|Anh còn thiếu các thành phần tần số, pha, điều kiện đầu và cách xử lý dải tần thấp. Không thể chọn tùy ý một f rồi dùng công thức điều hòa cho toàn bản ghi.
Con số 0,33 g ở Bài 01 giúp ta tính lực trong một giả thiết rất cụ thể. Muốn hiểu một nền hoặc một thân đập nhạy với phần nào của bản ghi, Bài 07 sẽ đưa ta từ trục thời gian sang trục tần số.`,
String.raw`Ở Bài 06, ta chủ động chọn 2 Hz và 5 Hz. Nhưng với một đường gia tốc ngoằn ngoèo do máy đo trả về, lấy đâu ra tần số để dùng?
## Đếm nhịp trước khi đọc phổ
Một dao động đi từ vị trí giữa sang phải, quay sang trái và trở về giữa theo đúng chiều khởi đầu là một chu kỳ. Nếu làm được hai lần trong một giây thì f = 2 Hz, mỗi lần dài T = 0,5 s. Vậy T = 1/f.
Bây giờ cộng các sóng 2, 7 và 12 Hz. Có lúc cả ba cùng dương, có lúc một sóng kéo xuống khi hai sóng kia kéo lên. Khoảng cách giữa hai đỉnh sát nhau của đường tổng không còn đại diện ổn định cho một chu kỳ.
Để quan sát từng vạch rõ hơn, hình dưới chỉ giữ hai thành phần. Anh giữ một nhịp ở 2 Hz và thay đổi nhịp còn lại.
@
?Vì sao có thể tách riêng một nhịp đang bị các nhịp khác che khuất?
Anh thử nhân tín hiệu với một sóng chuẩn rồi cộng suốt khoảng quan sát. Nếu hai sóng giống nhau và cùng pha, các tích đều không âm. Với hai nhịp khác nhau trên đúng các ô Fourier, phần dương và âm triệt tiêu khi cộng đủ khoảng. Dùng cả sin và cos để không bỏ sót một nhịp chỉ vì nó lệch pha. Bài 19 sẽ làm phép cộng này bằng tay.
## Từ một tệp dữ liệu đến đúng ô trên phổ
Tệp có 4.000 mẫu cách nhau 0,01 s. Mỗi giây có 100 mẫu. Với cửa sổ DFT dài NΔt = 40 s, nhịp chậm nhất hoàn thành đúng một chu kỳ trên cửa sổ là 1/40 = 0,025 Hz. Hoàn thành k chu kỳ thì tần số bằng k lần con số này.
=f_s=\frac{1}{\Delta t},\qquad f_k=\frac{k}{N\Delta t}
Nếu đỉnh phổ ở 1,25 Hz thì k = 1,25/0,025 = 50, tính từ ô 0. Giới hạn Nyquist là 50 Hz. Hai số 50 có ý nghĩa khác nhau, một bên là chỉ số ô, một bên có đơn vị Hz.
## Tại sao kỹ sư địa kỹ thuật quan tâm đến đỉnh này?
Giả sử lớp đất dày 40 m, Vs = 200 m/s, nằm trên đá rất cứng. Ở dạng dao động cơ bản, đáy gần đứng yên còn mặt tự do chuyển động mạnh. Từ nút đến bụng của sóng đứng là một phần tư bước sóng. Do đó λ ≈ 4H.
=f_0\simeq\frac{V_s}{4H}=\frac{200}{4\times40}=1{,}25\ \mathrm{Hz}
>Hai giá trị cùng bằng 1,25 Hz, đã biết hệ số khuếch đại chưa?|Đây là dải cần kiểm tra. Mức tăng còn phụ thuộc độ tương phản trở kháng, cản, thời lượng kích thích và biến dạng. Muốn định lượng phải tính đáp ứng nền.
Ta đã biết bản ghi có nhịp nào. Bài 08 sẽ hỏi nhịp đó tồn tại bao lâu và nền đã thực sự chịu bao nhiêu lần đổi chiều tải.`,
String.raw`Anh nhìn một tệp dài 40 giây. Mấy giây đầu gần như yên tĩnh, sau đó rung mạnh hai đợt, cuối tệp chỉ còn dao động nhỏ. Nếu đưa mẫu quặng đuôi vào máy thí nghiệm, anh có cho máy rung đều suốt 40 giây không?
## Cùng một bản ghi, vì sao có đến mấy loại thời lượng?
Lấy bút kẻ hai đường ngang tại +0,05 g và −0,05 g. Giả sử độ lớn gia tốc vượt ngưỡng từ giây 2 đến 5 và từ giây 9 đến 11. Có một khoảng yên dài 4 giây ở giữa.
**Bracketed duration** đo từ lần đầu vượt đến lần cuối rời ngưỡng. Anh bấm đồng hồ ở giây 2 và tắt ở giây 11. Kết quả là 9 giây, bao gồm cả lúc nghỉ.
**Uniform duration** chỉ chạy đồng hồ khi độ lớn gia tốc vượt ngưỡng. Lúc này kết quả là (5 − 2) + (11 − 9) = 5 giây. Hai người bấm được hai kết quả vì họ đang đo hai đặc trưng khác nhau.
?Có cách nào để chính bản ghi cho biết phần rung đáng kể tập trung ở đâu?
## Tích lũy từng chút một
Chia bản ghi thành những khoảng Δt ngắn. Mỗi khoảng đóng góp a²Δt. Bình phương giúp hai nhịp trái dấu cùng được tính và làm nhịp lớn có trọng số cao hơn. Đem tổng cộng dồn đến thời điểm t chia cho tổng cả bản ghi có rung, ta được tỷ phần tích lũy.
=F(t)=\frac{\int_0^t a^2(s)\,ds}{\int_0^{t_{\mathrm{end}}} a^2(s)\,ds}
Hệ số π/(2g) trong cường độ Arias xuất hiện ở cả tử và mẫu nên triệt tiêu. Đường này đi từ 0 lên 1. Đoạn gần ngang báo rằng khoảng đó đóng góp rất ít. Đoạn dốc là lúc tích lũy nhanh.
Nếu đường lần lượt cắt 5%, 75% và 95% ở giây 2,4, 8,6 và 10,8 thì lấy thời điểm sau trừ thời điểm trước.
=D_{5\text{–}75}=8{,}6-2{,}4=6{,}2\ \mathrm{s}
=D_{5\text{–}95}=10{,}8-2{,}4=8{,}4\ \mathrm{s}
Trong thí nghiệm tương tác bên dưới, anh kéo dài riêng khoảng nghỉ. Quan sát xem đồng hồ thời lượng và tổng đóng góp của hai cụm rung có thay đổi giống nhau không.
@
## Từ thời gian sang số chu kỳ thí nghiệm
Sóng đều có thể đếm N = fD. Với ứng suất bất quy tắc, tám chu kỳ biên độ nhỏ thường không gây cùng mức biến đổi vật liệu như tám chu kỳ lớn. Ta cần định nghĩa mức gây tác dụng tương đương.
Giả sử với cùng tiêu chí biến dạng, số chu kỳ đến giới hạn tỷ lệ nghịch với τ mũ m. Một chu kỳ ở nửa biên độ tham chiếu khi đó tiêu hao phần khả năng chịu tải bằng (1/2) mũ m lần một chu kỳ tham chiếu, nếu ta chấp nhận cộng tổn thương tuyến tính.
=N_{\mathrm{eq}}=\sum_i n_i\left(\frac{|\tau_i|}{\tau_{\mathrm{ref}}}\right)^m
>Với 4 chu kỳ 40 kPa và 8 chu kỳ 20 kPa, chọn 40 kPa làm chuẩn và m = 2 thì đặt bao nhiêu chu kỳ tương đương?|Bốn chu kỳ lớn giữ nguyên. Mỗi chu kỳ nhỏ chỉ góp 0,25 chu kỳ chuẩn. Tổng là 4 + 8 × 0,25 = 6. Số chu kỳ quan sát vẫn là 12.
Khi xét TSF, ta cần lịch sử ứng suất ở lớp quan tâm và đường sức kháng phù hợp. Một D5–95 của gia tốc bề mặt chưa thay thế được hai dữ liệu đó. Bài 09 sẽ trở lại phần tử số mà ta vừa dùng.`,
String.raw`Bài trước ta chia tổng tích lũy ở từng thời điểm cho giá trị cuối. Nếu nhân toàn bộ gia tốc lên hai lần, cả tử và mẫu cùng tăng bốn lần. Đường phần trăm vẫn y hệt. Vậy làm sao phân biệt hai bản ghi này?
## Một xung dương rồi một xung âm
Giả sử gia tốc bằng +0,10 g trong nửa giây, tiếp theo là −0,10 g trong nửa giây. Giây thứ hai cũng gồm hai nửa trái dấu nhưng biên độ chỉ 0,02 g.
Lấy diện tích có dấu, vận tốc cuối trở về giá trị đầu. Dù vậy đất đã phải chịu tải và đổi chiều. Muốn giữ lại tác dụng của cả hai phía, ta có thể cộng trị tuyệt đối hoặc cộng bình phương.
=\mathrm{CAV}=\int_0^{t_f}|a|\,dt,\qquad I_A=\frac{\pi}{2g}\int_0^{t_f}a^2\,dt
**CAV** đo tổng mức thay đổi vận tốc theo trị tuyệt đối. **Cường độ Arias** đặt trọng số lớn hơn vào phần gia tốc cao. Hệ số π/(2g) thuộc định nghĩa Arias liên hệ với phổ năng lượng của họ dao động tử lý tưởng. Kiểm tra thứ nguyên cho thấy cả hai đều có đơn vị m/s nếu nhập SI.
## Cộng từng giây rồi mới so sánh
|Khoảng|Đóng góp CAV|Tích phân bình phương của a/g
|Giây đầu|2 × 0,10 × 0,5 = 0,10 g·s|0,0100 s
|Giây sau|2 × 0,02 × 0,5 = 0,02 g·s|0,0004 s
CAV bằng 0,12 g·s, tức 1,1772 m/s. Với IA, gia tốc trong bảng đã chia cho g. Muốn khôi phục a² phải nhân g². Một thừa số g triệt tiêu với mẫu của định nghĩa.
=I_A=\frac{\pi\times9{,}81}{2}(0{,}0100+0{,}0004)\simeq0{,}1603\ \mathrm{m/s}
?CAV chuẩn hóa có phải cứ cắt bỏ từng điểm dưới 0,025 g?
Theo quy ước cửa sổ một giây đang dùng, ta xét đỉnh tuyệt đối trong cả cửa sổ. Nếu đạt ngưỡng 0,025 g thì cộng toàn bộ diện tích trị tuyệt đối của cửa sổ ấy, kể cả đoạn nhỏ. Giây sau có đỉnh 0,02 g nên bị bỏ. Kết quả là 0,10 g·s.
@
>Nhân đôi gia tốc, CAV chuẩn hóa có bằng 0,20 g·s không?|Đỉnh giây thứ hai nay là 0,04 g và vượt ngưỡng. Cả hai giây cùng được giữ, nên kết quả bằng 0,24 g·s. CAV thường tăng hai lần còn IA tăng bốn lần lên khoảng 0,641 m/s.
## Có thể dùng IA như năng lượng tiêu tán trong mẫu đất không?
Muốn biết một mét khối đất đã tiêu tán bao nhiêu năng lượng, ta phải đo công của ứng suất theo biến dạng. Với một vòng kín, lấy độ lớn diện tích vòng trễ. Còn Specific Energy Density theo quy ước xử lý bản ghi ở đây là tích phân bình phương vận tốc.
=\Delta W=\left|\oint\tau\,d\gamma\right|,\qquad \mathrm{SED}=\int v^2\,dt
Đại lượng đầu có đơn vị J/m³, đại lượng sau có đơn vị m²/s. Đánh giá hóa lỏng theo năng lượng cần hiệu chỉnh nhu cầu và sức kháng về cùng định nghĩa, trạng thái và điều kiện ứng suất. Với trượt Newmark, thứ tự và dấu của các xung khi vượt gia tốc chảy còn quyết định thời gian khối tiếp tục trượt. Hai giá trị IA giống nhau vẫn có thể cho chuyển vị dư khác nhau.
Để tin được các phép tích phân đó, ở Bài 10 ta sẽ kiểm tra ảnh hưởng của một sai lệch rất nhỏ trong kênh đo.`,
String.raw`Anh mở bản ghi và thấy gia tốc gần như quay về 0 sau khi hết rung. Nhưng khi tích phân, đường chuyển vị vẫn chạy xa dần. Có nên kết luận nền đã trượt vĩnh viễn?
## Một sai lệch nhỏ biến thành chuyển vị lớn
Giả sử máy cộng thêm một số b = 0,002 m/s² ở mọi thời điểm. Để nhìn riêng ảnh hưởng này, ta tạm bỏ phần rung thật và đặt sai số vận tốc, chuyển vị ban đầu bằng 0.
=\Delta v(t)=\int_0^t b\,ds=bt
=\Delta d(t)=\int_0^t bs\,ds=\frac{1}{2}bt^2
Sau 40 giây, sai số vận tốc là 0,08 m/s. Đồ thị sai số vận tốc là đường thẳng đi từ 0 lên 0,08. Diện tích tam giác bên dưới bằng 40 × 0,08/2 = 1,6 m. Không hề cần một khối đất trượt 1,6 m để tạo ra hình dạng ấy trên màn hình.
~
## Bắt đầu sửa ở đâu?
Trước tiên giữ nguyên tệp gốc. Đọc đơn vị, hướng cảm biến, khoảng lấy mẫu, điểm đứt đoạn và giới hạn thang đo. Nếu có khoảng yên trước rung, xem trung bình đoạn đó có khác 0 ổn định không. Trừ một hằng số chỉ sửa được sai lệch gần hằng.
Nếu đường nền có xu thế, thử khớp một đường thẳng hoặc một mô hình từng đoạn có lý do vật lý. Mỗi lần sửa, tích phân lại và so cả ba đường. Ép chuyển vị cuối về 0 một cách máy móc có thể xóa mất chuyển vị kiến tạo thật.
?Vì sao lọc thông cao lại xử lý được một phần trôi?
Đường trôi biến đổi chậm nên tập trung ở tần số thấp. Lọc thông cao làm yếu phần này. Lọc thông thấp làm yếu phần rất nhanh, còn lọc thông dải giữ vùng giữa. Với Butterworth thông cao bậc n, biên độ một lượt tại f > 0 có dạng
=|H(f)|=\frac{1}{\sqrt{1+(f_c/f)^{2n}}}
Đặt f = fc, anh được 1/√2 ≈ 0,707. Như vậy tần số cắt vẫn còn tín hiệu. Khi lọc xuôi rồi ngược cùng bộ lọc thực, trễ pha được khử trong phần ổn định, nhưng biên độ tổng thành |H|². Ngay tại fc ban đầu chỉ còn 0,5. Cần kiểm tra hai đầu bản ghi và phần đệm.
@
## Đưa bản ghi về mức cần phân tích
Sau khi xử lý, giả sử PSA ở 0,8 s là 0,32 g trong khi mục tiêu là 0,48 g. Với dao động tử tuyến tính, nhân mọi mẫu với s sẽ nhân cả đáp ứng với s. Vì vậy s = 0,48/0,32 = 1,50.
>Trước khi nhân, PGA là 0,20 g và IA là 0,40 m/s. Sau khi nhân thì sao?|PGA = 1,5 × 0,20 = 0,30 g. IA chứa bình phương gia tốc nên bằng 1,5² × 0,40 = 0,90 m/s. D5–95 theo Arias không đổi nếu chỉ nhân cùng một hệ số.
Khớp một tung độ vẫn có thể lệch cả dải còn lại. Spectral matching điều chỉnh dạng tín hiệu để tiến gần phổ mục tiêu ở nhiều chu kỳ. Khi đó phải kiểm lại pha, xung vận tốc, thời lượng, cường độ và dải đáng tin cậy. Nhưng ai quyết định phổ mục tiêu? Học phần 03 sẽ lần lượt xây dựng nó từ các nguồn động đất.`,
String.raw`Giả sử anh được giao chọn chuyển động nền cho một bờ mỏ và một TSF nằm gần nhau. Mở bản đồ ra, anh thấy một đường đứt gãy chạy sát mỏ và một vùng xa hơn có rất nhiều chấm động đất. Anh sẽ đưa cái nào vào mô hình?
## Trước khi gán độ lớn, hãy xác định cái gì có thể vỡ
Một đường trên bản đồ chỉ cho anh hình chiếu của một phần cấu trúc. Cần tìm thêm góc dốc, chiều sâu đỉnh và đáy, dấu hiệu dịch chuyển trẻ, cơ chế trượt và quan hệ với các đoạn lân cận. Khi hình học đủ rõ, ta có thể mô hình hóa mặt đứt gãy hữu hạn.
Nếu có động đất nhưng chưa xác định chắc từng mặt phát sinh, mô hình vùng nguồn hoặc nguồn phân bố giúp giữ lại đóng góp của phần hoạt động đó. Cần kiểm tra một nhóm động đất có bị tính hai lần trong nguồn đứt gãy và nguồn nền hay không.
~
?Sao không lấy thẳng số chấm trên bản đồ chia cho số năm?
Một mạng trạm mới lắp có thể phát hiện nhiều trận nhỏ hơn trước. Mức tăng số chấm khi đó có thể do thiết bị. Ta kiểm tra trùng lặp, quy đổi độ lớn về thang tương thích, đánh giá độ đầy đủ theo khoảng thời gian và chọn cách xử lý tiền chấn, dư chấn phù hợp mô hình phát sinh.
## Đọc một phương trình Gutenberg–Richter
Gọi ν(M ≥ m) là số trận trung bình mỗi năm trong vùng đạt ít nhất độ lớn m. Thực nghiệm cho thấy trong một khoảng độ lớn đủ dữ liệu, logarit cơ số 10 của số này thường xấp xỉ một đường thẳng dốc xuống.
=\log_{10}\nu(M\geq m)=a-bm
Với a = 4 và b = 1, tại m = 5 ta được 4 − 5 = −1, nghĩa là 10⁻¹ = 0,1 trận/năm. Tại m = 6, kết quả còn 0,01 trận/năm. Hệ số b quyết định số trận giảm nhanh thế nào khi nâng ngưỡng.
@
## Vì sao một nơi có thể vừa có con số 100 năm vừa có 500 năm?
Nghịch đảo 0,01 cho 100 năm giữa các trận M ≥ 6 tính trung bình trên cả vùng. Còn ở Bài 02, riêng một đoạn đứt gãy cần 1.000 mm chia 2 mm/năm, tức 500 năm, để tích đủ một mét thiếu hụt trượt. Hai phép tính đang đếm hai tập sự kiện khác nhau.
?Khoảng cách tới cùng một nguồn có thể có mấy giá trị?
Anh nối trạm tới chấn tiêu để có Rhyp. Tìm đoạn ngắn nhất trong không gian từ trạm tới mặt vỡ để có Rrup. Chiếu mặt vỡ xuống mặt ngang rồi đo khoảng cách ngang ngắn nhất từ trạm tới vùng chiếu để có Rjb. Một trạm nằm ngay trên một mặt vỡ chôn sâu có thể có Rjb = 0 trong khi Rrup vẫn dương.
>Trận lớn nhất từng ghi có đương nhiên là Mmax không?|Danh mục có thể ngắn hơn thời gian lặp của các sự kiện lớn. Cần kết hợp kích thước đoạn có khả năng vỡ, địa chất, trượt dài hạn và các quan hệ thực nghiệm, đồng thời giữ các phương án có cơ sở.
Ở Bài 12, ta tạm chọn được một kịch bản nguồn và khoảng cách. Bước tiếp theo là tính phân bố rung động ở đúng nơi đặt công trình.`,
String.raw`Hai trận có cùng độ lớn và cùng khoảng cách đến trạm có cho hai gia tốc đồ giống hệt nhau không? Anh thử thay hướng lan vết vỡ, đường đi qua đá nứt nẻ, hoặc thay lớp đất dưới trạm. Chỉ cần một yếu tố thay đổi, kết quả có thể đã khác.
## Vì sao các mô hình dự báo hay có logarit?
Hãy thử dựng một mô hình đơn giản cho biên độ sóng. Nguồn phát ra biên độ ban đầu. Sóng lan ra diện tích lớn dần nên biên độ giảm. Ma sát trong vật liệu làm tiêu tán thêm năng lượng. Gần trạm, địa tầng lại biến đổi biên độ theo tần số.
Trong một dải tần hẹp, nếu xem các tác động ấy như các hệ số nhân, ta có thể viết dạng minh họa với khoảng cách hiệu dụng R* đã chuẩn hóa về đơn vị tham chiếu.
=Y=S(M)\,(R^*)^{-n}\,e^{-kR^*}\,F_{\mathrm{site}}
Lấy logarit biến phép nhân thành phép cộng. Hạng −n ln R* biểu diễn lan truyền hình học, hạng −kR* mô tả suy giảm do môi trường. Dùng khoảng cách hiệu dụng như √(R² + h²) trong cùng hệ đơn vị có thể ngăn giá trị tăng vô hạn khi R tiến tới 0.
Đây là cách hiểu cấu trúc mô hình. Các hệ số và tương tác thật phải hồi quy từ dữ liệu. Trong NGA-West2, các mô hình còn có thể sử dụng kiểu đứt gãy, vị trí phía cánh treo, Vs30, độ sâu bồn trầm tích và phản ứng phi tuyến ở trạm. Đọc đúng định nghĩa khoảng cách của từng mô hình trước khi nhập.
## Từ trung vị 0,20 g ra 0,33 g
Giả sử GMM cho trung vị PGA là 0,20 g. Độ lệch giữa các trận có độ lệch chuẩn τ = 0,30. Phần còn lại giữa các bản ghi trong cùng một trận có φ = 0,40. Khi coi hai phần độc lập, ta cộng phương sai.
=\sigma=\sqrt{\tau^2+\phi^2}=\sqrt{0{,}09+0{,}16}=0{,}50
Nếu ln Y có phân bố chuẩn, ε cho biết ta cách trung tâm bao nhiêu độ lệch chuẩn trong miền logarit. Lấy hàm mũ để trở về gia tốc.
=Y_\varepsilon=Y_{\mathrm{med}}\exp(\varepsilon\sigma)
Với ε = 0, kết quả vẫn là 0,20 g. Với ε = 1, nhân 0,20 với e mũ 0,50 được 0,330 g, gần phân vị 84. Con số này đến từ một phân bố giả định, độc lập với ví dụ máy đo ở Bài 01.
@
?Nếu cần gia tốc phổ ở 0,8 giây thì dùng lại hệ số của PGA được không?
Giả sử tại chu kỳ ấy trung vị bằng 0,45 g và σ = 0,60. Phải dùng 0,45 × exp(0,60) ≈ 0,820 g khi ε = 1. Cả trung vị và độ phân tán đều có thể thay đổi theo chu kỳ.
>Đo được 0,30 g trong ví dụ PGA, ε bằng bao nhiêu?|Chia 0,30 cho 0,20 rồi lấy ln để tìm độ lệch trong miền log. Chia tiếp cho 0,50 được ε ≈ 0,81.
Khi xem xét áp dụng tại Việt Nam, anh cần đối chiếu môi trường kiến tạo, miền dữ liệu và các bản ghi khu vực. Bài 13 dùng cùng nguyên tắc dự báo cho nhiều kịch bản để tìm nguồn chi phối.`,
String.raw`Một đứt gãy ở gần mỏ chỉ tạo được trận vừa. Ở xa hơn có một đứt gãy tạo được trận lớn. Nếu phải chọn một kịch bản kiểm tra, anh nghiêng về nguồn gần nhất hay trận lớn nhất?
## Đặt các nguồn lên cùng một cơ sở so sánh
Trong DSHA, trước hết ta xác định các nguồn có thể ảnh hưởng đến vị trí. Với từng nguồn, xây dựng kịch bản vỡ khả tín, xác định độ lớn và khoảng cách tương ứng. Một mặt vỡ đủ dài để tạo trận lớn phải đặt được trên chính nguồn ấy. Sau đó dùng mô hình phù hợp để tính rung tại cùng một điều kiện nền và cùng phân vị.
Ta thử lại bài ba nguồn. Để anh có thể bấm máy kiểm tra từng bước, dùng quan hệ lịch sử của Cornell và cộng sự (1979) trong ví dụ giáo khoa. Ở đây nhập R bằng km, giá trị A theo Gal, tức cm/s². Quan hệ này dùng để học trình tự tính, không dùng làm mô hình thiết kế cho mỏ.
=\ln A=6{,}74+0{,}859M-1{,}80\ln(R+25)
## Tính trọn một dòng trước khi lập bảng
Với nguồn 2, thay M = 7,7 và R = 25 km. Số 25 nằm sẵn trong ngoặc là hệ số của mô hình. Cộng khoảng cách vào, ta có 50. Dùng phím ln cho 50 được 3,9120.
=\ln A_2=6{,}74+0{,}859(7{,}7)-1{,}80\ln50
Kết quả 6,31266 vẫn là logarit. Lấy hàm mũ mới được 551,51 cm/s². Vì g ≈ 981 cm/s² nên chia cho 981 để có 0,562 g. Lặp hai phép đổi ấy cho từng nguồn.
|Nguồn|M|R (km)|A (Gal)|PGA
|1|7,3|23,7|410,13|0,418 g
|2|7,7|25,0|551,51|0,562 g
|3|5,0|60,0|20,87|0,021 g
?Vì sao nguồn 2 xa hơn nguồn 1 mà vẫn chi phối?
Thử trừ hai phương trình ln A. Tăng độ lớn 0,4 làm tăng 0,859 × 0,4 ≈ 0,344. Đi xa thêm làm mất 1,8 ln(50/48,7) ≈ 0,047. Số tăng vượt số giảm, nên kết quả của nguồn 2 lớn hơn.
>Nếu một hình ghi R = 26,91 km còn bảng dùng 25 km, ảnh hưởng thế nào?|Giữ nguyên M = 7,7 và thay 26,91 vào đúng công thức thì được gần 0,526 g. Chênh lệch này vượt sai số làm tròn thông thường. Cần kiểm tra định nghĩa khoảng cách và hình học nguồn trước khi chọn giá trị.
## Nguồn chi phối PGA có chi phối cả phổ không?
Xét tiếp hai phổ A và B độc lập với bảng Cornell. Anh đọc dọc theo từng chu kỳ. Tại 0,2 s chọn số lớn hơn giữa 0,65 và 0,42 g. Tại 1 s chọn giữa 0,22 và 0,36 g. Nguồn chi phối đã đổi từ A sang B.
@
Đường bao ghép các tung độ lớn nhất. Nó có thể không thuộc một trận duy nhất. Nếu cần phân vị 84, tính phân vị cho từng nguồn ở từng chu kỳ rồi mới lấy bao. Một kịch bản MCE cũng cần cơ sở xác định nguồn và mức rung phù hợp tiêu chí dự án.
!DSHA trả lời nền có thể rung thế nào nếu kịch bản xảy ra. Để biết mức ấy có thể bị vượt thường xuyên đến đâu, ta cần đưa tần suất xảy ra vào phép tính ở Bài 14.`,
String.raw`Ở Bài 13, anh giữ lại nguồn cho PGA lớn nhất. Bây giờ tôi đổi câu hỏi. Trong 50 năm tới, khả năng PGA tại vị trí này vượt 0,25 g ít nhất một lần là bao nhiêu? Nếu bỏ các trận nhỏ hơn nhưng xuất hiện thường xuyên, mình có thể mất một phần lớn câu trả lời.
## Đếm số lần vượt từ một nhóm động đất
Hình dung anh có một bảng gồm nhiều ô. Mỗi ô chứa một khoảng độ lớn và một khoảng khoảng cách của một nguồn. Cột đầu cho số trận trung bình mỗi năm. Cột sau cho xác suất vượt 0,25 g với điều kiện đã xảy ra một trận thuộc ô đó.
Nếu trong một thời gian dài có 100 trận thuộc nhóm A và trung bình 8 trận gây vượt, tỷ phần vượt là 0,08. Vì thế muốn tính số lần vượt mỗi năm, anh nhân số trận mỗi năm với 0,08.
|Ô|Số trận/năm|Xác suất vượt có điều kiện|Số lần vượt/năm
|A|0,020|0,08|0,0016
|B|0,005|0,10|0,0005
Cộng cột cuối, λ = 0,0021 lần/năm. Anh để ý nhóm B có xác suất vượt mỗi trận cao hơn, nhưng nhóm A gây ra khoảng 0,0016/0,0021 = 76,2% số lần vượt kỳ vọng. Lần ngược xem ô nào đóng góp bao nhiêu chính là ý tưởng của phân rã hiểm họa.
## Phương trình dài chỉ là cách viết lại bảng
Chia các ô nhỏ dần. Với nguồn i có suất phát sinh νᵢ, tỷ phần sự kiện rơi vào ô rất nhỏ dm dr được mô tả bởi mật độ chung của độ lớn và khoảng cách. Nhân thêm xác suất vượt ứng với ô đó. Tích phân thay cho phép cộng các ô, rồi cộng tất cả các nguồn.
=\lambda(y)=\sum_i\nu_i\iint P(Y>y\mid m,r,i)\, f_{M,R\mid i}(m,r)\,dm\,dr
Đó là định lý xác suất toàn phần áp dụng vào từng sự kiện, rồi quy về suất vượt trong khuôn khổ Cornell–McGuire. Nếu khoảng cách phụ thuộc kích thước vỡ, ta viết mật độ chung bằng fM(m) nhân fR(r|m). Không cần ép hai biến độc lập.
?0,0021 có phải xác suất trong 50 năm chưa?
## Từ số lần kỳ vọng sang xác suất ít nhất một lần
Giả sử quá trình vượt mức là Poisson với suất không đổi. Số lần kỳ vọng trong 50 năm là λt = 0,105. Xác suất không có lần nào là exp(−0,105). Lấy 1 trừ đi xác suất ấy để giữ mọi trường hợp một lần, hai lần và nhiều hơn.
=P(N\ge1)=1-e^{-\lambda t}=1-e^{-0{,}105}\simeq9{,}97\%
Khoảng lặp trung bình TR = 1/0,0021 ≈ 476,2 năm. Theo chiều ngược, đặt xác suất bằng 10% trong 50 năm, lấy ln hai vế cho TR = −50/ln(0,9) ≈ 474,6 năm. Đó là nguồn gốc con số 475 năm.
@
## Đọc bản đồ và dựng phổ cùng mức hiểm họa
~
Lặp phép tính ở nhiều ngưỡng y, anh có đường cong hiểm họa. Làm riêng cho từng chu kỳ của dao động tử, kẻ cùng một mức λ và đọc ra từng giá trị gia tốc phổ tương ứng. Nối các giá trị đó ta có UHS. Mỗi chu kỳ có thể do một tổ hợp độ lớn, khoảng cách và ε khác nhau chi phối.
>UHS 475 năm có nghĩa sau một lần vượt sẽ an toàn trong 474 năm tiếp theo?|Không. Trong mô hình Poisson, suất vượt không đổi và các khoảng thời gian rời nhau độc lập. Khoảng lặp là trung bình lâu dài, không đặt khoảng nghỉ giữa các lần vượt.
Ở Bài 15 mình sẽ tách hai quyết định thường bị gộp chung. Mức rung nào cần xét, và ở mức rung ấy công trình phải làm việc ra sao?`,
String.raw`Anh có trong tay ba phổ ứng với khoảng lặp 475, 2.475 và 10.000 năm. Một người đề nghị lấy đường cao nhất. Trước khi chọn, anh cần hỏi công trình đang ở giai đoạn nào và sau rung nó còn phải thực hiện được chức năng gì.
## Phân biệt mức tải và yêu cầu làm việc
Ví dụ với một tuyến vận tải, việc phải tạm dừng để kiểm tra sau rung và việc mất khả năng tiếp cận khẩn cấp là hai hậu quả khác nhau. Với TSF, ngoài khả năng duy trì vận hành, còn có yêu cầu giữ vật liệu và kiểm soát nước sau khi rung đã dừng.
OBE thường gắn với mục tiêu vận hành. MDE hoặc SEE có thể gắn với mức kiểm tra thiết kế hoặc đánh giá an toàn. MCE mô tả một kịch bản động đất khả tín cực đại theo định nghĩa tài liệu áp dụng. Anh cần đọc định nghĩa trong cơ sở thiết kế trước khi gán một khoảng lặp cho bất kỳ chữ viết tắt nào.
~
## Đọc đúng một hàng trong tiêu chí TSF
Xét một TSF giả định đã được phân loại hậu quả High theo GISTM. Bảng 3, Phụ lục 2 của bản năm 2020 nêu xác suất vượt hằng năm 1/2.475 cho giai đoạn vận hành và đóng cửa còn chăm sóc chủ động, cùng 1/10.000 ở giai đoạn chăm sóc thụ động. Phải đọc cả chú thích của bảng và cơ sở lựa chọn dùng cho công trình.
?Lấy 1/2.475 nhân 50 có đúng không?
Gọi p là xác suất vượt trong một năm. Xác suất không vượt là 1 − p. Nếu các năm độc lập và cùng xác suất, muốn 50 năm đều không vượt thì nhân 50 lần số đó. Lấy biến cố bù.
=P_{50}=1-(1-1/2475)^{50}\simeq2{,}00\%
Nếu xuất phát bằng suất vượt 1/TR theo Poisson, dùng biểu thức mũ của Bài 14. Hai kết quả gần nhau khi xác suất năm nhỏ. Hình sau dùng cách Poisson để anh thử thay thời gian phơi lộ.
@
## Tại sao vẫn phải tính biến dạng sau khi đã chọn phổ?
Giả sử cao trình đỉnh ban đầu 102,00 m và mực nước 100,00 m. Một phân tích biến dạng riêng cho độ lún dư tại vị trí xét là 0,35 m. Sau rung cao trình còn 101,65 m, trừ mực nước giả sử giữ nguyên được 1,65 m.
>Chỉ từ con số 1,65 m, có thể kết luận TSF đạt yêu cầu chưa?|Còn phải so với độ vượt cao yêu cầu, xét sóng, biến động mực nước, lún không đều, nứt, đường thấm và ổn định sau rung. Xác suất vượt tải 2% cũng không cho biết xác suất vỡ đập.
Khi đối chiếu GISTM, ICOLD, CDA, ANCOLD và các quy định áp dụng tại Việt Nam, nên ghi riêng hệ phân loại, giai đoạn, định nghĩa tải, mục tiêu và tiêu chí chấp nhận. Không tự đồng nhất hai cấp có chữ High. Sang Học phần 04, anh sẽ thấy vì sao một phổ còn cần cả chu kỳ và tỷ số cản.`,
String.raw`Ở Bài 01, ta đã tính 3.300 kN bằng cách giả sử toàn khối cùng gia tốc 0,33 g. Bây giờ bỏ giả thiết ấy. Nếu nền dưới chân chuyển động sang phải, phần trên có lập tức đi sang phải với đúng gia tốc đó hay không?
## Chỉ giữ lại một chuyển động cần tìm
Anh đặt một khối lượng m lên xe trượt và nối nó với xe bằng lò xo cùng bộ cản. Khi xe giật sang phải, khối có xu hướng giữ trạng thái cũ vì quán tính. Nhìn từ xe, anh thấy khối dịch về bên trái. Nhìn từ ngoài đường, có thể lúc đầu khối gần như chưa dịch đi.
Gọi u_g là chuyển vị xe so với mặt đất cố định trong hình dung này, x là chuyển vị tuyệt đối của khối và u là độ lệch của khối so với xe. Anh cộng đoạn từ mốc đến xe với đoạn từ xe đến khối.
=x=u_g+u,\qquad \ddot x=a_g+\ddot u
Khi đã cho u_g(t), chỉ còn một tọa độ độc lập u(t) cần giải. Đó là ý nghĩa của hệ một bậc tự do (SDOF). Trên hình, anh thay pha và để ý khoảng cách giữa khối và nền.
@
## Lực nào thật sự kéo khối?
Lò xo chỉ biết hai đầu nó lệch nhau bao nhiêu nên lực nó tác dụng lên khối là −ku. Bộ cản nhớt chỉ biết hai đầu đang chuyển động tương đối nhanh thế nào nên cho lực −c u̇. Hai dấu âm chỉ chiều chống lại biến dạng hoặc vận tốc tương đối.
Định luật II Newton phải dùng gia tốc tuyệt đối. Chưa có lực ngoài nào khác tác dụng trực tiếp lên khối, nên
=-ku-c\dot u=m(\ddot u+a_g)
Chuyển hạng tử chứa chuyển động nền sang vế phải, ta có phương trình thường gặp nhất của học phần này.
=m\ddot u+c\dot u+ku=-ma_g(t)
?Tại sao lại có dấu trừ trước gia tốc nền?
Nếu xe đột ngột tăng tốc sang phải khi lò xo đang ở chiều dài tự nhiên và vận tốc tương đối bằng 0, hai lực vừa kể đang bằng 0. Phương trình cho ü = −a_g. Cộng lại với a_g thì gia tốc tuyệt đối lúc ấy bằng 0. Đó chính là điều anh quan sát từ ngoài đường.
## Từ cơ học đến chu kỳ riêng
Tắt kích động, tạm bỏ cản và thử một chuyển động u = U sin(ωt). Đạo hàm hai lần cho ü = −ω²u. Thay vào phương trình còn (k − mω²)u = 0. Để khối thực sự dao động, hệ số trong ngoặc phải bằng 0.
=\omega_n=\sqrt{k/m},\qquad T_n=\frac{2\pi}{\omega_n}
Lấy m = 20.000 kg và k = 8 MN/m. Chia 8.000.000 cho 20.000 được 400 s⁻². Lấy căn được 20 rad/s, tương ứng 3,18 vòng mỗi giây và Tₙ ≈ 0,314 s. Nếu ξ = 0,05 thì c = 2ξmωₙ = 40.000 N·s/m.
~
>Nếu giữ độ cứng và tăng khối lượng lên bốn lần thì chu kỳ đổi thế nào?|Tăng gấp đôi vì Tₙ tỷ lệ với căn bậc hai của khối lượng. Khối nặng hơn thay đổi vận tốc chậm hơn dưới cùng một lực kéo về.
Với thân đập hay bờ mỏ, đây là mô hình giản lược để hiểu một dạng dao động trội. Muốn tìm chuyển động cần cả u ban đầu và u̇ ban đầu. Ta sẽ thấy rõ vai trò của hai điều kiện ấy khi kéo khối ra rồi thả ở Bài 17.`,
String.raw`Anh kéo khối ở Bài 16 lệch khỏi vị trí cân bằng rồi buông tay. Không còn lực kích thích từ ngoài, vì sao nó vẫn chuyển động? Và nếu đã chuyển động, vì sao cuối cùng nó lại dừng?
## Năng lượng chuyển qua lại giữa hai dạng
Ở thời điểm vừa thả từ trạng thái nghỉ, lò xo có năng lượng ku₀²/2 và khối chưa có động năng. Khi đi qua giữa, lò xo hết biến dạng nhưng khối đã có vận tốc. Nó đi quá vị trí cân bằng rồi đổi chiều. Nếu bỏ mọi cơ chế mất năng lượng, quá trình ấy lặp lại mãi.
Chia phương trình cho m và đặt c = 0. Ta cần một hàm mà đạo hàm hai lần bằng chính nó nhân −ωₙ². Cả sin và cos đều thỏa mãn. Để t = 0 khớp cả chuyển vị u₀ lẫn vận tốc v₀, lấy
=u(t)=u_0\cos(\omega_n t)+\frac{v_0}{\omega_n}\sin(\omega_n t)
Anh có thể thử ngay. Thay t = 0, phần sin biến mất. Lấy đạo hàm rồi thay t = 0, hệ số ωₙ do đạo hàm khử mẫu số và ta thu được v₀. Góc pha khi viết thành một sóng duy nhất chỉ cho biết ta bắt đầu ở đâu trên chu kỳ ấy.
## Cản 5% nghĩa là gì?
Đưa c trở lại, thử một nghiệm dạng exp(rt). Chia cho hàm mũ khác 0, còn mr² + cr + k = 0. Khi hai nghiệm vừa trùng nhau, biệt thức c² − 4mk bằng 0. Đây là cách xác định cản tới hạn.
=c_{\mathrm{cr}}=2\sqrt{mk},\qquad \xi=\frac{c}{c_{\mathrm{cr}}}
Vậy 5% có nghĩa c bằng 0,05 lần cản tới hạn. Nó không nói rằng sau mỗi vòng biên độ chỉ giảm 5%. Khi 0 < ξ < 1, hai nghiệm phức liên hợp cho một dao động với bao biên giảm theo hàm mũ.
=\omega_d=\omega_n\sqrt{1-\xi^2},\qquad u=e^{-\xi\omega_n t}(A\cos\omega_dt+B\sin\omega_dt)
?Cản càng lớn thì khối luôn trở về giữa càng nhanh sao?
Khi ξ = 1, hai nghiệm trùng dẫn đến dạng (A + Bt) exp(−ωₙt). Khi ξ > 1, nghiệm là tổng hai hàm mũ thực suy giảm. Khi đã quá tới hạn, tăng cản hơn nữa có thể làm khối trở về rất chậm. Thử kéo thanh cản qua 100% và quan sát lúc thả từ nghỉ.
@
## Đọc cản từ hai đỉnh cùng dấu
Trên đường đo, hai đỉnh dương cách nhau ba chu kỳ là 10 mm và 4 mm, cách nhau 1,8 s. So đỉnh cùng dấu để phần dao động lặp lại cùng pha. Chia hai giá trị sẽ khử biên độ ban đầu. Lấy ln để đưa số chu kỳ từ số mũ xuống.
=\delta=\frac{1}{3}\ln\frac{10}{4}=0{,}3054,\qquad \xi=\frac{\delta}{\sqrt{4\pi^2+\delta^2}}
Kết quả ξ ≈ 0,0486 = 4,86%. Chu kỳ có cản bằng 1,8/3 = 0,60 s. Từ ωd ở trên, Tₙ = 0,60√(1 − ξ²) ≈ 0,5993 s.
>Năng lượng của khối mất đi ở đâu trong mô hình cản nhớt?|Nhân phương trình tự do với vận tốc, ta được tốc độ thay đổi tổng động năng và thế năng bằng −c u̇². Bộ cản lấy năng lượng khỏi hệ ở cả hai chiều chuyển động.
Nếu mỗi vòng lại có một lực bên ngoài bù năng lượng đúng lúc, biên độ có thể tăng thay vì giảm. Bài 18 sẽ giải thích điều kiện ấy.`,
String.raw`Anh đẩy một chiếc xích đu. Nếu cứ đẩy khi nó đang đi ra xa, mỗi lần đẩy có thể làm nó lên cao thêm. Nếu đẩy đúng lúc nó lao ngược về, chính tay anh có thể hãm nó. Cùng một lực, điều gì làm tác dụng đổi khác?
## Điều quan trọng là lực làm công vào lúc nào
Trong một khoảng thời gian nhỏ dt, lực p làm công p du = p u̇ dt. Khi lực và vận tốc cùng chiều, hệ nhận năng lượng. Lệch nhịp làm một phần công dương bị công âm bù lại. Ở trạng thái xác lập, năng lượng nhận trong một chu kỳ bằng năng lượng bộ cản lấy đi.
~
## Từ phương trình chuyển động đến hệ số khuếch đại
Trước hết giữ chân cố định và tác dụng p₀ sin(ωt) lên khối. Sau khi phần dao động tự do tắt dần, đáp ứng tuyến tính còn cùng tần số tải nhưng trễ một góc pha. Với biên độ U, lực đàn hồi có biên độ kU, quán tính đóng góp ngược pha mω²U, còn lực cản lệch một phần tư vòng cωU.
Hai thành phần vuông pha phải cộng theo Pythagore. Bởi vậy
=p_0^2=U^2\left[(k-m\omega^2)^2+(c\omega)^2\right]
Nếu đặt tải rất chậm, độ lệch tĩnh là p₀/k. Lấy U chia cho độ lệch ấy và chia cả biểu thức dưới căn cho k². Đặt r = ω/ωₙ, dùng c = 2ξmωₙ, anh thu được
=\frac{U}{p_0/k}=\frac{1}{\sqrt{(1-r^2)^2+(2\xi r)^2}}
Khi r rất nhỏ, khối gần theo tải tĩnh. Khi r xấp xỉ 1, hai hạng đàn hồi và quán tính gần khử nhau, cản trở nên đặc biệt quan trọng. Khi r rất lớn, quán tính làm độ lệch dưới lực điều hòa cùng biên độ giảm.
## Nếu chuyển sang kích động nền?
Thay p₀ bằng mA_g theo phương trình Bài 16. Biên độ tương đối chuẩn là mA_g/k = A_g/ωₙ². Lấy f = fₙ = 2 Hz, ξ = 5% và A_g = 0,05 g. Chính tại r = 1, hệ số bằng 1/(2 × 0,05) = 10.
=U=\frac{0{,}05\times9{,}81}{(4\pi)^2}\times10\simeq0{,}0311\ \mathrm m
Đó là 31,1 mm khi đã xác lập. Để tìm gia tốc tuyệt đối, phải cộng chuyển động nền và chuyển động tương đối có xét pha. Tại r = 1, hệ số truyền tuyệt đối là √(1 + 0,1²)/0,1 ≈ 10,05, nên biên độ gia tốc khoảng 0,5025 g.
?Nếu nền chỉ rung 0,5 giây thì có đạt ngay 31,1 mm?
Với 2 Hz, nửa giây chỉ có một chu kỳ. Từ trạng thái nghỉ, nghiệm quá độ ban đầu phải kết hợp với nghiệm xác lập để thỏa điều kiện đầu. Thời gian đặc trưng 1/(ξωₙ) ở đây khoảng 1,59 giây. Hình chuẩn hóa sau cho phép kéo dài số lần đẩy rồi ngừng.
@
>Nếu cản tăng từ 5% lên 10% tại đúng r = 1, hệ số khuếch đại chuyển vị xác lập còn bao nhiêu?|Còn 1/(2 × 0,10) = 5. Đây là giá trị ở r = 1. Đỉnh của đường khuếch đại chuyển vị dưới lực điều hòa có cản nhỏ nằm hơi lệch về phía r thấp hơn 1.
Động đất thật không đẩy đều như vậy. Muốn biết có bao nhiêu nhịp cùng tác dụng lên hệ, ta trở lại Fourier với Bài 19.`,
String.raw`Ở Bài 07, ta nói có thể tách một đường rung thành nhiều nhịp. Lần này anh thử tính tay với đúng bốn số. Khi thấy từng số đi vào phép cộng thế nào, anh sẽ hiểu vì sao phổ vừa có biên độ vừa có pha.
## Vì sao cần hai con số cho một tần số?
Hai sóng sin và cos cùng tần số có thể đạt đỉnh ở những lúc khác nhau. Viết một dao động thành A cos(ωt) + B sin(ωt) cho phép mô tả cả độ lớn lẫn vị trí bắt đầu. Trong mặt phẳng, (A, B) là hai hình chiếu của một vectơ. Độ dài của nó là √(A² + B²).
Với tín hiệu lặp lại chu kỳ T₀, ta dùng các nhịp hoàn thành 1, 2, 3… vòng trong T₀. Đó là chuỗi Fourier. Nhân tín hiệu với từng sóng chuẩn và lấy tích phân trên một chu kỳ, các nhịp khác triệt tiêu do tính trực giao.
=a_k=\frac{2}{T_0}\int_0^{T_0}x(t)\cos(2\pi kt/T_0)\,dt,\quad k\ge1
Số 2 xuất hiện vì trung bình của cos² trên cả chu kỳ là 1/2. Phần sin có cách tính tương tự. Thành phần trung bình lấy riêng. Khi kéo khoảng lặp dài dần, các vạch tần số cách nhau 1/T₀ tiến gần nhau và ta chuyển sang cách biểu diễn liên tục của biến đổi Fourier.
## Số ảo giúp viết gọn hai phép cộng
Dùng công thức Euler e mũ iθ = cos θ + i sin θ với i² = −1. Phần thực và phần ảo cho ta hai thành phần vuông góc. Với N mẫu rời rạc, quy ước biến đổi thuận không chia N cho
=X_k=\sum_{n=0}^{N-1}x_n e^{-i2\pi kn/N}
Anh đọc dấu tổng theo thứ tự rất đơn giản. Lấy mẫu số n, nhân với một vectơ đơn vị đã quay góc −2πkn/N rồi cộng các vectơ đó. FFT là cách tổ chức phép tính DFT này để tái sử dụng những tổng con.
## Bốn mẫu cũng đủ để thấy pha
Lấy x = [0, 1, 0, −1] m/s², cách nhau 0,25 s. Tần số lấy mẫu là 4 Hz và khoảng cách các ô là 1 Hz. Tại k = 1, mỗi bước xoay theo chiều âm một phần tư vòng.
|n|Mẫu xₙ|Hệ số quay|Tích
|0|0|1|0
|1|1|−i|−i
|2|0|−1|0
|3|−1|i|−i
?Tại sao hai mẫu trái dấu lại cộng được với nhau?
Từ n = 1 đến n = 3, vectơ quay đã đổi hướng nửa vòng. Vì cả mẫu lẫn hệ số cùng đổi dấu nên tích vẫn là −i. Cộng cột cuối, X₁ = −2i. Nó có độ dài 2 và góc −π/2. Tín hiệu thực có cặp tần số đối xứng nên biên độ một phía ở đây là 2 × 2/4 = 1 m/s². Không nhân đôi ô 0 hay ô Nyquist khi có ô này.
Tính đủ bốn ô ta được [0, −2i, 0, 2i]. Kiểm tra Parseval, tổng bình phương bốn mẫu bằng 2, và (4 + 4)/4 cũng bằng 2. Với cửa sổ chữ nhật, PSD một phía tại 1 Hz bằng 2 × 4/(4 × 4) = 0,5 (m/s²)²/Hz.
## Tại sao một đỉnh phổ có thể nằm sai chỗ?
Trên hình khác dưới đây, máy chỉ lấy 20 mẫu mỗi giây. Nhịp 13 Hz và 7 Hz của sóng cos có thể cho đúng cùng các điểm lấy mẫu. Hiện tượng này là chồng phổ (aliasing). Vì thế lọc chống chồng phổ cần thực hiện trước khi giảm tần số lấy mẫu.
@
Nếu cửa sổ không chứa trọn số chu kỳ, hai đầu khi lặp có thể không khớp và năng lượng trải sang các ô lân cận. Cửa sổ Hann làm dịu hai đầu, đồng thời làm rộng đỉnh và cần hiệu chỉnh biên độ thích hợp.
>Thấy đỉnh Fourier ở 0,5–0,6 Hz trong khi chu kỳ riêng là 0,66 s, hai nhịp có trùng không?|Đổi về cùng đơn vị. Từ 0,5–0,6 Hz ta có 2,0–1,67 s. Còn 0,66 s tương ứng khoảng 1,52 Hz. Hai dải không trùng. Dù vậy đáp ứng ở 0,66 s vẫn cần tính từ cả bản ghi.
Đó là lý do Bài 20 có một đồ thị khác. Mỗi điểm trên đồ thị mới là kết quả cho một hệ đã chịu toàn bộ trận rung.`,
String.raw`Anh có một phổ với nhiều đỉnh, một chu kỳ riêng T₁ = 0,66 s và dòng chữ “damping 5%”. Anh nên đọc đỉnh cao nhất của đường cong, hay lấy giá trị ở đúng 0,66 s? Ta sẽ tự dựng đường cong trước khi chọn.
## Một điểm trên phổ từ đâu ra?
Hãy xếp nhiều khối lò xo cạnh nhau trên cùng bàn rung. Cho các khối cùng tỷ số cản 5%, nhưng thay độ cứng để mỗi khối có chu kỳ khác nhau. Tất cả nhận cùng một bản ghi gia tốc nền a_g(t).
Chỉ quan sát khối có chu kỳ 0,66 s. Đặt nó đứng yên lúc đầu. Giải phương trình của Bài 16 tại từng bước thời gian. Tiếp tục đủ lâu sau đoạn kích thích để thu cả đỉnh có thể xuất hiện khi hệ dao động tự do.
=\ddot u+2\xi\omega_n\dot u+\omega_n^2u=-a_g(t)
Ghi lại ba cột theo thời gian. Cột thứ nhất là độ lệch u giữa khối và bàn. Cột thứ hai là vận tốc tương đối u̇. Cột thứ ba là gia tốc tuyệt đối của khối, bằng ü cộng với gia tốc bàn ngay ở cùng thời điểm. Lấy cực đại trị tuyệt đối riêng từng cột.
=S_d=\max|u|,\qquad S_v=\max|\dot u|,\qquad S_a=\max|\ddot u+a_g|
Mỗi đỉnh có thể xảy ra vào một giây khác nhau. Đặt ba kết quả ở hoành độ 0,66 s trên ba đồ thị tương ứng. Lặp quy trình với các khối còn lại, ta có ba phổ.
!Trên gia tốc đồ, 0,66 s là thời điểm sau khi bắt đầu ghi. Trên phổ đáp ứng, 0,66 s là chu kỳ riêng của khối anh vừa cho chịu toàn bộ bản ghi.
## Đã có Sa và Sv, tại sao còn tạo ra PSA và PSV?
Anh nhìn vào lò xo. Lực lớn nhất trong lò xo là k nhân độ lệch lớn nhất, tức kSd. Chia lực ấy cho khối lượng, anh có một đại lượng mang đơn vị gia tốc. Dùng k/m = ωₙ², ta gọi nó là gia tốc phổ giả.
=\mathrm{PSA}=\frac{kS_d}{m}=\omega_n^2 S_d
Tiếp theo, năng lượng biến dạng đàn hồi lớn nhất là kSd²/2. Nếu muốn viết cùng giá trị dưới dạng mV²/2, cần chọn V = √(k/m)Sd. Đó là vận tốc phổ giả.
=\mathrm{PSV}=\omega_n S_d,\qquad \frac{E_{s,\max}}m=\frac{1}{2}\mathrm{PSV}^2
?Chữ “giả” có nghĩa kết quả kém chính xác không?
Đây là các đại lượng suy ra từ Sd để diễn tả lực đàn hồi và năng lượng. Với cản nhớt, gia tốc tuyệt đối bằng −ωₙ²u − 2ξωₙu̇. Đỉnh của tổng này có thể ở thời điểm khác đỉnh chuyển vị. Khi cản bằng 0, Sa tuyệt đối và PSA trùng nhau trong hệ tuyến tính vừa xét.
@
## Cách đọc tại T = 0,66 s
Thử với một phổ minh họa khác. Các đỉnh dễ nhìn ở khoảng 0,22 s, 0,30 s hoặc 0,53 s. Anh kẻ một đường thẳng đứng qua 0,66 s, tìm đúng đường cản 5% rồi đọc ngang sang trục tung. Giả sử giá trị đọc được xấp xỉ 0,42 g và chú giải ghi **PSA**.
Bước đầu tiên là đổi cả hai đại lượng. Từ giây sang tốc độ góc, lấy 2π/0,66 ≈ 9,52 rad/s. Từ g sang m/s², lấy 0,42 × 9,81 ≈ 4,120.
=\mathrm{PSV}=\frac{4{,}120}{9{,}52}\simeq0{,}433\ \mathrm{m/s}
=S_d=\frac{4{,}120}{9{,}52^2}\simeq0{,}0455\ \mathrm m
Anh được PSV khoảng 43,3 cm/s và Sd khoảng 4,55 cm. Nếu đồ thị chỉ ghi Sa, phải kiểm tra tài liệu xuất kết quả để xác nhận phần mềm đang dùng gia tốc tuyệt đối hay gia tốc giả rồi mới đổi ngược.
?Vậy đỉnh TSF sẽ dịch 4,55 cm và giữ nguyên ở đó?
Sd là độ lệch tương đối cực đại của khối đàn hồi một bậc tự do. Một thân đập có nhiều dạng dao động, các điểm không cùng dịch chuyển, vật liệu có thể tích lũy biến dạng dẻo. Muốn suy chuyển vị đỉnh cần dạng dao động và hệ số tham gia hoặc mô hình trực tiếp. Muốn biết phần còn dư còn cần mô tả ứng xử không hồi phục.
## Đi ngược từ chuyển vị để tự kiểm tra
Trong một bài tính độc lập, vẫn Tₙ = 0,66 s nhưng cho trước Sd = 80 mm. Đổi thành 0,080 m rồi nhân 9,52 một lần được PSV ≈ 0,762 m/s. Nhân thêm một lần được PSA ≈ 7,25 m/s² ≈ 0,739 g. Hai bài khác Sd nên khác PSA dù có cùng chu kỳ.
>Đọc được PSA = 0,739 g thì có lấy ngay kₕ = 0,739 cho bờ mỏ không?|PSA mô tả lực đàn hồi cực đại trên đơn vị khối lượng của dao động tử đang xét. Hệ số giả tĩnh cần cơ sở chọn riêng cho khối trượt, chuyển động đại diện, mức biến dạng chấp nhận và tiêu chí dự án.
Phổ ba trục dùng quan hệ giữa Sd, PSV và PSA để biểu diễn cùng đáp ứng theo các thang khác nhau. Phổ phi đàn hồi cần thêm quy luật chảy và dỡ tải. Phổ thiết kế được chọn theo mục tiêu của dự án, còn UHS ở Bài 14 có cùng suất vượt cho từng tung độ.
Câu hỏi còn lại nằm ngay trong phép tính đầu tiên. Nếu chưa biết độ cứng của đất đá, làm thế nào xác định chu kỳ riêng đáng quan tâm? Đó là điểm bắt đầu của Học phần 05.`,
String.raw`Anh vừa đo được Vs = 200 m/s. Trong khi đó, người lập mô hình lại hỏi mô đun cắt G tính bằng MPa. Một bên là tốc độ, một bên là ứng suất chia biến dạng. Vì sao chỉ cần thêm khối lượng riêng là có thể nối hai đại lượng này?
## Cắt ra một lát đất rất mỏng
Hình dung nhiều tấm mỏng xếp chồng lên nhau. Anh đẩy tấm dưới sang ngang. Tấm trên chưa kịp đi theo nên giữa hai tấm xuất hiện biến dạng cắt. Chính ứng suất cắt kéo tấm tiếp theo chuyển động. Cứ như vậy, chuyển động ngang truyền theo phương đứng.
Gọi z là tọa độ theo chiều truyền và u(z,t) là chuyển vị ngang. Hai mặt của một lát dày dz chênh chuyển vị du. Khi góc rất nhỏ, biến dạng cắt bằng du/dz. Nếu cả hai mặt đi cùng một đoạn, lát chỉ tịnh tiến và không bị cắt.
=\gamma=\frac{\partial u}{\partial z},\qquad \tau=G\frac{\partial u}{\partial z}
?Điều gì làm lát đất tăng tốc?
Ứng suất trên hai mặt có chiều tác dụng ngược nhau. Nếu chúng bằng nhau thì tổng lực ngang bằng 0. Nếu chênh nhau dτ, lực còn lại bằng A dτ. Khối lượng lát là ρA dz. Áp dụng định luật II Newton rồi chia cho A dz.
=A\,d\tau=\rho A\,dz\,\frac{\partial^2u}{\partial t^2}
=\rho\frac{\partial^2u}{\partial t^2}=\frac{\partial\tau}{\partial z}
Trong một lớp đồng nhất tuyến tính, thay τ từ công thức đầu vào, G là hằng số nên có thể đưa ra ngoài đạo hàm. Ta được phương trình sóng.
=\frac{\partial^2u}{\partial t^2}=\frac G\rho\frac{\partial^2u}{\partial z^2}
## Vì sao vận tốc lại được bình phương?
Thử một hình sóng bất kỳ u = F(z − Vt). Sau thời gian t, hình sóng đã tịnh tiến Vt. Đạo hàm một lần theo t cho −V nhân đạo hàm của F. Đạo hàm lần hai tạo thêm một −V, nên hệ số là V². Đạo hàm hai lần theo z không sinh hệ số này.
So sánh hai vế cho V² = G/ρ. Các phép đo sóng biên độ nhỏ thăm dò vùng rất gần gốc đường ứng suất – biến dạng, nơi độ dốc được gọi là Gmax.
=G_{\max}=\rho V_s^2
Lấy ρ = 1.800 kg/m³, Vs = 200 m/s. Bình phương 200 được 40.000. Nhân 1.800 được 72.000.000 Pa = 72 MPa. Kiểm tra đơn vị, kg/m³ nhân m²/s² bằng kg/(m·s²), đúng bằng Pa.
>Giữ nguyên khối lượng riêng và tăng Vs từ 200 lên 300 m/s. Gmax tăng 50% hay nhiều hơn?|Tỷ số vận tốc là 1,5. Bình phương được 2,25. Mô đun tăng từ 72 lên 162 MPa, tức tăng 125%. Đây là lý do cần kiểm soát sai số khi chọn thời điểm sóng tới.
## Từ một điểm đo đến cả hồ sơ vận tốc
~
Với nhiều lớp, từng khoảng đường tiêu tốn một phần thời gian. Một lớp 10 m có Vs = 150 m/s mất 0,0667 s. Lớp kế dày 20 m có Vs = 300 m/s cũng mất 0,0667 s. Tổng 30 m mất 0,1333 s, nên vận tốc tương đương bằng 225 m/s.
=V_{s30}=\frac{30}{\sum_i H_i/V_{s,i}}
@
Giá trị 225 m/s giữ đúng tổng thời gian đi qua 30 m đầu. Anh vẫn cần bề dày và Vs từng lớp để tính phản xạ. Và khi đất chịu biến dạng lớn hơn lúc đo, Gmax có còn là độ cứng nên nhập không? Bài 22 sẽ trả lời bằng hai đường thẳng vẽ qua cùng một điểm.`,
String.raw`Anh đã có Gmax. Giả sử mình dùng nó cho mọi mức biến dạng. Khi tăng biến dạng mười lần, mô hình sẽ tăng ứng suất đúng mười lần. Một mẫu đất thật có đi theo đường thẳng ấy đến tận phá hoại không?
## Từ tiếp xúc hạt đến đường cong
Khi rung rất nhỏ, nhiều tiếp xúc hạt chỉ biến dạng đàn hồi. Khi biên độ tăng, một số điểm tiếp xúc trượt, các hạt sắp xếp lại. Để tạo thêm cùng một lượng biến dạng, mức tăng ứng suất cần thiết có thể nhỏ đi. Đồ thị τ theo γ bắt đầu thoải dần.
Ta cần một đường cong có hai tính chất. Gần gốc, độ dốc phải là Gmax đã đo. Khi γ tăng lớn, ứng suất tiến gần một giới hạn τ_lim trong mô hình lý tưởng. Thử viết cho nhánh tải dương τ = γ/(a + bγ).
Khi γ rất nhỏ, τ/γ tiến về 1/a nên a = 1/Gmax. Khi γ rất lớn, chia cả tử và mẫu cho γ thì τ tiến về 1/b nên b = 1/τ_lim. Thay hai hệ số ấy trở lại.
=\tau=\frac{G_{\max}\gamma}{1+\gamma/\gamma_r},\qquad \gamma_r=\frac{\tau_{\mathrm{lim}}}{G_{\max}}
Đây là cách xây dựng dạng hyperbol cơ bản Hardin–Drnevich. Tham số giới hạn của một đường khớp số liệu vẫn cần kiểm tra với sức kháng thực đo.
## Cùng một điểm, tại sao có hai độ cứng?
Nối gốc với điểm đang xét. Độ dốc của dây nối cho **mô đun cát tuyến** Gsec = τ/γ, diễn tả độ cứng trung bình đến mức đó. Nếu tăng γ thêm một chút, độ dốc tại chỗ mới quyết định τ tăng thêm bao nhiêu. Đó là **mô đun tiếp tuyến** Gtan.
=G_{\mathrm{sec}}=\frac{G_{\max}}{1+\gamma/\gamma_r},\quad G_{\mathrm{tan}}=\frac{G_{\max}}{(1+\gamma/\gamma_r)^2}
?Số mũ 2 ở mẫu số của Gtan đến từ đâu?
Anh có thể tự lấy đạo hàm bằng quy tắc thương. Trong tử số còn Gmax nhân [(1 + γ/γr) − γ/γr]. Hai hạng chứa γ triệt tiêu, nên chỉ còn Gmax và mẫu số bình phương.
@
## Tính hai độ dốc tại 0,15%
Với Gmax = 80 MPa và γr = 0,10%, tỷ số 0,15/0,10 = 1,5. Cát tuyến là 80/2,5 = 32 MPa. Tiếp tuyến chỉ còn 80/2,5² = 12,8 MPa. Muốn tính ứng suất phải đổi 0,15% thành 0,0015. Lấy 32.000 kPa nhân 0,0015 được 48 kPa.
>Vì sao γr lại được gọi là biến dạng tham chiếu?|Cho γ = γr thì mẫu của Gsec là 2, độ cứng còn một nửa. Trong hyperbol này, Gtan lúc đó chỉ bằng một phần tư Gmax. Các mô hình tổng quát có thể định nghĩa tham số khác.
Khi đọc bộ đường cong Vucetic–Dobry, Darendeli hay Menq, anh cần đối chiếu loại đất, tính dẻo, ứng suất hữu hiệu, lịch sử cố kết và cấp phối tùy mô hình. Đừng ghép đường cho vật liệu khác chỉ vì chúng có cùng Vs. Bài 23 sẽ đặt thêm nhánh dỡ tải vào chính đồ thị này.`,
String.raw`Ở Bài 01, diện tích tam giác dưới nhánh đàn hồi là năng lượng tích lại. Bây giờ anh đẩy mẫu đất tới một biên độ, kéo nó về rồi đổi chiều. Đường quay về đi theo một lối khác. Phần diện tích nằm giữa hai lối đó đi đâu?
## Đọc công trên một vòng trễ
Một bước biến dạng dγ dưới ứng suất τ cần công trên đơn vị thể tích bằng τ dγ. Lúc tăng tải, bên ngoài cấp công cho mẫu. Lúc dỡ tải, mẫu trả lại một phần. Nếu đường đi và đường về trùng nhau thì hai tích phân có dấu đối nhau và triệt tiêu.
Khi chúng tạo thành một vòng kín ổn định, độ lớn phần công chênh lệch là năng lượng tiêu tán mỗi chu kỳ. Lấy tam giác ứng với cát tuyến làm mức năng lượng so sánh.
=\Delta W=\left|\oint\tau\,d\gamma\right|,\qquad W_s=\frac{1}{2}\tau_a\gamma_a
?Tại sao công thức cản có 4π, chứ không chỉ lấy diện tích vòng chia diện tích tam giác?
## Đổi vòng trễ thành một bộ cản tương đương
Ta mượn hệ lò xo và bộ cản của Bài 16. Ép hệ chuyển động theo u = U sin(ωt). Vận tốc bằng ωU cos(ωt). Công suất tiêu tán trong bộ cản là c u̇². Giá trị trung bình của cos² là 1/2. Nhân công suất trung bình với thời gian một vòng 2π/ω.
=\Delta W_v=c\omega^2U^2\times\frac{1}{2}\times\frac{2\pi}{\omega}=\pi c\omega U^2
Khi so tại ω = ωₙ, thay c = 2ξmωₙ và mωₙ² = k. Ta được 2πξkU². Vì năng lượng đàn hồi cực đại là kU²/2 nên công mất trong một vòng bằng 4πξ lần năng lượng ấy. Ta dùng cùng chuẩn hóa để định nghĩa cản tương đương của vòng đất.
=\xi_{\mathrm{eq}}=\frac{\Delta W}{4\pi W_s}
@
## Tính thử trên phiếu kết quả
Vòng đối xứng có γa = 0,10% = 0,001, τa = 50 kPa và diện tích vòng 0,018 kJ/m³. Diện tích tam giác 50 × 0,001/2 = 0,025 kJ/m³. Chia 0,018 cho 4π × 0,025 được 0,0573, tức 5,73%.
Nếu dữ liệu cho cả đỉnh dương và âm, dùng nửa khoảng đỉnh đến đáy cho biên độ. Khi tính diện tích vòng số, cộng ứng suất trung bình hai điểm liên tiếp nhân chênh biến dạng có dấu. Lấy trị tuyệt đối sau khi cộng kín vòng.
>Vòng có cản 5,73% nghĩa là mỗi chu kỳ mất đúng 5,73% năng lượng tam giác?|Tỷ lệ ΔW/Ws ở ví dụ là 0,018/0,025 = 0,72. Chia thêm 4π mới được 5,73%. Đây là quy ước quy đổi về cản nhớt tương đương.
Vòng trễ do vật liệu khác với năng lượng sóng rời khỏi miền tính ở biên. Nếu mô hình đã sinh vòng trễ, cần kiểm tra lượng tiêu tán trước khi cộng thêm cản Rayleigh. Ở Bài 24, ta sẽ xem trường hợp vòng tải sau không còn lặp lại vòng trước.`,
String.raw`Anh nén một mẫu cát rời bão hòa rồi đặt ứng suất cắt lặp lại cùng biên độ. Ở vòng đầu, mẫu chỉ biến dạng ít. Đến vòng sau, cùng biên độ ấy lại gây biến dạng lớn hơn. Nếu máy vẫn đặt đúng tải, điều gì trong mẫu đã thay đổi?
## Hãy tưởng tượng mở rồi đóng van thoát nước
Dưới tải cắt, một bộ khung hạt rời có thể có xu hướng sắp xếp chặt hơn. Nếu nước kịp thoát, mẫu có thể giảm thể tích. Nếu đóng van, mẫu bão hòa và các thành phần gần như không nén được, xu hướng co bị cản lại. Áp lực nước có thể tăng, làm giảm lực ép hữu hiệu tại tiếp xúc hạt.
Với vật liệu ở trạng thái có xu hướng giãn, chiều thay đổi áp lực nước có thể ngược lại trong một phần đường tải. Vì thế cần nhìn đường ứng suất và biến dạng theo từng chu kỳ. Chỉ biết vật liệu là cát hay quặng đuôi chưa xác định được ứng xử.
## Chặt hay rời so với trạng thái nào?
Lấy hệ số rỗng hiện tại e trừ hệ số rỗng trên đường trạng thái tới hạn tại cùng ứng suất hữu hiệu trung bình p′. Ta gọi hiệu này là tham số trạng thái ψ.
=\psi=e-e_{\mathrm{cs}}(p')
Trong cách mô tả trạng thái tới hạn thường dùng cho đất hạt, ψ dương gợi ý trạng thái rời hơn và dễ có xu hướng co. ψ âm thường gợi ý xu hướng giãn khi cắt đủ lớn. Cấu trúc mẫu, hướng tải và lịch sử ứng suất vẫn có vai trò.
@
## Đưa thiên lệch tĩnh vào bài cắt đơn
Trong nền nằm ngang lý tưởng anh có thể bắt đầu quanh ứng suất cắt bằng 0. Dưới mái dốc, trọng lượng đã tạo cắt trước khi động đất đến. Giả sử σ′v0 = 200 kPa, ứng suất cắt tĩnh 30 kPa và biên độ dao động 40 kPa.
=\mathrm{CSR}=\frac{40}{200}=0{,}20,\qquad \alpha=\frac{30}{200}=0{,}15
Ứng suất nhỏ nhất bằng 30 − 40 = −10 kPa, lớn nhất bằng 30 + 40 = 70 kPa. Mẫu có đảo chiều nhưng hai phía không đối xứng. Nếu mỗi vòng chỉ hồi lại một phần, biến dạng có thể tích dần theo một hướng. Đó là ratcheting.
?Nếu áp lực nước tăng thêm 150 kPa, vì sao mẫu mềm đi dù ứng suất tổng giữ nguyên?
=r_u=\frac{\Delta u}{\sigma'_{v0}}=\frac{150}{200}=0{,}75
Với tổng ứng suất đứng không đổi, σ′ᵥ chỉ còn 200 − 150 = 50 kPa. CSR ban đầu vẫn ghi 0,20 theo quy ước thí nghiệm. Nhưng 40 kPa đang đặt lên một bộ khung hạt chịu lực kẹp nhỏ hơn nhiều.
~
>Chưa đến rᵤ = 1 thì có thể bỏ qua biến dạng lớn không?|Không. Mẫu có thiên lệch tĩnh có thể tích lũy biến dạng đáng kể sớm hơn. Trong cyclic mobility, sức kháng có thể hồi phục một phần khi vật liệu giãn trong mỗi lần đổi chiều. Cần xem cả biến dạng, đường ứng suất và khả năng chịu tải sau chu kỳ.
Nếu phòng thí nghiệm khống chế biến dạng thay vì ứng suất, dấu hiệu suy giảm có thể là biên độ ứng suất giảm dần. Ta cần xác định rõ máy giữ đại lượng nào trước khi đọc phiếu kết quả. Bài 25 sẽ dùng điều đó để lập chương trình thử.`,
String.raw`Nếu anh yêu cầu phòng thí nghiệm “thử động cho đất đắp”, họ chưa biết anh muốn trả lời câu hỏi nào. Hãy thử đi ngược từ ba đầu ra của mô hình. Ở rung rất nhỏ đất cứng bao nhiêu? Khi rung lớn nó mềm đi và mất năng lượng thế nào? Sau nhiều chu kỳ nó còn chịu tải được không?
## Mỗi câu hỏi cần một kiểu đo
Để có độ cứng ban đầu, Bender Element phát và thu sóng cắt qua mẫu. Chia chiều dài truyền hữu hiệu giữa hai đầu đo cho thời gian đến đã hiệu chỉnh trễ hệ thống để có Vs. Sau đó dùng ρVs². Resonant Column kích thích mẫu qua một dải tần và dùng cộng hưởng cùng điều kiện biên thiết bị để suy độ cứng.
Với đường suy giảm mô đun và cản, cần ghi đủ vòng ứng suất – biến dạng ở các biên độ. Với sức kháng chu kỳ, giữ một mức tải và đếm số chu kỳ đến khi đạt tiêu chí đã chọn. Hai mục tiêu này không tự động dùng chung một lịch sử mẫu vì tải trước có thể thay đổi cấu trúc hạt.
~
?MASW có đo trực tiếp Vs tại từng độ sâu không?
Mảng đầu thu trên mặt ghi chuyển động theo vị trí và thời gian. Từ đó tách vận tốc pha Rayleigh theo tần số rồi nghịch đảo để tìm những hồ sơ Vs có thể giải thích dữ liệu. Chẳng hạn vận tốc pha 160 m/s ở 40 Hz cho bước sóng 4 m. Bước sóng ấy chưa xác định một độ sâu đo duy nhất. Downhole hoặc SCPTu giúp ràng buộc nghiệm tại vị trí hố.
## Kiểm tra mẫu trước khi đếm chu kỳ
Ghi nguồn mẫu, trạng thái nguyên dạng hay chế bị, độ ẩm, khối lượng riêng khô, hệ số rỗng và hướng mẫu. Phục hồi trạng thái ứng suất theo mục tiêu. Với phép thử ba trục bão hòa, một bước tăng áp buồng khi không thoát nước có thể dùng để kiểm tra hệ số B.
=B=\frac{\Delta u}{\Delta\sigma_3}=\frac{48}{50}=0{,}96
Con số ấy cho biết phần tăng áp buồng biểu hiện thành áp lực nước ở bước kiểm tra. Đối chiếu yêu cầu của quy trình, độ cứng khung hạt, rò rỉ, độ bão hòa đường đo và sự ổn định áp trước khi kết luận.
## Từ CSR đến lệnh tải trên máy
Cho hai trạng thái vật liệu, ba mức ứng suất đứng hữu hiệu 100, 200, 400 kPa, ba CSR và hai mẫu lặp mỗi tổ hợp. Số mẫu cắt đơn trong ma trận đầy đủ bằng 2 × 3 × 3 × 2 = 36. Mỗi ô bên dưới cho biên độ cắt bằng CSR nhân ứng suất đứng hữu hiệu ban đầu.
|σ′v0|CSR 0,10|CSR 0,15|CSR 0,20
|100 kPa|10 kPa|15 kPa|20 kPa
|200 kPa|20 kPa|30 kPa|40 kPa
|400 kPa|40 kPa|60 kPa|80 kPa
Với tần số 0,5 Hz, mỗi chu kỳ dài 2 s, 20 chu kỳ kéo dài 40 s. Thống nhất cách tính chu kỳ phá hoại, biến dạng đơn biên hay hai biên, và cách xác định áp lực nước. Với DSS giữ thể tích bằng điều chỉnh ứng suất đứng, cần phân biệt áp lực nước tương đương suy ra với số đo trực tiếp.
@
>Vì sao không lấy điểm đầu tiên của đường tải cắt đơn làm Gmax luôn?|Độ rơ, dịch chuyển máy, nhiễu và biên độ ban đầu có thể làm sai độ dốc. Kiểm tra hiệu chỉnh thiết bị, vùng biến dạng rất nhỏ và số đo sóng độc lập trên cùng trạng thái.
Cuối cùng, đối chiếu sức kháng sau chu kỳ, đường trạng thái tới hạn và khi cần cả sức kháng ở chuyển vị lớn bằng phép thử phù hợp. Sang Học phần 06, ta đưa hồ sơ Vs cùng đường G/Gmax và cản vào cột đất chịu sóng.`,
String.raw`Anh có một bản ghi trên đá và một lớp đất mềm bên trên. Nếu sóng đi từ đá cứng vào đất mềm, anh dự đoán gia tốc sẽ nhỏ đi vì đất mềm hấp thụ năng lượng, hay lớn lên vì đất dễ chuyển động? Ta sẽ thấy cả biên độ lớn hơn và năng lượng truyền đi nhỏ hơn có thể cùng đúng.
## Trở kháng là tỷ số giữa hai đại lượng nào?
Nhớ lại lát đất ở Bài 21. Với sóng SH truyền theo z, hạt dao động ngang. Phương trình sóng có nghiệm chạy tới u = F(t − z/Vs). Lấy đạo hàm theo thời gian cho vận tốc hạt v. Lấy đạo hàm theo z cho cùng đạo hàm của F nhân −1/Vs.
=\frac{\partial u}{\partial z}=-\frac{v}{V_s},\qquad \tau=-\frac{G}{V_s}v
Thay G = ρVs², hệ số nhân vận tốc chỉ còn ρVs. Ta gọi nó là trở kháng sóng cắt Z. Nếu sóng đi ngược chiều, đạo hàm theo z đổi dấu. Với một sóng chạy riêng lẻ, tỷ số độ lớn ứng suất cắt và vận tốc hạt là Z.
=Z=\rho V_s=\sqrt{\rho G}
Lấy lại ρ = 1.800 kg/m³ và Vs = 200 m/s, Z bằng 360.000 Pa·s/m. Một sóng có biên độ ứng suất 10 kPa cho vận tốc hạt 10.000/360.000 ≈ 0,0278 m/s, tức 27,8 mm/s. Anh thấy ngay vận tốc hạt nhỏ hơn rất nhiều so với tốc độ 200 m/s của mặt sóng.
## Tại sao lại xuất hiện sóng phản xạ?
Gọi I, R, T lần lượt là biên độ vận tốc hạt của sóng tới, phản xạ và truyền qua. Hai lớp dính hoàn toàn nên hai phía mặt tiếp xúc phải cùng vận tốc. Lực tiếp xúc cũng phải cân bằng, tức ứng suất cắt liên tục theo cùng quy ước trục.
=I+R=T,\qquad Z_1(I-R)=Z_2T
Trong phương trình thứ hai, dấu trừ đến từ chiều truyền ngược của sóng phản xạ. Thay T = I + R rồi gom các số hạng chứa R về một bên. Ta được (Z₁ − Z₂)I = (Z₁ + Z₂)R. Chia cho I, rồi cộng 1 để tìm T/I.
=\frac RI=\frac{Z_1-Z_2}{Z_1+Z_2},\qquad\frac TI=\frac{2Z_1}{Z_1+Z_2}
## Biên độ tăng 81% mà chỉ truyền qua 34% năng lượng
Dùng ví dụ đá có Z₁ = 2.600.000 và sét mềm có Z₂ = 270.000 Pa·s/m. Lấy hiệu chia tổng, R/I ≈ 0,812. Vậy T/I ≈ 1,812. Với một thành phần sóng tới điều hòa biên độ gia tốc 0,20 g, sóng vừa truyền qua có biên độ khoảng 0,362 g.
?Phần tăng thêm lấy năng lượng ở đâu ra?
Công suất trên diện tích bằng ứng suất nhân vận tốc. Với sóng chạy, ứng suất tỷ lệ Zv nên thông lượng năng lượng trung bình tỷ lệ Z nhân bình phương biên độ vận tốc. Không thể so hai bình phương mà bỏ qua Z.
=\mathcal T=\frac{Z_2}{Z_1}\left|\frac TI\right|^2\simeq0{,}341
Phần phản xạ xấp xỉ 0,812² ≈ 65,9%. Cộng hai phần được gần 100% cho biên lý tưởng không mất mát. Vật liệu có trở kháng thấp hơn có thể chuyển động nhanh hơn trong khi mang ít năng lượng hơn.
## Đi tới mặt tự do rồi quay lại
Ở mặt tự do, ứng suất tiếp bằng 0. Sóng đi lên và sóng phản xạ có ứng suất ngược dấu bằng nhau. Hai vận tốc lại cùng dấu, nên chuyển động tại mặt tự do gấp đôi sóng tới trong bài SH thẳng đứng. Đây là lý do phân biệt **incident** và **outcrop**.
Trong một lớp hữu hạn, sóng phản xạ từ mặt đất lại gặp đáy. Tại một số tần số, các đợt đến cùng pha và cộng mạnh. Ở những tần số khác chúng có thể triệt bớt. Hình sau là trường hợp khác với phép qua biên đơn ở trên, lớp dày 40 m, Vs = 200 m/s, tỷ số trở kháng 0,152.
@
>Đầu vào ghi “0,20 g outcrop”. Có dùng 0,20 nhân 1,812 như phép tính trên được không?|Không. Phép nhân ở trên dùng biên độ sóng tới riêng lẻ. Trong mô hình SH đang xét, outcrop 0,20 g tương ứng sóng tới 0,10 g. Muốn có lịch sử ở mặt lớp đất còn phải cộng các lần phản xạ theo pha.
Ở Bài 27 ta sẽ theo một lần giải của SHAKE để hiểu chương trình làm gì với từng tần số và tại sao nó phải tính đi tính lại khi đất mềm đi.`,
String.raw`Anh lấy bản ghi Yerba Buena của trận Loma Prieta, đặt chuyển động đá lộ sau khi điều chỉnh ở mức 0,20 g. Chạy bài thực hành, anh thấy PGA mặt đất khoảng 0,50 g. Sau đó nhìn bảng biến dạng thì lớp sát mặt lại có giá trị rất nhỏ. Chương trình có tính sai không?
## Trước khi nhìn kết quả, ta theo một lần giải sóng
Hãy vẽ cột đất gồm các lớp ngang, ghi chiều dày, khối lượng riêng, vận tốc sóng cắt nhỏ và cản của từng lớp. Dưới cùng là bán không gian đá. Trong bài SH một chiều, hạt chỉ dao động ngang nhưng chuyển động thay đổi theo chiều sâu.
Đầu tiên tạm coi độ cứng và cản mỗi lớp là cố định. Dùng Fourier ở Bài 19 để tách gia tốc đầu vào thành nhiều thành phần. Với từng tần số, viết một sóng đi lên và một sóng đi xuống trong mỗi lớp. Ghép chúng bằng hai điều kiện liên tục của Bài 26, đồng thời buộc ứng suất cắt ở mặt đất bằng 0.
Kết quả là hàm truyền phức H, chứa cả tỷ lệ biên độ và thay đổi pha. Nhân từng thành phần của đầu vào với H tại độ sâu cần đọc, rồi biến đổi Fourier ngược để các tần số cộng lại theo đúng thời điểm.
=A(z,f)=H(z,f)A_{\mathrm{in}}(f)
Khi các thông số giữ nguyên, tăng gấp đôi biên độ đầu vào sẽ làm biên độ đáp ứng tăng gấp đôi. Nhưng Bài 22 cho thấy khi biến dạng thay đổi, cả độ cứng và cản đều có thể đổi. Vậy lấy giá trị nào để giải khi ta chưa biết biến dạng?
## Thử tính một vòng lặp tương đương tuyến tính
Ta tạm rời bản ghi thật và dùng cột một lớp trong hình để anh kiểm được từng dòng. Lớp dày 40 m có ρ = 1.900 kg/m³, Vs = 200 m/s, Gmax = 76 MPa. Đặt biên độ đá lộ 0,05 g tại 1,25 Hz. Khởi đầu bằng độ cứng ở biến dạng nhỏ và cản 2%.
Lần giải đầu cho biến dạng cắt cực đại ở giữa lớp 0,12025%. Một đỉnh ngắn không đại diện cho toàn bộ lịch sử. Trong ví dụ ta chọn tỷ lệ hiệu dụng 0,65 để tra đường cong, nên
=\gamma_{\mathrm{eff}}=0{,}65\times0{,}12025\%\simeq0{,}07816\%
Hệ số 0,65 là lựa chọn mô hình, cần xem lại cho bài toán cụ thể. Dùng đường giảm mô đun đơn giản của Bài 22 và một đường cản minh họa. Ở đây R là tỷ số độ cứng.
=R=\frac{1}{1+0{,}07816/0{,}10}\simeq0{,}5613
=G_{\text{mới}}=76R\simeq42{,}66\ \mathrm{MPa}
=\xi_{\text{mới}}=0{,}02+0{,}15(1-R)\simeq8{,}58\%
Giải lại với đất mềm và cản cao hơn, biến dạng đỉnh vòng hai chỉ còn khoảng 0,06291%. Vì thế vòng sau có thể tăng độ cứng trở lại. Đây là các lần hiệu chỉnh của cùng một bài toán, không phải các chu kỳ tải nối tiếp nhau trong trận động đất.
@
Với thiết lập ban đầu ở hình, khi thay đổi của G và cản đủ nhỏ, nghiệm tiến tới G khoảng 51,29 MPa, Vs khoảng 164,3 m/s và gia tốc mặt khoảng 0,1201 g. Cần kiểm tra mọi lớp, số vòng, sai số và miền biến dạng của đường cong trước khi chấp nhận.
## Đọc lại bảng Yerba Buena
Quay lại cột đất của bài thực hành. Mốc 90 ft là 27,432 m. Khi đặt điểm xuất ở 30 ft, anh đang xem độ sâu 9,144 m. Hãy tách các cột gia tốc, biến dạng cực đại và biến dạng hiệu dụng trước khi so giữa các lớp.
|Độ sâu trong bài tập|γmax (%)|γmax dạng tỷ số|γeff (%) với hệ số 0,65
|0–5 ft|0,000916|0,00000916|0,0005954
|53–90 ft|0,2715|0,002715|0,176475
?Vì sao sát mặt biến dạng nhỏ mà gia tốc mặt vẫn lớn?
Anh tưởng tượng hai điểm gần nhau cùng đi sang phải rất nhanh và gần như cùng một đoạn. Gia tốc có thể lớn ở cả hai điểm. Nhưng hiệu chuyển vị chia khoảng cách giữa chúng vẫn rất nhỏ. Đó mới là biến dạng cắt. Ngay tại mặt tự do, ứng suất cắt phải bằng 0. Sâu hơn, ứng suất cần để gia tốc khối đất phía trên và độ cứng địa phương cùng quyết định biến dạng.
~
>Vậy 0,50/0,20 = 2,5 có dùng để nhân toàn bộ phổ đá được không?|2,5 chỉ là tỷ số hai PGA đã làm tròn. Tại 0,66 s, hãy giải cùng một dao động tử với cùng cản cho hai bản ghi rồi chia PSA mặt cho PSA đá. Tỷ số này còn khác với hàm truyền Fourier theo tần số.
Nếu câu hỏi chuyển thành “Sau chu kỳ thứ mười, áp lực nước đã tăng bao nhiêu và biến dạng nào còn lại?”, một cặp G và cản cố định cho toàn bản ghi sẽ không đủ. Đó là lý do ta sang Bài 28.`,
String.raw`Trong bảng lặp của Bài 27, độ cứng giảm rồi tăng trở lại. Anh có thể tưởng đó là đất bị phá hủy trong một chu kỳ rồi tự phục hồi trong chu kỳ sau. Nhưng mỗi hàng là một lần giải lại toàn bản ghi. Muốn biết đất thay đổi theo thời gian thật, ta cần cách tính khác.
## Mỗi bước phải mang theo trạng thái ở bước trước
Anh đứng tại một điểm trong lớp đất. Ở thời điểm hiện tại, ta biết ứng suất, biến dạng, phần biến dạng dẻo và các biến trạng thái của mô hình. Khi hai đầu phần tử dịch thêm, ta tính gia tăng biến dạng. Quy luật vật liệu dùng gia tăng ấy cùng trạng thái cũ để cập nhật ứng suất.
Gom các phần tử lại, lực trong phụ thuộc lịch sử của từng điểm. Một cách viết theo tọa độ tương đối với nền chuyển động đều là
=M\ddot{\mathbf u}+C\dot{\mathbf u}+\mathbf f_{\mathrm{int}}(\mathbf u,\mathbf q)=-M\mathbf r a_g
M chứa khối lượng, C là phần cản bổ sung nếu có, r mô tả hướng kích động và q lưu trạng thái vật liệu. Hãy so với ku ở Bài 16. Hai lần đi qua cùng chuyển vị có thể cho hai nội lực khác nhau vì q đã thay đổi.
## Tính tay một lần chảy dẻo
Lấy phần tử đàn hồi – dẻo lý tưởng, G = 50 MPa = 50.000 kPa và giới hạn cắt 30 kPa. Ở bước trước τ = 20 kPa. Nay biến dạng tăng Δγ = 0,0004. Cứ giả sử đàn hồi hoàn toàn để thử trước.
=\tau_{\text{thử}}=20+50\,000\times0{,}0004=40\ \mathrm{kPa}
?Máy đã áp đặt biến dạng rồi. Nếu ứng suất dừng ở 30 kPa thì phần biến dạng còn lại nằm ở đâu?
Giá trị thử vượt giới hạn 10 kPa. Vật liệu lý tưởng này chỉ cho tăng ứng suất từ 20 lên 30 kPa. Phần biến dạng đàn hồi tăng được là 10/50.000 = 0,0002. Phần còn lại phải ghi vào biến dạng dẻo.
=\Delta\gamma^p=0{,}0004-0{,}0002=0{,}0002=0{,}02\%
Nếu dỡ tải đàn hồi về ứng suất 0 mà không chảy ngược, phần dẻo tăng thêm 0,02% vẫn còn. Đây là cơ chế đơn giản nhất giúp anh thấy vì sao phải lưu lịch sử.
## Đất đã phi tuyến thì có tự sinh áp lực nước không?
Phần tử vừa tính có biến dạng dư nhưng chưa có phương trình nào cho áp lực nước. Muốn mô tả ứng suất hữu hiệu, phải thêm cơ chế sinh áp, quan hệ co giãn, điều kiện thoát nước và khi cần cả dòng thấm. Hình dưới cho trước rᵤ để xem độ nhạy của độ cứng, không dự báo diễn biến rᵤ theo thời gian.
@
>Đường gia tốc mặt của hai mô hình gần giống nhau, có đủ để tin biến dạng dư bằng nhau không?|Chưa đủ. Hãy so cả vòng ứng suất – biến dạng, ứng suất hữu hiệu nhỏ nhất, lịch sử áp lực nước, biến dạng tích lũy và trạng thái cuối. Một đường gia tốc có thể phù hợp dù cơ chế bên trong khác nhau.
Kiểm tra mô hình trước bằng tải rất nhỏ rồi so với nghiệm tuyến tính, sau đó mới tăng tải và kiểm tra độ nhạy bước thời gian. Nhưng ngay cả một mô hình vật liệu đúng vẫn có thể nhận sai sóng nếu đặt sai đầu vào. Bài 29 tập trung vào vị trí đó.`,
String.raw`Anh có một tệp ghi “rock outcrop 0,30 g”. Mở mô hình lại thấy đá nằm dưới cả cột đất. Anh nhập nguyên 0,30 g, chia hai thành 0,15 g, hay phải truyền ngược từ mặt đất xuống đáy?
## Vẽ hai cột trước khi mở hộp nhập liệu
Cột thứ nhất chỉ có đá, mặt trên lộ tự do. Cột thứ hai có cùng đá nhưng phủ thêm đất. Trong cả hai cột, hãy xét cùng một sóng đi lên từ sâu và cùng cao độ tham chiếu trong đá, với quy ước bài SH một chiều.
Ở cột đá lộ, mặt tự do phản xạ để triệt ứng suất cắt. Vận tốc phản xạ bằng vận tốc tới nên tổng chuyển động bằng hai lần sóng tới. Ở cột có đất, sóng đi xuống do toàn bộ các phản xạ phía trên quyết định. Biên độ và pha đều có thể khác.
=v_{\mathrm{out}}=2v_{\uparrow},\qquad v_{\mathrm{within}}=v_{\uparrow}+v_{\downarrow}
Nếu phần mềm yêu cầu **outcrop**, anh cung cấp lịch sử đá lộ theo quy ước đó. Nếu nó yêu cầu riêng **incident**, trong trường hợp trên ta dùng nửa lịch sử outcrop. Nếu nó cần **within**, phải tính tổng chuyển động tại cao độ có các lớp phủ. Không có một hệ số chia hai chung cho mọi ô nhập.
## Khi nào phải truyền ngược?
Giả sử đầu bài chỉ cho chuyển động mục tiêu tại mặt đất có phủ lớp mềm. Tính xuôi từ đá lên mặt trong miền tần số là nhân với hàm truyền phức H. Muốn tìm đầu vào của mô hình tuyến tính, ta có thể thử chia từng thành phần cho H.
=A_{\text{mặt}}=H A_{\text{đá}},\qquad A_{\text{đá}}=\frac{A_{\text{mặt}}}H
Nếu |H| rất nhỏ, nhiễu trong bản ghi có thể bị phóng đại khi chia. Vì thế phải giới hạn dải đáng tin cậy, cân nhắc điều chuẩn và luôn truyền xuôi để so lại mục tiêu. Với ứng xử phi tuyến, H thay đổi theo biên độ và lịch sử, bài toán ngược thường phải giải lặp.
Hình này cố định **mặt đất** ở 0,30 g và thay đổi tần số. Đừng nhầm với tệp **đá lộ** 0,30 g ở đầu bài. Chính việc đổi vị trí cho trước làm bài toán đổi chiều.
@
## Từ bản ghi đá lộ đến tải ứng suất ở đáy hấp thụ
Quay lại tệp đá lộ. Ngoài PGA = 0,30 g, giả sử vận tốc đỉnh sau xử lý là 0,25 m/s. Đá có ρ = 2.600 kg/m³ và Vs = 1.200 m/s. Do đó Z = 3,12 × 10⁶ Pa·s/m. Sóng tới có đỉnh vận tốc bằng 0,125 m/s.
?Tại sao đã chia hai rồi đến tải quiet lại nhân hai?
Trong cách đặt tải ngoài song song với bộ cản hấp thụ đáy, để phát một sóng đi lên, tải ngoài vừa phải truyền ứng suất Zv↑ vào miền, vừa phải bù lực cản Zv↑ tại biên. Với quy ước chiều thích hợp, độ lớn tải đặt có dạng
=\tau_{\text{đặt}}(t)=2Z v_{\uparrow}(t)=Z v_{\mathrm{out}}(t)
Đỉnh tải là 2 × 3,12 × 10⁶ × 0,125 = 780.000 Pa = 780 kPa. Hệ số 2 gắn với cách đặt tải này. Nếu phần mềm đã chuyển đổi nội bộ, nhân thêm sẽ tính hai lần. Phải chuyển toàn bộ chuỗi vận tốc có dấu, không thay nó bằng một giá trị đỉnh.
## Kiểm tra trên mô hình nhỏ trước
Trong SHAKE hãy ghi rõ lớp nhập và loại chuyển động. Trong FLAC, PLAXIS hoặc QUAKE/W, đối chiếu đúng loại biên và đại lượng nhập của phiên bản đang dùng. Đáy cưỡng bức áp đặt chuyển động và có thể phản xạ sóng trở về. Đáy mềm cho sóng đi ra qua điều kiện hấp thụ. Biên free-field bên hông mô phỏng phản ứng nền xa công trình.
>Nếu chưa chắc về hệ số 2, anh có cách kiểm tra nào trước khi dựng đập?|Chạy cột đá đồng nhất đàn hồi, không cản vật liệu, với mặt trên tự do và một xung biết trước. So dạng, dấu, thời gian truyền và biên độ mặt với mục tiêu đá lộ. Tiếp theo thử cột phân lớp rồi mới thêm công trình.
Ở cột nằm ngang, mọi điểm cùng độ sâu có thể coi là tương đương. Điều ấy thay đổi ngay khi anh đào một hố mỏ hoặc đắp một thân đập. Đó là câu hỏi cuối Học phần 06.`,
String.raw`Ở Bài 01, anh đứng dưới chân đập và muốn biết đỉnh đập sẽ rung thế nào. Đến đây ta đã truyền được sóng qua từng lớp theo chiều sâu. Nhưng nếu dịch ngang vài chục mét để đi từ chân lên đỉnh, mình vẫn đang đứng trên cùng một cột đất hay không?
## 1D, 2D và 3D khác nhau trước hết ở điều gì được phép thay đổi
Với mô hình SH một chiều, chuyển vị ngang thay đổi theo độ sâu và thời gian. Ta bỏ qua biến thiên ngang của địa tầng và trường sóng. Mô hình này hữu ích làm mốc kiểm tra ở vùng gần phân lớp ngang.
Khi có mái dốc hoặc thung lũng, mặt tự do nghiêng làm thay đổi hướng phản xạ. Sóng từ đáy và sóng từ sườn có thể gặp nhau ở đỉnh. Địa tầng dạng bồn có thể giữ sóng lâu hơn và sinh thêm sóng ở mép bồn. Lúc này đáp ứng thay đổi theo cả chiều ngang lẫn chiều sâu.
~
?Nếu đã vẽ mặt cắt 2D của đập, có phải ứng suất dọc trục đập bằng 0?
Trong **biến dạng phẳng** (plane strain), ta giả thiết biến dạng theo phương ngoài mặt cắt và hai biến dạng cắt liên quan bằng 0. Vật liệu bị ràng buộc vẫn có thể chịu ứng suất dọc trục. Trong **ứng suất phẳng** (plane stress), điều kiện đặt lên các thành phần ứng suất ngoài mặt, vật liệu có thể co giãn theo bề dày.
Một đoạn đập dài tương đối đều có thể xấp xỉ bằng biến dạng phẳng ở giữa. Gần vai đập, góc lõm của moong, đoạn cong hoặc nêm trượt bị giới hạn bởi nhiều hệ khe, cần đánh giá phần hình học bị mất trước khi quyết định dùng 3D.
## Từ một lát đất sang một phần tử có nhiều mặt
Ở Bài 21, chênh ứng suất cắt trên hai mặt làm lát đất tăng tốc. Bây giờ cộng lực trên tất cả các mặt. Với phương x, cân bằng động trên một đơn vị thể tích cho
=\rho\ddot u_x=\frac{\partial\sigma_{xx}}{\partial x}+\frac{\partial\tau_{xy}}{\partial y}+\frac{\partial\tau_{xz}}{\partial z}+b_x
Ở đây bₓ là lực khối theo x tính trên một đơn vị thể tích. Viết tương tự cho các phương khác ta được hệ phương trình đa chiều. Nếu chỉ còn ứng suất cắt biến đổi theo z, bỏ lực khối ngang, anh nhận lại phương trình một chiều.
## Lưới bao nhiêu là đủ?
Muốn giữ đến 10 Hz trong vùng có Vs thấp nhất 150 m/s, bước sóng ngắn nhất xấp xỉ 150/10 = 15 m. Thử khoảng mười phần tử trên bước sóng cho kích thước ban đầu 1,5 m. Kiểm tra thêm nếu độ cứng suy giảm mạnh hoặc dùng phần tử và thuật toán khác.
Chia đôi xuống 0,75 m, giả sử PSA ở điểm cần xét đổi từ 0,54 g lên 0,56 g. So với lưới mịn, sai khác bằng (0,56 − 0,54)/0,56 ≈ 3,57%. Anh còn cần đối chiếu pha, biến dạng cục bộ, chuyển vị dư, khoảng cách tới biên và bước thời gian theo mục tiêu dự án.
## Trở lại lực 3.300 kN của Bài 01
Chia khối trượt thành ba phần chiếm 20%, 30% và 50% khối lượng. Tại đúng cùng một thời điểm, gia tốc theo cùng trục lần lượt là 0,60 g, 0,35 g và −0,10 g. Cộng lực mᵢaᵢ từng phần rồi chia tổng khối lượng, ta được gia tốc đại diện tức thời.
=\bar a=\frac{\sum_i m_i a_i}{\sum_i m_i}
=\bar a/g=0{,}2(0{,}60)+0{,}3(0{,}35)+0{,}5(-0{,}10)=0{,}175
Nếu tổng trọng lượng vẫn là 10.000 kN, độ lớn hợp lực quán tính theo phương xét ở thời điểm đó bằng 1.750 kN. Con số 3.300 kN ban đầu ứng với giả thiết mọi phần cùng gia tốc 0,33 g. Hai kết quả đến từ hai trường chuyển động khác nhau.
@
>Có thể lấy PGA ở mỗi vùng nhân tỷ phần khối lượng rồi cộng không?|Các đỉnh có thể xảy ra khác lúc và khác dấu. Hãy tính trung bình có trọng số ở từng bước thời gian trước, rồi mới tìm đỉnh của cả chuỗi. Gia tốc này vẫn chưa tự xác định hệ số giả tĩnh thiết kế.
!Đến đây anh có thể đi trọn đường từ mặt đứt gãy, qua bản ghi và cột đất, tới lực tác dụng trên khối đang xét. Mỗi lần chuyển bước đều có một giả thiết cần kiểm tra.
Khi sang Học phần 07, mình sẽ đặt hợp lực quán tính lên một khối có mặt trượt, phân tích thành phần dọc và vuông góc với mặt đó, rồi xem áp lực nước làm thay đổi sức kháng như thế nào.`
].map(c=>c.split("\n").map(x=>x.trim()).filter(Boolean));
