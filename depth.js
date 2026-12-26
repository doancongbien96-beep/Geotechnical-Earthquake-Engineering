'use strict'
function extraFormulas(){
 return notes.flatMap(n=>n.blocks.flatMap(([kind,title,eq,note],i)=>kind==='M'?[{title,eq,note,id:n.id,i,key:'d'+n.id+'-'+i,deep:true}]:[]))
}
function lecture(n){
 const parts=n.blocks.map(([kind,title,...t],k)=>{
  if(kind==='M')return `<div class="box lessonEq">${mathCard(form.find(f=>f.key==='d'+n.id+'-'+k))}</div>`
  if(kind==='P')return `<h3>${fmt(title)}</h3>${t.map(p=>`<p>${fmt(p)}</p>`).join('')}`
  if(kind==='T') {
   const row=(s,tag)=>`<tr>${s.split('~').map(c=>`<${tag}>${fmt(c)}</${tag}>`).join('')}</tr>`
   return `<h3>${fmt(title)}</h3><div tabindex="0" class="matrix box"><table aria-label="${escapeText(title)}"><thead>${row(t[0],'th')}</thead><tbody>${t.slice(1).map(s=>row(s,'td')).join('')}</tbody></table></div>`
  }
  return ''
 }).join('')
 return `<section class="extended lecture" id="deep"><h2>${fmt(n.title)}</h2>${parts}</section>`
}
function studyQuestions(n){
 const questions=n.blocks.filter(([k])=>k==='Q').map(([,q,a])=>`<details class="box qa" open><summary>${fmt(q)}</summary><p>${fmt(a)}</p></details>`).join('')
 const [,prompt,...steps]=n.blocks.find(([k])=>k==='E')
 return `<section class="extended"><h2 id="questions">Hỏi đáp</h2>${questions}
 <h2 id="practice">Bài tập có lời giải</h2><div class="worked box"><div class="kicker">Dữ liệu minh họa</div><h3>${fmt(prompt)}</h3>
 <details class="solution" open><summary>Lời giải từng bước</summary><ol>${steps.map(s=>`<li>${fmt(s)}</li>`).join('')}</ol></details></div></section>`
}
function gallery(n){
 const panels=diagrams.map((d,j)=>{
  const i=j+1
  if(n&&mid(i)!==n)return ''
  const drawing=drawLesson(i,d[6]).match(/<div class="draw">[\s\S]*?<\/svg><\/div>/)?.[0]||''
  return `<a class="mod box figureCard" href="#bai/${i}/figure"><div class="kicker">Bài ${pad(i)} · Module ${pad(mid(i))}</div><h3>${d[0]}</h3>${drawing}<span class="try">${icon('chart',18)}Điều chỉnh ${d[1][0].toLowerCase()+d[1].slice(1)}</span></a>`
 }).join('')
 return head('Thư viện hình tương tác','Chọn một hình rồi kéo thanh trượt để xem đồ thị và kết quả thay đổi. Mỗi hình đi kèm giải thích, công thức và bài tập trong cùng bài học.')+studyNav('hinh',n)+
 `<div class="toolbar">${selector('hinh',n)}<span class="meta">${n?5:diagrams.length} hình tương tác</span></div><div class="cards gallery">${panels}</div><p class="local">Các hình được dựng từ mô hình minh họa. Dữ liệu giả định chỉ dùng để học.</p>`
}
function closeContents(){
 const toc=$('#outline')
 if(toc){toc.hidden=true;$('[data-outline]').setAttribute('aria-expanded','false')}
}
function readingMode(mode){
 const article=$('.article')
 if(!article)return
 closeContents()
 article.classList.toggle('guided',mode==='story')
 article.classList.toggle('brief',mode==='brief')
 article.querySelectorAll('[data-reading]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.reading===mode)))
}
function studyAnchor(anchor){
 closeContents()
 if(['story','full','brief'].includes(anchor)){readingMode(anchor);window.scrollTo(0,0);return}
 const target=document.getElementById(anchor)
 if(target&&root.contains(target)){
  if(target.closest('.inClass'))readingMode('story')
  else if(target.closest('.forLookup')&&($('.guided')||target.closest('.extended')||target.classList.contains('mathCard')))readingMode('full')
  else if(target.closest('.extended')&&$('.article.brief'))readingMode('full')
  const proof=target.querySelector('details.derive')
  if(proof&&target.classList.contains('mathCard'))proof.open=true
  target.scrollIntoView({block:'start'})
 }else window.scrollTo(0,0)
}
