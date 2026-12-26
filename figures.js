const diagrams=[
 [
  "Hypocenter, epicenter and rupture",
  "Focal depth h",
  "km",
  5,
  24,
  1,
  15,
  "The TSF station is 40 km from the epicenter. Assume a straight ray through uniform rock."
 ],
 [
  "Mohr circle and pore pressure",
  "Water pressure u",
  "kPa",
  0,
  60,
  1,
  17,
  "Keep principal stresses at 300 and 100 kPa. Use cohesion 10 kPa and friction angle 30°. Follow the selected plane as water pressure rises."
 ],
 [
  "Reading a focal mechanism",
  "Strike of a nodal plane",
  "°",
  0,
  175,
  5,
  0,
  "Pure strike-slip motion on a vertical plane. Rotate the two possible nodal planes together."
 ],
 [
  "An SH ray crossing two layers",
  "Angle of incidence",
  "°",
  0,
  55,
  1,
  20,
  "Measure angles from the normal. Wave speed increases from 300 to 600 m/s."
 ],
 [
  "Energy relative to Mw 6",
  "Magnitude Mw",
  "",
  5,
  8,
  0.1,
  7,
  "The vertical axis is the base-ten logarithm of the energy ratio."
 ],
 [
  "Same PGA, different displacement",
  "Frequency",
  "Hz",
  1,
  6,
  0.25,
  2,
  "Steady harmonic motion at 0.20 g. Each curve is normalized by its own peak."
 ],
 [
  "From a signal to its spectrum",
  "Second frequency",
  "Hz",
  3,
  12,
  0.5,
  7,
  "Combine 0.15 g at 2 Hz with a second sine wave of amplitude 0.06 g."
 ],
 [
  "Cumulative Arias intensity and D5–95",
  "Quiet interval",
  "s",
  0,
  9,
  0.5,
  4,
  "Two packets last 2 and 3 seconds at absolute accelerations of 0.10 and 0.20 g. Move them apart."
 ],
 [
  "Scaling Arias intensity and CAV",
  "Scale factor s",
  "",
  0.1,
  3,
  0.1,
  1.5,
  "Compare the new value with the original for fixed timing and ordinary, unthresholded CAV."
 ],
 [
  "Butterworth high-pass response",
  "Cutoff frequency",
  "Hz",
  0.1,
  1.5,
  0.05,
  0.5,
  "Compare a fourth-order analog prototype with its forward–backward amplitude response."
 ],
 [
  "Gutenberg–Richter recurrence",
  "Slope b",
  "",
  0.6,
  1.4,
  0.05,
  1,
  "Keep the rate above magnitude 5 fixed at 0.1 per year. See how the slope changes the upper tail."
 ],
 [
  "Conditional PGA distribution",
  "Residual ε",
  "",
  -2.5,
  2.5,
  0.1,
  1,
  "Use median PGA of 0.20 g and log standard deviation 0.50. Shading shows probability above the selected level."
 ],
 [
  "An envelope of two spectra",
  "Standard normal quantile ε",
  "",
  0,
  2,
  0.1,
  0,
  "Use log standard deviation 0.50 for both sources. Take the larger acceleration at each period."
 ],
 [
  "Read a hazard curve backwards",
  "Return period",
  "years",
  100,
  5000,
  25,
  475,
  "Use λ = 0.0021 (0.25/y)³ per year with acceleration y expressed in g."
 ],
 [
  "Exposure and exceedance",
  "Exposure",
  "years",
  1,
  100,
  1,
  50,
  "Compare stationary Poisson rates for three return periods. The same exposure can represent very different probabilities."
 ],
 [
  "Absolute and relative displacement",
  "Base phase",
  "°",
  0,
  360,
  5,
  45,
  "Move the mass and support through prescribed positions. Subtract base position from mass position."
 ],
 [
  "Free decay from rest",
  "Damping ratio",
  "%",
  0,
  150,
  1,
  5,
  "Use Tₙ = 1 s, initial displacement 10 mm and zero initial speed. Try 0%, 5%, 100% and 150%."
 ],
 [
  "A finite resonant load",
  "Loading cycles",
  "",
  1,
  20,
  1,
  5,
  "Apply a sine force at resonance with natural period 1 s and 5% damping. Watch free decay after cutoff."
 ],
 [
  "Aliasing during sampling",
  "Signal frequency",
  "Hz",
  1,
  19,
  0.5,
  13,
  "Sample a cosine at 20 Hz. Nyquist frequency is 10 Hz. Compare the two curves at each dot."
 ],
 [
  "From accelerogram to response spectrum",
  "Oscillator damping",
  "%",
  1,
  20,
  1,
  5,
  "A four-second synthetic motion drives 99 oscillators. Integration continues to 8 seconds to include ring-down."
 ],
 [
  "Shear wave velocity with depth",
  "Upper-layer Vs",
  "m/s",
  100,
  350,
  10,
  150,
  "The top 10 m overlie 20 m of soil at 300 m/s. Vary only the upper layer."
 ],
 [
  "Backbone, secant and tangent",
  "Shear strain",
  "%",
  0.01,
  0.35,
  0.01,
  0.15,
  "Use Gmax = 80 MPa and reference strain 0.10%. Compare the two slopes at the selected strain."
 ],
 [
  "Energy in the hysteresis loop",
  "Equivalent damping",
  "%",
  1,
  25,
  0.5,
  6,
  "An ideal ellipse has a strain amplitude of 0.10% and a stress of 50 kPa at maximum strain."
 ],
 [
  "Position relative to critical state",
  "Void ratio e",
  "",
  0.55,
  1.05,
  0.01,
  0.84,
  "The illustrative line is e_cs = 0.80 − 0.06 ln(p′/100 kPa). Compare states at p′ = 200 kPa."
 ],
 [
  "Cyclic resistance from DSS tests",
  "Number of cycles N",
  "",
  5,
  40,
  1,
  15,
  "Four specimens share a state and criterion. Interpolate only between measured points."
 ],
 [
  "Amplification above rock",
  "Frequency",
  "Hz",
  0.05,
  5,
  0.05,
  1.25,
  "A 40 m layer has Vs = 200 m/s and an impedance ratio of 0.152. Compare the two damping cases."
 ],
 [
  "Iterate the layer properties",
  "Outcrop amplitude",
  "g",
  0.01,
  0.1,
  0.005,
  0.05,
  "Drive a 40 m layer at 1.25 Hz. Use mid-depth strain to update stiffness and damping after each full solution."
 ],
 [
  "Effective stress and softening",
  "Pressure ratio ru",
  "",
  0,
  0.95,
  0.05,
  0.75,
  "Initial vertical effective stress is 200 kPa. Assume fixed total stress and that the mean effective stress follows the same ratio."
 ],
 [
  "From the surface to the rock",
  "Frequency",
  "Hz",
  0.1,
  2.5,
  0.05,
  1,
  "Hold the surface amplitude at 0.30 g. Recover incident, rock outcrop and within motions for one undamped layer."
 ],
 [
  "Simultaneous acceleration across three zones",
  "Phase difference",
  "°",
  0,
  180,
  5,
  120,
  "Mass fractions are 0.2, 0.3 and 0.5. The middle zone has half the phase shift of the last zone."
 ]
]
const inkC='var(--ink)', tealC='var(--teal)', ochreC='var(--orange)', purpleC='var(--purple)', gridC='var(--line)'
const C=[tealC,ochreC,purpleC,inkC],PI=Math.PI, sin=Math.sin,cos=Math.cos, sq=Math.sqrt
const dec=(a,n=2)=>(Math.abs(a)<.5*10**(-n)?0:a).toLocaleString('en-US',{maximumFractionDigits:n})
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
  spoint(x,h,ochreC,7)+spoint(x,47)+spoint(end,47)+slabel(x,27,'Epicenter')+slabel(end,21,'TSF station')+
  slabel(313,32,'40 km',tealC)+slabel(x-14,49+(h-47)/2,v+' km',inkC,'end')+
  slabel(x+20,h+17,'Hypocenter',inkC,'start')+slabel(448,211,'Hypocentral distance',ochreC)+
  slabel(448,244,dec(Math.hypot(v,40))+' km',ochreC,'middle',23),['Horizontal distance','Direct path','Rupture'])
 note=`R = √(40² + ${v}²) = ${dec(Math.hypot(40,v))} km. At Vp = 5 km/s, travel time is ${dec(Math.hypot(40,v)/5)} s.`;break}
 case 2:{
 let c=200-v,t=50*sq(3),res=10+(150-v)/sq(3)-t
 const x=a=>90+a*1.14,y=b=>157-b*1.14
 pic=graph(sline(x(-10),157,x(362),157)+sline(90,22,90,287)+slabel(46,22,'τ (kPa)')+slabel(561,163,'σ′ (kPa)')+seq(4,j=>slabel(x(j*100),177,''+(j*100))).join('')+
 `<circle cx="${x(200)}" cy="157" r="114" fill="none" stroke="${purpleC}" stroke-width="2" stroke-dasharray="5 5"/><circle cx="${x(c)}" cy="157" r="114" fill="none" stroke="${tealC}" stroke-width="3"/>`+sline(x(0),y(10),x(197),y(10+197/sq(3)),ochreC,3)+sline(x(c),157,x(c-50),y(t),tealC,2)+spoint(x(c-50),y(t),tealC,6)+spoint(x(c),157)+slabel(457,68,'σ′ₙ = '+(150-v)+' kPa')+slabel(457,94,'τ = 86,60 kPa'),['Effective stress','Bao Coulomb','Total stress'])
 note=`Strength minus mobilized shear stress is ${dec(res)} kPa. ${res<0?'The selected plane exceeds the envelope. The shifted circle is a geometric illustration beyond this point.':'This plane is still within the envelope.'}`;break}
 case 3:{
 let a=v*PI/180
 const at=(phi,r=115)=>[205+r*sin(phi),146-r*cos(phi)]
 pic=graph(`<circle cx="205" cy="146" r="115" fill="var(--tint)" stroke="${tealC}" stroke-width="2"/>`+[a,a+PI].map(b=>poly([[205,146],...seq(66,i=>at(b+i/65*PI/2)),[205,146]],tealC,1,tealC)).join('')+sline(...at(a),...at(a+PI),inkC,2)+sline(...at(a+PI/2),...at(a-PI/2),inkC,2)+slabel(205,20,'North')+slabel(350,151,'East')+slabel(435,98,'Nodal plane A',inkC,'start')+slabel(435,125,v+'° / '+(180+v)+'°',tealC,'start')+slabel(435,183,'Nodal plane B',inkC,'start')+slabel(435,210,(v+90)%180+'° / '+((v+90)%180+180)+'°',tealC,'start'))
 note='Exchanging slip direction and plane normal leaves the polarity pattern unchanged. Use independent geological evidence to identify the fault.';break}
 case 4:{
 let a=v*PI/180,b=Math.asin(Math.min(1,2*sin(a))),p=300-116*Math.tan(a)
 pic=graph(`<rect x="10" y="10" width="600" height="130" fill="var(--tint)"/>`+sline(10,140,610,140)+sline(300,10,300,286,inkC,1,'4 4')+sline(p,24,300,140,tealC,4)+sline(300,140,600-p,24,purpleC,2.8)+slabel(26,88,'Vs₁ = 300 m/s',inkC,'start')+slabel(26,253,'Vs₂ = 600 m/s',inkC,'start')+(v<=30?sline(300,140,300+147*sin(b),140+147*cos(b),ochreC,4):slabel(448,203,'Beyond critical',ochreC))+spoint(300,140),['Incident','Transmitted','Reflected'])
 note=v<=30?'Transmission angle = '+dec(b*180/PI)+'°. At the critical angle the refracted ray runs along the boundary.':'2 sin i = '+dec(2*sin(a),3)+' > 1. No propagating transmitted SH ray extends into the lower layer.';break}
 case 5:{
 let f=m=>1.5*(m-6)
 common('Magnitude Mw','log₁₀(E / E₆)',[5,8],[-1.5,3],[['Empirical relation',f]],{marker:v,dots:[[v,f(v)]]})
 note='Estimated energy is '+dec(10**f(v),3)+' times that of an Mw 6 event.';break}
 case 6:{
 let a=t=>sin(2*PI*t*v)
 common('Time (s)','Fraction of peak',[0,1],[-1,1],[['Acceleration',a],['Velocity',t=>-cos(2*PI*t*v)],['Displacement',t=>-a(t)]])
 note='PGA = 0.20 g · PGV = '+dec(196.2/(2*PI*v))+' cm/s · PGD = '+dec(1962/(2*PI*v)**2)+' mm.';break}
 case 7:{
 common('Time (s)','Acceleration (g)',[0,1],[-.22,.22],[['Combined signal',t=>.15*sin(4*PI*t)+.06*sin(2*PI*v*t)]])
 pic+=lines('Frequency (Hz)','One-sided amplitude (g)',[0,12],[0,.2],[['Two spectral lines',[[0,0],[2,0],[2,.15],[2,0],[v,0],[v,.06],[v,0],[12,0]]]],{dots:[[2,.15],[v,.06]]})
 note='The 2 Hz component has a period of 0.5 s. The second has a period of '+dec(1/v,3)+' s. The ideal line spectrum excludes window effects.';break}
 case 8:{
 const t=p=>.14*p<.02?.14*p/.01:2+v+(.14*p-.02)/.04
 const F=x=>100*(Math.min(2,x)*.01+Math.min(3,Math.max(0,x-2-v))*.04)/.14
 const pts=[0,2,2+v,5+v,14].map(x=>[x,F(x)])
 common('Time (s)','Cumulative Arias (%)',[0,14],[0,100],[['F(t)',pts]],{dots:[[t(.05),5,1],[t(.95),95,1],[t(.75),75,2]]})
 note=`t₅ = 0.70 s · t₇₅ = ${dec(t(.75),3)} s · t₉₅ = ${dec(t(.95),3)} s. D5–75 = ${dec(t(.75)-.7,3)} s, D5–95 = ${dec(t(.95)-.7,3)} s. Uniform duration above 0.05 g remains 5 s.`;break}
 case 9:common('Scale factor s','Ratio to original',[0,3],[0,9],[['Arias',z=>z*z],['CAV',z=>z]],{marker:v,dots:[[v,v*v],[v,v,1]]});note='IA scales by '+dec(v*v)+' and CAV by '+dec(v)+'. The factor π/(2g) cancels in the ratio.';break
 case 10:{
 const f=x=>x===0?0:1/sq(1+(v/x)**8)
 common('Frequency (Hz)','Relative amplitude',[0,3],[0,1],[['Single pass',f],['Forward and reverse',x=>f(x)**2]],{dots:[[v,1/sq(2)],[v,.5,1]],marker:v});note='The 1 Hz component retains '+dec(100*f(1)**2)+'% of its amplitude after two passes. Compare with the period band of interest.';break}
 case 11:{
 const f=m=>-1-v*(m-5)
 common('Magnitude threshold M','log₁₀ ν (per year)',[4,7],[-4,1],[['Cumulative rate',f]],{dots:[[5,-1],[6,f(6)],[7,f(7)]]});note='From M ≥ 5 to M ≥ 6, the rate falls by a factor of '+dec(10**v)+'. The mean recurrence interval at M ≥ 6 is '+dec(10**(-f(6)))+' years.';break}
 case 12:{
 const f=t=>Math.exp(-t*t/2)/sq(2*PI)
 let p=seq(1000,j=>f(v+(j+.5)*(8-v)/1000)*(8-v)/1000).reduce((a,b)=>a+b,0)
 common('Epsilon ε','Normal density',[ -4,4],[0,.42],[['Standard normal',f]],{marker:v,dots:[[v,f(v)]],shade:(x,y)=>poly([[x(v),238],...seq(121,i=>{let t=v+(4-v)*i/120;return [x(t),y(f(t))]}),[593,238]],'none',0,'var(--shade)')})
 note='PGA at selected ε = '+dec(.2*Math.exp(.5*v),3)+' g. Upper tail area ≈ '+dec(100*p)+'% for the given event and site.';break}
 case 13:{
 const a=[.28,.65,.22],b=[.19,.42,.36],p=arr=>arr.map((o,i)=>[[0,.2,1][i],o*Math.exp(.5*v)]),env=p(a.map((t,i)=>Math.max(t,b[i])))
 common('Period (s)','Spectral acceleration (g)',[0,1],[0,1.8],[['Source A',p(a)],['Source B',p(b)],['Envelope',env,'7 5']],{dots:env.map(z=>[...z,2])})
 note='Envelope at 0 / 0.2 / 1 s = '+env.map(z=>dec(z[1],3)).join(' / ')+' g. Only the three computed points have quantitative meaning.';break}
 case 14:{
 const f=x=>Math.log10(.0021*(.25/x)**3),a=.25*Math.cbrt(.0021*v)
 common('PGA (g)','log₁₀ λ (per year)',[.1,.6],[-4,-1],[['Hazard curve',f]],{dots:[[a,f(a)]],shade:(x,y)=>poly([[73,y(f(a))],[x(a),y(f(a))],[x(a),238]],ochreC,2,'none','5 4')})
 note=`λ = ${dec(1/v,6)}/yr. Corresponding PGA ≈ ${dec(a,4)} g. This is an illustrative curve.`;break}
 case 15:{
 let periods=[475,2475,10000],f=(t,r)=>-100*Math.expm1(-t/r)
 common('Exposure (years)','Exceedance (%)',[0,100],[0,20],periods.map(r=>[dec(r)+' yr',t=>f(t,r)]),{marker:v,dots:periods.map((r,i)=>[v,f(v,r),i])})
 note=`Over ${v} years, the respective exceedance probabilities are ${periods.map(r=>dec(f(v,r),3)+'%').join(' · ')}. These probabilities refer to the loading level. Failure is a separate question.`;break}


 case 16:{
 const g=50*sin(v*PI/180),u=75*cos(v*PI/180),x=g+u
 const coil=seq(13,i=>[245+g+(u/13)*i+(i%2?12:-12),210-i*8])
 pic=graph(sline(310,8,310,293,purpleC,1.5,'5 4')+sline(150+g,223,470+g,223,inkC,8)+poly([[245+g,223],...coil,[245+x,102]],tealC,3)+sline(380+g,223,380+g,167)+sline(380+x,102,380+x,144)+sline(361+x,144,399+x,144,ochreC,4)+poly([[361+x,129],[361+g,173],[399+g,173],[399+x,129]],inkC,2)+`<rect x="${200+x}" y="46" width="220" height="56" rx="8" fill="${tealC}"/>`+slabel(310+x,80,'m · Mass','var(--paper)')+slabel(310+x,30,'x = '+dec(x/5)+' mm')+slabel(310+g,250,'Base  ·  ug = '+dec(g/5)+' mm')+slabel(90,147,'Spring k',tealC)+slabel(535,147,'Damper c',ochreC))
 note=`u = x − ug = ${dec(x/5)} − (${dec(g/5)}) ≈ ${dec(u/5)} mm. Spring deformation follows u.`;break}
 case 17:{
 let z=v/100,w=2*PI,d=sq(Math.abs(1-z*z)),f=t=>z===1?10*(1+w*t)*Math.exp(-w*t):z<1?10*Math.exp(-z*w*t)*(cos(d*w*t)+z/d*sin(d*w*t)):5*((1+z/d)*Math.exp((-z+d)*w*t)+(1-z/d)*Math.exp((-z-d)*w*t))
 common('Time (s)','Displacement (mm)',[0,4],[-10,10],[['u(t)',f],...(z<1?[['Upper envelope',seq(201,i=>{const b=-Math.log(d)/(z*w||1),t=b+(4-b)*i/200;return [t,10/d*Math.exp(-z*w*t)]}),'5 5']]:[])])
 note=`${v===0?'Undamped':v<100?'Underdamped':v===100?'Critically damped':'Overdamped'}. At t = 1 s, u = ${dec(f(1),3)} mm.`;break}
 case 18:{
 const w=2*PI,d=.05,r=sq(1-d*d),a=t=>10*(-cos(w*t)+Math.exp(-d*w*t)*(cos(w*r*t)+d/r*sin(w*r*t)))
 const end=a(v),vel=-10*w/r*Math.exp(-d*w*v)*sin(w*r*v),free=t=>Math.exp(-d*w*t)*(end*cos(w*r*t)+(vel+d*w*end)/(w*r)*sin(w*r*t))
 const pts=seq(1321,i=>[i/60,i/60<v?a(i/60):free(i/60-v)])
 common('Time (s)','u / (P₀/k)',[0,22],[-11,11],[['Response from rest',pts],['Steady limit',[[0,10],[v,10]],'5 4']],{marker:v});note='Loading stops at '+v+' s. The peak magnitude is about '+dec(Math.max(...pts.map(a=>Math.abs(a[1]))))+' times the static displacement. Steady resonant gain is 10.';break}
 case 19:{
 const alias=v>10?20-v:v
 common('Time (s)','Normalized amplitude',[0,.5],[-1,1],[['Input wave',t=>cos(2*PI*v*t)],['Sampled alias',t=>cos(2*PI*alias*t),'6 4']],{dots:seq(11,i=>[i/20,cos(2*PI*i*v/20),3])})
 note='The dots are recorded samples. Apparent frequency is '+dec(alias)+' Hz. '+(v>10?'The true frequency exceeds the recoverable band.':'The signal lies at or below the Nyquist limit.');break}
 case 20:{
 let data=seq(99,i=>[.04+i*.02,...response(.04+i*.02,v/100)]),p=Math.max(...seq(801,i=>Math.abs(agPulse(i*.005)))),peak=data.reduce((a,b)=>a[1]>b[1]?a:b)
 pic=lines('Time (s)','Ground acceleration (g)',[0,4],[-.25,.25],[['Synthetic pulse',agPulse]])+lines('Period T (s)','Peak response (g)',[0,2],[0,Math.ceil(peak[1]*11)/10],[['PSA',data.map(([x,y])=>[x,y])],['Absolute Sa',data.map(([x,_,y])=>[x,y]),'5 5'],['PGA',()=>p,'4 4']],{dots:[[peak[0],peak[1]],[data[31][0],data[31][1],1]],marker:.66})
 note='PGA = '+dec(p,3)+' g. The vertical line marks T = 0.66 s. The largest PSA on this 99-period grid is '+dec(peak[1],3)+' g at T = '+dec(peak[0])+' s. Damping changes the oscillator response while the input stays fixed.';break}
 case 21:{
 const avg=30/(10/v+20/300)
 pic=graph(`<rect x="90" y="43" width="480" height="70" fill="var(--tint)"/><rect x="90" y="113" width="480" height="140" fill="var(--soft)"/>`+slabel(45,26,'z (m)')+slabel(541,24,'Vs (m/s)')+seq(4,i=>slabel(55,48+70*i,i*10)).join('')+seq(5,i=>slabel(90+120*i,275,i*100)).join('')+sline(90,113,570,113,gridC)+poly([[90+1.2*v,43],[90+1.2*v,113],[450,113],[450,253]],tealC,4)+sline(90+avg*1.2,43,90+avg*1.2,253,ochreC,3,'6 5')+slabel(115,83,'Layer 1',inkC,'start')+slabel(115,184,'Layer 2',inkC,'start'),['Interval Vs','Vs30'])
 note='Travel time over 30 m = '+dec(30/avg,4)+' s. Vs30 = '+dec(avg)+' m/s. Thickness-weighted arithmetic mean = '+dec((10*v+6000)/30)+' m/s.';break}
 case 22:{
 const f=t=>800*t/(1+10*t),m=800/(1+10*v)**2,l=t=>f(v)+m*(t-v)
 common('γ (%)','τ (kPa)',[0,.4],[0,80],[['Backbone',f],['Secant',[[0,0],[v,f(v)]]],['Tangent',[[Math.max(0,v-.12),l(Math.max(0,v-.12))],[Math.min(.4,v+.12),l(Math.min(.4,v+.12))]],'6 4']],{dots:[[v,f(v)]]})
 note=`τ = ${dec(f(v))} kPa · Gsec = ${dec(f(v)/v/10)} MPa · Gtan = ${dec(m/10)} MPa.`;break}
 case 23:{
 const pts=seq(241,i=>[.1*sin(i*PI/120),50*(sin(i*PI/120)+2*v/100*cos(i*PI/120))])
 common('Strain γ (%)','Stress τ (kPa)',[-.12,.12],[-60,60],[['Hysteresis loop',pts],['Secant',[[-.1,-50],[.1,50]],'4 4']],{shade:(x,y)=>poly(pts.map(([a,b])=>[x(a),y(b)]),'none',0,'var(--shade)')+poly([[x(0),y(0)],[x(.1),y(0)],[x(.1),y(50)],[x(0),y(0)]],ochreC,1.2,'none','4 4')})
 note=`The dashed triangle gives Ws = 25 J/m³. Loop area = 4π × ${dec(v/100,3)} × 25 = ${dec(PI*v)} J/m³.`;break}
 case 24:{
 const f=x=>.8-.06*Math.log(x/100)
 common('p′ (kPa)','Void ratio e',[25,425],[.5,1.1],[['Critical state',f],['Offset ψ',[[200,f(200)],[200,v]]]],{dots:[[200,v,1],[200,f(200)]]})
 note=`e_cs ≈ ${dec(f(200),4)}. ψ ≈ ${dec(v-f(200),4)}. ${v>f(200)?'Above the CSL, which suggests a contractive tendency.':'Below the CSL, which suggests a dilative tendency.'} Confirm with measured strains and stress paths.`;break}
 case 25:{
 const a=[[5,.28],[10,.23],[20,.18],[40,.15]],f=n=>{let i=n<=10?0:n<=20?1:2;let [l,h]=[a[i],a[i+1]];return l[1]*(h[1]/l[1])**(Math.log(n/l[0])/Math.log(h[0]/l[0]))}
 common('Cycles N','CRR',[4,44],[.1,.3],[['Log–log interpolation',seq(201,i=>[5+i*35/200,f(5+i*35/200)])]],{dots:[...a,[v,f(v),1]],marker:v})
 note='At '+v+' cycles, CRR ≈ '+dec(f(v),4)+'. For σ′v0 = 200 kPa the shear amplitude is '+dec(200*f(v))+' kPa.';break}
 case 26:{
 const f=t=>oneLayer(t).gain,g=t=>oneLayer(t,76,.05).gain
 common('Frequency (Hz)','Surface / rock outcrop',[0,5],[0,7],[['Undamped',f],['5% damping',g]],{marker:v,dots:[[v,f(v)],[v,g(v),1]]})
 note='Gain at '+dec(v)+' Hz is '+dec(f(v),3)+' without damping and '+dec(g(v),3)+' at 5% damping. The two ideal peaks are at 1.25 and 3.75 Hz.';break}
 case 27:{
 const a=iterate(v),last=a.at(-1),b=a.map(([i,g,d,y,p])=>[i,p])
 pic=lines('Iteration','Surface amplitude (g)',[1,1+4*Math.ceil((a.length-1)/4)],[0,.6],[['Surface amplitude',b],['Outcrop',()=>v,'5 5']],{dots:b})+table(['Pass','G (MPa)','ξ (%)','γmax (%)','Surface (g)'],a.map(r=>r.map((k,i)=>dec(k,[0,3,3,5,5][i]))))
 const {profile}=oneLayer(1.25,last[1],last[2]/100,v)
 pic+=`<p class="minihead">Final depth profiles</p>`+table(['z (m)','A (g)','γ (%)','τ (kPa)'],[0,10,20,30,40].map(z=>{let [a,y]=profile(z);return [z,dec(a,4),dec(y*100,5),dec(last[1]*1e3*Math.hypot(1,last[2]/50)*y,2)]}))
 note=`${last[0]<50?'Stopping criteria met':'Check convergence after 50 iterations'}. G = ${dec(last[1])} MPa, damping = ${dec(last[2],3)}%, surface amplitude = ${dec(last[4],4)} g. At the free surface, τ = 0 even when acceleration is large.`;break}
 case 28:{
 let f=r=>76*sq(1-r),s=r=>.4*f(r)
 common('Pressure ratio ru','Modulus (MPa)',[0,1],[0,80],[['Current Gmax',f],['Gsec = 0.4 Gmax',s]],{dots:[[v,f(v)],[v,s(v),1]],marker:v})
 note=`σ′v = ${dec(200*(1-v))} kPa · Gsec = ${dec(s(v))} MPa · Vs = ${dec(sq(1e6*s(v)/1900))} m/s · T ≈ ${dec(160/sq(1e6*s(v)/1900),3)} s.`;break}
 case 29:{
 let o=f=>.30/oneLayer(f).gain,i=f=>o(f)/2,w=f=>.30*oneLayer(f).within
 common('Frequency (Hz)','Amplitude (g)',[0,2.5],[0,.32],[['Outcrop',o],['Incident',i],['Within',w,'6 5']],{marker:v,dots:[[v,o(v)],[v,i(v),1],[v,w(v),2]]})
 note=`Outcrop = ${dec(o(v),5)} g · Incident = ${dec(i(v),5)} g · Within = ${dec(w(v),5)} g. Outcrop phase relative to the surface is ${dec(oneLayer(v).phase)}°. Each amplitude describes one harmonic component.`;break}
 case 30:{
 const p=v*PI/180,f=t=>.6*sin(2*PI*t),g=t=>.35*sin(2*PI*t+p/2),h=t=>.1*sin(2*PI*t+p),m=t=>.2*f(t)+.3*g(t)+.5*h(t)
 common('Time (s)','Acceleration (g)',[0,1],[-.6,.6],[['Zone 1',f,'',1.8],['Zone 2',g,'',1.8],['Zone 3',h,'',1.8],['Mass average',m,'',4]])
 note='Peak of mass-average acceleration = '+dec(Math.hypot(m(0),m(.25)),4)+' g. The weighted sum of the individual peaks stays at 0.275 g. They coincide for zero phase offset.';break}
 }
 const extra=moreDrawing(id,v)
 return (id===8?extra+pic:pic+extra)+`<p class="finding">${note}</p>`+stepsForPlot(id,v)
}
function plate(id){
 const [title,label,unit,min,max,step,start,desc]=diagrams[id-1]
 return `<section id="figure" class="figure box" data-figure="${id}"><div class="between"><div class="kicker">${icon('chart',19)} Interactive figure</div><button data-original="${id}" class="link">Reset</button></div><h3>${title}</h3><p>${desc}</p>
 <label><span>${label}</span><strong>${dec(start,3)} ${unit}</strong><input type="range" aria-label="${label}" min="${min}" max="${max}" step="${step}" value="${start}"></label>
 <label class="plotZoom"><input type="checkbox"> Enlarge figure</label><div class="livefig">${drawLesson(id,start)}</div></section>`
}
function updateDiagram(el,reset=false){
 const id=+el.dataset.figure,range=el.querySelector('input'),d=diagrams[id-1]
 if(reset)range.value=d[6]
 el.querySelector('strong').textContent=dec(+range.value,3)+' '+d[2]
 el.querySelector('.livefig').innerHTML=drawLesson(id,+range.value)
}


