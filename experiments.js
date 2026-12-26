'use strict'
// Each demonstration solves the same worked example as its surrounding lesson.
const experiments={
 1:{title:'When does the block start to slip?',hint:'Hold the plane at 30° and friction angle at 35°. Increase the outward inertia and watch both components of force change.',knobs:[['Horizontal coefficient',0,.25,.005,.15,''],['Friction angle',31,42,.5,35,'°']],
 run(k,phi){
 const r=PI/180,b=30*r,drive=x=>sin(b)+x*cos(b),resist=x=>(cos(b)-x*sin(b))*Math.tan(phi*r),fs=x=>resist(x)/drive(x),yieldAt=Math.tan((phi-30)*r)
 const plot=lines('Horizontal coefficient','Force / weight',[0,.25],[.35,.85],[['Driving force',drive],['Available resistance',resist]],{marker:k,dots:[[k,drive(k)],[k,resist(k),1],...(yieldAt<=.25?[[yieldAt,drive(yieldAt),2]]:[])]})
 return [plot,[['Driving force',dec(10000*drive(k),1)+' kN'],['Resistance',dec(10000*resist(k),1)+' kN'],['Factor of safety',dec(fs(k),3)]],`Divide ${dec(resist(k),5)} by ${dec(drive(k),5)}. The curves cross at k = tan(${phi}° − 30°) ≈ ${dec(yieldAt,4)}. ${k>yieldAt?'The driving component exceeds friction for this ideal block. Permanent displacement depends on the subsequent history.':'Available friction is at least as large as the driving force for this assumed loading.'}`]
 }},
 9:{title:'Follow the block until it stops',hint:'Use a constant 0.20 g driving pulse and a one-way block. Compare the distance gained while accelerating with the distance gained while slowing down.',knobs:[['Yield acceleration',.05,.25,.005,.10,'g'],['Pulse duration',.10,.40,.01,.20,'s']],
 run(y,t){
 const a=Math.max(0,.20-y)*9.81,v=a*t,brake=v/(9.81*y),s1=500*v*t,s2=500*v*brake,end=t+brake,limit=Math.max(.6,Math.ceil(10*end+1)/10)
 const plot=lines('Time (s)','Sliding velocity (m/s)',[0,limit],[0,Math.max(.1,Math.ceil(v*11)/10)],[['Driven',[[0,0],[t,v]]],['Braking',[[t,v],[end,0],[limit,0]]]],{marker:t,shade:(x,Y)=>poly([[x(0),238],[x(t),Y(v)],[x(end),238]],tealC,0,'var(--shade)')})
 return [plot,[['Driven',dec(s1,2)+' mm'],['Braking',dec(s2,2)+' mm'],['Total slip',dec(s1+s2,2)+' mm']],v?`At ${dec(t)} s the pulse ends with sliding speed ${dec(v,4)} m/s. Divide by ${dec(9.81*y,4)} m/s² to find another ${dec(brake,4)} s of motion. Stopping the integration at cutoff misses ${dec(100*s2/(s1+s2),1)}% of the displacement.`:'The block never acquires a positive sliding velocity. This one-way model gives zero slip.']
 }},
 14:{title:'Read one point on the uniform hazard spectrum',hint:'At oscillator period 0.66 s use 0.50 g at 0.004/year and 0.80 g at 0.001/year. Only interpolate inside the bracket.',knobs:[['Return period',250,1000,10,500,'yr']],
 run(t){
 const ratio=Math.log(t/250)/Math.log(4),a=.50*1.6**ratio
 const plot=lines('Return period (years)','PSA at T = 0.66 s (g)',[250,1000],[.45,.85],[['Log–log interpolation',x=>.50*1.6**(Math.log(x/250)/Math.log(4))]],{marker:t,dots:[[250,.5],[1000,.8],[t,a,1]]})
 return [plot,[['Annual rate',dec(1/t,6)+'/yr'],['Log fraction',dec(ratio,4)],['PSA',dec(a,4)+' g']],`The log fraction is ln(${t}/250) divided by ln(1000/250). Raise the ordinate ratio 1.6 to this power and multiply by 0.50 g. At 500 years the result is the geometric mean. The displayed axes are linear.`]
 }},
 18:{title:'Rebuild the three-tone motion',hint:'Each frequency gets its own complex gain. Shift the natural frequency and see which tone dominates the steady response.',knobs:[['Natural frequency',.5,4,.05,1.5,'Hz'],['Damping ratio',2,20,1,5,'%']],
 run(fn,xi){
 const freqs=[.5,1.5,4],amp=[.08,.04,.15],c=freqs.map((f,i)=>{
 const r=f/fn,a=1-r*r,b=2*xi*r/100
 return [amp[i]*Math.hypot(1,b)/Math.hypot(a,b),Math.atan2(b,1)-Math.atan2(b,a)]})
 const y=t=>c.reduce((s,[v,p],i)=>s+v*cos(2*PI*freqs[i]*t+p),0),x=t=>amp.reduce((s,v,i)=>s+v*cos(2*PI*freqs[i]*t),0)
 let p=0,tm=0
 for(let i=0;i<4000;i++){const t=i/2000; if(Math.abs(y(t))>p){p=Math.abs(y(t));tm=t}}
 const lim=Math.ceil(Math.max(.27,p)*10)/10
 return [lines('Time (s)','Acceleration (g)',[0,2],[-lim,lim],[['Ground',x,'5 4'],['Mass',y]],{dots:[[tm,y(tm),1]]}),c.map(([v],i)=>[freqs[i]+' Hz response',dec(v,4)+' g']),`The largest absolute value is about ${dec(p,4)} g near ${dec(tm,4)} s, sampled every 0.0005 s. Adding the three amplitudes gives an upper bound of ${dec(c.reduce((s,[v])=>s+v,0),4)} g.`]
 }},
 20:{title:'See the motion behind one spectrum point',hint:'Pick an oscillator from the spectrum. Each trace comes from the same synthetic record with a 0.005 s step. The first slider changes the oscillator period, not the clock.',knobs:[['Period',.10,2,.02,.66,'s'],['Damping ratio',1,20,1,5,'%']],
 run(T,xi){
 const h=.005,w=2*PI/T,k=w*w,c=2*w*xi/100,y=[],z=[],ps=[]
 let u=0,v=0,a=0,sv=0
 for(let i=0;i<=1600;i++){
 const t=i*h,ag=agPulse(t),us=u+h*v+h*h*a/4,vs=v+h*a/2
 a=(-ag-c*vs-k*us)/(1+c*h/2+k*h*h/4);u=us+h*h*a/4;v=vs+h*a/2
 y.push([t,u*9810]);z.push([t,a+ag]);ps.push([t,-k*u]);sv=Math.max(sv,Math.abs(v)*9.81)
 }
 const crest=s=>s.reduce((a,b)=>Math.abs(a[1])>=Math.abs(b[1])?a:b),[td,d]=crest(y),[ta,ab]=crest(z),sd=Math.abs(d),psa=sd*k/9810,cap=Math.ceil(sd/5)*5,ca=Math.ceil(10*Math.max(Math.abs(ab),psa))/10
 const g=lines('Time (s)','Relative displacement (mm)',[0,8],[-cap,cap],[['Displacement',y]],{dots:[[td,d,1]]})+lines('Time (s)','Acceleration (g)',[0,8],[-ca,ca],[['Absolute acceleration',z],['Elastic force per mass (signed)',ps,'5 4']],{dots:[[ta,ab],[td,ps[Math.round(td/h)][1],1]]})
 return [g,[['Sd',dec(sd,2)+' mm'],['PSA',dec(psa,4)+' g'],['Absolute Sa',dec(Math.abs(ab),4)+' g']],`Peak displacement occurs at ${dec(td,3)} s. Peak absolute acceleration occurs at ${dec(ta,3)} s. The largest relative speed is ${dec(sv,4)} m/s. Compare that with PSV = ωₙ Sd = ${dec(w*sd/1000,4)} m/s. The orange history uses −ωₙ²u so it can be compared directly with absolute acceleration.`]
 }},
 23:{title:'Fit two Rayleigh damping targets',hint:'Keep the low anchor at 1 Hz. Move the other anchor and compare the damping between them with the required value.',knobs:[['Upper frequency',3,15,.5,10,'Hz'],['Target damping',1,10,.5,5,'%']],
 run(f,z){
 const a=4*PI*(z/100)*f/(1+f),b=(z/100)/PI/(1+f),d=x=>100*(a/(4*PI*x)+b*PI*x)
 const lim=Math.ceil(Math.max(d(.5),d(16))/4)*4
 return [lines('Frequency (Hz)','Damping ratio (%)',[.5,16],[0,lim],[['Rayleigh damping',d],['Target',()=>z,'5 4']],{dots:[[1,z],[f,z],[sq(f),d(sq(f)),1]]}),[['α',dec(a,5)+' s⁻¹'],['β',dec(b,7)+' s'],['Minimum',dec(d(sq(f)),3)+'%']],`At the geometric mean √(1 × ${dec(f)}) = ${dec(sq(f),3)} Hz, the mass and stiffness contributions are equal. Check the target frequency band for excessive or insufficient damping.`]
 }},
 27:{title:'Test the assumed bottom layer',hint:'The last 37 ft are an assumed extension of the profile. Change only their shear velocity. Which part of the travel time is uncertain?',knobs:[['Bottom layer Vs',300,1000,10,540,'ft/s']],
 run(v){
 const t=5/2100+7/1050+28/480+13/540,fun=x=>4*(t+37/x),T=fun(v)
 return [lines('Bottom layer Vs (ft/s)','Quarter-wave period (s)',[300,1000],[.4,.95],[['Estimated period',fun]],{dots:[[v,T,1]],marker:v}),[['One-way time',dec(T/4,5)+' s'],['Period',dec(T,4)+' s'],['Frequency',dec(1/T,3)+' Hz']],`The first 53 ft contribute ${dec(t,5)} s. The final 37 ft contribute ${dec(37/v,5)} s, or ${dec(100*37/v/(T/4),1)}% of the total. This checks the quarter-wave estimate only. It does not recompute the historical record.`]
 }}
}
function experiment(id){
 const e=experiments[id],values=e.knobs.map(k=>k[4])
 return `<section class="box experiment extended" id="try" data-experiment="${id}"><div class="between"><div class="kicker">${icon('calc',18)} Try the calculation</div><button class="link" data-restart>Reset</button></div><h3>${e.title}</h3><p>${e.hint}</p><div class="knobs">${e.knobs.map(([label,min,max,step,start,unit])=>`<label>${label}<output>${dec(start,4)} ${unit}</output><input type="range" min="${min}" max="${max}" step="${step}" value="${start}" aria-label="${label}"></label>`).join('')}</div><div class="experimentResult">${experimentResult(e,values)}</div></section>`
}
function experimentResult(e,values){
 const [graph,items,caption]=e.run(...values)
 return graph+`<div class="readings" aria-live="polite">${items.map(([q,a])=>`<div>${q}<strong>${a}</strong></div>`).join('')}</div><p>${caption}</p>`
}
function updateExperiment(el,reset=false){
 const e=experiments[el.dataset.experiment]
 const vs=[...el.querySelectorAll('input')].map((input,i)=>{
 if(reset)input.value=e.knobs[i][4]
 input.parentElement.querySelector('output').textContent=dec(+input.value,4)+' '+e.knobs[i][5]
 return +input.value})
 el.querySelector('.experimentResult').innerHTML=experimentResult(e,vs)
}


function experimentLibrary(){
 return head('Worked simulations','Start with the solved values, change one assumption and check how the result changes. Each simulation opens inside its lesson.')+
 `<div class="cards sims">${Object.entries(experiments).map(([id,e])=>`<a href="#lesson/${id}/try" class="box sim"><div class="kicker">Module ${pad(mid(id))} · Lesson ${pad(id)}</div><h3>${e.title}</h3><p>${e.hint}</p><span class="link">${icon('chart',18)} Try it in the lesson</span></a>`).join('')}</div>`
}

