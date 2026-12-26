'use strict'
const teacherText=s=>fmt(s).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
const followLesson=(s,id)=>teacherText(s).replace(/Bài (\d{2})\b/g,(label,n)=>{
 const next=Number(n)
 return next===id||!lessons[next-1]?label:`<a class="classLink" href="#bai/${next}" title="${escapeText(lessons[next-1].vi)}">${label}</a>`
})
function springPlot(percent){
 const x=percent/100,p=75+192*x,q=166-123*x,area=dec(x*x*100,2)
 const coil=seq(25,i=>[35+(78+132*x)*i/24,96+(i===0||i===24?0:i%2?12:-12)])
 const end=113+132*x
 const panel=(label,drawing)=>`<svg viewBox="0 0 300 205" role="img" aria-label="${label}">${drawing}</svg>`
 const elem=panel('Kéo lò xo trong khi sách đứng yên',
   slabel(150,22,'Độ giãn của lò xo',inkC,'middle',15)+
   `<rect x="14" y="60" width="19" height="74" rx="3" fill="${tealC}"/><path d="M17 64v65" stroke="var(--paper)" stroke-width="2.5"/>`+
   sline(6,135,292,135,inkC,2)+poly(coil,tealC,2.6)+sline(end,96,end+32,96,ochreC,3)+poly([[end+24,90],[end+32,96],[end+24,102]],ochreC,2.8)+slabel(end+17,79,'F',ochreC)+
   sline(113,48,113,177,inkC,1,'5 5')+sline(end,119,end,177,ochreC,1.3,'5 5')+sline(113,161,end,161,ochreC,2.6)+spoint(113,161,ochreC,3.5)+spoint(end,161,ochreC,3.5)+slabel((113+end)/2,189,'x',ochreC))
 const plot=panel('Đồ thị lực theo độ giãn. Phần tô màu cho công của lực kéo.',
   slabel(150,22,'Công của lực kéo',inkC,'middle',15)+sline(75,36,75,166,inkC,1.7)+sline(75,166,282,166,inkC,1.7)+
   slabel(65,49,'F₀',inkC,'end')+slabel(267,187,'x₀')+slabel(61,181,'0')+sline(75,166,267,43,tealC,2,'5 4')+poly([[75,166],[p,q],[p,166],[75,166]],tealC,2.7,'var(--shade)')+sline(75,q,p,q,ochreC,1.6,'4 4')+spoint(p,q,ochreC,5.5)+slabel(151,201,'Độ giãn'))
 return `<div class="springArt">${elem}${plot}</div><p aria-live="polite">Khi độ giãn bằng <b>${percent}%</b> mốc x₀, lực kéo bằng <b>${percent}%</b> lực F₀. Năng lượng tích trong lò xo bằng <b>${area}%</b> so với khi kéo đến x₀.</p>`
}
function springLab(){
 return `<section class="spring box"><h3>Kéo lò xo và quan sát diện tích tam giác</h3><p>Thử đổi độ giãn từ một nửa lên cả đoạn x₀. Anh đoán năng lượng tăng gấp mấy lần?</p><div id="springGraph">${springPlot(50)}</div><label><span>Độ giãn so với x₀</span><output id="extension">50%</output><input type="range" id="pull" aria-label="Độ giãn so với mốc ban đầu" min="0" max="100" step="5" value="50"></label></section>`
}
function lectureIndex(id){
 const titles=teaching[id-1].filter(t=>t.startsWith('## ')).map(t=>t.slice(3))
 const toc=titles.map((s,i)=>['muc'+(i+1),s]).concat([['figure','Hình tương tác'],['use','Open Pit và TSF'],['test','Kiểm tra nhanh']])
 return `<button class="link lessonMenu" data-outline aria-expanded="false" aria-controls="outline">${icon('list',18)} Mục lục bài</button></div><nav id="outline" hidden aria-label="Mục lục bài giảng">${toc.map(([tag,t],i)=>`<a href="#bai/${id}/${tag}"><span>${i<titles.length?pad(i+1):icon('book',15)}</span> ${escapeText(t)}</a>`).join('')}</nav>`
}
function classroom(id){
 const lines=teaching[id-1]
 let section=0,out='',title=''
 for(let i=0;i<lines.length;i++){
  const row=lines[i],p=teacherText(row.slice(1))
  if(row==='@'||row==='~'){
   out+=row==='@'?plate(id):fieldLesson(id)
  }else if(row==='/'&&id===1)out+=`<div class="inClass">${springLab()}</div>`
  else if(row.startsWith('## ')){
   title=row.slice(3)
   out+=`<h2 class="inClass topic" id="muc${++section}"><span aria-hidden="true">${pad(section)}</span> ${teacherText(title)}</h2>`
  }else if(row[0]==='?')out+=`<h3 class="inClass ask">${p}</h3>`
  else if(row[0]==='!')out+=`<p class="inClass moment">${p}</p>`
  else if(row[0]==='='){
   const m=inlineMath[row.slice(1)]
   out+=`<div class="inClass math midEq" tabindex="0"><div class="eq">${m||p}</div></div>`
  }else if(row[0]==='>'){
   const [question,answer]=p.split('|')
   out+=`<details class="inClass recall"><summary><small>Thử trả lời</small><span>${question}</span><b class="reveal">Xem lời giải ${icon('down',17)}</b></summary><p>${answer}</p></details>`
  }else if(row[0]==='|'){
   const tr=(s,tag)=>'<tr>'+s.slice(1).split('|').map(c=>`<${tag}>${teacherText(c)}</${tag}>`).join('')+'</tr>'
   out+=`<div class="inClass matrix walkTable box" tabindex="0"><table aria-label="${escapeText(title)}"><thead>${tr(row,'th')}</thead><tbody>`
   while(lines[i+1]?.startsWith('|'))out+=tr(lines[++i],'td')
   out+='</tbody></table></div>'
  }else out+=`<p class="inClass talk${i===0?' beginning':''}">${followLesson(row,id)}</p>`
 }
 return out
}
function readingTools(id){
 return `<div class="reading" id="reading"><div role="group" aria-label="Chế độ đọc"><button data-reading="story" aria-pressed="true">Bài giảng</button><button data-reading="full" aria-pressed="false">Tra cứu</button><button data-reading="brief" aria-pressed="false">Ôn nhanh</button></div>${lectureIndex(id)}`
}
function furtherReading(id){
 const links=[['form','Cách lập công thức'],['deep',notes[id-1].title],['worked','Bài tính mẫu'],['questions','Hỏi đáp'],['practice','Bài tập có lời giải']]
 return `<div class="inClass extra"><h2>Đọc sâu và luyện tập</h2><div class="jumps">${links.map(([k,s])=>`<a href="#bai/${id}/${k}">${icon('book',17)} ${escapeText(s)}</a>`).join('')}</div></div>`
}
function teacherIndex(){
 return teaching.flatMap((lines,i)=>{
  let j=0,groups=[]
  for(let s of lines){
   if(s.startsWith('## '))groups.push(['bai/'+(i+1)+'/muc'+(++j),'Bài giảng · Bài '+pad(i+1),s.slice(3),lessons[i].vi,'','book'])
   else if(groups.length&&!['=','~','@'].includes(s[0]))groups.at(-1)[4]+=' '+s
  }
  return groups
 })
}

