'use strict'
function gallery(n){
 const panels=diagrams.map((d,j)=>{
  const i=j+1
  if(n&&mid(i)!==n)return ''
  const drawing=drawLesson(i,d[6]).match(/<div class="draw">[\s\S]*?<\/svg><\/div>/)?.[0]||''
  return `<a class="mod box figureCard" href="#lesson/${i}/figure"><div class="kicker">Lesson ${pad(i)} · Module ${pad(mid(i))}</div><h3>${d[0]}</h3>${drawing}<span class="try">${icon('chart',18)}Adjust ${d[1]}</span></a>`
 }).join('')
 return head('Interactive figures','Choose a figure and move its slider. The graph and calculation update together inside the lesson.')+studyNav('figures',n)+
 `<div class="toolbar">${selector('figures',n)}<span class="meta">${n?5:diagrams.length} interactive figures</span></div><div class="cards gallery">${panels}</div><p class="local">The graphs use simplified teaching models and illustrative data.</p>`
}
function closeContents(){
 const toc=$('#outline')
 if(toc){toc.hidden=true;$('[data-outline]').setAttribute('aria-expanded','false')}
}
function readingMode(mode){
 const article=$('.article')
 if(!article)return
 closeContents()
 article.classList.toggle('guided',mode==='story');article.querySelectorAll('.derive').forEach(el=>el.open=mode==='story')
 article.classList.toggle('brief',mode==='brief')
 const btn=article.querySelector('[data-proof]')
 if(btn)btn.innerHTML=icon('list',16)+(mode==='story'?' Collapse derivations':' Expand all derivations')
 article.querySelectorAll('[data-reading]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.reading===mode)))
}
function studyAnchor(anchor){
 closeContents()
 if(['story','full','brief'].includes(anchor)){readingMode(anchor);window.scrollTo(0,0);return}
 const target=document.getElementById(({theory:'section1',deep:'section1',practice:'worked'})[anchor]||anchor)
 if(target&&root.contains(target)){
  if(target.closest('.inClass')||target.classList.contains('mathCard')||target.closest('.extended'))readingMode('story')

  else if(target.closest('.extended')&&$('.article.brief'))readingMode('full')
  const proof=target.querySelector('details.derive')
  if(proof&&target.classList.contains('mathCard'))proof.open=true
  target.scrollIntoView({block:'start'})
 }else window.scrollTo(0,0)
}

