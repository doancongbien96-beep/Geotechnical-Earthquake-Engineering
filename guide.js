'use strict'
paths.camera='M3 6h4l2-3h6l2 3h4a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0'
paths.watch='M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M10 8l6 4-6 4z'
paths.external='M14 4h6v6M20 4 9 15M11 5H5v14h14v-6'
const ytURL=n=>'https://www.youtube.com/watch?v='+ceen[n-1].key+'&list='+ceenHome.split('list=')[1]+'&index='+n
const extLink=(url,label)=>`<a target="_blank" rel="noopener noreferrer" href="${escapeText(url)}">${escapeText(label)} ${icon('external',14)}</a>`
const imgCredit={
  usgs:['Phạm vi công cộng','https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits'],
  fema:['Phạm vi công cộng','https://commons.wikimedia.org/wiki/File:Interstate_bridge_collapse,_1994_Northridge_Earthquake.jpg#Licensing'],
  cc:['CC BY 3.0 · thu nhỏ, giữ nguyên nội dung','https://creativecommons.org/licenses/by/3.0/'],
  nasa:['Quy định sử dụng ảnh NASA','https://www.nasa.gov/nasa-brand-center/images-and-media/']
}
const photosFor=i=>fieldPhotos.filter(f=>f.id===i)
const photosOf=n=>fieldPhotos.filter(f=>!n||mid(f.id)===n)
const videoTopics=ceen.map(v=>watching.flatMap(([a],i)=>a.includes(v.id)?[i+1]:[]))
const moviesOf=n=>ceen.filter(v=>!n||videoTopics[v.id-1].some(i=>mid(i)===n))
const keyPoints=[
 ['Bắt đầu từ một địa điểm bị rung','Phân biệt đứt gãy, đường truyền sóng và vị trí đặt máy, sau đó mô tả riêng độ lớn của nguồn và cường độ tại nơi chịu rung.'],
 ['Đọc một bản ghi từ trái sang phải','Xác định trục thời gian, đơn vị, hướng trục đo và khoảng lấy mẫu trước khi tính đỉnh, thời lượng, tích phân hoặc phổ.'],
 ['Từ nguồn đến mức tải cần kiểm tra','Dự báo cho một kịch bản trước, rồi cộng các khả năng gây vượt. Phân biệt suất vượt, xác suất vượt và mục tiêu làm việc của công trình.'],
 ['Từ một khối đến cả một phổ','Vẽ lực trên một khối và tách chuyển động nền. Giữ cùng bản ghi rồi đổi chu kỳ của khối để hiểu cách hình thành phổ.'],
 ['Từ mẫu đất đến thông số mô hình','Giữ cùng một trạng thái ban đầu, so độ dốc của vòng trễ, diện tích vòng và mức tăng áp lực nước trước khi lựa chọn thông số.'],
 ['Theo sóng từ đá lên mặt đất','Vẽ rõ vị trí đầu vào, tính hàm truyền và kiểm tra lời giải tuyến tính trước khi thêm cập nhật vật liệu, áp lực nước hoặc địa hình.']
]
function lessonIntro(id){
 const [q,a,b]=firstLook[id-1]
 return `<section id="start" class="extended starter"><div class="kicker">${icon('book',18)} Bắt đầu từ một câu hỏi</div><h2>${fmt(q)}</h2><p>${fmt(a)}</p><p>${fmt(b)}</p>
 <details class="basics"><summary>Cách đọc ký hiệu và đổi đơn vị</summary><dl>
 <dt>Δ và ∑</dt><dd>Δx là thay đổi của x. Thông thường lấy sau trừ trước, trừ khi định nghĩa chỉ rõ chiều ngược lại. Σ cộng các số hạng, ví dụ Σhᵢ = h₁ + h₂ + …</dd>
 <dt>Chỉ số và lũy thừa</dt><dd>Trong Vₛ, chữ s chỉ loại sóng cắt. Trong Vₛ², số 2 cho biết phải nhân vận tốc với chính nó. Dấu phẩy trên σ′ thường chỉ ứng suất hữu hiệu trong cơ học đất.</dd>
 <dt>Độ dốc và diện tích</dt><dd>dx/dt là tốc độ thay đổi tức thời của x. ẋ cũng là dx/dt, còn ẍ là đạo hàm lần hai. ∫ gộp nhiều phần rất nhỏ. Ví dụ ∫a dt là diện tích có dấu dưới đường gia tốc và cho độ thay đổi vận tốc.</dd>
 <dt>Logarit và hàm mũ</dt><dd>log₁₀(100) = 2 vì 10² = 100. ln dùng cơ số e ≈ 2,718. exp đảo phép ln, nên exp(ln 3) = 3. Khi so hai đại lượng có đơn vị, lấy logarit tỷ số của chúng.</dd>
 <dt>Đơn vị thường gặp</dt><dd>1 g ≈ 9,81 m/s² khi nói về gia tốc. 1 MPa = 1.000 kPa = 1.000.000 Pa. 1 kPa = 1 kN/m². 0,1% = 0,001. Đổi milimét sang mét bằng cách chia cho 1.000.</dd>
 </dl></details></section>`
}
function derive(f,ref){
 const [law,terms,idea,develop,test]=howTo[f.key]
 return `<details class="derive extended" ${ref?'':'open'}><summary><span>${icon('book',17)} Cách lập công thức</span><span>${icon('down',17)}</span></summary>
 <div class="law">${fmt(law)}</div><p class="terms">${fmt(terms)}</p><ol><li>${fmt(idea)}</li><li>${fmt(develop)}</li></ol>
 <p class="probe"><strong>${icon('check',18)} Tự kiểm tra</strong>${fmt(test)}</p></details>`
}
function studyNav(page,n=0){
 return `<div class="pills resourceNav">${[['hinh','chart','Hình tương tác'],['anh','camera','Ảnh tư liệu'],['video','watch','Video CEEN 545']].map(([key,ic,title])=>`<a href="#${key}${n?'/'+n:''}" ${page===key?'aria-current="page"':''}>${icon(ic,18)}${title}</a>`).join('')}</div>`
}
function fieldCard(f,mode){
 const big=mode==='article',compact=mode==='module'
 const [desc,url]=imgCredit[f.license]
 const link='#bai/'+f.id+'/photo'
 return `<figure class="field box ${big?'inside':''} ${compact?'compact':''}"><a class="fieldImage" href="${compact?link:f.src}" ${compact?'':'target="_blank" rel="noopener"'} aria-label="${compact?'Đọc bài '+pad(f.id):'Mở ảnh lớn'} · ${escapeText(f.name)}"><img width="${f.w}" height="${f.h}" loading="lazy" src="${f.src}" alt="${escapeText(f.alt)}">${compact?'':`<span>${icon('external',14)} Mở ảnh</span>`}</a>
 <figcaption>${big?'':`<a href="${link}" class="backlink">Bài ${pad(f.id)} · ${lessons[f.id-1].vi}</a>`}<h3>${escapeText(f.name)}</h3>
 ${compact?'':`<p>${escapeText(f.alt)}</p><p class="look">${escapeText(f.look)}</p>`}
 <div class="credit">${extLink(f.url,f.by)}<br>${extLink(url,desc)}</div>
 </figcaption></figure>`
}
function fieldLesson(id){
 const pics=photosFor(id)
 return pics.length?`<section class="extended photoGroup" id="photo"><div class="kicker">${icon('camera',19)} Quan sát ảnh tư liệu</div>${pics.map(f=>fieldCard(f,'article')).join('')}</section>`:''
}
function allPhotos(n){
 return head('Ảnh tư liệu','Đọc ảnh hiện trường, hồ sơ khảo sát, sơ đồ đo và bản đồ hiểm họa. Chọn tên bài để xem phần giải thích, hoặc mở ảnh để đọc các chi tiết.')+studyNav('anh',n)+
 `<div class="toolbar">${selector('anh',n)}<span class="meta">${photosOf(n).length} ảnh và sơ đồ</span></div><div class="photoGrid">${photosOf(n).map(f=>fieldCard(f,'gallery')).join('')}</div>`
}
function clip(v,links=false){
 const id=v.id, topics=videoTopics[id-1]
 return `<div class="clip" id="clip${id}"><a class="clipGo" href="${escapeText(ytURL(id))}" target="_blank" rel="noopener noreferrer">
 <span class="playIcon">${icon('watch',24)}</span><span><b>${escapeText(v.name)}</b><small lang="en">${escapeText(v.title)}</small></span>${icon('external',17)}</a>
 ${links?`<div class="clipTopics">${topics.length?topics.map(i=>`<a href="#bai/${i}/ceen">Bài ${pad(i)}</a>`).join(''):'Học tiếp sau 6 học phần'}</div>`:''}</div>`
}
function watchLesson(id){
 const [ids,aim]=watching[id-1]
 return `<section class="ceen extended box" id="ceen"><div class="kicker">${icon('watch',19)} CEEN 545 · Office Hours</div>
 <h3>Gợi ý khi xem</h3><p>${escapeText(aim)}</p>${ids.map(i=>clip(ceen[i-1])).join('')}
 <a href="#video" class="link">${icon('list',17)} Xem mục lục 34 video</a></section>`
}
function allClips(n){
 return head('Học cùng CEEN 545','Khóa Geotechnical Analysis of Earthquake Phenomena của kênh Office Hours. Chọn tiêu đề để xem trên YouTube hoặc số bài để quay lại GeoSeis. Các bài được ghép theo chủ đề, nên số thứ tự hai bên có thể khác nhau.')+
 studyNav('video',n)+`<div class="toolbar">${selector('video',n)}<div class="link">${extLink(ceenHome,'Danh sách gốc trên YouTube')}</div></div>
 <p class="meta">${moviesOf(n).length} video · Tiếng Anh · Giữ thứ tự gốc của khóa học</p>
 <div class="clipList box">${moviesOf(n).map(v=>clip(v,true)).join('')}</div>`
}
function moduleMedia(m){
 const [title,tip]=keyPoints[m.id-1]
 return `<div class="between shelves"><h2>Ảnh tư liệu của học phần</h2><a class="link" href="#anh/${m.id}">Xem ảnh</a></div>
 <div class="modulePhotos">${photosOf(m.id).map(f=>fieldCard(f,'module')).join('')}</div>
 <section class="ceen box"><div class="kicker">${icon('watch',18)} CEEN 545 · Office Hours</div><h3>${title}</h3><p>${tip}</p>
 ${moviesOf(m.id).slice(0,2).map(v=>clip(v)).join('')}<a href="#video/${m.id}" class="link">Xem cả ${moviesOf(m.id).length} video liên quan</a></section>`
}
function studySearch(){
 return [
  ...firstLook.map(([title,...p],j)=>['bai/'+(j+1)+'/start','Nhập môn · Bài '+pad(j+1),title,lessons[j].vi,p.join(' '),'book']),
  ...fieldPhotos.map(f=>['bai/'+f.id+'/photo','Ảnh · Bài '+pad(f.id),f.name,f.by,f.look+' '+f.alt,'camera']),
  ['video','Video','CEEN 545 · Office Hours','Geotechnical Analysis of Earthquake Phenomena','YouTube','watch'],
  ['anh','Thư viện','Ảnh tư liệu','Ảnh thực địa và sơ đồ','hình ảnh','camera'],
  ...ceen.map(v=>['video/0/clip'+v.id,'Video · CEEN 545',v.name,v.title,'Office Hours','watch'])
 ]
}

