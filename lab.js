const labs=[
 {id:5,name:"Seismic moment and magnitude",note:"Use representative rigidity and average slip over a rectangular rupture.",fields:[["Rigidity μ (GPa)",30],["Rupture area (km²)",200],["Slip D (m)",0.5]],run:(g,a,d)=>{
  const M=g*a*d*1e15,mw=2/3*(Math.log10(M)-9.1)
  return [["Seismic moment M₀",M,"N·m"],["Magnitude Mw",mw,""],["Estimated energy",10**(1.5*mw+4.8),"J"]]}},
 {id:7,name:"Layer frequency",note:"One uniform layer over a fixed base. Enter the velocity at the state of interest.",fields:[["Thickness H (m)",40],["Velocity Vs (m/s)",200],["Density ρ (kg/m³)",1900]],run:(h,v,d)=>[["Frequency f₀",v/(4*h),"Hz"],["Period T₀",4*h/v,"s"],["Impedance Z",v*d/1e6,"MPa·s/m"]]},
 {id:10,name:"Record scaling",note:"Scale the amplitudes at one target period while retaining the original time axis.",fields:[["Original PSA (g)",0.32],["Target PSA (g)",0.48],["Original PGA (g)",0.2],["Original Arias intensity (m/s)",0.4]],run:(s,t,a,i)=>[["Scale factor s",t/s,""],["Scaled PGA",a*t/s,"g"],["Scaled Arias intensity",i*(t/s)**2,"m/s"]]},
 {id:14,name:"Exceedance probability",note:"Stationary Poisson model. Use the return period of the selected motion level.",fields:[["Return period (years)",475],["Exposure (years)",50]],run:(r,t)=>[["Annual rate λ",1/r,"/yr"],["Exceedance probability",100*(-Math.expm1(-t/r)),"%"],["Expected count",t/r,"events"]],
 curve:([r,t])=>({max:2*t,x:'Time (years)',y:'Probability (%)',f:x=>100*(-Math.expm1(-x/r)),pos:t})},
 {id:16,name:"SDOF oscillator",note:"Linear spring and viscous damper. Stiffness is converted from MN/m to N/m.",fields:[["Mass m (kg)",20000],["Stiffness k (MN/m)",8],["Damping ξ (%)",5,0,100]],run:(m,k,x)=>{
 let w=Math.sqrt(1e6*k/m);return [["Period Tₙ",2*Math.PI/w,"s"],["Frequency fₙ",w/(2*Math.PI),"Hz"],["Damping coefficient c",2*m*w*x/100,"N·s/m"]]}},
 {id:18,name:"Resonance",note:"Steady response under harmonic forcing. The graph shows magnification against frequency ratio.",fields:[["Frequency ratio r = f / fₙ",1,0,4],["Damping ξ (%)",5,0.5,100]],run:(r,x)=>[["Magnification DMF",dmf(r,x),""],["Transmissibility",dmf(r,x)*Math.hypot(1,2*r*x/100),""],["Phase lag",Math.atan2(2*x*r/100,1-r*r)*180/Math.PI,"°"]],
 curve:([r,x])=>({max:Math.max(2,Math.ceil(r)),x:'Frequency ratio r',y:'DMF',f:t=>dmf(t,x),pos:r})},
 {id:20,name:"PSA, PSV and Sd",note:"Quantities refer to the same oscillator and damping. Gravity is 9.81 m/s². = 9,81 m/s².",fields:[["Period T (s)",0.66],["PSA (g)",0.8]],run:(t,a)=>{
 const w=2*Math.PI/t;return [["Angular frequency",w,"rad/s"],["Pseudo velocity PSV",a*9.81/w,"m/s"],["Displacement Sd",9810*a/w**2,"mm"]]}},
 {id:21,name:"Shear modulus Gmax",note:"Small-strain isotropic elasticity. Use mass density in kg/m³.",fields:[["Density ρ (kg/m³)",1900],["Velocity Vs (m/s)",200],["Poisson ratio ν",0.3,-0.99,0.4999]],run:(d,v,n)=>{
 const g=d*v**2/1e6;return [["Modulus Gmax",g,"MPa"],["Modulus E",2*g*(1+n),"MPa"],["Velocity Vp",v*Math.sqrt(2*(1-n)/(1-2*n)),"m/s"]]}},
 {id:22,name:"Modulus reduction",note:"Hardin–Drnevich hyperbola. Enter both strains as percentages.",fields:[["Gmax (MPa)",80],["Shear strain γ (%)",0.15,0,20],["Reference γr (%)",0.1]],run:(g,y,r)=>[["Secant modulus",g/(1+y/r),"MPa"],["Tangent modulus",g/(1+y/r)**2,"MPa"],["Shear stress τ",g/(1+y/r)*10*y,"kPa"]],
 curve:([g,y,r])=>({max:Math.max(r*5,y*1.3),x:'Shear strain γ (%)',y:'G / Gmax',f:t=>1/(1+t/r),pos:y})},
 {id:24,name:"Cyclic DSS",note:"Total vertical stress is constant. If the calculated ratio exceeds one, review the assumed effective contact stress.",fields:[["Initial σ′v0 (kPa)",200],["Amplitude τ (kPa)",40,0],["Excess pressure (kPa)",150,-1e6]],run:(s,t,u)=>[["CSR",t/s,""],["Pressure ratio ru",u/s,""],["Effective stress σ′ᵥ",s-u,"kPa"]]},
 {id:26,name:"SH wave transmission",note:"Normal incidence from medium 1 to medium 2 across a bonded, lossless interface.",fields:[["Impedance Z₁ (MPa·s/m)",2.5],["Impedance Z₂ (MPa·s/m)",0.38]],run:(a,b)=>{
 const r=(a-b)/(a+b);return [["Reflection R",r,""],["Transmission T",1+r,""],["Energy transmitted",100*(1-r*r),"%"]]}},
 {id:29,name:"Absorbing base",note:"Vertical SH wave and the viscous base of Lesson 29. Enter outcrop peak velocity in m/s.",fields:[["Density ρ (kg/m³)",2600],["Velocity Vs (m/s)",1200],["Outcrop PGV (m/s)",0.25,0]],run:(d,v,p)=>[["Incident PGV",p/2,"m/s"],["Impedance",d*v/1e6,"MPa·s/m"],["Peak applied traction",d*v*p/1e3,"kPa"]]},
 {id:30,name:"Wave propagation mesh",note:"Estimate an initial element size from the shortest wavelength. Refine the mesh and time step to check convergence.",fields:[["Minimum Vs (m/s)",150],["Highest frequency (Hz)",10],["Elements per wavelength",10,2,1000]],run:(v,f,n)=>[["Shortest wavelength",v/f,"m"],["Mesh size h",v/f/n,"m"],["Half mesh size",v/f/n/2,"m"]]}
]
function dmf(r,x){return 1/Math.hypot(1-r*r,2*x*r/100)}
const num=n=>n!==0&&(Math.abs(n)<0.0001||Math.abs(n)>=1e8)?n.toExponential(3):n.toLocaleString('en-US',{maximumSignificantDigits:5})
function plot({max,x,y,f,pos}){
 const pts=Array.from({length:601},(_,i)=>i*max/600)
 pts.push(pos);pts.sort((a,b)=>a-b)
 const peak=Math.max(...pts.map(f))
 if(!(peak>0)||!Number.isFinite(peak))return ''
 const X=t=>67+462*t/max,Y=t=>178-140*f(t)/peak
 const tick=t=>Number(t.toPrecision(3)).toString()
 return `<svg role="img" aria-label="${y} versus ${x}" class="curve" viewBox="0 0 565 235"><text x="67" y="20">${y}</text>
 ${[0,0.5,1].map(k=>`<path stroke="var(--line)" d="M67 ${178-140*k}h462"/><text text-anchor="end" x="61" y="${183-140*k}">${tick(k*peak)}</text>`).join('')}
 ${[0,.25,.5,.75,1].map(k=>`<text x="${X(k*max)}" y="199" text-anchor="middle">${tick(k*max)}</text>`).join('')}
 <text x="298" y="226" text-anchor="middle">${x}</text><path d="M${pts.map(t=>X(t).toFixed(2)+' '+Y(t).toFixed(2)).join('L')}" stroke="var(--teal)" stroke-width="3" fill="none"/><path stroke="var(--ink)" stroke-dasharray="4 4" d="M${X(pos)} 178V${Y(pos)}"/><circle cx="${X(pos)}" cy="${Y(pos)}" r="5" fill="var(--ink)"/></svg>`
}
function labHTML(l,compact=false){
 return `<div class="lab box" data-lab="${l.id}"><div class="between"><h${compact?3:2}>${l.name}</h${compact?3:2}><button class="link" data-reset="${l.id}">Reset</button></div><p>${l.note}</p>
 <div class="fields">${l.fields.map(([label,d])=>`<label>${label}<input type="text" inputmode="decimal" autocomplete="off" value="${String(d)}"></label>`).join('')}</div>
 <div class="answer" aria-live="polite"></div><div class="plot"></div>
 ${compact?'':`<a class="link" href="#lesson/${l.id}">${icon('book',17)} Read Lesson ${pad(l.id)} · ${lessons[l.id-1].vi}</a>`}</div>`
}
function compute(el,reset=false){
 const lab=labs.find(l=>l.id===+el.dataset.lab)
 let err=''
 const a=[...el.querySelectorAll('input')].map((input,i)=>{
  const [name,d,min,max=1e10]=lab.fields[i]
  if(reset)input.value=String(d)
  const s=input.value.trim().replace(',','.'), v=Number(s)
  const ok=/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(s)&&Number.isFinite(v)&&(min==null?v>0:v>=min)&&v<=max
  if(!ok&&!err)err=name+' requires '+(min==null?'a positive number':'a value from '+num(min))+(max<1e10?' to '+num(max):'')+'. Omit thousands separators.'
  input.setAttribute('aria-invalid',String(!ok));return v
 })
 const ans=err?[]:lab.run(...a)
 if(ans.some(v=>!Number.isFinite(v[1])))err='Value outside the calculation range. Check the inputs.'
 el.querySelector('.answer').innerHTML=err?`<p class="err">${err}</p>`:ans.map(([k,v,u])=>`<div><small>${k}</small><b>${num(v)} <em>${u}</em></b></div>`).join('')
 el.querySelector('.plot').innerHTML=lab.curve&&!err?plot(lab.curve(a)):''
}

