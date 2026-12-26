// Each slider recomputes the plotted quantities from a stated teaching model.
const diagrams=[
 ['Chấn tiêu, chấn tâm và mặt vỡ','Độ sâu h','km',5,24,1,15,'Khoảng cách ngang từ chấn tâm đến trạm ở TSF là 40 km. Đoạn xiên nối điểm bắt đầu vỡ với trạm cho khoảng cách chấn tiêu Rhyp. Mặt vỡ hữu hạn có thể đến gần trạm hơn.'],
 ['Vòng tròn Mohr và áp lực nước','Áp lực u','kPa',0,60,1,17,'Giữ σ₁ = 300 kPa, σ₃ = 100 kPa. Đường kháng cắt có c′ = 10 kPa, φ′ = 30°. Điểm tròn biểu diễn pháp tuyến nghiêng 60° với σ₁.'],
 ['Giải mã hình cầu tiêu cự','Phương mặt nút','°',0,175,5,0,'Nguồn trượt bằng thuần túy trên mặt đứng. Hai đường kính là hai mặt nút trên hình chiếu bán cầu dưới. Màu đậm chỉ cực tính nén cho chiều trượt minh họa. Đảo chiều trượt sẽ hoán đổi hai màu.'],
 ['Tia SH qua hai lớp','Góc tới','°',0,55,1,20,'Tia đi từ môi trường chậm sang môi trường nhanh. Các góc đo với pháp tuyến nét đứt. Thử 30° rồi tăng góc tới để quan sát giới hạn khúc xạ.'],
 ['So sánh năng lượng với trận Mw 6','Độ lớn Mw','',5,8,.1,7,'Trục tung là log₁₀ của tỷ số năng lượng so với trận Mw 6. Tăng 1 đơn vị Mw làm tung độ tăng 1,5. Tỷ lệ năng lượng chỉ là ước tính.'],
 ['Cùng PGA, chuyển vị khác nhau','Tần số','Hz',1,6,.25,2,'Nghiệm điều hòa ổn định với PGA = 0,20 g. Chiều cao mỗi đường được chuẩn hóa theo đỉnh của chính nó để nhìn rõ lệch pha. Kết quả dưới hình giữ đơn vị vật lý.'],
 ['Từ sóng tổng hợp sang phổ','Tần số thứ hai','Hz',3,12,.5,7,'Cộng hai sóng sin liên tục có biên độ 0,15 g tại 2 Hz và 0,06 g tại tần số được chọn. Các vạch phổ biểu diễn biên độ thật của từng thành phần.'],
 ['Đường Arias tích lũy và D5–95','Thời gian nghỉ','s',0,9,.5,4,'Hai cụm kéo dài 2 s và 3 s, có độ lớn gia tốc tuyệt đối lần lượt 0,1 g và 0,2 g. Đoạn nằm ngang không tích lũy thêm Arias. Các điểm đánh dấu mức 5%, 75% và 95%.'],
 ['Độ nhạy của IA và CAV khi scale','Hệ số s','',.1,3,.1,1.5,'Trục tung là tỷ số chỉ số mới so với bản gốc. Tích phân CAV ở đây dùng toàn bản ghi, chưa áp ngưỡng chọn cửa sổ.'],
 ['Bộ lọc thông cao Butterworth','Tần số cắt','Hz',.1,1.5,.05,.5,'Đường đáp ứng biên độ của bộ lọc tương tự bậc 4. Tại tần số cắt, lọc xuôi–ngược cho biên độ 0,5 thay vì 0,707.'],
 ['Gutenberg–Richter và độ dốc b','Hệ số b','',.6,1.4,.05,1,'Cố định ν(M ≥ 5) = 0,1/năm để cô lập tác động của b. Trục đứng là log₁₀ suất vượt, chưa cắt tại Mmax.'],
 ['Phân bố có điều kiện của PGA','Epsilon ε','',-2.5,2.5,.1,1,'PGA trung vị 0,20 g và σln = 0,50. Trục hoành là phần dư chuẩn hóa. Diện tích bên phải điểm chọn cho xác suất vượt có điều kiện.'],
 ['Đường bao hai phổ tất định','Phân vị chuẩn ε','',0,2,.1,0,'Cùng σln = 0,5 cho hai nguồn. Đường bao lấy max theo từng tung độ trước khi nối các điểm. Điểm tại T = 0 s là PGA.'],
 ['Đọc ngược đường cong hiểm họa','Khoảng lặp','năm',100,5000,25,475,'Đường cong minh họa λ = 0,0021 (0,25/y)³, với y theo g. Trục tung dùng log₁₀ λ. Chọn mức suất vượt, đi ngang rồi chiếu xuống để đọc PGA.'],
 ['Thời gian phơi lộ và xác suất vượt','Số năm','năm',1,100,1,50,'Ba đường cùng tuân theo mô hình Poisson dừng. Đây là xác suất vượt một mức chuyển động nền trong khoảng xét.'],
 ['Chuyển vị tương đối và tuyệt đối','Pha của nền','°',0,360,5,45,'Sơ đồ động học của khối, lò xo và bộ cản. Chuyển vị được phóng đại. Hai dao động giả định u và ug lệch pha 90° để minh họa phép cộng tại cùng thời điểm.'],
 ['Dao động tự do tắt dần','Tỷ số cản','%',0,150,1,5,'Hệ có Tₙ = 1 s, u₀ = 10 mm, v₀ = 0. Thử cản 0%, 5%, 100% và 130% để quan sát bốn chế độ.'],
 ['Đáp ứng quá độ khi cộng hưởng','Số chu kỳ tải','',1,20,1,5,'Kích động sin đúng tần số riêng với Tₙ = 1 s và ξ = 5%. Hệ nghỉ lúc đầu. Đường nét đứt là giới hạn biên độ xác lập. Sau ngắt tải, hệ tiếp tục dao động tự do.'],
 ['Aliasing khi lấy mẫu','Tần số tín hiệu','Hz',1,19,.5,13,'Tín hiệu cos được lấy mẫu tại 20 Hz, Nyquist = 10 Hz. Khi vượt Nyquist, một cosin thấp tần hơn đi qua đúng các điểm đo.'],
 ['Gia tốc đồ và phổ đáp ứng tính từ nó','Cản của dao động tử','%',1,20,1,5,'Tải giả lập gồm hai xung sin có đường bao trơn. Tính riêng từng dao động tử bằng Newmark gia tốc trung bình, Δt = 0,005 s. Kết quả có tính cả phần tắt dần.'],
 ['Hồ sơ Vs theo độ sâu','Vs lớp trên','m/s',100,350,10,150,'Hai lớp dày 10 m và 20 m. Lớp dưới có Vs = 300 m/s. Đường nét đứt là Vs30 bảo toàn thời gian truyền qua 30 m.'],
 ['Đường xương sống, cát tuyến và tiếp tuyến','Biến dạng cắt','%',.01,.35,.01,.15,'Gmax = 80 MPa và γr = 0,10%. Đường cát tuyến nối gốc đến điểm chọn. Độ dốc tiếp tuyến là đáp ứng gia tăng tại điểm đó.'],
 ['Diện tích vòng trễ và cản tương đương','Cản tương đương','%',1,25,.5,6,'Ví dụ vòng elip của phần tử nhớt ở một tần số. γa = 0,1%, ứng suất đàn hồi tại đỉnh biến dạng = 50 kPa. Phần tô là công mất đi trong một chu kỳ.'],
 ['Trạng thái tới hạn và xu hướng co giãn','Hệ số rỗng e','',.55,1.05,.01,.84,'Đường CSL minh họa e_cs = 0,80 − 0,06 ln(p′/100 kPa). Tại p′ = 200 kPa, khoảng cách có dấu theo phương đứng chính là ψ.'],
 ['Đường sức kháng chu kỳ từ các phép DSS','Số chu kỳ N','',5,40,1,15,'Bốn mẫu giả định cùng trạng thái và cùng ngưỡng biến dạng. Nội suy tuyến tính trong hệ log N – log CRR, sau đó đổi ngược ra CSR.'],
 ['Khuếch đại qua một lớp trên đá','Tần số','Hz',.05,5,.05,1.25,'Lớp dày 40 m, Vs = 200 m/s, tỷ số trở kháng 0,152. So sánh đường không cản và đường dùng G* với ξ = 5% theo mô hình tuyến tính.'],
 ['Lặp tính độ cứng và đáp ứng mặt đất','Biên độ đá lộ','g',.01,.1,.005,.05,'Một lớp dày 40 m chịu sóng SH 1,25 Hz. Mỗi vòng giải lại bài toán phức với G, ξ vừa cập nhật từ biến dạng giữa lớp. Đường bên dưới là các lần giải liên tiếp.'],
 ['Ứng suất hữu hiệu và độ mềm hóa','Tỷ số ru','',0,.95,.05,.75,'Giả thiết σ′v0 = 200 kPa, tổng ứng suất đứng cố định, Gmax tỷ lệ căn bậc hai ứng suất hữu hiệu và Gsec/Gmax hiện tại bằng 0,40. Đây là lát cắt trạng thái, không phải mô phỏng sinh áp lực nước.'],
 ['Từ mặt đất xuống đá lộ và đáy lớp','Tần số','Hz',.1,2.5,.05,1,'Giữ biên độ mặt đất ở 0,30 g. Nghiệm một lớp đàn hồi SH không cản, H = 40 m, Vs = 200 m/s, α = 0,152. So sánh biên độ các sóng trong cùng một bài toán ngược.'],
 ['Gia tốc các vùng và trung bình theo khối lượng','Độ lệch pha','°',0,180,5,120,'Ba vùng có tỷ phần khối lượng 20%, 30%, 50%. Mỗi đường sin có cùng tần số 1 Hz. Trượt thanh pha để thấy vì sao không thể cộng các trị số cực đại.']
]
const inkC='var(--ink)', tealC='var(--teal)', ochreC='var(--orange)', purpleC='var(--purple)', gridC='var(--line)'
const C=[tealC,ochreC,purpleC,inkC],PI=Math.PI, sin=Math.sin,cos=Math.cos, sq=Math.sqrt
const dec=(a,n=2)=>(Math.abs(a)<.5*10**(-n)?0:a).toLocaleString('vi-VN',{maximumFractionDigits:n})
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i))
const sline=(x1,y1,x2,y2,c=inkC,w=2,dash='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`
const slabel=(x,y,t,c=inkC,a='middle',size=15)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="${a}">${t}</text>`
const spoint=(x,y,c=tealC,r=5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="var(--paper)" stroke-width="1.5"/>`
const poly=(p,c=tealC,w=3,fill='none',dash='')=>`<polyline points="${p.map(a=>a.map(n=>n.toFixed(2)).join(',')).join(' ')}" stroke="${c}" fill="${fill}" stroke-width="${w}" stroke-dasharray="${dash}" stroke-linejoin="round" stroke-linecap="round"/>`
const graph=(body,legend=[],height=302)=>`<div class="draw"><svg viewBox="0 0 620 ${height}" aria-hidden="true">${body}</svg></div>${legend.length?`<div class="legend">${legend.map((t,i)=>`<span style="--key:${C[i]}">${t}</span>`).join('')}</div>`:''}`
function lines(xname,yname,xr,yr,sets,opt={}){
 const x=t=>73+(t-xr[0])*520/(xr[1]-xr[0]),y=v=>238-(v-yr[0])*197/(yr[1]-yr[0])
 let body=slabel(72,20,yname,inkC,'start')+slabel(332,293,xname)
 for(let i=0;i<=4;i++){
  let k=yr[0]+i/4*(yr[1]-yr[0]),tx=xr[0]+i/4*(xr[1]-xr[0])
  body+=sline(73,y(k),593,y(k),gridC,1)+slabel(64,y(k)+5,dec(k,3),inkC,'end',14)+slabel(x(tx),262,dec(tx,3),inkC,'middle',14)
 }
 if(yr[0]<0)body+=sline(73,y(0),593,y(0),gridC,2)
 if(opt.shade)body+=opt.shade(x,y)
 sets.forEach(([label,fn,dash,w],i)=>{
 const pts=typeof fn==='function'?seq(401,k=>{let t=xr[0]+(xr[1]-xr[0])*k/400;return [t,fn(t)]}):fn
 body+=poly(pts.map(([a,b])=>[x(a),y(b)]),C[i],w||2.8,'none',dash)
 })
 if(opt.marker!==undefined)body+=sline(x(opt.marker),41,x(opt.marker),238,inkC,1.3,'4 5')
 if(opt.dots)body+=opt.dots.map(([a,b,i])=>spoint(x(a),y(b),C[i||0],5)).join('')
 return graph(body,sets.map(q=>q[0]))
}
function oneLayer(f,G=76,d=0,A=.05){
 // Units are MPa, kg/m3 and m. Positive-frequency convention exp(i omega t).
 const mul=([a,b],[c,d])=>[a*c-b*d,b*c+a*d],mag=([x,y])=>Math.hypot(x,y)
 const root=sq(G*1e6/1900),b=2*d,mod=Math.hypot(1,b)
 const vs=[root*sq((mod+1)/2),root*sq((mod-1)/2)]
 const w=2*PI*f,k=vs.map((v,i)=>v*(i?-1:1)*w/(root*root*mod))
 const s=z=>[sin(k[0]*z)*Math.cosh(k[1]*z),cos(k[0]*z)*Math.sinh(k[1]*z)]
 const c=z=>[cos(k[0]*z)*Math.cosh(k[1]*z),-sin(k[0]*z)*Math.sinh(k[1]*z)]
 const a=mul(vs.map(v=>v*1900/2500000),s(40)), u=c(40),D=[u[0]-a[1],u[1]+a[0]],gain=1/mag(D)
 const gamma=mag(mul(k,s(20)))*gain*A*9.81/(w*w)
 return {gain,gamma,phase:Math.atan2(D[1],D[0])*180/PI,within:mag(u),profile:z=>[A*gain*mag(c(z)),mag(mul(k,s(z)))*gain*A*9.81/(w*w)]}
}
function iterate(A){
 let G=76,d=.02,out=[]
 for(let j=1;j<=50;j++){
  const {gain,gamma}=oneLayer(1.25,G,d,A)
  out.push([j,G,d*100,gamma*100,gain*A])
  const R=1/(1+.65*gamma/.001),gNext=76*R,dNext=.02+.15*(1-R)
  if(Math.max(Math.abs(gNext/G-1),Math.abs(dNext/d-1))<.0001)break
  G=gNext;d=dNext
 }
 return out
}
const agPulse=t=>t<4?.16*sin(2*PI*1.5*t)*sin(PI*t/4)**2+.085*sin(2*PI*4*t)*sin(PI*t/4)**2:0
function response(T,d){
 const dt=.005,w=2*PI/T,c=2*w*d,k=w*w
 let u=0,v=0,a=0,psa=0,abs=0
 for(let i=1;i<=1600;i++){
  let t=i*dt,p=-agPulse(t),u0=u+dt*v+dt*dt*a/4,v0=v+dt*a/2
  a=(p-c*v0-k*u0)/(1+c*dt/2+k*dt*dt/4)
  u=u0+a*dt*dt/4;v=v0+a*dt/2
  psa=Math.max(psa,Math.abs(k*u));abs=Math.max(abs,Math.abs(a-p))
 }
 return [psa,abs]
}

function drawLesson(id,v){
 let pic='',note=''
 const common=(a,b,x,y,sets,opts)=>{pic=lines(a,b,x,y,sets,opts)}
 const table=(heads,rows)=>`<div class="matrix"><table><thead><tr>${heads.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
 switch(id){
 case 1:{
 const x=125,end=501,h=47+v*9.4
 const site=`<path d="M462 46l19-14h31l21 14" stroke="${tealC}" stroke-width="2" fill="var(--shade)"/>`
 pic=graph(`<rect x="16" y="47" width="588" height="242" rx="5" fill="var(--tint)"/>`+
  sline(16,47,604,47)+sline(x,47,x,h,inkC,1.8,'5 5')+sline(x,47,end,47,tealC,4)+
  sline(x,h,end,47,ochreC,3)+site+sline(x-39,h+21,x+44,h-24,purpleC,5)+
  spoint(x,h,ochreC,7)+spoint(x,47)+spoint(end,47)+slabel(x,27,'Chấn tâm')+slabel(end,21,'Trạm tại TSF')+
  slabel(313,32,'40 km',tealC)+slabel(x-14,49+(h-47)/2,v+' km',inkC,'end')+
  slabel(x+20,h+17,'Chấn tiêu',inkC,'start')+slabel(448,211,'Khoảng cách chấn tiêu',ochreC)+
  slabel(448,244,dec(Math.hypot(v,40))+' km',ochreC,'middle',23),['Khoảng cách ngang','Đường truyền thẳng','Đoạn vỡ'])
 note=`R = √(40² + ${v}²) = ${dec(Math.hypot(40,v))} km. Với Vp = 5 km/s, thời gian truyền là ${dec(Math.hypot(40,v)/5)} s.`;break}
 case 2:{
 let c=200-v,t=50*sq(3),res=10+(150-v)/sq(3)-t
 const x=a=>90+a*1.14,y=b=>157-b*1.14
 pic=graph(sline(x(-10),157,x(362),157)+sline(90,22,90,287)+slabel(46,22,'τ (kPa)')+slabel(561,163,'σ′ (kPa)')+seq(4,j=>slabel(x(j*100),177,''+(j*100))).join('')+
 `<circle cx="${x(200)}" cy="157" r="114" fill="none" stroke="${purpleC}" stroke-width="2" stroke-dasharray="5 5"/><circle cx="${x(c)}" cy="157" r="114" fill="none" stroke="${tealC}" stroke-width="3"/>`+sline(x(0),y(10),x(197),y(10+197/sq(3)),ochreC,3)+sline(x(c),157,x(c-50),y(t),tealC,2)+spoint(x(c-50),y(t),tealC,6)+spoint(x(c),157)+slabel(457,68,'σ′ₙ = '+(150-v)+' kPa')+slabel(457,94,'τ = 86,60 kPa'),['Ứng suất hữu hiệu','Bao Coulomb','Vòng tổng ứng suất'])
 note=`Sức kháng trừ ứng suất huy động còn ${dec(res)} kPa. ${res<0?'Mặt xét đã vượt bao bền. Vòng sau ngưỡng chỉ minh họa phép dịch hình học.':'Mặt xét chưa vượt bao bền.'}`;break}
 case 3:{
 let a=v*PI/180
 const at=(phi,r=115)=>[205+r*sin(phi),146-r*cos(phi)]
 pic=graph(`<circle cx="205" cy="146" r="115" fill="var(--tint)" stroke="${tealC}" stroke-width="2"/>`+[a,a+PI].map(b=>poly([[205,146],...seq(66,i=>at(b+i/65*PI/2)),[205,146]],tealC,1,tealC)).join('')+sline(...at(a),...at(a+PI),inkC,2)+sline(...at(a+PI/2),...at(a-PI/2),inkC,2)+slabel(205,20,'Bắc')+slabel(350,151,'Đông')+slabel(435,98,'Mặt nút A',inkC,'start')+slabel(435,125,v+'° / '+(180+v)+'°',tealC,'start')+slabel(435,183,'Mặt nút B',inkC,'start')+slabel(435,210,(v+90)%180+'° / '+((v+90)%180+180)+'°',tealC,'start'))
 note='Hai mặt đứng vuông góc nhau có cùng mẫu cực tính khi hoán đổi pháp tuyến và phương trượt. Cần thêm dấu vết địa chất để chọn mặt thực.';break}
 case 4:{
 let a=v*PI/180,b=Math.asin(Math.min(1,2*sin(a))),p=300-116*Math.tan(a)
 pic=graph(`<rect x="10" y="10" width="600" height="130" fill="var(--tint)"/>`+sline(10,140,610,140)+sline(300,10,300,286,inkC,1,'4 4')+sline(p,24,300,140,tealC,4)+sline(300,140,600-p,24,purpleC,2.8)+slabel(26,88,'Vs₁ = 300 m/s',inkC,'start')+slabel(26,253,'Vs₂ = 600 m/s',inkC,'start')+(v<=30?sline(300,140,300+147*sin(b),140+147*cos(b),ochreC,4):slabel(448,203,'Vượt góc tới hạn',ochreC))+spoint(300,140),['Tới','Truyền','Phản xạ'])
 note=v<=30?'Góc truyền = '+dec(b*180/PI)+'°. Khi tới hạn, tia khúc xạ nằm trên biên.':'2 sin i = '+dec(2*sin(a),3)+' > 1. Không có nghiệm tia SH truyền sâu.';break}
 case 5:{
 let f=m=>1.5*(m-6)
 common('Độ lớn Mw','log₁₀(E / E₆)',[5,8],[-1.5,3],[['Quan hệ thực nghiệm',f]],{marker:v,dots:[[v,f(v)]]})
 note='Năng lượng ước tính bằng '+dec(10**f(v),3)+' lần năng lượng của sự kiện Mw 6.';break}
 case 6:{
 let a=t=>sin(2*PI*t*v)
 common('Thời gian (s)','Giá trị / trị số đỉnh',[0,1],[-1,1],[['Gia tốc',a],['Vận tốc',t=>-cos(2*PI*t*v)],['Chuyển vị',t=>-a(t)]])
 note='PGA = 0,20 g · PGV = '+dec(196.2/(2*PI*v))+' cm/s · PGD = '+dec(1962/(2*PI*v)**2)+' mm.';break}
 case 7:{
 common('Thời gian (s)','Gia tốc (g)',[0,1],[-.22,.22],[['Tín hiệu tổng hợp',t=>.15*sin(4*PI*t)+.06*sin(2*PI*v*t)]])
 pic+=lines('Tần số (Hz)','Biên độ một phía (g)',[0,12],[0,.2],[['Hai vạch phổ',[[0,0],[2,0],[2,.15],[2,0],[v,0],[v,.06],[v,0],[12,0]]]],{dots:[[2,.15],[v,.06]]})
 note='Thành phần 2 Hz có chu kỳ 0,5 s. Thành phần thứ hai có chu kỳ '+dec(1/v,3)+' s. Phổ vạch lý tưởng bỏ qua hiệu ứng cửa sổ.';break}
 case 8:{
 const t=p=>.14*p<.02?.14*p/.01:2+v+(.14*p-.02)/.04
 const F=x=>100*(Math.min(2,x)*.01+Math.min(3,Math.max(0,x-2-v))*.04)/.14
 const pts=[0,2,2+v,5+v,14].map(x=>[x,F(x)])
 common('Thời gian (s)','Arias chuẩn hóa (%)',[0,14],[0,100],[['F(t)',pts]],{dots:[[t(.05),5,1],[t(.95),95,1],[t(.75),75,2]]})
 note=`t₅ = 0,70 s · t₇₅ = ${dec(t(.75),3)} s · t₉₅ = ${dec(t(.95),3)} s. D5–75 = ${dec(t(.75)-.7,3)} s, D5–95 = ${dec(t(.95)-.7,3)} s. Thời lượng uniform ở ngưỡng 0,05 g luôn là 5 s.`;break}
 case 9:common('Hệ số s','Tỷ số so với ban đầu',[0,3],[0,9],[['Arias',z=>z*z],['CAV',z=>z]],{marker:v,dots:[[v,v*v],[v,v,1]]});note='IA nhân '+dec(v*v)+' và CAV nhân '+dec(v)+'. Hệ số π/(2g) triệt tiêu khi lập tỷ số.';break
 case 10:{
 const f=x=>x===0?0:1/sq(1+(v/x)**8)
 common('Tần số (Hz)','Biên độ tương đối',[0,3],[0,1],[['Một lượt',f],['Xuôi và ngược',x=>f(x)**2]],{dots:[[v,1/sq(2)],[v,.5,1]],marker:v});note='Thành phần 1 Hz còn '+dec(100*f(1)**2)+'% biên độ sau hai lượt. So với dải chu kỳ cần bảo tồn trước khi chọn tần số cắt.';break}
 case 11:{
 const f=m=>-1-v*(m-5)
 common('Ngưỡng độ lớn M','log₁₀ ν (lần/năm)',[4,7],[-4,1],[['Đường tần suất tích lũy',f]],{dots:[[5,-1],[6,f(6)],[7,f(7)]]});note='Từ M ≥ 5 đến M ≥ 6, suất giảm '+dec(10**v)+' lần. Khoảng lặp trung bình ở M ≥ 6 là '+dec(10**(-f(6)))+' năm.';break}
 case 12:{
 const f=t=>Math.exp(-t*t/2)/sq(2*PI)
 let p=seq(1000,j=>f(v+(j+.5)*(8-v)/1000)*(8-v)/1000).reduce((a,b)=>a+b,0)
 common('Epsilon ε','Mật độ chuẩn',[ -4,4],[0,.42],[['Phân bố chuẩn hóa',f]],{marker:v,dots:[[v,f(v)]],shade:(x,y)=>poly([[x(v),238],...seq(121,i=>{let t=v+(4-v)*i/120;return [x(t),y(f(t))]}),[593,238]],'none',0,'var(--shade)')})
 note='PGA tại ε đã chọn = '+dec(.2*Math.exp(.5*v),3)+' g. Diện tích đuôi phải ≈ '+dec(100*p)+'% cho sự kiện và nền đang xét.';break}
 case 13:{
 const a=[.28,.65,.22],b=[.19,.42,.36],p=arr=>arr.map((o,i)=>[[0,.2,1][i],o*Math.exp(.5*v)]),env=p(a.map((t,i)=>Math.max(t,b[i])))
 common('Chu kỳ (s)','Gia tốc phổ (g)',[0,1],[0,1.8],[['Nguồn A',p(a)],['Nguồn B',p(b)],['Bao tại ba điểm',env,'7 5']],{dots:env.map(z=>[...z,2])})
 note='Đường bao tại 0 / 0,2 / 1 s là '+env.map(z=>dec(z[1],3)).join(' / ')+' g. Chỉ ba điểm đã tính có ý nghĩa định lượng.';break}
 case 14:{
 const f=x=>Math.log10(.0021*(.25/x)**3),a=.25*Math.cbrt(.0021*v)
 common('PGA (g)','log₁₀ λ (lần/năm)',[.1,.6],[-4,-1],[['Đường hiểm họa',f]],{dots:[[a,f(a)]],shade:(x,y)=>poly([[73,y(f(a))],[x(a),y(f(a))],[x(a),238]],ochreC,2,'none','5 4')})
 note=`λ = ${dec(1/v,6)}/năm. PGA tương ứng xấp xỉ ${dec(a,4)} g. Đường này chỉ dùng để luyện cách đọc.`;break}
 case 15:{
 let periods=[475,2475,10000],f=(t,r)=>-100*Math.expm1(-t/r)
 common('Thời gian (năm)','Xác suất vượt (%)',[0,100],[0,20],periods.map(r=>[dec(r)+' năm',t=>f(t,r)]),{marker:v,dots:periods.map((r,i)=>[v,f(v,r),i])})
 note=`Trong ${v} năm, xác suất vượt tương ứng là ${periods.map(r=>dec(f(v,r),3)+'%').join(' · ')}. Đây là xác suất vượt tải, không phải xác suất phá hoại.`;break}


 case 16:{
 const g=50*sin(v*PI/180),u=75*cos(v*PI/180),x=g+u
 const coil=seq(13,i=>[245+g+(u/13)*i+(i%2?12:-12),210-i*8])
 pic=graph(sline(310,8,310,293,purpleC,1.5,'5 4')+sline(150+g,223,470+g,223,inkC,8)+poly([[245+g,223],...coil,[245+x,102]],tealC,3)+sline(380+g,223,380+g,167)+sline(380+x,102,380+x,144)+sline(361+x,144,399+x,144,ochreC,4)+poly([[361+x,129],[361+g,173],[399+g,173],[399+x,129]],inkC,2)+`<rect x="${200+x}" y="46" width="220" height="56" rx="8" fill="${tealC}"/>`+slabel(310+x,80,'m · Khối lượng','var(--paper)')+slabel(310+x,30,'x = '+dec(x/5)+' mm')+slabel(310+g,250,'Nền  ·  ug = '+dec(g/5)+' mm')+slabel(90,147,'Lò xo k',tealC)+slabel(535,147,'Bộ cản c',ochreC))
 note=`u = x − ug = ${dec(x/5)} − (${dec(g/5)}) ≈ ${dec(u/5)} mm. Lò xo biến dạng theo u.`;break}
 case 17:{
 let z=v/100,w=2*PI,d=sq(Math.abs(1-z*z)),f=t=>z===1?10*(1+w*t)*Math.exp(-w*t):z<1?10*Math.exp(-z*w*t)*(cos(d*w*t)+z/d*sin(d*w*t)):5*((1+z/d)*Math.exp((-z+d)*w*t)+(1-z/d)*Math.exp((-z-d)*w*t))
 common('Thời gian (s)','Chuyển vị (mm)',[0,4],[-10,10],[['u(t)',f],...(z<1?[['Bao biên dương',seq(201,i=>{const b=-Math.log(d)/(z*w||1),t=b+(4-b)*i/200;return [t,10/d*Math.exp(-z*w*t)]}),'5 5']]:[])])
 note=`${v===0?'Không cản':v<100?'Dưới tới hạn':v===100?'Cản tới hạn':'Quá tới hạn'}. Tại t = 1 s, u = ${dec(f(1),3)} mm.`;break}
 case 18:{
 const w=2*PI,d=.05,r=sq(1-d*d),a=t=>10*(-cos(w*t)+Math.exp(-d*w*t)*(cos(w*r*t)+d/r*sin(w*r*t)))
 const end=a(v),vel=-10*w/r*Math.exp(-d*w*v)*sin(w*r*v),free=t=>Math.exp(-d*w*t)*(end*cos(w*r*t)+(vel+d*w*end)/(w*r)*sin(w*r*t))
 const pts=seq(1321,i=>[i/60,i/60<v?a(i/60):free(i/60-v)])
 common('Thời gian (s)','u / (P₀/k)',[0,22],[-11,11],[['Nghiệm từ trạng thái nghỉ',pts],['Giới hạn ổn định',[[0,10],[v,10]],'5 4']],{marker:v});note='Tải dừng ở '+v+' s. Đỉnh tuyệt đối xấp xỉ '+dec(Math.max(...pts.map(a=>Math.abs(a[1]))))+' lần chuyển vị tĩnh. Hệ số xác lập ở cộng hưởng bằng 10.';break}
 case 19:{
 const alias=v>10?20-v:v
 common('Thời gian (s)','Biên độ chuẩn hóa',[0,.5],[-1,1],[['Sóng đầu vào',t=>cos(2*PI*v*t)],['Sóng qua mẫu',t=>cos(2*PI*alias*t),'6 4']],{dots:seq(11,i=>[i/20,cos(2*PI*i*v/20),3])})
 note='Các chấm là mẫu thu được. Tần số biểu kiến bằng '+dec(alias)+' Hz. '+(v>10?'Tần số thật vượt dải có thể khôi phục.':'Tín hiệu đang nằm trong hoặc ở biên dải Nyquist.');break}
 case 20:{
 let data=seq(99,i=>[.04+i*.02,...response(.04+i*.02,v/100)]),p=Math.max(...seq(801,i=>Math.abs(agPulse(i*.005)))),peak=data.reduce((a,b)=>a[1]>b[1]?a:b)
 pic=lines('Thời gian (s)','Gia tốc nền (g)',[0,4],[-.25,.25],[['Xung giả lập',agPulse]])+lines('Chu kỳ T (s)','Đỉnh đáp ứng (g)',[0,2],[0,Math.ceil(peak[1]*11)/10],[['PSA',data.map(([x,y])=>[x,y])],['Sa tuyệt đối',data.map(([x,_,y])=>[x,y]),'5 5'],['PGA',()=>p,'4 4']],{dots:[[peak[0],peak[1]],[data[31][0],data[31][1],1]],marker:.66})
 note='PGA = '+dec(p,3)+' g. Đường dọc đánh dấu T = 0,66 s. Đỉnh PSA trên lưới 99 chu kỳ bằng '+dec(peak[1],3)+' g tại T = '+dec(peak[0])+' s. Cản thay đổi đáp ứng của hệ, còn gia tốc nền giữ nguyên.';break}
 case 21:{
 const avg=30/(10/v+20/300)
 pic=graph(`<rect x="90" y="43" width="480" height="70" fill="var(--tint)"/><rect x="90" y="113" width="480" height="140" fill="var(--soft)"/>`+slabel(45,26,'z (m)')+slabel(541,24,'Vs (m/s)')+seq(4,i=>slabel(55,48+70*i,i*10)).join('')+seq(5,i=>slabel(90+120*i,275,i*100)).join('')+sline(90,113,570,113,gridC)+poly([[90+1.2*v,43],[90+1.2*v,113],[450,113],[450,253]],tealC,4)+sline(90+avg*1.2,43,90+avg*1.2,253,ochreC,3,'6 5')+slabel(115,83,'Lớp 1',inkC,'start')+slabel(115,184,'Lớp 2',inkC,'start'),['Vs theo lớp','Vs30'])
 note='Thời gian qua 30 m = '+dec(30/avg,4)+' s. Vs30 = '+dec(avg)+' m/s. Trung bình cộng theo chiều dày = '+dec((10*v+6000)/30)+' m/s.';break}
 case 22:{
 const f=t=>800*t/(1+10*t),m=800/(1+10*v)**2,l=t=>f(v)+m*(t-v)
 common('γ (%)','τ (kPa)',[0,.4],[0,80],[['Xương sống',f],['Cát tuyến',[[0,0],[v,f(v)]]],['Tiếp tuyến',[[Math.max(0,v-.12),l(Math.max(0,v-.12))],[Math.min(.4,v+.12),l(Math.min(.4,v+.12))]],'6 4']],{dots:[[v,f(v)]]})
 note=`τ = ${dec(f(v))} kPa · Gsec = ${dec(f(v)/v/10)} MPa · Gtan = ${dec(m/10)} MPa.`;break}
 case 23:{
 const pts=seq(241,i=>[.1*sin(i*PI/120),50*(sin(i*PI/120)+2*v/100*cos(i*PI/120))])
 common('Biến dạng γ (%)','Ứng suất τ (kPa)',[-.12,.12],[-60,60],[['Vòng trễ',pts],['Cát tuyến',[[-.1,-50],[.1,50]],'4 4']],{shade:(x,y)=>poly(pts.map(([a,b])=>[x(a),y(b)]),'none',0,'var(--shade)')+poly([[x(0),y(0)],[x(.1),y(0)],[x(.1),y(50)],[x(0),y(0)]],ochreC,1.2,'none','4 4')})
 note=`Tam giác nét đứt cho Ws = 25 J/m³. Diện tích vòng = 4π × ${dec(v/100,3)} × 25 = ${dec(PI*v)} J/m³.`;break}
 case 24:{
 const f=x=>.8-.06*Math.log(x/100)
 common('p′ (kPa)','Hệ số rỗng e',[25,425],[.5,1.1],[['Đường CSL',f],['Khoảng ψ',[[200,f(200)],[200,v]]]],{dots:[[200,v,1],[200,f(200)]]})
 note=`e_cs ≈ ${dec(f(200),4)}. ψ ≈ ${dec(v-f(200),4)}. ${v>f(200)?'Điểm ở trên CSL, gợi ý xu hướng co.':'Điểm ở dưới CSL, gợi ý xu hướng giãn.'} Xác nhận bằng đường ứng suất và biến dạng đo được.`;break}
 case 25:{
 const a=[[5,.28],[10,.23],[20,.18],[40,.15]],f=n=>{let i=n<=10?0:n<=20?1:2;let [l,h]=[a[i],a[i+1]];return l[1]*(h[1]/l[1])**(Math.log(n/l[0])/Math.log(h[0]/l[0]))}
 common('Số chu kỳ N','CRR',[4,44],[.1,.3],[['Nội suy log–log',seq(201,i=>[5+i*35/200,f(5+i*35/200)])]],{dots:[...a,[v,f(v),1]],marker:v})
 note='Tại '+v+' chu kỳ, CRR ≈ '+dec(f(v),4)+'. Với σ′v0 = 200 kPa, biên độ cắt tương ứng là '+dec(200*f(v))+' kPa.';break}
 case 26:{
 const f=t=>oneLayer(t).gain,g=t=>oneLayer(t,76,.05).gain
 common('Tần số (Hz)','Biên độ mặt / đá lộ',[0,5],[0,7],[['Không cản',f],['Cản 5%',g]],{marker:v,dots:[[v,f(v)],[v,g(v),1]]})
 note='Hệ số khuếch đại tại '+dec(v)+' Hz bằng '+dec(f(v),3)+' khi không cản và '+dec(g(v),3)+' khi cản 5%. Hai đỉnh lý tưởng ở 1,25 Hz và 3,75 Hz.';break}
 case 27:{
 const a=iterate(v),last=a.at(-1),b=a.map(([i,g,d,y,p])=>[i,p])
 pic=lines('Vòng giải','Biên độ tại mặt (g)',[1,1+4*Math.ceil((a.length-1)/4)],[0,.6],[['Biên độ bề mặt',b],['Đá lộ',()=>v,'5 5']],{dots:b})+table(['Vòng','G (MPa)','ξ (%)','γmax (%)','A mặt (g)'],a.map(r=>r.map((k,i)=>dec(k,[0,3,3,5,5][i]))))
 const {profile}=oneLayer(1.25,last[1],last[2]/100,v)
 pic+=`<p class="minihead">Phân bố theo độ sâu ở lần giải cuối</p>`+table(['z (m)','A (g)','γ (%)','τ (kPa)'],[0,10,20,30,40].map(z=>{let [a,y]=profile(z);return [z,dec(a,4),dec(y*100,5),dec(last[1]*1e3*Math.hypot(1,last[2]/50)*y,2)]}))
 note=`${last[0]<50?'Đã đạt điều kiện dừng':'Kiểm tra lại hội tụ sau 50 vòng'}. G = ${dec(last[1])} MPa, cản = ${dec(last[2],3)}%, biên độ mặt = ${dec(last[4],4)} g. Tại mặt tự do, τ = 0 dù gia tốc có thể rất lớn.`;break}
 case 28:{
 let f=r=>76*sq(1-r),s=r=>.4*f(r)
 common('Tỷ số áp lực nước dư ru','Mô đun (MPa)',[0,1],[0,80],[['Gmax hiện tại',f],['Gsec = 0,4 Gmax',s]],{dots:[[v,f(v)],[v,s(v),1]],marker:v})
 note=`σ′v = ${dec(200*(1-v))} kPa · Gsec = ${dec(s(v))} MPa · Vs = ${dec(sq(1e6*s(v)/1900))} m/s · T ≈ ${dec(160/sq(1e6*s(v)/1900),3)} s.`;break}
 case 29:{
 let o=f=>.30/oneLayer(f).gain,i=f=>o(f)/2,w=f=>.30*oneLayer(f).within
 common('Tần số (Hz)','Biên độ (g)',[0,2.5],[0,.32],[['Đá lộ',o],['Sóng tới',i],['Within',w,'6 5']],{marker:v,dots:[[v,o(v)],[v,i(v),1],[v,w(v),2]]})
 note=`Đá lộ = ${dec(o(v),5)} g · Sóng tới = ${dec(i(v),5)} g · Within = ${dec(w(v),5)} g. Pha đá lộ so với mặt đất là +${dec(oneLayer(v).phase)}°. Đây là biên độ của một thành phần điều hòa.`;break}
 case 30:{
 const p=v*PI/180,f=t=>.6*sin(2*PI*t),g=t=>.35*sin(2*PI*t+p/2),h=t=>.1*sin(2*PI*t+p),m=t=>.2*f(t)+.3*g(t)+.5*h(t)
 common('Thời gian (s)','Gia tốc (g)',[0,1],[-.6,.6],[['Vùng 1',f,'',1.8],['Vùng 2',g,'',1.8],['Vùng 3',h,'',1.8],['Trung bình',m,'',4]])
 note='Đỉnh của gia tốc trung bình = '+dec(Math.hypot(m(0),m(.25)),4)+' g. Trung bình các đỉnh riêng luôn bằng 0,275 g. Hai giá trị trùng khi cùng pha.';break}
 }
 const extra=moreDrawing(id,v)
 return (id===8?extra+pic:pic+extra)+`<p class="finding">${note}</p>`+stepsForPlot(id,v)
}
function plate(id){
 const [title,label,unit,min,max,step,start,desc]=diagrams[id-1]
 return `<section id="figure" class="figure box" data-figure="${id}"><div class="between"><div class="kicker">${icon('chart',19)} Hình tương tác</div><button data-original="${id}" class="link">Đặt lại</button></div><h3>${title}</h3><p>${desc}</p>
 <label><span>${label}</span><strong>${dec(start,3)} ${unit}</strong><input type="range" aria-label="${label}" min="${min}" max="${max}" step="${step}" value="${start}"></label>
 <label class="plotZoom"><input type="checkbox"> Phóng to hình</label><div class="livefig">${drawLesson(id,start)}</div></section>`
}
function updateDiagram(el,reset=false){
 const id=+el.dataset.figure,range=el.querySelector('input'),d=diagrams[id-1]
 if(reset)range.value=d[6]
 el.querySelector('strong').textContent=dec(+range.value,3)+' '+d[2]
 el.querySelector('.livefig').innerHTML=drawLesson(id,+range.value)
}

