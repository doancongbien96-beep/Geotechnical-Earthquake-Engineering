const fieldPhotos = [
 {
  "id": 1,
  "src": "media/station22.jpg",
  "w": 512,
  "h": 384,
  "name": "Đặt máy đo tiếp xúc với nền",
  "alt": "Một nhà địa chấn học lắp cảm biến trong hố đo.",
  "look": "Tìm phần cảm biến nằm trong hố. Trạm ghi chuyển động ngay tại nơi đặt máy. Để tìm nguồn dưới sâu phải kết hợp thời điểm sóng đến từ nhiều trạm và mô hình vận tốc.",
  "by": "USGS · Cascades Volcano Observatory",
  "license": "usgs",
  "url": "https://www.usgs.gov/media/images/usgs-seismologist-installs-a-seismometer-part-a-volcano-monitoring-network"
 },
 {
  "id": 3,
  "src": "media/fault1.jpg",
  "w": 1024,
  "h": 768,
  "name": "Mặt đường lệch qua đứt gãy Denali",
  "alt": "Tuyến đường Richardson ở Alaska bị dịch ngang tại vị trí đứt gãy năm 2002.",
  "look": "Lần theo hai mép đường về phía xa. Độ lệch còn lại sau sự kiện cho thấy dịch chuyển tương đối hai phía đứt gãy. Muốn đo độ trượt cần cặp mốc tương ứng và tỷ lệ thực địa. Từ ảnh này không suy ra PGA.",
  "by": "Peter Haeussler · USGS",
  "license": "usgs",
  "url": "https://www.usgs.gov/media/images/denali-fault-highway-offset"
 },
 {
  "id": 6,
  "src": "media/trace10.jpg",
  "w": 768,
  "h": 536,
  "name": "Ba thành phần của bản ghi Landers",
  "alt": "Ba đường ghi theo các phương đông–tây, bắc–nam và thẳng đứng tại Morongo Valley, California, năm 1992.",
  "look": "Chọn cùng một thời điểm trên ba đường. Hai thành phần ngang không nhất thiết đạt đỉnh cùng lúc. Muốn tìm chuyển động dọc mặt cắt phải xoay từng cặp mẫu đồng thời. Trước khi đọc PGA cần kiểm tra loại tín hiệu và thang đo gốc.",
  "by": "S. E. Hough · USGS Earthquake Science Center",
  "license": "usgs",
  "url": "https://www.usgs.gov/media/images/landers-seismogram"
 },
 {
  "id": 10,
  "src": "media/station7.jpg",
  "w": 512,
  "h": 384,
  "name": "Một trạm địa chấn ở Tutuila",
  "alt": "Nhà khoa học lắp trạm ngoài hiện trường với hộp thiết bị và tấm pin mặt trời tại Samoa thuộc Mỹ, 2022.",
  "look": "Nhận diện thiết bị ghi và nguồn điện. Trước khi lọc một tệp dữ liệu, cần tìm hồ sơ trạm để biết hướng trục, loại cảm biến, độ nhạy và tần số lấy mẫu. Các thông tin này không thể suy ra chỉ từ biên độ đường ghi.",
  "by": "A. Ellis · USGS",
  "license": "usgs",
  "url": "https://www.usgs.gov/media/images/september-14-2022-tutuila-seismic-station-installation"
 },
 {
  "id": 11,
  "src": "media/haz4.jpg",
  "w": 791,
  "h": 1024,
  "name": "Mô hình hiểm họa thay đổi khi có thêm dữ liệu",
  "alt": "Đồ họa USGS về phiên bản năm 2023 của mô hình hiểm họa địa chấn Hoa Kỳ.",
  "look": "Nhìn các dấu hiệu về nguồn đứt gãy, động đất và điều kiện nền. Kiểm tra năm của mô hình trước khi so bản đồ. Đổi mô hình nguồn hay suy giảm đều có thể làm kết quả thay đổi.",
  "by": "USGS · National Seismic Hazard Model",
  "license": "usgs",
  "url": "https://www.usgs.gov/media/images/national-seismic-hazard-model"
 },
 {
  "id": 14,
  "src": "media/haz1.jpg",
  "w": 1336,
  "h": 891,
  "name": "Đọc bản đồ PGA có xác suất vượt 2% trong 50 năm",
  "alt": "Bản đồ hiểm họa của Hoa Kỳ với dải màu và khung đánh dấu vùng Yellowstone.",
  "look": "Đọc ba điều kiện cùng nhau gồm PGA, mức vượt 2% trong 50 năm và nền đá tham chiếu. Màu thay đổi theo địa điểm với cùng xác suất đích. Đây là ví dụ học cách đọc bản đồ Hoa Kỳ, không dùng để lấy PGA cho Việt Nam.",
  "by": "USGS · Yellowstone Volcano Observatory",
  "license": "usgs",
  "url": "https://www.usgs.gov/media/images/earthquake-hazard-map-showing-peak-ground-accelerations-having-2-percent-proba"
 },
 {
  "id": 15,
  "src": "media/waste4.jpg",
  "w": 512,
  "h": 341,
  "name": "Nhìn từ hồ quặng đuôi về phía hạ lưu",
  "alt": "Ảnh Landsat 8 của khu vực Brumadinho, Brazil, ngày 30/01/2019, có vệt bùn màu nâu phía dưới hồ.",
  "look": "Lần từ vị trí đập đến đường thoát bùn rồi xác định các đối tượng có thể bị ảnh hưởng. Đây là ví dụ về phạm vi hậu quả hạ lưu. Ảnh không được dùng để quy nguyên nhân sự cố cho động đất hay tự xác định cấp hậu quả.",
  "by": "Lauren Dauphin · NASA Earth Observatory, dữ liệu Landsat của USGS",
  "license": "nasa",
  "url": "https://science.nasa.gov/earth/earth-observatory/another-deadly-dam-collapse-in-brazil-144501/"
 },
 {
  "id": 16,
  "src": "media/bridge7.jpg",
  "w": 1024,
  "h": 680,
  "name": "Nhận diện các điểm tựa của một nhịp cầu",
  "alt": "Cầu đường bộ hư hỏng sau trận Northridge, California, ngày 17/01/1994.",
  "look": "Tìm dầm, trụ và khoảng giữa các điểm tựa. Khi đặt một khối lên lò xo, ta đã gộp nhiều bộ phận của cầu thành khối lượng và độ cứng tương đương. Nếu các gối chuyển động khác nhau, một đầu vào nền duy nhất có thể bỏ sót biến dạng tương đối.",
  "by": "Robert A. Eplett · FEMA, qua Wikimedia Commons",
  "license": "fema",
  "url": "https://commons.wikimedia.org/wiki/File:Interstate_bridge_collapse%2C_1994_Northridge_Earthquake.jpg"
 },
 {
  "id": 18,
  "src": "media/tower1.jpg",
  "w": 1024,
  "h": 680,
  "name": "Quả nặng giảm chấn của Taipei 101",
  "alt": "Khối cầu lớn treo bằng các dây cáp bên trong tòa Taipei 101.",
  "look": "Hình dung tòa nhà và quả nặng là hai khối chuyển động tương đối. Hệ phụ được điều chỉnh để tiếp nhận năng lượng ở dải tần quan tâm. Mô hình một bậc tự do của bài chỉ là bước đầu để hiểu cơ chế này.",
  "by": "Armand du Plessis · Taipei 101 Tuned Mass Damper 2010, Wikimedia Commons",
  "license": "cc",
  "url": "https://commons.wikimedia.org/wiki/File:Taipei_101_Tuned_Mass_Damper_2010.jpg"
 },
 {
  "id": 21,
  "src": "media/seismicp4.jpg",
  "w": 492,
  "h": 769,
  "name": "Đọc hồ sơ vận tốc theo lớp từ xe xuyên",
  "alt": "Xe CPT phía trên biểu đồ lớp đất, sức kháng xuyên và tốc độ sóng cắt theo độ sâu.",
  "look": "Đọc cột vận tốc bên phải. Đất đắp khoảng 118 m/s, bùn 103 m/s, cát pha bụi 225 m/s và cát chặt 419 m/s. Đoạn từ 4 đến 6 m mất khoảng 2/103 = 0,0194 s. Hồ sơ chỉ tới 12 m nên chưa đủ tính Vs30.",
  "by": "USGS · Fact Sheet 028-03",
  "license": "usgs",
  "url": "https://pubs.usgs.gov/fs/2003/fs028-03/"
 },
 {
  "id": 24,
  "src": "media/slope19.jpg",
  "w": 1024,
  "h": 678,
  "name": "Biến dạng mặt đất ở Anchorage",
  "alt": "Các công trình bị biến dạng tại đầu khối trượt L Street, Alaska, năm 1964.",
  "look": "So đường mái nhà phía trước và đường sàn phía sau. Chuyển vị không đều trên một khoảng ngắn có thể gây biến dạng lớn cho công trình. Muốn phân biệt trượt nền, giảm sức kháng và hư hỏng kết cấu cần dữ liệu địa tầng và biến dạng.",
  "by": "A. Grantz · USGS Circular 491",
  "license": "usgs",
  "url": "https://www.usgs.gov/media/images/landslides-and-damage-anchorage-district"
 },
 {
  "id": 25,
  "src": "media/rock4.jpg",
  "w": 512,
  "h": 384,
  "name": "Bố trí nút thu địa chấn trên mặt đất",
  "alt": "Hai nhà khoa học USGS lắp một nút đo tại Kīlauea, Hawaii, năm 2023.",
  "look": "Một nút thu cho biết diễn biến tại một vị trí. Muốn tính vận tốc từ độ trễ giữa các nút, cần biết tọa độ, thời điểm kích thích và độ đồng bộ đồng hồ. Thiết kế tuyến đo phải bắt đầu từ chiều sâu và kích thước cấu trúc muốn nhận biết.",
  "by": "L. Gallant · USGS Hawaiian Volcano Observatory",
  "license": "usgs",
  "url": "https://www.usgs.gov/media/images/may-3-2023-usgs-scientists-installing-a-seismic-node-kilauea"
 },
 {
  "id": 27,
  "src": "media/seismic22.jpg",
  "w": 616,
  "h": 1024,
  "name": "Đo từ hố khoan tới các tầng nhà Atwood",
  "alt": "Sơ đồ cảm biến theo cao độ của tòa Atwood và mảng đo trong hố khoan ở Alaska.",
  "look": "Đọc sơ đồ từ dưới lên, xác định các điểm đo trong nền, trên mặt và trong công trình. Một trạm trong hố ghi tổng chuyển động tại chỗ. Không thay nó bằng bản ghi đá lộ nếu chưa kiểm tra điều kiện truyền sóng. Cảm biến các tầng nhà còn ghi thêm đáp ứng kết cấu.",
  "by": "USGS · Alaska Science Center",
  "license": "usgs",
  "url": "https://www.usgs.gov/media/images/schematic-atwood-array-and-boreholes"
 },
 {
  "id": 30,
  "src": "media/pit13.jpg",
  "w": 428,
  "h": 512,
  "name": "Bingham Canyon trước trượt lở",
  "alt": "Ảnh hàng không mỏ Bingham Canyon ngày 20/07/2011.",
  "look": "Nhận diện đáy mỏ, các tầng và hướng cong của bờ. Thử đặt một mặt cắt đi qua tâm mỏ. Hình dạng địa hình có giữ nguyên nếu dịch mặt cắt sang bên không?",
  "by": "NAIP · USDA, qua NASA Earth Observatory",
  "license": "nasa",
  "url": "https://science.nasa.gov/earth/earth-observatory/sizing-up-the-landslide-at-bingham-canyon-mine-81364/"
 },
 {
  "id": 30,
  "src": "media/pit1.jpg",
  "w": 428,
  "h": 512,
  "name": "Bingham Canyon sau trượt lở",
  "alt": "Ảnh vệ tinh EO-1 ALI ngày 02/05/2013 của cùng khu mỏ.",
  "look": "Đối chiếu phạm vi vật liệu trượt với ảnh trước. Một mặt cắt giữa khối không thể mô tả toàn bộ giới hạn hai sườn và hình học ba chiều. Hai ảnh chỉ minh họa lựa chọn mặt cắt, không gán nguyên nhân trượt cho động đất.",
  "by": "Jesse Allen và Robert Simmon · NASA Earth Observatory, dữ liệu NASA EO-1",
  "license": "nasa",
  "url": "https://science.nasa.gov/earth/earth-observatory/sizing-up-the-landslide-at-bingham-canyon-mine-81364/"
 }
];
const ceenHome="https://www.youtube.com/playlist?list=PLzBZ3hmMnx1ItfMeO9aGQ5PnC65_TeTBv";
const ceen=[
 {
  "name": "Nhập môn địa kỹ thuật động đất",
  "title": "Lecture 1 - Introduction",
  "key": "TExLq0jEKWc",
  "id": 1
 },
 {
  "name": "Bài học từ các trận động đất lịch sử",
  "title": "Lecture 2 - Significant Historical Earthquakes",
  "key": "T7CLkYvicJI",
  "id": 2
 },
 {
  "name": "Cấu trúc Trái Đất và kiến tạo mảng",
  "title": "Lecture 3 - Basic Seismology, Structure of the Earth, and Plate Tectonics",
  "key": "AjKetC2zSVs",
  "id": 3
 },
 {
  "name": "Thuyết bật lại đàn hồi, đứt gãy, độ lớn và cường độ",
  "title": "Lesson 4 - Elastic Rebound Theory, Fault Types, Magnitudes, and Intensity",
  "key": "xJ8ZvYMN2Yc",
  "id": 4
 },
 {
  "name": "Thống kê cơ bản cho địa chấn học",
  "title": "Supplemental Lecture - Some Basics on Earthquake Statistics",
  "key": "ajzx1W8LY4M",
  "id": 5
 },
 {
  "name": "Thông số chuyển động nền và xử lý tín hiệu",
  "title": "Lecture 6 - Ground Motion Parameters and Signal Processing",
  "key": "sCic4wnH1Lk",
  "id": 6
 },
 {
  "name": "Thực hành đọc và xử lý bản ghi với SeismoSignal",
  "title": "Supplemental Lecture - SeismoSignal Software Demonstration",
  "key": "J78plaIYoek",
  "id": 7
 },
 {
  "name": "Quan hệ suy giảm chuyển động nền",
  "title": "Lecture 7 - Attenuation Relationships",
  "key": "sv5lxy74hxo",
  "id": 8
 },
 {
  "name": "Thực hành mô hình NGA-West2 với bảng tính PEER",
  "title": "Supplemental Lecture - NGA West2 PEER Spreadsheet",
  "key": "-ojLjyup3wE",
  "id": 9
 },
 {
  "name": "DSHA, xác suất và biến thiên theo không gian",
  "title": "Lecture 8 (Part 1) - Seismic Hazard Analysis",
  "key": "4fk5zwAMR7c",
  "id": 10
 },
 {
  "name": "PSHA, quy luật lặp và đường cong hiểm họa",
  "title": "Lecture 8 (Part 2) - Seismic Hazard Analysis",
  "key": "jZXtPTHGGEA",
  "id": 11
 },
 {
  "name": "Xây dựng mô hình nguồn địa chấn",
  "title": "Lecture 9 - Seismic Source Characterization",
  "key": "aGBvX8GqZfI",
  "id": 12
 },
 {
  "name": "Nền địa phương, hướng vỡ, địa hình và bồn trầm tích",
  "title": "Lecture 10 - Local Site Effects on Earthquake Ground Motions",
  "key": "KAFMymPx-JY",
  "id": 13
 },
 {
  "name": "Chuyển động nền theo tiêu chuẩn thiết kế công trình",
  "title": "Lectures 11 and 12 - UPDATED Introduction to Ground Motions from Seismic Building Code",
  "key": "sYrOgUBbIvE",
  "id": 14
 },
 {
  "name": "Phổ trung bình có điều kiện",
  "title": "Lecture 13 - Conditional Mean Spectrum",
  "key": "ymaW4Ru6H5I",
  "id": 15
 },
 {
  "name": "Xây dựng lịch sử chuyển động nền",
  "title": "Lecture 14 - Time History Development",
  "key": "2lC1wMq4c_w",
  "id": 16
 },
 {
  "name": "Thực hành chọn và điều chỉnh biên độ bản ghi",
  "title": "Supplemental Lecture LIVE - Time History Selection and Scaling",
  "key": "-Wwe4KQvnMk",
  "id": 17
 },
 {
  "name": "Khớp phổ với SeismoMatch",
  "title": "Supplemental Lecture - Spectral Matching with SeismoMatch",
  "key": "OshW1tL3zqo",
  "id": 18
 },
 {
  "name": "Dao động điều hòa, số phức và phổ Fourier",
  "title": "Lecture 15 - Introduction to Vibratory Motion",
  "key": "PoqwezAnANc",
  "id": 19
 },
 {
  "name": "Dẫn xuất phương trình sóng và biên trở kháng",
  "title": "Lecture 16 - Wave Propagation, Part I",
  "key": "tYlwwHoWhN4",
  "id": 20
 },
 {
  "name": "Truyền sóng trong hệ nhiều lớp",
  "title": "Lecture 17 - Wave Propagation, Part II",
  "key": "Imy5Xxsnck8",
  "id": 21
 },
 {
  "name": "Đo các tính chất động của đất",
  "title": "Lecture 18 - Dynamic Soil Properties (Part I)",
  "key": "01_KWg3QriE",
  "id": 22
 },
 {
  "name": "Đường suy giảm mô đun và cản vật liệu",
  "title": "Lecture 19 - Dynamic Soil Properties (Part 2)",
  "key": "Mngr3tujIjM",
  "id": 23
 },
 {
  "name": "Đáp ứng nền tuyến tính và hàm truyền",
  "title": "Lecture 20 - Linear Site Response",
  "key": "7Xn7h8MwB0k",
  "id": 24
 },
 {
  "name": "Tuyến tính tương đương và phân tích phi tuyến",
  "title": "Lecture 21 - Nonlinear Site Response",
  "key": "Pth_BID0b0Y",
  "id": 25
 },
 {
  "name": "Tương tác đất và kết cấu",
  "title": "Lecture 22 - Introduction to Soil Structure Interaction",
  "key": "FDQsUmvS76A",
  "id": 26
 },
 {
  "name": "Cơ chế hóa lỏng đất",
  "title": "Lecture 23 - Soil Liquefaction (Part 1)",
  "key": "Id3ktqZDv8A",
  "id": 27
 },
 {
  "name": "Đánh giá hóa lỏng đất, phần 2",
  "title": "Lecture 24 - Soil Liquefaction (Part 2)",
  "key": "I4GuEH7Sg8c",
  "id": 28
 },
 {
  "name": "Đánh giá hóa lỏng đất, phần 3",
  "title": "Lecture 25 - Soil Liquefaction (Part 3)",
  "key": "fZoy-GKBOsY",
  "id": 29
 },
 {
  "name": "Nén chặt do động đất và dịch chuyển ngang",
  "title": "Lecture 26 - Seismic Compaction and Lateral Spread",
  "key": "lZaguQnSF_g",
  "id": 30
 },
 {
  "name": "Nhập môn cải tạo nền",
  "title": "Lecture 27 - Introduction to Ground Improvement",
  "key": "9q668hIbM2k",
  "id": 31
 },
 {
  "name": "Chuyển vị mái dốc dưới tải động đất",
  "title": "Lecture 28 - Seismic Slope Displacements",
  "key": "uB_2gWoBUtc",
  "id": 32
 },
 {
  "name": "Mô hình khối trượt Newmark",
  "title": "Lecture 29 - Newmark Sliding Block Models for Predicting Seismic Slope Deformations",
  "key": "JPR5ZxG0M2A",
  "id": 33
 },
 {
  "name": "Áp lực đất ngang khi động đất",
  "title": "Lecture 30 - Seismic Lateral Earth Pressures",
  "key": "pYHHVvdOrCQ",
  "id": 34
 }
];
const watching=[
 [
  [
   1,
   2
  ],
  "Chọn một trận được nhắc đến và tách ba ý riêng về nguồn, đường truyền và điều kiện tại nơi chịu rung."
 ],
 [
  [
   3,
   4
  ],
  "Vẽ một ranh giới mảng. Xác định hướng chuyển động tương đối trước khi chọn loại đứt gãy."
 ],
 [
  [
   4,
   12
  ],
  "Phân biệt thời điểm bắt đầu trượt với quá trình tích lũy biến dạng trước đó. Ghi thông tin nào cần có để mô tả một nguồn."
 ],
 [
  [
   3,
   20
  ],
  "Theo dõi hướng chuyển động của hạt và hướng truyền năng lượng. Đánh dấu nơi sóng gặp một mặt phân lớp."
 ],
 [
  [
   4,
   5
  ],
  "Tìm một ví dụ cho thấy độ lớn tại nguồn và mức rung tại trạm cần hai thang đo khác nhau."
 ],
 [
  [
   6,
   7
  ],
  "Khi đọc một bản ghi, kiểm tra đơn vị trước khi lấy đỉnh. Ghi xem các đỉnh của a, v, u có nhất thiết trùng nhau không."
 ],
 [
  [
   19,
   6
  ],
  "Đối chiếu một tín hiệu tuần hoàn trên trục thời gian và trục tần số. Tại sao một dao động chậm lại có chu kỳ lớn?"
 ],
 [
  [
   6,
   7
  ],
  "Dùng bản ghi trong bài để so thời lượng rung, số chu kỳ và chiều dài cửa sổ. Chú ý đoạn yên giữa hai cụm."
 ],
 [
  [
   6,
   33
  ],
  "Đối chiếu chỉ số tích lũy của bản ghi với điều kiện khối bắt đầu trượt. Video Newmark giúp học tiếp về ảnh hưởng của hướng tải."
 ],
 [
  [
   6,
   16,
   17,
   18
  ],
  "Tách ba thao tác xử lý tín hiệu, nhân toàn bộ biên độ và khớp phổ theo chu kỳ. Mỗi thao tác thay đổi những đại lượng nào?"
 ],
 [
  [
   12,
   5
  ],
  "Lập danh sách dữ liệu đủ để mô tả hình học và suất hoạt động của nguồn. Tách phần quan trắc khỏi phần phải giả định."
 ],
 [
  [
   8,
   9
  ],
  "Tìm đầu vào về độ lớn, khoảng cách và nền. Kiểm tra mô hình trả trung vị hay một phân vị cao hơn."
 ],
 [
  [
   10,
   8
  ],
  "Ghi thứ tự xác lập kịch bản, tính khoảng cách, dự báo chuyển động và so sánh các nguồn ở cùng chu kỳ."
 ],
 [
  [
   10,
   11,
   15
  ],
  "Theo một ngưỡng PGA từ xác suất vượt có điều kiện đến suất vượt năm. Phổ trung bình có điều kiện là phần mở rộng để so với UHS."
 ],
 [
  [
   14,
   15,
   16
  ],
  "Tách phổ dùng trong tiêu chuẩn công trình, phổ phục vụ chọn bản ghi và tiêu chí riêng của đập. Không chuyển trực tiếp tiêu chí công trình nhà sang TSF."
 ],
 [
  [
   19,
   26
  ],
  "Vẽ nền, khối và phần tử liên kết. Nêu rõ chuyển động nào được quy định trước, chuyển động nào phải giải."
 ],
 [
  [
   19
  ],
  "Dùng phần dao động điều hòa làm nền. Quay lại đồ thị tắt dần ở bài này để so chu kỳ và độ giảm giữa hai đỉnh cùng phía."
 ],
 [
  [
   19,
   24
  ],
  "So phép nhân với hàm đáp ứng của một hệ dao động và phép nhân với hàm truyền của cột đất. Hai hệ có thể cộng hưởng ở những tần số khác nhau."
 ],
 [
  [
   19,
   6
  ],
  "Theo dõi cách chuyển từ sin và cos sang số phức. Tự giải thích thông tin nào bị mất nếu chỉ giữ biên độ."
 ],
 [
  [
   19,
   14,
   15
  ],
  "Phân biệt từng thành phần Fourier của tín hiệu với đỉnh đáp ứng của một họ dao động tử. Sau đó so phổ thiết kế với phổ có điều kiện."
 ],
 [
  [
   22,
   20
  ],
  "Phân biệt đại lượng đo trong thí nghiệm và thông số phải suy ra từ phương trình sóng. Kiểm tra lại đơn vị khối lượng thể tích."
 ],
 [
  [
   23,
   22
  ],
  "Đánh dấu các yếu tố làm thay đổi đường G/Gmax. So với mô hình trong bài và ghi tên từng mô hình trước khi chọn hệ số."
 ],
 [
  [
   22,
   23
  ],
  "Phác vòng trễ và đánh dấu diện tích tổn thất. Tìm vai trò của ứng suất giam giữ và mức biến dạng trong việc chọn đường cản."
 ],
 [
  [
   27,
   28,
   29,
   30
  ],
  "Ghi riêng hiện tượng tăng áp lực nước, tiêu chí khởi phát và hậu quả biến dạng. Cùng một chỉ số không đại diện cho cả ba."
 ],
 [
  [
   22,
   23,
   27
  ],
  "Chọn bộ thí nghiệm cần thiết để đo độ cứng ban đầu, suy giảm theo biến dạng và khả năng tích lũy áp lực nước."
 ],
 [
  [
   20,
   21,
   24
  ],
  "Theo một sóng đến biên rồi tách phần đi qua và phần phản xạ. Xác định đại lượng nào phải liên tục ở mỗi mặt phân lớp."
 ],
 [
  [
   24,
   25
  ],
  "Trước hết giữ G và cản cố định, sau đó cập nhật theo biến dạng. Hãy chỉ ra lần tính nào thuộc phân tích tuyến tính và bước nào biến nó thành tuyến tính tương đương."
 ],
 [
  [
   25,
   27
  ],
  "Theo dõi sự khác nhau giữa cập nhật thông số sau một lần giải và cập nhật trạng thái ngay tại mỗi bước thời gian."
 ],
 [
  [
   20,
   21,
   24
  ],
  "Dừng ở sơ đồ biên phân lớp. Đánh dấu vị trí mà mỗi tín hiệu được định nghĩa trước khi chuyển nó thành đầu vào mô hình."
 ],
 [
  [
   13,
   21,
   26
  ],
  "Tìm bốn cơ chế có thể làm thay đổi chuyển động tại chỗ. Chọn cơ chế nào mô hình một chiều có thể biểu diễn và cơ chế nào cần thêm phương ngang."
 ]
];

