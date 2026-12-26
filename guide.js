'use strict'
paths.camera='M3 6h4l2-3h6l2 3h4a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0'
paths.watch='M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M10 8l6 4-6 4z'
paths.external='M14 4h6v6M20 4 9 15M11 5H5v14h14v-6'
const ytURL=n=>'https://www.youtube.com/watch?v='+ceen[n-1].key+'&list='+ceenHome.split('list=')[1]+'&index='+n
const extLink=(url,label)=>`<a target="_blank" rel="noopener noreferrer" href="${escapeText(url)}">${escapeText(label)} ${icon('external',14)}</a>`
const imgCredit={
  usgs:['Public domain','https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits'],
  fema:['Public domain','https://commons.wikimedia.org/wiki/File:Interstate_bridge_collapse,_1994_Northridge_Earthquake.jpg#Licensing'],
  cc:['CC BY 3.0 · resized without other changes','https://creativecommons.org/licenses/by/3.0/'],
  nasa:['NASA media guidelines','https://www.nasa.gov/nasa-brand-center/images-and-media/']
}
const photosFor=i=>fieldPhotos.filter(f=>f.id===i)
const photosOf=n=>fieldPhotos.filter(f=>!n||mid(f.id)===n)
const videoTopics=ceen.map(v=>watching.flatMap(([a],i)=>a.includes(v.id)?[i+1]:[]))
const moviesOf=n=>ceen.filter(v=>!n||videoTopics[v.id-1].some(i=>mid(i)===n))
const keyPoints=modules.map(m=>[m.en,watching[m.list[0].id-1][1]])
function derive(f,ref){
 const [der,ex]=howTo[f.key]
 return `<details class="derive extended" ${ref?'':'open'}><summary><span>${icon('book',17)} How we get this equation</span><span>${icon('down',17)}</span></summary><p>${teacherText(der)}</p><p class="probe"><strong>${icon('check',18)} Check the numbers</strong>${teacherText(ex)}</p></details>`
}
function studyNav(page,n=0){
 return `<div class="pills resourceNav">${[['figures','chart','Interactive figures'],['photos','camera','Field images'],['video','watch','CEEN 545 videos']].map(([key,ic,title])=>`<a href="#${key}${n?'/'+n:''}" ${page===key?'aria-current="page"':''}>${icon(ic,18)}${title}</a>`).join('')}</div>`
}
function fieldCard(f,mode){
 const big=mode==='article',compact=mode==='module'
 const [desc,url]=imgCredit[f.license]
 const link='#lesson/'+f.id+'/photo'
 return `<figure class="field box ${big?'inside':''} ${compact?'compact':''}"><a class="fieldImage" href="${compact?link:f.src}" ${compact?'':'target="_blank" rel="noopener"'} aria-label="${compact?'Read Lesson '+pad(f.id):'Open full image'} · ${escapeText(f.name)}"><img width="${f.w}" height="${f.h}" loading="lazy" src="${f.src}" alt="${escapeText(f.alt)}">${compact?'':`<span>${icon('external',14)} Open image</span>`}</a>
 <figcaption>${big?'':`<a href="${link}" class="backlink">Lesson ${pad(f.id)} · ${lessons[f.id-1].vi}</a>`}<h3>${escapeText(f.name)}</h3>
 ${compact?'':`<p>${escapeText(f.alt)}</p><p class="look">${escapeText(f.look)}</p>`}
 <div class="credit">${extLink(f.url,f.by)}<br>${extLink(url,desc)}</div>
 </figcaption></figure>`
}
function fieldLesson(id){
 const pics=photosFor(id)
 return pics.length?`<section class="extended photoGroup" id="photo"><div class="kicker">${icon('camera',19)} Field observation</div>${pics.map(f=>fieldCard(f,'article')).join('')}</section>`:''
}
function allPhotos(n){
 return head('Field images','Explore photos, instrument layouts, survey profiles and hazard maps. Open an image for a closer look or follow the lesson link to interpret it.')+studyNav('photos',n)+
 `<div class="toolbar">${selector('photos',n)}<span class="meta">${photosOf(n).length} images and diagrams</span></div><div class="photoGrid">${photosOf(n).map(f=>fieldCard(f,'gallery')).join('')}</div>`
}
function clip(v,links=false){
 const id=v.id, topics=videoTopics[id-1]
 return `<div class="clip" id="clip${id}"><a class="clipGo" href="${escapeText(ytURL(id))}" target="_blank" rel="noopener noreferrer">
 <span class="playIcon">${icon('watch',24)}</span><span><b>${escapeText(v.name)}</b><small lang="en">${escapeText(v.title)}</small></span>${icon('external',17)}</a>
 ${links?`<div class="clipTopics">${topics.length?topics.map(i=>`<a href="#lesson/${i}/ceen">Lesson ${pad(i)}</a>`).join(''):'Further study after Module 06'}</div>`:''}</div>`
}
function watchLesson(id){
 const [ids,aim]=watching[id-1]
 return `<section class="ceen extended box" id="ceen"><div class="kicker">${icon('watch',19)} CEEN 545 · Office Hours</div>
 <h3>While you watch</h3><p>${escapeText(aim)}</p>${ids.map(i=>clip(ceen[i-1])).join('')}
 <a href="#video" class="link">${icon('list',17)} Browse all 34 videos</a></section>`
}
function allClips(n){
 return head('Learn with CEEN 545','Geotechnical Analysis of Earthquake Phenomena by Office Hours. Open a video on YouTube or choose a GeoSeis lesson. Links follow the subject, so lecture and lesson numbers may differ.')+
 studyNav('video',n)+`<div class="toolbar">${selector('video',n)}<div class="link">${extLink(ceenHome,'Original YouTube playlist')}</div></div>
 <p class="meta">${moviesOf(n).length} videos · English · Original course order</p>
 <div class="clipList box">${moviesOf(n).map(v=>clip(v,true)).join('')}</div>`
}
function moduleMedia(m){
 const [title,tip]=keyPoints[m.id-1]
 return `<div class="between shelves"><h2>Field images for this module</h2><a class="link" href="#photos/${m.id}">View images</a></div>
 <div class="modulePhotos">${photosOf(m.id).map(f=>fieldCard(f,'module')).join('')}</div>
 <section class="ceen box"><div class="kicker">${icon('watch',18)} CEEN 545 · Office Hours</div><h3>${title}</h3><p>${tip}</p>
 ${moviesOf(m.id).slice(0,2).map(v=>clip(v)).join('')}<a href="#video/${m.id}" class="link">View all ${moviesOf(m.id).length} related videos</a></section>`
}
function studySearch(){
 return [
  ...fieldPhotos.map(f=>['lesson/'+f.id+'/photo','Image · Lesson '+pad(f.id),f.name,f.by,f.look+' '+f.alt,'camera']),
  ['video','Video','CEEN 545 · Office Hours','Geotechnical Analysis of Earthquake Phenomena','YouTube','watch'],
  ['photos','Library','Field images','Photos and diagrams','images','camera'],
  ...ceen.map(v=>['video/0/clip'+v.id,'Video · CEEN 545',v.name,v.title,'Office Hours','watch'])
 ]
}


