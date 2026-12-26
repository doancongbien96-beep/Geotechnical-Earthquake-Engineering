'use strict'
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s))
const root=$('#main'),pad=n=>String(n).padStart(2,'0'),mid=n=>Math.ceil(n/5)
const escapeText=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const fmt=t=>escapeText(t).replace(/\^\{([^}]+)\}/g,'<sup>$1</sup>').replace(/_\{([^}]+)\}/g,'<sub>$1</sub>').replace(/_([a-zA-Z0-9À-ỹγ]+(?:,[a-zA-ZÀ-ỹ]+)?)/g,'<sub>$1</sub>')
const fold=t=>String(t).normalize("NFKD").toLowerCase().replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
const norm=t=>fold(t).replaceAll(' ','')
const form=lessons.flatMap(l=>l.math.map(([title,eq,note],i)=>({title,eq,note,id:l.id,i,key:'f'+l.id+'-'+i})))
form.push(...extraFormulas())
form.sort((a,b)=>a.id-b.id)
let state={saved:[],done:[],view:'grid',last:0,answers:{}},persistent=true
try{Object.assign(state,JSON.parse(localStorage.getItem('geoseis1')||'{}'))}catch{persistent=false}
function storeState(){try{localStorage.setItem('geoseis1',JSON.stringify(state))}catch{persistent=false}}
let toastTimer
function say(t){$('#toast').textContent=persistent?t:'Trình duyệt đang chặn lưu dữ liệu. Thay đổi chỉ có hiệu lực trong phiên này.';$('#toast').classList.add('on');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('on'),2600)}
const navItems=[['home','grid','Tổng quan'],['formulas','sum','Công thức'],['lab','calc','Tính nhanh'],['quiz','quiz','Tự kiểm tra'],['saved','save','Đã lưu']]
function nav(page){
 $('#nav').innerHTML=navItems.map(([link,ic,title])=>`<a href="#${link}" ${link===page?'aria-current="page"':''}>${icon(ic,18)}<span>${title}</span></a>`).join('')
}
function theme(){
 const dark=document.documentElement.dataset.theme==='night'
 $('#theme').innerHTML=icon(dark?'sun':'moon',21)
 $('#theme').title=dark?'Chế độ sáng':'Chế độ tối'
 $('#theme').setAttribute('aria-label',$('#theme').title)
}
$('#theme').onclick=()=>{const d=document.documentElement;d.dataset.theme=d.dataset.theme==='night'?'light':'night';try{localStorage.setItem('geo-theme',d.dataset.theme)}catch{};theme()}
theme()
const has=k=>state.saved.includes(k)
const savedBtn=(k,cls='')=>`<button class="ico pin ${cls}" type="button" data-save="${k}" aria-pressed="${has(k)}" aria-label="${has(k)?'Bỏ lưu':'Lưu'} ${k[0]==='m'?'học phần '+k.slice(1):k[0]==='b'?'bài '+k.slice(1):'công thức'}" title="${has(k)?'Bỏ lưu':'Lưu lại'}">${icon('save',19)}</button>`
const count=m=>m.list.filter(l=>state.done.includes(l.id)).length
const done=id=>state.done.includes(id)
const range=m=>'Bài '+pad(m.list[0].id)+' – '+pad(m.list[4].id)
const tag=m=>`<span class="moduleTag">Module ${pad(m.id)}</span>`
function card(m){
 return `<article class="mod box"><a href="#module/${m.id}"><div class="cover"><img src="img/${m.id}.webp" alt="" width="876" height="286">${tag(m)}</div>
 <div class="bodyMod"><h3>${m.title}</h3><p lang="en">${m.en}</p>
 <div class="modStats"><span>${icon('book',17)} ${range(m)}</span><span>${count(m)===5?icon('check',16):''}${count(m)}/5 đã ôn</span></div></div></a>${savedBtn('m'+m.id,'float')}</article>`
}
function row(l){
 return `<div class="row"><a href="#bai/${l.id}"><span class="number ${done(l.id)?'done':''}">${done(l.id)?icon('check',18):pad(l.id)}</span><div><h3>${done(l.id)?'Bài '+pad(l.id)+' · ':''}${l.vi}</h3><p lang="en">${l.en}</p></div></a>${savedBtn('b'+l.id)}</div>`
}
const views=()=>`<div class="view" aria-label="Kiểu hiển thị"><button class="ico" aria-pressed="${state.view==='grid'}" title="Dạng lưới" aria-label="Dạng lưới" data-view="grid">${icon('grid',18)}</button><button class="ico" aria-pressed="${state.view==='list'}" title="Mục lục 30 bài" aria-label="Mục lục 30 bài" data-view="list">${icon('list',20)}</button></div>`
const progress=(n,t)=>`<div class="progress"><span><b>${n}/${t}</b> bài đã ôn</span><div class="track"><i style="width:${n/t*100}%"></i></div></div>`
function shelves(){return `<div class="between shelves"><h2>${state.view==='grid'?'Các học phần':'Mục lục bài học'}</h2><div class="actions">${progress(state.done.length,30)}${views()}</div></div>
 ${state.view==='grid'?`<div class="cards">${modules.map(card).join('')}</div>`:modules.map(m=>`<section class="box rows"><div class="between group"><a href="#module/${m.id}">${tag(m)}<h3>${m.title}</h3></a>${savedBtn('m'+m.id)}</div>${m.list.map(row).join('')}</section>`).join('')}`}
function home(){
 let id=state.last||1
 if(done(id))id=lessons.find(l=>l.id>id&&!done(l.id))?.id||lessons.find(l=>!done(l.id))?.id||id
 return `<section class="hero"><div class="eyebrow">${icon('wave',28)} Geotechnical Earthquake Engineering</div><h1>Địa kỹ thuật động đất</h1>
 <div class="stats"><span>${icon('layers')}6 học phần</span><i></i><span>${icon('book')}30 bài học</span><i></i><span>${icon('sum')}${form.length} công thức</span></div>
 <div class="heroBtns"><a class="btn bright" href="#bai/${id}">${icon('book',19)}${state.last?'Ôn tiếp bài '+pad(id):'Học từ Bài 01'}</a><button data-toc class="btn glass">${icon('list',19)}Mục lục</button><a href="#hinh" class="btn glass">${icon("chart",19)}Thư viện hình</a><a href="#video" class="btn glass">${icon('watch',19)}Video CEEN 545</a></div></section>
 <div class="firstLinks"><a href="#bai/1">${icon('book',18)} Học từ Bài 01</a><a href="#anh">${icon('camera',18)} 15 ảnh tư liệu</a><a href="#formulas">${icon('sum',18)} Cách lập công thức</a></div>
 <section id="shelves">${shelves()}</section><p class="local">Dấu trang và tiến độ ôn tập được lưu trong trình duyệt này.</p>`
}
const crumbs=items=>`<div class="crumbs"><a href="#home">Tổng quan</a>${items.map(([name,url])=>`<span>/</span>${url?`<a href="#${url}">${name}</a>`:name}`).join('')}</div>`
const head=(title,desc)=>`${crumbs([[title]])}<div class="pageTitle"><h1>${title}</h1><p>${desc}</p></div>`
const sourceLinks=i=>references[i-1].map(([title,url])=>`<a target="_blank" rel="noopener" href="${url}">${icon('file',17)}${title}</a>`).join('')
function moduleHTML(m){
 return `${crumbs([['Module '+pad(m.id)]])}<div class="modIntro box"><div>${tag(m)}<h1>${m.title}</h1><p>${m.desc}</p><div class="actions"><a class="btn primary" href="#bai/${m.list.find(l=>!done(l.id))?.id||m.list[0].id}">${icon('book',18)}Ôn bài</a><a class="btn outline" href="#quiz/${m.id}">${icon('quiz',19)}Tự kiểm tra</a>${savedBtn('m'+m.id)}</div></div><img src="img/${m.id}.webp" alt=""></div>
 <div class="between shelves"><h2>${range(m)}</h2>${progress(count(m),5)}</div>
 <section class="box rows">${m.list.map(row).join('')}</section>
 <div class="pills"><a href="#formulas/${m.id}">${icon('sum',18)}Công thức học phần</a><a href="#hinh/${m.id}">${icon("chart",18)}Hình tương tác</a><a href="#sources/${m.id}">${icon('file',18)}Tài liệu tham khảo</a><a href="#video/${m.id}">${icon('watch',18)}Video CEEN 545</a></div>${moduleMedia(m)}`
}
function mathCard(f,ref=false){
 return `<section class="mathCard ${ref?'box':''}" id="${f.key}"><div class="between"><div>${ref?`<a class="backlink" href="#bai/${f.id}/${f.key}">Bài ${pad(f.id)} · ${lessons[f.id-1].vi}</a>`:''}<h3>${f.title}</h3></div>${savedBtn(f.key)}</div>
 <div class="math" tabindex="0"><div class="eq">${mathLayout[f.key]||fmt(f.eq)}</div></div><p>${fmt(f.note)}</p>${derive(f,ref)}</section>`
}
function check(l){
 const [q,...opt]=l.q,answer=state.answers[l.id],answered=Number.isInteger(answer),right=+opt[3]
 return `<div class="qbox box" data-q="${l.id}"><div class="kicker">${icon("quiz")}Bài ${pad(l.id)} · Tự kiểm tra</div><h3>${fmt(q)}</h3>
 <div class="opts">${opt.slice(0,3).map((o,j)=>`<button class="${answered?(j===right?'good':j===answer?'bad':''):''}" data-pick="${j}" ${answered?'disabled':''}><strong>${String.fromCharCode(65+j)}</strong>${fmt(o)}${answered&&j===right?icon('check'):''}</button>`).join('')}</div>
 ${answered?`<div class="feedback"><b>${answer===right?'Chính xác.':'Đáp án đúng là '+String.fromCharCode(65+right)+'.'}</b> ${fmt(opt[4])}</div><button class="link" data-retry="${l.id}">Làm lại câu này</button>`:''}</div>`
}
function lesson(l){
 const m=modules[mid(l.id)-1],lab=labs.find(c=>c.id===l.id)
 state.last=l.id;storeState()
 const jump=[['start','Nhập môn'],...(photosFor(l.id).length?[['photo','Ảnh tư liệu']]:[]),['figure','Hình tương tác'],['theory','Bản chất vật lý'],['form','Cách lập công thức'],['deep','Giải thích chi tiết'],['worked','Bài tính mẫu'],...(lab?[['quick','Tính nhanh']]:[]),['ceen','Video CEEN 545'],['use','Ứng dụng'],['questions','Hỏi đáp'],['practice','Bài tập có lời giải'],['test','Tự kiểm tra']]
 const step=(id,txt)=>id>0&&id<=30?`<a href="#bai/${id}" class="btn outline">${txt} · ${pad(id)}</a>`:''
 return `${crumbs([['Module '+pad(m.id),'module/'+m.id],['Bài '+pad(l.id)]])}<div class="reader">
 <aside><div class="sticky box"><a href="#module/${m.id}" class="sideIntro"><img src="img/${m.id}.webp" alt=""><small>MODULE ${pad(m.id)}</small><b>${m.title}</b></a>
 ${m.list.map(x=>`<a href="#bai/${x.id}" class="sideLesson ${x.id===l.id?'current':''}"><span>${done(x.id)?icon('check',16):pad(x.id)}</span>${x.vi}</a>`).join('')}
 <a class="sideAll" href="#all">${icon('list',17)}Mục lục 30 bài</a><a class="sideAll" href="#hinh">${icon("chart",17)}Thư viện hình</a></div></aside>
 <article class="article guided"><div class="between"><span class="kicker">Bài ${pad(l.id)} / 30</span><div class="actions">${savedBtn('b'+l.id)}<button class="ico" aria-label="In bài học" title="In bài học" data-print>${icon('print')}</button></div></div>
 <h1>${l.vi}</h1><p class="eng" lang="en">${l.en}</p>
 ${readingTools(l.id)}
 <div class="forLookup">
 <div class="lead">${l.intro}</div>
 <div class="pills jumps">${jump.map(([key,title])=>`<a class="${['deep','questions','practice','start','ceen','photo'].includes(key)?'extended':''}" href="#bai/${l.id}/${key}">${key==='form'?'<span class="wideText">Cách lập công thức</span><span class="briefText">Công thức</span>':title}</a>`).join('')}</div>
 ${lessonIntro(l.id)}
 </div>
 ${classroom(l.id)}
 <div class="forLookup">
 <h2 id="theory">Bản chất vật lý</h2>${l.concepts.map(([name,text])=>`<h3>${name}</h3><p>${fmt(text)}</p>`).join('')}
 <h2 id="form">Công thức và điều kiện áp dụng</h2><button type="button" class="link extended foldProof" data-proof>${icon('list',17)} Thu gọn các phần giải thích</button><div class="box formulas">${form.filter(f=>f.id===l.id&&!f.deep).map(f=>mathCard(f)).join('')}</div>
 ${lecture(notes[l.id-1])}
 <h2 id="worked">Bài tính mẫu</h2><section class="worked box"><div class="kicker">Dữ liệu giả định</div><h3>${l.ex[0]}</h3><ol>${l.ex.slice(1).map(x=>`<li>${fmt(x)}</li>`).join('')}</ol></section>
 </div>
 ${lab?`<h2 id="quick">Tính nhanh</h2>${labHTML(lab,true)}`:''}
 <h2 id="use">Ứng dụng trong khai khoáng</h2><div class="use"><section><h3>${icon('pit')}Open Pit · Mỏ lộ thiên</h3><p>${fmt(l.pit)}</p></section><section><h3>${icon('dam')}TSF · Hồ chứa quặng đuôi</h3><p>${fmt(l.tsf)}</p></section></div>
 <div class="warn">${icon('info')}<p><b>Điểm dễ nhầm.</b> ${fmt(l.warn)}</p></div>
 ${furtherReading(l.id)}
 <div class="forLookup">${studyQuestions(notes[l.id-1])}</div>
 ${watchLesson(l.id)}
 <h2 id="test">Kiểm tra nhanh</h2>${check(l)}<details class="sources"><summary>Tài liệu tham khảo của học phần</summary><p class="origin">Các bài giảng được biên soạn lại từ lộ trình tự học và những bài tính minh họa. Số liệu trong bài chỉ dùng để học, không đại diện cho công trình thực tế.</p>${sourceLinks(m.id)}</details>
 <div class="lessonEnd">${step(l.id-1,'Bài trước')}<button class="btn primary" data-done="${l.id}" aria-pressed="${done(l.id)}">${icon('check',18)}${done(l.id)?'Đã ôn bài này':'Đánh dấu đã ôn'}</button>${l.id===30?'<a class="btn outline" href="#quiz">Ôn toàn bộ</a>':step(l.id+1,'Bài sau')}</div></article></div>`
}

function selector(path,n){return `<label class="select"><select aria-label="Lọc theo học phần" data-route="${path}"><option value="0">Tất cả học phần</option>${modules.map(m=>`<option value="${m.id}" ${n===m.id?'selected':''}>${pad(m.id)} · ${m.title}</option>`).join('')}</select>${icon('down',17)}</label>`}
function empty(t){return `<div class="empty box">${icon('book',32)}<h3>${t}</h3><a class="link" href="#home">Về thư viện học phần</a></div>`}
function formulaList(n=0,query=''){
 const found=form.filter(f=>(!n||mid(f.id)===n)&&norm([f.eq,f.title,f.note,...howTo[f.key],lessons[f.id-1].vi,lessons[f.id-1].en].join(' ')).includes(norm(query)))
 return `<p class="meta">${found.length} công thức</p><div class="formulaGrid">${found.map(f=>mathCard(f,true)).join('')}</div>${found.length?'':empty('Chưa tìm thấy công thức phù hợp')}`
}
function scores(n){
 const rows=n?modules[n-1].list:lessons
 const tried=rows.filter(l=>state.answers[l.id]!==undefined),ok=tried.filter(l=>state.answers[l.id]===+l.q[4])
 return `<b>${ok.length}/${rows.length} đúng</b><span>${tried.length-ok.length} cần ôn lại · ${rows.length-tried.length} chưa làm</span>`
}
function quiz(n){
 return head('Tự kiểm tra','Mỗi bài có một câu hỏi. Chọn đáp án để xem lời giải và ôn lại các câu sai.')+`<div class="toolbar">${selector('quiz',n)}<div class="score" id="score">${scores(n)}</div><button class="btn outline" data-wrong>Thử lại câu sai</button></div>
 <div class="quizlist">${(n?modules[n-1].list:lessons).map(l=>`<section>${check(l)}<a class="link" href="#bai/${l.id}">${icon('book',17)}${l.vi}</a></section>`).join('')}</div>`
}
function saved(){
 const ms=modules.filter(m=>has('m'+m.id)),bs=lessons.filter(l=>has('b'+l.id)),fs=form.filter(f=>has(f.key))
 return head('Đã lưu','Học phần, bài học và công thức được đánh dấu trên trình duyệt này.')+
 (ms.length?`<h2>Học phần</h2><div class="cards">${ms.map(card).join('')}</div>`:'')+
 (bs.length?`<h2>Bài học</h2><div class="box rows">${bs.map(row).join('')}</div>`:'')+
 (fs.length?`<h2>Công thức</h2><div class="formulaGrid">${fs.map(f=>mathCard(f,true)).join('')}</div>`:'')+
 (!ms.length&&!bs.length&&!fs.length?empty('Dùng biểu tượng dấu trang để lưu nội dung'):'')
}
function labsHTML(n){
 const c=labs.find(l=>l.id===n)||labs[0]
 return head('Tính nhanh','Thay số liệu để kiểm tra phép tính. Có thể dùng dấu phẩy hoặc dấu chấm thập phân.')+
 `<div class="labLayout"><label class="select labSelect"><select aria-label="Chọn phép tính" data-route="lab">${labs.map(l=>`<option value="${l.id}" ${c===l?'selected':''}>Bài ${pad(l.id)} · ${l.name}</option>`).join('')}</select>${icon('down',17)}</label>
 <div class="labList box">${labs.map(l=>`<a href="#lab/${l.id}" class="${c===l?'active':''}"><small>${pad(l.id)}</small>${l.name}</a>`).join('')}</div>
 <div>${labHTML(c)}<p class="local">Công cụ tự học với giả thiết đơn giản hóa. Không dùng kết quả làm thông số thiết kế công trình.</p></div></div>`
}
let path='',current=0
function route(keep=false){
 if($('#search').open)$('#search').close()
 const [name,v,anchor]=location.hash.slice(1).split('/')
 let n=Number(v)||0,html='',title='',active='home'
 if(!Number.isInteger(n)||n<0||n>30)n=0
 if(['formulas','sources','quiz','module','hinh','anh','video'].includes(name)&&n>6)n=0
 if(name==='bai'&&anchor&&path===name&&current===n&&$('.article')){studyAnchor(anchor);return}
 current=n;path=name
 if(name==='bai'&&n){html=lesson(lessons[n-1]);title=lessons[n-1].vi}
 else if(name==='module'&&n){html=moduleHTML(modules[n-1]);title=modules[n-1].title}
 else if(name==='hinh'){html=gallery(n);title='Thư viện hình tương tác'}
 else if(name==='anh'){html=allPhotos(n);title='Ảnh tư liệu'}
 else if(name==='video'){html=allClips(n);title='Video CEEN 545'}
 else if(name==='formulas'){
  active=name;title='Công thức'
  html=head('Tra cứu công thức','Tìm theo tên, ký hiệu hoặc học phần. Chọn tên bài để xem cách dẫn xuất và bài tính mẫu.')+`<div class="toolbar"><label class="filter">${icon('search')}<input type="search" id="filter" placeholder="Tìm công thức, ví dụ Gmax, PSA, CSR…" aria-label="Tìm công thức"></label>${selector('formulas',n)}</div><div id="found">${formulaList(n)}</div>`
 }else if(name==='lab'){html=labsHTML(n);title='Tính nhanh';active=name}
 else if(name==='saved'){html=saved();title='Đã lưu';active=name}
 else if(name==='quiz'){html=quiz(n);title='Tự kiểm tra';active=name}
 else if(name==='sources'){
  title='Tài liệu tham khảo'
  html=head(title,'Nguồn đọc thêm cho từng học phần. Một số tiêu chuẩn cần quyền truy cập toàn văn.')+
  selector('sources',n)+`<div class="refs">${modules.filter(m=>!n||m.id===n).map(m=>`<section class="sources box"><h3>${pad(m.id)} · ${m.title}</h3>${sourceLinks(m.id)}</section>`).join('')}</div><p class="local">Bài học được biên soạn để ôn tập. Ảnh bìa và tranh đầu học phần được tạo bằng AI. Các biểu đồ tương tác được vẽ theo mô hình trong bài. <a class="backlink" href="#anh">Ảnh tư liệu và thông tin sử dụng</a> được ghi riêng theo từng hình. <a class="backlink" href="#video">Khóa CEEN 545 của Office Hours</a> được liên kết theo chủ đề. Số liệu giả định không đại diện cho công trình thực. Kiểm tra phạm vi và phiên bản tài liệu trước khi sử dụng trong thiết kế.</p>`
 }else{
  if(name==='all')state.view='list'
  html=home();title='Địa kỹ thuật động đất'
 }
 document.title=title+' · GeoSeis';nav(active);root.innerHTML=html
 $$('.lab').forEach(e=>compute(e))
 if(!keep){
  const target=name==='all'?$('#shelves'):['bai','video'].includes(name)&&anchor?document.getElementById(anchor):null
  if(name==='bai'&&n&&anchor)studyAnchor(anchor)
  else if(target&&root.contains(target))target.scrollIntoView({block:'start'})
  else window.scrollTo(0,0)
 }
}
root.addEventListener('change',e=>{
 if(e.target.dataset.route){
  let filter=$('#filter')?.value
  const hash='#'+e.target.dataset.route+'/'+e.target.value
  if(filter){history.pushState(null,'',hash);route();$('#filter').value=filter;$('#found').innerHTML=formulaList(current,filter)}
  else location.hash=hash
 }
})
root.addEventListener('input',e=>{
 if(e.target.id==='pull'){
  $('#springGraph').innerHTML=springPlot(Number(e.target.value))
  $('#extension').textContent=e.target.value+'%'
 }
 if(e.target.id==='filter')$('#found').innerHTML=formulaList(current,e.target.value)
 if(e.target.closest('.lab'))compute(e.target.closest('.lab'))
 if(e.target.type==='range'&&e.target.closest('.figure'))updateDiagram(e.target.closest('.figure'))
})
root.addEventListener('click',e=>{
 const jump=e.target.closest('.jumps a,#outline a')
 if(jump&&jump.hash===location.hash){e.preventDefault();studyAnchor(jump.hash.split('/')[2]);return}
 const b=e.target.closest('button')
 if(!b)return
 let d=b.dataset
 if('proof'in d){
  const show=!$$('.article .derive').some(el=>el.open)
  $$('.article .derive').forEach(el=>el.open=show)
  b.innerHTML=icon('list',17)+(show?' Thu gọn':' Mở tất cả')+' các phần giải thích'
 }
 if(d.reading){
  readingMode(d.reading)
  history.replaceState(null,'','#bai/'+current+(d.reading==='story'?'':'/'+d.reading))
 }
 if('outline'in d){
  const list=$('#outline')
  list.hidden=!list.hidden
  b.setAttribute('aria-expanded',String(!list.hidden))
 }
 if('original'in d)updateDiagram(b.closest('.figure'),true)
 if(d.save){
  const k=d.save
  if(has(k))state.saved=state.saved.filter(i=>i!==k);else state.saved.push(k)
  storeState();say(has(k)?'Đã thêm vào mục Đã lưu':'Đã bỏ dấu trang')
  if(path==='saved')route(true)
  else b.outerHTML=savedBtn(k,b.classList.contains('float')?'float':'')
 }
 if('toc'in d||d.view){
  state.view=d.view||'list';storeState()
  if(path==='all'&&state.view!=='list'){history.replaceState(null,'','#home');path='home'}
  $('#shelves').innerHTML=shelves()
  if('toc'in d)$('#shelves').scrollIntoView()
 }
 if(d.done){
  let i=+d.done
  if(done(i))state.done=state.done.filter(x=>x!==i);else state.done.push(i)
  storeState();say(done(i)?'Đã ôn '+state.done.length+'/30 bài':'Đã bỏ đánh dấu ôn tập')
  b.setAttribute('aria-pressed',String(done(i)))
  b.innerHTML=icon('check',18)+(done(i)?'Đã ôn bài này':'Đánh dấu đã ôn')
  $('.sideLesson.current span').innerHTML=done(i)?icon('check',16):pad(i)
 }
 if('print'in d)window.print()
 if(d.reset)compute(b.closest('.lab'),true)
 if('pick'in d||d.retry){
  let box=b.closest('[data-q]'),id=+box.dataset.q
  if(d.retry)delete state.answers[id];else state.answers[id]=+d.pick
  storeState();box.outerHTML=check(lessons[id-1])
  if($('#score'))$('#score').innerHTML=scores(current)
 }
 if('wrong'in d){
  let bad=(current?modules[current-1].list:lessons).filter(l=>state.answers[l.id]!=null&&state.answers[l.id]!==+l.q[4])
  if(!bad.length)return say('Chưa có câu trả lời sai trong phần này')
  bad.forEach(l=>{delete state.answers[l.id];$('[data-q="'+l.id+'"]').outerHTML=check(l)})
  storeState();$('#score').innerHTML=scores(current)
  $('[data-q="'+bad[0].id+'"]').scrollIntoView();say('Đã mở lại '+bad.length+' câu cần ôn')
 }
})
const modal=$('#search'),box=$('#searchbox')
$('#find').innerHTML=icon('search',18)+'<span>Tìm kiếm…</span><kbd>Ctrl K</kbd>'
$('#close').innerHTML=icon('x');$('#loupe').innerHTML=icon('search')
const searchItems=[
 ...teacherIndex(),
 ...studySearch(),
 ...modules.map(m=>['module/'+m.id,'Học phần '+pad(m.id),m.title,m.en,m.desc,'layers']),
 ...lessons.map(l=>['bai/'+l.id,'Bài '+pad(l.id),l.vi,l.en,JSON.stringify(l)+' '+teaching[l.id-1][0],'book']),
 ['hinh','Tra cứu','Thư viện hình tương tác','30 hình trong 6 học phần','đồ thị biểu đồ minh họa','chart'],
 ...diagrams.map(([title,param,,,,,,desc],i)=>['bai/'+(i+1)+'/figure','Hình · Bài '+pad(i+1),title,param,desc,'chart']),
 ...notes.flatMap(n=>[['bai/'+n.id+'/deep','Bài giảng · Bài '+pad(n.id),n.title,lessons[n.id-1].vi,JSON.stringify(n.blocks.filter(b=>['P','T'].includes(b[0]))),'file'],...n.blocks.filter(b=>b[0]==='Q'||b[0]==='E').map(([kind,title,...body])=>['bai/'+n.id+(kind==='Q'?'/questions':'/practice'),(kind==='Q'?'Hỏi đáp':'Bài tập')+' · Bài '+pad(n.id),title,n.title,body.join(' '),'book'])]),
 ...form.map(f=>['bai/'+f.id+'/'+f.key,'Công thức · Bài '+pad(f.id),f.title,f.deep?lessons[f.id-1].vi:f.eq,f.eq+' '+f.note+' '+howTo[f.key].join(' '),'sum']),
 ...labs.map(c=>['lab/'+c.id,'Tính nhanh',c.name,'Bài '+pad(c.id),c.note,'calc'])
].map(([url,label,title,sub,body,ic])=>({url,label,title,sub,ic,main:norm(title+sub),key:norm(label),text:norm(body)}))
function results(){
 const q=norm(box.value)
 if(!q){
  $('#results').innerHTML=`<h3>Tra cứu nhanh</h3><div class="pills">${['PGA','Arias','PSHA','SDOF','Gmax','Cyclic DSS','SHAKE','FLAC'].map(t=>`<button data-query="${t}">${t}</button>`).join('')}</div><h3>Mục lục</h3>${modules.map(m=>`<a href="#module/${m.id}">${icon('layers')}${pad(m.id)} · ${m.title}</a>`).join('')}`;return
 }
 const score=item=>item.main.startsWith(q)?6:item.key===q?5:item.main.includes(q)?4:item.key.includes(q)?3:item.text.includes(q)?2:0
 const list=searchItems.filter(i=>score(i)).sort((a,b)=>score(b)-score(a))
 $('#results').innerHTML=`<h3>${list.length} kết quả</h3>${list.map(i=>`<a href="#${i.url}">${icon(i.ic)}<div><small>${i.label}</small><b>${i.title}</b><span>${fmt(i.sub)}</span></div></a>`).join('')||'<p>Thử một ký hiệu hoặc tên tiếng Anh khác.</p>'}`
 $('#results').scrollTop=0
}
function openSearch(){box.value='';results();modal.showModal();box.focus()}
$('#find').onclick=openSearch
$('#close').onclick=()=>modal.close()
box.oninput=results
modal.addEventListener('click',e=>{
 const q=e.target.closest('[data-query]')?.dataset.query
 if(q){box.value=q;results();box.focus()}
 if(e.target.closest('a')){modal.close();if(e.target.closest('a').hash===location.hash)route()}
 if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}
})
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch()}
 if(modal.open){
 const items=$$('#results a'),i=items.indexOf(document.activeElement)
 if(e.key==='Enter'&&e.target===box)items[0]?.click()
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
  e.preventDefault();const next=i+(e.key==='ArrowDown'?1:-1)
  if(next<0)box.focus();else items[next]?.focus()
 }
 }
})
window.addEventListener('hashchange',()=>route())
route()

