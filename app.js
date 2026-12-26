'use strict'
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s))
const root=$('#main'),pad=n=>String(n).padStart(2,'0'),mid=n=>Math.ceil(n/5)
const escapeText=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const fmt=t=>escapeText(t).replace(/\^\{([^}]+)\}/g,'<sup>$1</sup>').replace(/_\{([^}]+)\}/g,'<sub>$1</sub>').replace(/_([a-zA-Z0-9À-ỹγ]+(?:,[a-zA-ZÀ-ỹ]+)?)/g,'<sub>$1</sub>')
const fold=t=>String(t).normalize("NFKD").toLowerCase().replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
const norm=t=>fold(t).replaceAll(' ','')
let state={saved:[],done:[],view:'grid',last:0,answers:{}},persistent=true
try{Object.assign(state,JSON.parse(localStorage.getItem('geoseis1')||'{}'))}catch{persistent=false}
function storeState(){try{localStorage.setItem('geoseis1',JSON.stringify(state))}catch{persistent=false}}
let toastTimer
function say(t){$('#toast').textContent=persistent?t:'This browser is blocking storage. Your changes will last only for this session.';$('#toast').classList.add('on');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('on'),2600)}
const navItems=[['home','grid','Home'],['formulas','sum','Formulas'],['lab','calc','Calculators'],['quiz','quiz','Quiz'],['saved','save','Saved']]
function nav(page){
 $('#nav').innerHTML=navItems.map(([link,ic,title])=>`<a href="#${link}" ${link===page?'aria-current="page"':''}>${icon(ic,18)}<span>${title}</span></a>`).join('')
}
function theme(){
 const dark=document.documentElement.dataset.theme==='night'
 $('#theme').innerHTML=icon(dark?'sun':'moon',21)
 $('#theme').title=dark?'Light mode':'Dark mode'
 $('#theme').setAttribute('aria-label',$('#theme').title)
}
$('#theme').onclick=()=>{const d=document.documentElement;d.dataset.theme=d.dataset.theme==='night'?'light':'night';try{localStorage.setItem('geo-theme',d.dataset.theme)}catch{};theme()}
theme()
const has=k=>state.saved.includes(k)
const savedBtn=(k,cls='')=>`<button class="ico pin ${cls}" type="button" data-save="${k}" aria-pressed="${has(k)}" aria-label="${has(k)?'Remove bookmark for':'Save'} ${k[0]==='m'?'module '+k.slice(1):k[0]==='b'?'lesson '+k.slice(1):'formula'}" title="${has(k)?'Remove bookmark for':'Save'}">${icon('save',19)}</button>`
const count=m=>m.list.filter(l=>state.done.includes(l.id)).length
const done=id=>state.done.includes(id)
const range=m=>'Lessons '+pad(m.list[0].id)+' – '+pad(m.list[4].id)
const tag=m=>`<span class="moduleTag">Module ${pad(m.id)}</span>`
function card(m){
 return `<article class="mod box"><a href="#module/${m.id}"><div class="cover"><img src="img/${m.id}.webp" alt="" width="876" height="286">${tag(m)}</div>
 <div class="bodyMod"><h3>${m.title}</h3><p lang="en">${m.en}</p>
 <div class="modStats"><span>${icon('book',17)} ${range(m)}</span><span>${count(m)===5?icon('check',16):''}${count(m)}/5 reviewed</span></div></div></a>${savedBtn('m'+m.id,'float')}</article>`
}
function row(l){
 return `<div class="row"><a href="#lesson/${l.id}"><span class="number ${done(l.id)?'done':''}">${done(l.id)?icon('check',18):pad(l.id)}</span><div><h3>${done(l.id)?'Lesson '+pad(l.id)+' · ':''}${l.vi}</h3><p lang="en">${l.en}</p></div></a>${savedBtn('b'+l.id)}</div>`
}
const views=()=>`<div class="view" aria-label="Layout"><button class="ico" aria-pressed="${state.view==='grid'}" title="Grid view" aria-label="Grid view" data-view="grid">${icon('grid',18)}</button><button class="ico" aria-pressed="${state.view==='list'}" title="All 30 lessons" aria-label="All 30 lessons" data-view="list">${icon('list',20)}</button></div>`
const progress=(n,t)=>`<div class="progress"><span><b>${n}/${t}</b> lessons reviewed</span><div class="track"><i style="width:${n/t*100}%"></i></div></div>`
function shelves(){return `<div class="between shelves"><h2>${state.view==='grid'?'Course modules':'All lessons'}</h2><div class="actions">${progress(state.done.length,30)}${views()}</div></div>
 ${state.view==='grid'?`<div class="cards">${modules.map(card).join('')}</div>`:modules.map(m=>`<section class="box rows"><div class="between group"><a href="#module/${m.id}">${tag(m)}<h3>${m.title}</h3></a>${savedBtn('m'+m.id)}</div>${m.list.map(row).join('')}</section>`).join('')}`}
function home(){
 let id=state.last||1
 if(done(id))id=lessons.find(l=>l.id>id&&!done(l.id))?.id||lessons.find(l=>!done(l.id))?.id||id
 return `<section class="hero"><div class="eyebrow">${icon('wave',28)} GeoSeis · Field lessons</div><h1>Geotechnical Earthquake Engineering</h1>
 <div class="stats"><span>${icon('layers')}6 modules</span><i></i><span>${icon('book')}30 lessons</span><i></i><span>${icon('sum')}${form.length} formulas</span></div>
 <div class="heroBtns"><a class="btn bright" href="#lesson/${id}">${icon('book',19)}${state.last?'Continue with Lesson '+pad(id):'Start Lesson 01'}</a><button data-toc class="btn glass">${icon('list',19)}Contents</button><a href="#figures" class="btn glass">${icon("chart",19)}Figures</a><a href="#video" class="btn glass">${icon('watch',19)}CEEN 545</a></div></section>
 <div class="firstLinks"><a href="#experiments">${icon('calc',18)} 7 worked simulations</a><a href="#photos">${icon('camera',18)} 15 field images</a><a href="#formulas">${icon('sum',18)} Formula derivations</a></div>
 <section id="shelves">${shelves()}</section><p class="local">Bookmarks and progress are saved in this browser.</p>`
}
const crumbs=items=>`<div class="crumbs"><a href="#home">Home</a>${items.map(([name,url])=>`<span>/</span>${url?`<a href="#${url}">${name}</a>`:name}`).join('')}</div>`
const head=(title,desc)=>`${crumbs([[title]])}<div class="pageTitle"><h1>${title}</h1><p>${desc}</p></div>`
const sourceLinks=i=>references[i-1].map(([title,url])=>`<a target="_blank" rel="noopener" href="${url}">${icon('file',17)}${title}</a>`).join('')
function moduleHTML(m){
 return `${crumbs([['Module '+pad(m.id)]])}<div class="modIntro box"><div>${tag(m)}<h1>${m.title}</h1><p>${m.desc}</p><div class="actions"><a class="btn primary" href="#lesson/${m.list.find(l=>!done(l.id))?.id||m.list[0].id}">${icon('book',18)}Continue</a><a class="btn outline" href="#quiz/${m.id}">${icon('quiz',19)}Quiz</a>${savedBtn('m'+m.id)}</div></div><img src="img/${m.id}.webp" alt=""></div>
 <div class="between shelves"><h2>${range(m)}</h2>${progress(count(m),5)}</div>
 <section class="box rows">${m.list.map(row).join('')}</section>
 <div class="pills"><a href="#formulas/${m.id}">${icon('sum',18)}Module formulas</a><a href="#figures/${m.id}">${icon("chart",18)}Interactive figures</a><a href="#sources/${m.id}">${icon('file',18)}References</a><a href="#video/${m.id}">${icon('watch',18)}CEEN 545</a></div>${moduleMedia(m)}`
}
function mathCard(f,ref=false){
 return `<section class="mathCard ${ref?'box':''}" id="${f.key}"><div class="between"><div>${ref?`<a class="backlink" href="#lesson/${f.id}/${f.key}">Lesson ${pad(f.id)} · ${lessons[f.id-1].vi}</a>`:''}<h3>${f.title}</h3></div>${savedBtn(f.key)}</div>
 <div class="math" tabindex="0"><div class="eq">${mathLayout[f.key]||fmt(f.eq)}</div></div><p>${fmt(f.note)}</p>${derive(f,ref)}</section>`
}
function check(l){
 const [q,...opt]=l.q,answer=state.answers[l.id],answered=Number.isInteger(answer),right=+opt[3]
 return `<div class="qbox box" data-q="${l.id}"><div class="kicker">${icon("quiz")}Lesson ${pad(l.id)} · Quick check</div><h3>${fmt(q)}</h3>
 <div class="opts">${opt.slice(0,3).map((o,j)=>`<button class="${answered?(j===right?'good':j===answer?'bad':''):''}" data-pick="${j}" ${answered?'disabled':''}><strong>${String.fromCharCode(65+j)}</strong>${fmt(o)}${answered&&j===right?icon('check'):''}</button>`).join('')}</div>
 ${answered?`<div class="feedback"><b>${answer===right?'Correct.':'The correct answer is '+String.fromCharCode(65+right)+'.'}</b> ${fmt(opt[4])}</div><button class="link" data-retry="${l.id}">Try again</button>`:''}</div>`
}
function lesson(l){
 const m=modules[mid(l.id)-1],lab=labs.find(c=>c.id===l.id)
 state.last=l.id;storeState()
 const step=(id,txt)=>id>0&&id<=30?`<a href="#lesson/${id}" class="btn outline">${txt} · ${pad(id)}</a>`:''
 return `${crumbs([['Module '+pad(m.id),'module/'+m.id],['Lesson '+pad(l.id)]])}<div class="reader">
 <aside><div class="sticky box"><a href="#module/${m.id}" class="sideIntro"><img src="img/${m.id}.webp" alt=""><small>MODULE ${pad(m.id)}</small><b>${m.title}</b></a>
 ${m.list.map(x=>`<a href="#lesson/${x.id}" class="sideLesson ${x.id===l.id?'current':''}"><span>${done(x.id)?icon('check',16):pad(x.id)}</span>${x.vi}</a>`).join('')}
 <a class="sideAll" href="#all">${icon('list',17)}All 30 lessons</a><a class="sideAll" href="#figures">${icon("chart",17)}Figures</a></div></aside>
 <article class="article guided"><div class="between"><span class="kicker">Lesson ${pad(l.id)} / 30</span><div class="actions">${savedBtn('b'+l.id)}<button class="ico" aria-label="Print lesson" title="Print lesson" data-print>${icon('print')}</button></div></div>
 <h1>${l.vi}</h1><p class="eng" lang="en">${l.en}</p>
 ${readingTools(l.id)}
 ${classroom(l.id)}
 ${lab?`<h2 id="quick">Calculators</h2>${labHTML(lab,true)}`:''}
 <h2 id="use">Applications in mining</h2><div class="use"><section><h3>${icon('pit')}Open pit slopes</h3><p>${fmt(l.pit)}</p></section><section><h3>${icon('dam')}Tailings storage facilities</h3><p>${fmt(l.tsf)}</p></section></div>
 <div class="warn">${icon('info')}<p><b>Watch for this.</b> ${fmt(l.warn)}</p></div>
 <p class="inClass moment">${followLesson(l.bridge,l.id)}</p>
 ${watchLesson(l.id)}
 <h2 id="test">Quick check</h2>${check(l)}<details class="sources"><summary>Module references</summary><p class="origin">These lessons use reconstructed study examples and simplified models. All mine and facility scenarios are illustrative and should not be used for design.</p>${sourceLinks(m.id)}</details>
 <div class="lessonEnd">${step(l.id-1,'Previous')}<button class="btn primary" data-done="${l.id}" aria-pressed="${done(l.id)}">${icon('check',18)}${done(l.id)?'Reviewed':'Mark reviewed'}</button>${l.id===30?'<a class="btn outline" href="#quiz">Review all</a>':step(l.id+1,'Next')}</div></article></div>`
}

function selector(path,n){return `<label class="select"><select aria-label="Filter by module" data-route="${path}"><option value="0">All modules</option>${modules.map(m=>`<option value="${m.id}" ${n===m.id?'selected':''}>${pad(m.id)} · ${m.title}</option>`).join('')}</select>${icon('down',17)}</label>`}
function empty(t){return `<div class="empty box">${icon('book',32)}<h3>${t}</h3><a class="link" href="#home">Return to the course</a></div>`}
function formulaList(n=0,query=''){
 const found=form.filter(f=>(!n||mid(f.id)===n)&&norm([f.eq,f.title,f.note,...howTo[f.key],lessons[f.id-1].vi,lessons[f.id-1].en].join(' ')).includes(norm(query)))
 return `<p class="meta">${found.length} formulas</p><div class="formulaGrid">${found.map(f=>mathCard(f,true)).join('')}</div>${found.length?'':empty('No matching formulas')}`
}
function scores(n){
 const rows=n?modules[n-1].list:lessons
 const tried=rows.filter(l=>state.answers[l.id]!==undefined),ok=tried.filter(l=>state.answers[l.id]===+l.q[4])
 return `<b>${ok.length}/${rows.length} correct</b><span>${tried.length-ok.length} to revisit · ${rows.length-tried.length} unanswered</span>`
}
function quiz(n){
 return head('Quiz','Try one question per lesson. Choose an answer to see the reasoning. You can retry any questions you miss.')+`<div class="toolbar">${selector('quiz',n)}<div class="score" id="score">${scores(n)}</div><button class="btn outline" data-wrong>Retry missed questions</button></div>
 <div class="quizlist">${(n?modules[n-1].list:lessons).map(l=>`<section>${check(l)}<a class="link" href="#lesson/${l.id}">${icon('book',17)}${l.vi}</a></section>`).join('')}</div>`
}
function saved(){
 const ms=modules.filter(m=>has('m'+m.id)),bs=lessons.filter(l=>has('b'+l.id)),fs=form.filter(f=>has(f.key))
 return head('Saved','Modules, lessons and equations bookmarked in this browser.')+
 (ms.length?`<h2>Modules</h2><div class="cards">${ms.map(card).join('')}</div>`:'')+
 (bs.length?`<h2>Lessons</h2><div class="box rows">${bs.map(row).join('')}</div>`:'')+
 (fs.length?`<h2>Formulas</h2><div class="formulaGrid">${fs.map(f=>mathCard(f,true)).join('')}</div>`:'')+
 (!ms.length&&!bs.length&&!fs.length?empty('Use a bookmark icon to save an item here'):'')
}
function labsHTML(n){
 const c=labs.find(l=>l.id===n)||labs[0]
 return head('Calculators','Change the inputs to check each calculation. You can use a decimal point or comma.')+
 `<div class="pills"><a href="#experiments">${icon("chart")} Explore 7 worked simulations</a></div><div class="labLayout"><label class="select labSelect"><select aria-label="Choose a calculation" data-route="lab">${labs.map(l=>`<option value="${l.id}" ${c===l?'selected':''}>Lesson ${pad(l.id)} · ${l.name}</option>`).join('')}</select>${icon('down',17)}</label>
 <div class="labList box">${labs.map(l=>`<a href="#lab/${l.id}" class="${c===l?'active':''}"><small>${pad(l.id)}</small>${l.name}</a>`).join('')}</div>
 <div>${labHTML(c)}<p class="local">These simplified models are learning aids. Verify design parameters independently.</p></div></div>`
}
let path='',current=0
function route(keep=false){
 if($('#search').open)$('#search').close()
 const [legacyName,v,section]=location.hash.slice(1).split('/')
 // Keep links from earlier editions working.
 const name=({bai:'lesson',hinh:'figures',anh:'photos'})[legacyName]||legacyName
 const anchor=section?.replace(/^muc(?=[0-9])/,'section')
 let n=Number(v)||0,html='',title='',active='home'
 if(!Number.isInteger(n)||n<0||n>30)n=0
 if(['formulas','sources','quiz','module','figures','photos','video'].includes(name)&&n>6)n=0
 if(name==='lesson'&&anchor&&path===name&&current===n&&$('.article')){studyAnchor(anchor);return}
 current=n;path=name
 if(name==='lesson'&&n){html=lesson(lessons[n-1]);title=lessons[n-1].vi}
 else if(name==='module'&&n){html=moduleHTML(modules[n-1]);title=modules[n-1].title}
 else if(name==='figures'){html=gallery(n);title='Interactive figures'}
 else if(name==='photos'){html=allPhotos(n);title='Field images'}
 else if(name==='video'){html=allClips(n);title='CEEN 545'}
 else if(name==='experiments'){html=experimentLibrary();title='Worked simulations';active='lab'}
 else if(name==='formulas'){
  active=name;title='Formulas'
  html=head('Formula library','Search by topic, symbol or module. Open a derivation or follow the lesson link to see it in context.')+`<div class="toolbar"><label class="filter">${icon('search')}<input type="search" id="filter" placeholder="Find a formula, e.g. Gmax, PSA, CSR…" aria-label="Find a formula"></label>${selector('formulas',n)}</div><div id="found">${formulaList(n)}</div>`
 }else if(name==='lab'){html=labsHTML(n);title='Calculators';active=name}
 else if(name==='saved'){html=saved();title='Saved';active=name}
 else if(name==='quiz'){html=quiz(n);title='Quiz';active=name}
 else if(name==='sources'){
  title='References'
  html=head(title,'Sources organized by module. Some standards require access to the full text.')+
  selector('sources',n)+`<div class="refs">${modules.filter(m=>!n||m.id===n).map(m=>`<section class="sources box"><h3>${pad(m.id)} · ${m.title}</h3>${sourceLinks(m.id)}</section>`).join('')}</div><p class="local">Examples are for study. Cover artwork was generated with AI. Interactive plots use the models described in the lessons. <a class="backlink" href="#photos">Source and license details</a> are listed for each field image. <a class="backlink" href="#video">Office Hours CEEN 545 videos</a> are linked by topic. Values in the exercises are illustrative. Check the scope and edition of each reference before applying it to a project.</p>`
 }else{
  if(name==='all')state.view='list'
  html=home();title='Geotechnical Earthquake Engineering'
 }
 document.title=title+' · GeoSeis';nav(active);root.innerHTML=html
 $$('.lab').forEach(e=>compute(e))
 if(!keep){
  const target=name==='all'?$('#shelves'):['lesson','video'].includes(name)&&anchor?document.getElementById(anchor):null
  if(name==='lesson'&&n&&anchor)studyAnchor(anchor)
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
 if(e.target.closest('.experiment'))updateExperiment(e.target.closest('.experiment'))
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
  b.innerHTML=icon('list',17)+(show?' Collapse':' Expand all')+' derivations'
 }
 if(d.reading){
  readingMode(d.reading);window.scrollTo(0,0)
  history.replaceState(null,'','#lesson/'+current+(d.reading==='story'?'':'/'+d.reading))
 }
 if('outline'in d){
  const list=$('#outline')
  list.hidden=!list.hidden
  b.setAttribute('aria-expanded',String(!list.hidden))
 }
 if('restart'in d)updateExperiment(b.closest('.experiment'),true)
 if('original'in d)updateDiagram(b.closest('.figure'),true)
 if(d.save){
  const k=d.save
  if(has(k))state.saved=state.saved.filter(i=>i!==k);else state.saved.push(k)
  storeState();say(has(k)?'Bookmark added':'Bookmark removed')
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
  storeState();say(done(i)?'Reviewed '+state.done.length+'/30 lessons':'Review mark removed')
  b.setAttribute('aria-pressed',String(done(i)))
  b.innerHTML=icon('check',18)+(done(i)?'Reviewed':'Mark reviewed')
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
  if(!bad.length)return say('No missed answers in this selection')
  bad.forEach(l=>{delete state.answers[l.id];$('[data-q="'+l.id+'"]').outerHTML=check(l)})
  storeState();$('#score').innerHTML=scores(current)
  $('[data-q="'+bad[0].id+'"]').scrollIntoView();say('Reopened '+bad.length+' questions')
 }
})
const modal=$('#search'),box=$('#searchbox')
$('#find').innerHTML=icon('search',18)+'<span>Search…</span><kbd>Ctrl K</kbd>'
$('#close').innerHTML=icon('x');$('#loupe').innerHTML=icon('search')
const searchItems=[
 ...teacherIndex(),
 ...Object.entries(experiments).map(([i,e])=>['lesson/'+i+'/try','Experiment · Lesson '+pad(i),e.title,lessons[+i-1].vi,e.hint,'calc']),
 ...studySearch(),
 ...modules.map(m=>['module/'+m.id,'Module '+pad(m.id),m.title,m.en,m.desc,'layers']),
 ...lessons.map(l=>['lesson/'+l.id,'Lesson '+pad(l.id),l.vi,l.en,JSON.stringify(l)+' '+teaching[l.id-1][0],'book']),
 ['figures','Explore','Interactive figures','30 figures in six modules','plots graphs illustrations','chart'],
 ...diagrams.map(([title,param,,,,,,desc],i)=>['lesson/'+(i+1)+'/figure','Figure · Lesson '+pad(i+1),title,param,desc,'chart']),
 ...form.map(f=>['lesson/'+f.id+'/'+f.key,'Formula · Lesson '+pad(f.id),f.title,lessons[f.id-1].vi,f.eq+' '+f.note+' '+howTo[f.key].join(' '),'sum']),
 ...labs.map(c=>['lab/'+c.id,'Calculators',c.name,'Lesson '+pad(c.id),c.note,'calc'])
].map(([url,label,title,sub,body,ic])=>({url,label,title,sub,ic,main:norm(title+sub),key:norm(label),text:norm(body)}))
function results(){
 const q=norm(box.value)
 if(!q){
  $('#results').innerHTML=`<h3>Quick search</h3><div class="pills">${['PGA','Arias','PSHA','SDOF','Gmax','Cyclic DSS','SHAKE','FLAC'].map(t=>`<button data-query="${t}">${t}</button>`).join('')}</div><h3>Contents</h3>${modules.map(m=>`<a href="#module/${m.id}">${icon('layers')}${pad(m.id)} · ${m.title}</a>`).join('')}`;return
 }
 const score=item=>item.main.startsWith(q)?6:item.key===q?5:item.main.includes(q)?4:item.key.includes(q)?3:item.text.includes(q)?2:0
 const list=searchItems.filter(i=>score(i)).sort((a,b)=>score(b)-score(a))
 $('#results').innerHTML=`<h3>${list.length} results</h3>${list.map(i=>`<a href="#${i.url}">${icon(i.ic)}<div><small>${i.label}</small><b>${escapeText(i.title)}</b><span>${fmt(i.sub)}</span></div></a>`).join('')||'<p>Try another topic or symbol.</p>'}`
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


