'use strict'
const teacherText=s=>fmt(s).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\*([a-zA-Z][a-z A-Z-]{0,32})\*/g,'<em>$1</em>')
const followLesson=(s,id)=>teacherText(s).replace(/Lesson (\d{2})\b/g,(label,n)=>{
 const next=Number(n)
 return next===id||!lessons[next-1]?label:`<a class="classLink" href="#lesson/${next}" title="${escapeText(lessons[next-1].vi)}">${label}</a>`
})
function springPlot(percent){
 const x=percent/100,p=75+192*x,q=166-123*x,area=dec(x*x*100,2)
 const coil=seq(25,i=>[35+(78+132*x)*i/24,96+(i===0||i===24?0:i%2?12:-12)])
 const end=113+132*x
 const panel=(label,drawing)=>`<svg viewBox="0 0 300 205" role="img" aria-label="${label}">${drawing}</svg>`
 const elem=panel('Stretch a spring with the book still at rest',
   slabel(150,22,'Spring extension',inkC,'middle',15)+
   `<rect x="14" y="60" width="19" height="74" rx="3" fill="${tealC}"/><path d="M17 64v65" stroke="var(--paper)" stroke-width="2.5"/>`+
   sline(6,135,292,135,inkC,2)+poly(coil,tealC,2.6)+sline(end,96,end+32,96,ochreC,3)+poly([[end+24,90],[end+32,96],[end+24,102]],ochreC,2.8)+slabel(end+17,79,'F',ochreC)+
   sline(113,48,113,177,inkC,1,'5 5')+sline(end,119,end,177,ochreC,1.3,'5 5')+sline(113,161,end,161,ochreC,2.6)+spoint(113,161,ochreC,3.5)+spoint(end,161,ochreC,3.5)+slabel((113+end)/2,189,'x',ochreC))
 const plot=panel('Pulling force against extension. The shaded area equals work done.',
   slabel(150,22,'Work done',inkC,'middle',15)+sline(75,36,75,166,inkC,1.7)+sline(75,166,282,166,inkC,1.7)+
   slabel(65,49,'F₀',inkC,'end')+slabel(267,187,'x₀')+slabel(61,181,'0')+sline(75,166,267,43,tealC,2,'5 4')+poly([[75,166],[p,q],[p,166],[75,166]],tealC,2.7,'var(--shade)')+sline(75,q,p,q,ochreC,1.6,'4 4')+spoint(p,q,ochreC,5.5)+slabel(151,201,'Extension'))
 return `<div class="springArt">${elem}${plot}</div><p aria-live="polite">At <b>${percent}%</b> of extension x₀, the force reaches <b>${percent}%</b> of F₀. Stored energy reaches <b>${area}%</b> of the energy at x₀.</p>`
}
function springLab(){
 return `<section class="spring box"><h3>Stretch the spring and watch the triangle grow</h3><p>Predict how the stored energy changes when you double the extension from half of x₀ to all of x₀. Test your prediction below.</p><div id="springGraph">${springPlot(50)}</div><label><span>Extension relative to x₀</span><output id="extension">50%</output><input type="range" id="pull" aria-label="Extension relative to the reference" min="0" max="100" step="5" value="50"></label></section>`
}
function readingTools(id){
 const rows=teaching[id-1], sections=rows.filter(r=>r.startsWith('## ')), ex=experiments[id]
 const toc=sections.map((t,i)=>['section'+(i+1),t.slice(3)])
 toc.push(['figure','Interactive figure'])
 if(ex)toc.push(['try',ex.title])
 if(labs.some(l=>l.id===id))toc.push(['quick','Calculator'])
 toc.push(['use','Mining applications'],['ceen','CEEN 545 videos'],['test','Quick check'])
 return `<div class="reading" id="reading"><div role="group" aria-label="Reading mode"><button data-reading="story" aria-pressed="true">Full lesson</button><button data-reading="full" aria-pressed="false">Reference</button><button data-reading="brief" aria-pressed="false">Review</button></div>
 <button class="link lessonMenu" data-outline aria-expanded="false" aria-controls="outline">${icon('list',18)} Contents</button></div>
 <nav id="outline" hidden aria-label="Lesson contents">${toc.map(([k,s],i)=>`<a href="#lesson/${id}/${k}"><span>${i<sections.length?pad(i+1):icon('book',15)}</span> ${escapeText(s)}</a>`).join('')}</nav>
 <div class="chapterTools"><span>${sections.length} sections · ${rows.filter(s=>s[0]==='$').length} equations</span><button class="link" data-proof>${icon('list',16)} Collapse derivations</button></div>`
}
function classroom(id){
 const rows=teaching[id-1]
 let section=0,solved=0,qa=0,eq=0,out='',title=''
 for(let i=0;i<rows.length;i++){
  const row=rows[i],s=row.slice(1),p=teacherText(s)
  if(row==='@')out+=plate(id)
  else if(row==='~')out+=fieldLesson(id)
  else if(row==='&')out+=`<div class="inClass">${springLab()}</div>`
  else if(row==='*')out+=experiment(id)
  else if(row[0]==='$'){
   const f=form.find(f=>f.key===s)
   out+=`<div class="box lessonEq extended" ${++eq===1?'id="form"':''}>${mathCard(f)}</div>`
  }else if(row.startsWith('## ')){
   title=row.slice(3)
   out+=`<h2 class="inClass topic" id="section${++section}"><span aria-hidden="true">${pad(section)}</span> ${teacherText(title)}</h2>`
  }else if(row[0]==='?')out+=`<h3 class="inClass ask">${p}</h3>`
  else if(row[0]==='!')out+=`<p class="moment">${p}</p>`
  else if(row[0]==='=')out+=`<div class="inClass math midEq" tabindex="0"><div class="eq">${inlineMath[s]}</div></div>`
  else if(row[0]==='>'){
   const [question,answer]=s.split('|')
   out+=`<details class="recall" ${++qa===1?'id="questions"':''}><summary><small>Check your reasoning</small><span>${teacherText(question)}</span><b class="reveal">Answer ${icon('down',17)}</b></summary><p>${followLesson(answer,id)}</p></details>`
  }else if(row[0]==='/'){
   const [question,...ans]=s.split('|')
   out+=`<section class="worked box" ${++solved===1?'id="worked"':''}><div class="kicker">Worked example · ${pad(solved)}</div><h3>${teacherText(question)}</h3><ol>${ans.map(a=>`<li>${followLesson(a,id)}</li>`).join('')}</ol></section>`
  }else if(row[0]==='|'){
   const tr=(s,tag)=>'<tr>'+s.slice(1).split('|').map(c=>`<${tag}>${teacherText(c)}</${tag}>`).join('')+'</tr>'
   out+=`<div class="extended matrix walkTable box" tabindex="0"><table aria-label="${escapeText(title||lessons[id-1].vi)}"><thead>${tr(row,'th')}</thead><tbody>`
   while(rows[i+1]?.startsWith('|'))out+=tr(rows[++i],'td')
   out+='</tbody></table></div>'
  }else out+=`<p class="talk ${i===0?'beginning" id="start':'inClass'}">${followLesson(row,id)}</p>`
 }
 return out
}
function teacherIndex(){
 return teaching.flatMap((rows,i)=>{
  let j=0,groups=[]
  for(const s of rows){
   if(s.startsWith('## '))groups.push(['lesson/'+(i+1)+'/section'+(++j),'Section · Lesson '+pad(i+1),s.slice(3),lessons[i].vi,'','book'])
   else if(groups.length&&!['=','~','@','$'].includes(s[0]))groups.at(-1)[4]+=' '+s
  }
  return groups
 })
}


