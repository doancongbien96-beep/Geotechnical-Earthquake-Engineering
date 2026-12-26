const labs=[
 {id:5,name:"Mô men và độ lớn",note:"Nguồn hình chữ nhật với độ trượt và mô đun cắt đại diện cho toàn diện tích vỡ.",fields:[["Độ cứng cắt μ (GPa)",30],["Diện tích vỡ (km²)",200],["Độ trượt D (m)",0.5]],run:(g,a,d)=>{
  const M=g*a*d*1e15,mw=2/3*(Math.log10(M)-9.1)
  return [["Mô men M₀",M,"N·m"],["Độ lớn Mw",mw,""],["Năng lượng ước tính",10**(1.5*mw+4.8),"J"]]}},
 {id:7,name:"Tần số lớp đất",note:"Mô hình một lớp đồng nhất với đáy cứng. Vận tốc là giá trị tương thích trạng thái đang xét.",fields:[["Chiều dày H (m)",40],["Vận tốc Vs (m/s)",200],["Khối lượng ρ (kg/m³)",1900]],run:(h,v,d)=>[["Tần số f₀",v/(4*h),"Hz"],["Chu kỳ T₀",4*h/v,"s"],["Trở kháng Z",v*d/1e6,"MPa·s/m"]]},
 {id:10,name:"Tỷ lệ hóa bản ghi",note:"Tỷ lệ hóa tuyến tính tại một chu kỳ, giữ nguyên trục thời gian.",fields:[["PSA gốc (g)",0.32],["PSA mục tiêu (g)",0.48],["PGA gốc (g)",0.2],["Arias gốc (m/s)",0.4]],run:(s,t,a,i)=>[["Hệ số s",t/s,""],["PGA mới",a*t/s,"g"],["Arias mới",i*(t/s)**2,"m/s"]]},
 {id:14,name:"Xác suất vượt",note:"Giả thiết Poisson dừng. Khoảng lặp thuộc về mức chuyển động nền đang xét.",fields:[["Chu kỳ lặp (năm)",475],["Thời gian phơi lộ (năm)",50]],run:(r,t)=>[["Suất vượt λ",1/r,"/năm"],["Xác suất vượt",100*(-Math.expm1(-t/r)),"%"],["Số lần kỳ vọng",t/r,"lần"]],
 curve:([r,t])=>({max:2*t,x:'Thời gian (năm)',y:'Xác suất (%)',f:x=>100*(-Math.expm1(-x/r)),pos:t})},
 {id:16,name:"Hệ một bậc tự do",note:"Lò xo tuyến tính và cản nhớt. Giá trị nhập theo MN/m sẽ được đổi về N/m.",fields:[["Khối lượng m (kg)",20000],["Độ cứng k (MN/m)",8],["Tỷ số cản ξ (%)",5,0,100]],run:(m,k,x)=>{
 let w=Math.sqrt(1e6*k/m);return [["Chu kỳ Tₙ",2*Math.PI/w,"s"],["Tần số fₙ",w/(2*Math.PI),"Hz"],["Hệ số cản c",2*m*w*x/100,"N·s/m"]]}},
 {id:18,name:"Cộng hưởng",note:"Đáp ứng xác lập khi chịu tải điều hòa. Đường cong hiển thị hệ số khuếch đại động theo tỷ số tần số.",fields:[["Tỷ số r = f / fₙ",1,0,4],["Tỷ số cản ξ (%)",5,0.5,100]],run:(r,x)=>[["Khuếch đại DMF",dmf(r,x),""],["Hệ số truyền",dmf(r,x)*Math.hypot(1,2*r*x/100),""],["Góc trễ pha",Math.atan2(2*x*r/100,1-r*r)*180/Math.PI,"°"]],
 curve:([r,x])=>({max:Math.max(2,Math.ceil(r)),x:'Tỷ số r',y:'DMF',f:t=>dmf(t,x),pos:r})},
 {id:20,name:"PSA, PSV và Sd",note:"Các đại lượng phổ thuộc cùng dao động tử và mức cản. Hằng số g = 9,81 m/s².",fields:[["Chu kỳ T (s)",0.66],["PSA (g)",0.8]],run:(t,a)=>{
 const w=2*Math.PI/t;return [["Tần số góc",w,"rad/s"],["Vận tốc giả PSV",a*9.81/w,"m/s"],["Chuyển vị Sd",9810*a/w**2,"mm"]]}},
 {id:21,name:"Mô đun cắt Gmax",note:"Môi trường đàn hồi đẳng hướng ở biến dạng nhỏ. Dùng khối lượng thể tích, không dùng trọng lượng thể tích.",fields:[["Khối lượng ρ (kg/m³)",1900],["Vận tốc Vs (m/s)",200],["Hệ số Poisson ν",0.3,-0.99,0.4999]],run:(d,v,n)=>{
 const g=d*v**2/1e6;return [["Mô đun Gmax",g,"MPa"],["Mô đun E",2*g*(1+n),"MPa"],["Vận tốc Vp",v*Math.sqrt(2*(1-n)/(1-2*n)),"m/s"]]}},
 {id:22,name:"Suy giảm mô đun",note:"Hyperbol Hardin–Drnevich cơ bản. Cả hai biến dạng được nhập theo phần trăm.",fields:[["Gmax (MPa)",80],["Biến dạng γ (%)",0.15,0,20],["Tham chiếu γr (%)",0.1]],run:(g,y,r)=>[["Mô đun cát tuyến",g/(1+y/r),"MPa"],["Mô đun tiếp tuyến",g/(1+y/r)**2,"MPa"],["Ứng suất τ",g/(1+y/r)*10*y,"kPa"]],
 curve:([g,y,r])=>({max:Math.max(r*5,y*1.3),x:'Biến dạng γ (%)',y:'G / Gmax',f:t=>1/(1+t/r),pos:y})},
 {id:24,name:"Tải chu kỳ DSS",note:"Tổng ứng suất thẳng đứng giữ nguyên. ru có thể lớn hơn 1 về mặt đại số, khi đó cần rà soát giả thiết tiếp xúc và ứng suất.",fields:[["Ứng suất σ′v0 (kPa)",200],["Biên độ τ (kPa)",40,0],["Áp lực nước dư (kPa)",150,-1e6]],run:(s,t,u)=>[["CSR",t/s,""],["Tỷ số ru",u/s,""],["Ứng suất σ′ᵥ",s-u,"kPa"]]},
 {id:26,name:"Truyền sóng SH",note:"Sóng tới vuông góc truyền từ môi trường 1 sang 2. Biên liên kết hoàn hảo, không tiêu tán năng lượng.",fields:[["Trở kháng Z₁ (MPa·s/m)",2.5],["Trở kháng Z₂ (MPa·s/m)",0.38]],run:(a,b)=>{
 const r=(a-b)/(a+b);return [["Phản xạ R",r,""],["Truyền T",1+r,""],["Năng lượng truyền",100*(1-r*r),"%"]]}},
 {id:29,name:"Tải biên hấp thụ",note:"SH thẳng đứng, quy ước biên nhớt ở Bài 29. Dùng biên độ vận tốc outcrop, không nhập PGA.",fields:[["Khối lượng ρ (kg/m³)",2600],["Vận tốc Vs (m/s)",1200],["PGV đá lộ (m/s)",0.25,0]],run:(d,v,p)=>[["PGV sóng tới",p/2,"m/s"],["Trở kháng",d*v/1e6,"MPa·s/m"],["Đỉnh tải tiếp",d*v*p/1e3,"kPa"]]},
 {id:30,name:"Lưới truyền sóng",note:"Ước lượng khởi đầu từ bước sóng ngắn nhất. Cần kiểm tra hội tụ bằng cách tinh lưới và giảm bước thời gian.",fields:[["Vs nhỏ nhất (m/s)",150],["Tần số cao nhất (Hz)",10],["Số phần tử / bước sóng",10,2,1000]],run:(v,f,n)=>[["Bước sóng nhỏ nhất",v/f,"m"],["Cỡ lưới h",v/f/n,"m"],["Khi chia đôi h",v/f/n/2,"m"]]}
]
function dmf(r,x){return 1/Math.hypot(1-r*r,2*x*r/100)}
const num=n=>n!==0&&(Math.abs(n)<0.0001||Math.abs(n)>=1e8)?n.toExponential(3).replace('.',','):n.toLocaleString('vi-VN',{maximumSignificantDigits:5})
function plot({max,x,y,f,pos}){
 const pts=Array.from({length:601},(_,i)=>i*max/600)
 pts.push(pos);pts.sort((a,b)=>a-b)
 const peak=Math.max(...pts.map(f))
 if(!(peak>0)||!Number.isFinite(peak))return ''
 const X=t=>67+462*t/max,Y=t=>178-140*f(t)/peak
 const tick=t=>Number(t.toPrecision(3)).toString().replace('.',',')
 return `<svg role="img" aria-label="${y} theo ${x}" class="curve" viewBox="0 0 565 235"><text x="67" y="20">${y}</text>
 ${[0,0.5,1].map(k=>`<path stroke="var(--line)" d="M67 ${178-140*k}h462"/><text text-anchor="end" x="61" y="${183-140*k}">${tick(k*peak)}</text>`).join('')}
 ${[0,.25,.5,.75,1].map(k=>`<text x="${X(k*max)}" y="199" text-anchor="middle">${tick(k*max)}</text>`).join('')}
 <text x="298" y="226" text-anchor="middle">${x}</text><path d="M${pts.map(t=>X(t).toFixed(2)+' '+Y(t).toFixed(2)).join('L')}" stroke="var(--teal)" stroke-width="3" fill="none"/><path stroke="var(--ink)" stroke-dasharray="4 4" d="M${X(pos)} 178V${Y(pos)}"/><circle cx="${X(pos)}" cy="${Y(pos)}" r="5" fill="var(--ink)"/></svg>`
}
function labHTML(l,compact=false){
 return `<div class="lab box" data-lab="${l.id}"><div class="between"><h${compact?3:2}>${l.name}</h${compact?3:2}><button class="link" data-reset="${l.id}">Đặt lại</button></div><p>${l.note}</p>
 <div class="fields">${l.fields.map(([label,d])=>`<label>${label}<input type="text" inputmode="decimal" autocomplete="off" value="${String(d).replace('.',',')}"></label>`).join('')}</div>
 <div class="answer" aria-live="polite"></div><div class="plot"></div>
 ${compact?'':`<a class="link" href="#bai/${l.id}">${icon('book',17)} Đọc bài ${pad(l.id)} · ${lessons[l.id-1].vi}</a>`}</div>`
}
function compute(el,reset=false){
 const lab=labs.find(l=>l.id===+el.dataset.lab)
 let err=''
 const a=[...el.querySelectorAll('input')].map((input,i)=>{
  const [name,d,min,max=1e10]=lab.fields[i]
  if(reset)input.value=String(d).replace('.',',')
  const s=input.value.trim().replace(',','.'), v=Number(s)
  const ok=/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(s)&&Number.isFinite(v)&&(min==null?v>0:v>=min)&&v<=max
  if(!ok&&!err)err=name+' cần nhập '+(min==null?'số dương':'từ '+num(min))+(max<1e10?' đến '+num(max):'')+'. Không dùng dấu phân cách hàng nghìn.'
  input.setAttribute('aria-invalid',String(!ok));return v
 })
 const ans=err?[]:lab.run(...a)
 if(ans.some(v=>!Number.isFinite(v[1])))err='Giá trị vượt quá miền tính. Vui lòng kiểm tra lại đơn vị.'
 el.querySelector('.answer').innerHTML=err?`<p class="err">${err}</p>`:ans.map(([k,v,u])=>`<div><small>${k}</small><b>${num(v)} <em>${u}</em></b></div>`).join('')
 el.querySelector('.plot').innerHTML=lab.curve&&!err?plot(lab.curve(a)):''
}
