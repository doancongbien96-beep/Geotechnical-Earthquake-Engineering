'use strict'
function readPlot(id,v){
 const d=dec,x=d(v,3),a=v*PI/180
 switch(id){
 case 1:{
 const r=Math.hypot(40,v)
 return [`Project the hypocenter vertically onto the surface. The horizontal leg is 40 km. Depth is ${x} km.`,`R² = 40² + ${x}² = ${d(r*r)} km². Taking the square root gives ${d(r,3)} km.`,`At 5 km/s, straight-line P travel time = ${d(r/5,3)} s. A model requiring Rrup needs distance to the closest point of the rupture.`]}
 case 2:{
 const c=200-v,p=c-50
 return [`C′ = (300 + 100)/2 − ${x} = ${d(c)} kPa. Both principal stresses drop equally, so the radius stays at 100 kPa.`,`Use twice the 60° rotation. Normal stress = ${d(c)} + 100 cos 120° = ${d(p)} kPa. Shear magnitude = 100 sin 120° ≈ 86.60 kPa.`,`Strength = 10 + ${d(p)} tan 30° ≈ ${d(10+p/sq(3))} kPa. Higher water pressure shifts the circle left and reduces friction.`]}
 case 3:return [`Measure clockwise from north to get ${x}°. The opposite end is another 180° around the circle.`,`Rotate by 90° and reduce modulo 180°. The other strike is ${(v+90)%180}°. Compression and dilation alternate.`,`A mapped fault striking ${x}° supports the first candidate. The polarity pattern alone leaves two possibilities.`]
 case 4:return [`Horizontal slowness p = sin(${x}°)/300 = ${d(1000*sin(a)/300,4)} s/km.`,`Multiply by 600 m/s. The sine required in layer 2 is ${d(2*sin(a),4)}.`,v<=30?`The angle to the normal is ${d(Math.asin(2*sin(a))*180/PI)}°. At 30° incidence the transmitted ray grazes the boundary.`:'The required sine exceeds one. The transmitted field decays away from the boundary.']
 case 5:return [`Magnitude difference = ${x} − 6 = ${d(v-6)}.`,`Subtract the two log energy equations. The intercept cancels, leaving log₁₀(E/E₆) = ${d(1.5*(v-6))}.`,`Take 10 to that power. The ratio is ${d(10**(1.5*(v-6)),4)}. Equal magnitude increments give equal multipliers.`]
 case 6:{
 const w=2*PI*v
 return [`A = 0.20 × 9.81 = 1.962 m/s². Angular frequency = 2π × ${x} = ${d(w,3)} rad/s.`,`Integration divides harmonic amplitude by ω. Peak speed = ${d(1.962/w,4)} m/s.`,`Divide again. Peak displacement = ${d(1962/w**2,3)} mm. This assumes steady sinusoidal motion.`]}
 case 7:return ['At 0.125 s the first component is 0.15 sin(π/2) = 0.15 g.',`The second is 0.06 sin(2π × ${x} × 0.125) = ${d(.06*sin(.25*PI*v),4)} g.`,`The signed sum is ${d(.15+.06*sin(.25*PI*v),4)} g. Only a shared peak would justify adding both peak amplitudes.`]
 case 8:return ['The normalized squared-acceleration integral is 0.10² × 2 + 0.20² × 3 = 0.14 s.','At 5% the accumulated area is 0.007 s. Divide by 0.01 to get 0.70 s.',`At 95%, subtract 0.02 s from 0.133 s. The remaining 0.113/0.04 = 2.825 s lies inside packet two, which starts at ${d(2+v)} s. D5–95 = ${d(4.125+v,3)} s.`]
 case 9:return ['For the two packets, original CAV = (0.10 × 2 + 0.20 × 3) × 9.81 = 7.848 m/s.',`The original Arias intensity is π × 9.81 × 0.14/2 = ${d(PI*9.81*.07,4)} m/s.`,`At scale ${x}, CAV = ${d(7.848*v,4)} m/s and Arias intensity = ${d(PI*9.81*.07*v*v,4)} m/s. Thresholded CAV requires rechecking each window.`]
 case 10:{
 const b=1/(1+v**8)
 return [`At 1 Hz the ratio of cutoff to signal frequency is ${x}. The exponent is 2 × 4 = 8.`,`Single-pass gain = 1/√(1 + ${x}⁸) = ${d(sq(b),4)}.`,`Two passes give ${d(b,4)}. At the cutoff the gain is 0.5. Check the effect on the periods needed for analysis.`]}
 case 11:{
 const rate=10**(-1-v)
 return [`At M = 5, log₁₀ ν = −1. The intercept a = −1 + 5 × ${x} = ${d(5*v-1)}.`,`At M = 6, log₁₀ ν = −1 − ${x}. Rate = ${d(rate,6)}/year.`,`The average interval is ${d(1/rate)} years. A larger slope reduces the rate of larger earthquakes at this fixed anchor.`]}
 case 12:{
 const y=.2*Math.exp(.5*v)
 return [`Begin at ln(0.20) = ${d(Math.log(.2),4)} in g units.`,`Add εσ = ${d(v*.5,3)}. Exponentiate the result to obtain ${d(y,4)} g.`,'The shaded right tail is conditional exceedance probability for one scenario. At ε = 0 it is 50%.']}
 case 13:{
 const scale=Math.exp(v*.5)
 return [`With equal σ = 0.50 the multiplier for both sources is exp(0.50 × ${x}) = ${d(scale,4)}.`,`At 0.2 s, A gives ${d(.65*scale,3)} g and B gives ${d(.42*scale,3)} g. Keep A.`,`At 1 s, A gives ${d(.22*scale,3)} g and B gives ${d(.36*scale,3)} g. Keep B. With unequal σ, recheck the controlling source at each percentile.`]}
 case 14:{
 const b=Math.cbrt(.0021*v)
 return [`A return period of ${x} years requires λ = ${d(1/v,7)} per year.`,`Invert the power law. The ratio to 0.25 g is the cube root of 0.0021 × ${x} = ${d(.0021*v,6)}.`,`Multiply 0.25 by ${d(b,4)} for ${d(.25*b,4)} g. This particular curve is illustrative.`]}
 case 15:return [`On the 2,475-year curve the expected count is ${x}/2,475 = ${d(v/2475,6)}.`,`The probability of zero exceedances is exp(−${x}/2,475) = ${d(Math.exp(-v/2475),6)}.`,`The complement is ${d(-100*Math.expm1(-v/2475),4)}%. Compare all three curves at this same exposure.`]
 case 16:return [`At θ = ${x}°, base displacement is 10 sin θ = ${d(10*sin(a))} mm.`,`Relative displacement is 15 cos θ = ${d(15*cos(a))} mm.`,`Their signed sum gives x = ${d(10*sin(a)+15*cos(a))} mm. Only the relative component stretches the spring.`]
 case 17:{
 const z=v/100,w=2*PI,r=sq(Math.abs(1-z*z))
 return [`Tₙ = 1 s gives ωₙ = 2π rad/s. The damping ratio as a fraction is ${d(z,3)}.`,z<1?`ωd = ${d(w*r,4)} rad/s. The exponential factor after 1 s is ${d(Math.exp(-z*w),4)}.`:z===1?'The roots coincide. The solution is 10(1 + 2πt) exp(−2πt) mm.':`The real roots are ${d(w*(-z+r),3)} and ${d(w*(-z-r),3)} per second.`,'The release has zero initial speed. Check that the curve begins horizontally, then compare the time to return near zero.']}
 case 18:{
 const w=2*PI,r=sq(1-.05**2),c=Math.exp(-.05*w*v)
 return ['The forcing is resonant. The steady displacement gain is 1/(2 × 0.05) = 10.',`After ${x} cycles, the transient exponential factor is ${d(c,4)}. The damped frequency is ${d(w*r,4)} rad/s.`,`The normalized displacement when forcing stops is ${d(10*(-cos(w*v)+c*(cos(w*r*v)+.05/r*sin(w*r*v))),4)}. Continue from this displacement and its velocity to find the largest response.`]}
 case 19:return [`At 20 samples/s the first sample after t = 0 is cos(2π × ${x} × 0.05) = ${d(cos(PI*v/10),4)}.`,`The apparent frequency is ${d(v>10?20-v:v)} Hz. Check the dots rather than the curves between them.`,'A continuous record allows many possible paths through the same dots. An anti-alias filter must act before downsampling.']
 case 20:{
 const w=2*PI/.66,[p,b]=response(.66,v/100),sd=9.81*p/(w*w)
 return [`At T = 0.66 s, ωₙ = ${d(w,4)} rad/s. For ${x}% damping, c/m = ${d(2*w*v/100,4)} per second.`,`At 0.005 s intervals, solve for eight seconds. The largest relative displacement is ${d(sd*1000,3)} mm.`,`PSA = ωₙ² Sd / 9.81 = ${d(p,5)} g. The largest absolute acceleration is ${d(b,5)} g. The two maxima are evaluated independently.`]}
 case 21:{
 const t=10/v+20/300
 return [`Top-layer time = 10/${x} = ${d(10/v,5)} s.`,`Add 20/300 s to get ${d(t,5)} s through 30 m.`,`Vs30 = 30/${d(t,5)} ≈ ${d(30/t)} m/s. This preserves travel time through both layers.`]}
 case 22:{
 const r=v/.10
 return [`Convert ${x}% to ${d(v/100,5)}. The ratio to 0.10% is ${d(r)}.`,`Gsec = 80/(1 + ${d(r)}) = ${d(80/(1+r))} MPa. Multiplying by strain gives ${d(800*v/(1+r))} kPa.`,`The local tangent is 80/(1 + ${d(r)})² = ${d(80/(1+r)**2)} MPa. It describes an additional small increment.`]}
 case 23:return ['The reference triangle is ½ × 50,000 × 0.001 = 25 J/m³.',`At ${x}% damping the loop dissipates 4π × ${d(v/100,4)} × 25 = ${d(PI*v,4)} J/m³.`,`The loss modulus is 2ξG′ = ${d(v)} MPa. Increasing loss widens this ellipse without changing the secant.`]
 case 24:{
 const cs=.8-.06*Math.log(2)
 return ['Use the same mean effective stress for the soil state and critical state.',`At 200 kPa, e_cs = 0.80 − 0.06 ln 2 = ${d(cs,5)}.`,`The vertical offset ψ = ${x} − ${d(cs,5)} = ${d(v-cs,5)}. Check the inferred tendency against an actual test.`]}
 case 25:{
 const [[n,c],[m,b]]=(v<=10?[[5,.28],[10,.23]]:v<=20?[[10,.23],[20,.18]]:[[20,.18],[40,.15]])
 const w=Math.log(v/n)/Math.log(m/n)
 return [`Use the interval from ${n} to ${m} cycles, with resistances ${c} and ${b}.`,`Logarithmic fraction = ln(${x}/${n}) / ln(${m}/${n}) = ${d(w,4)}.`,`CRR = ${c} × (${b}/${c}) raised to this fractional power = ${d(c*(b/c)**w,4)}. Multiply by initial effective vertical stress for the equivalent amplitude.`]}
 case 26:{
 const b=2*PI*v*40/200
 return [`kH = 2π × ${x} × 40/200 = ${d(b,4)} radians.`,`With α = 0.152, the undamped denominator magnitude is √(cos² kH + α² sin² kH) = ${d(Math.hypot(cos(b),.152*sin(b)),5)}.`,`Its reciprocal gives ${d(oneLayer(v).gain,4)}. The second curve uses complex stiffness at 5% damping. This is a harmonic gain.`]}
 case 27:{
 const arr=iterate(v),r=arr[0],last=arr.at(-1)
 return [`Start with G = 76 MPa and 2% damping. At ${x} g the first mid-depth peak strain is ${d(r[3],5)}%.`,`Multiply by 0.65 to obtain ${d(.65*r[3],5)}%. Next G = 76/(1 + γeff/0.10%) = ${d(76/(1+6.5*r[3]),3)} MPa.`,`After ${last[0]} passes the surface amplitude is ${d(last[4],5)} g. The gain is ${d(last[4]/v,3)}. Read stress and strain in the depth profiles below the table.`]}
 case 28:{
 const w=sq(.4*76e6*sq(1-v)/1900)
 return [`Remaining effective stress = 200 × (1 − ${x}) = ${d(200*(1-v))} kPa.`,`Gmax = 76√(1 − ${x}) = ${d(76*sq(1-v),3)} MPa. Apply the assumed 0.40 reduction factor.`,`The compatible speed is ${d(w,3)} m/s. The quarter-wave period for 40 m is ${d(160/w,3)} s. This is a state estimate, not a coupled solution.`]}
 case 29:{
 const b=2*PI*v*40/200,h=oneLayer(v)
 return [`At ${x} Hz, kH = ${d(b,4)} radians. Hold the surface amplitude at 0.30 g.`,`Multiply 0.30 g by the complex denominator. Outcrop magnitude = ${d(.3/h.gain,5)} g. Halve this to get the incident amplitude.`,`The buried magnitude is 0.30 times the absolute cosine of kH = ${d(.30*h.within,5)} g. Check the sign and phase before reconstructing a history.`]}
 case 30:{
 const A=.12+.105*cos(a/2)+.05*cos(a),B=.105*sin(a/2)+.05*sin(a)
 return [`Weight the amplitudes to obtain 0.120, 0.105 and 0.050 g. Retain phases 0°, ${d(v/2)}° and ${x}°.`,`Expand the three sines. The combined sine coefficient is ${d(A,5)} g and the cosine coefficient is ${d(B,5)} g.`,`Their vector length gives ${d(Math.hypot(A,B),5)} g. Compare this with the phase-independent upper bound of 0.275 g.`]}
 }
}

function stepsForPlot(id,value){
 return `<div class="plotSteps extended"><h3>Calculation at the selected setting</h3><ol>${readPlot(id,value).map(s=>`<li>${escapeText(s)}</li>`).join('')}</ol></div>`
}


// Companion drawings for the quantities otherwise hidden inside a transfer function.
function moreDrawing(id,v){
 if(id===8)return lines('Time (s)','|a| / g',[0,14],[0,.24],[['Two packets',[[0,.1],[2,.1],[2,0],[2+v,0],[2+v,.2],[5+v,.2],[5+v,0],[14,0]]],['0.05 g threshold',t=>.05,'6 5']])
 if(id===9){
  const b=.981,acc=Math.max(0,.2*v*9.81-b),top=.2*acc,ts=.2+top/b
  const D=1000*.5*top*ts
  return `<p class="minihead">How far does a block slide at the same scale factor?</p>`+
   lines('Time (s)','Sliding speed (m/s)',[0,1.2],[0,1.04],[['One-way sliding block',[[0,0],[.2,top],[ts,0],[1.2,0]]]],{marker:.2,shade:(x,y)=>poly([[x(0),238],[x(.2),y(top)],[x(ts),238]],'none',0,'var(--shade)')})+
   `<p>Apply a separate pulse of 0.20 g × ${dec(v)} for 0.20 s with a yield acceleration of 0.10 g. ${top?'At cutoff the sliding speed is '+dec(top,4)+' m/s. The triangular area is ½ × '+dec(ts,4)+' × '+dec(top,4)+' ≈ '+dec(D,2)+' mm after unit conversion.':'The pulse does not exceed the yield acceleration, so no sliding develops.'} Set the scale factor to 1 to check the worked example.</p>`
 }
 if(id===27){
  const [,G,D]=iterate(v).at(-1),{profile}=oneLayer(1.25,G,D/100,v)
  const series=seq(101,j=>{const [A,y]=profile(j*.4);return[A,y*100,G*1e3*Math.hypot(1,D/50)*y]})
  let body=slabel(30,26,'z (m)')
  for(let z=0;z<=40;z+=10)body+=slabel(44,57+z*5,d(z),inkC,'end')+sline(53,52+z*5,602,52+z*5,gridC,1.4)
  function d(x){return dec(x,3)}
  for(let i=0;i<3;i++){
   let x=68+184*i,cap=Math.ceil(Math.max(...series.map(a=>a[i]))*100)/100
   body+=slabel(x+72,26,['A (g)','γ (%)','τ (kPa)'][i],C[i])+sline(x,52,x,252,inkC,1.5)+sline(x+143,52,x+143,252,gridC,1.4)+slabel(x,277,'0')+slabel(x+143,277,d(cap))
   body+=poly(series.map((row,j)=>[x+143*row[i]/cap,52+2*j]),C[i])
   for(let j=0;j<=100;j+=25)body+=spoint(x+143*series[j][i]/cap,52+2*j,C[i],4)
  }
  return `<p class="minihead">Follow the column from 0 to 40 m</p>`+graph(body)+`<p>Each horizontal axis has its own scale. Shear stress vanishes at the free surface. Acceleration has no such constraint.</p>`
 }
 if(id===29){
  const h=oneLayer(v),o=.3/h.gain,f=2*PI*v*.2
  let body=slabel(147,25,'Soil over rock')+slabel(465,25,'Rock outcrop')+
  `<rect x="17" y="74" width="265" height="105" fill="var(--tint)"/><rect x="17" y="179" width="265" height="106" fill="var(--soft)"/><rect x="331" y="179" width="265" height="106" fill="var(--soft)"/>`+
  sline(17,179,282,179)+sline(331,179,596,179)+sline(17,74,282,74,tealC,3)+slabel(150,61,'Surface  ·  0.30 g',tealC)+slabel(43,132,'40 m',inkC,'start')+
  poly(seq(61,i=>[250-93*Math.abs(cos(i*f/60)),74+105*i/60]),ochreC,3)+sline(250,74,250,179,inkC,1,'4 5')+
  slabel(465,146,'Free rock surface')+slabel(465,168,'O = '+dec(o,5)+' g',tealC)+slabel(150,202,'W = '+dec(.3*h.within,5)+' g',ochreC)
  for(const xx of [150,465]){
   body+=sline(xx-31,256,xx-31,217,tealC,3)+poly([[xx-37,224],[xx-31,215],[xx-25,224]],tealC)+slabel(xx-45,240,'I',tealC)+sline(xx+31,217,xx+31,256,purpleC,3)+poly([[xx+25,249],[xx+31,258],[xx+37,249]],purpleC)+slabel(xx+48,240,xx===150?'R':'I',purpleC)+slabel(xx,279,'I = '+dec(o/2,5)+' g')
  }
  return graph(body,['Incident','Amplitude in soil','Reflected'])+'<p>The upward wave is the same in both columns. At right the downward wave matches the incident wave at the free surface. At left the two media must satisfy interface continuity.</p>'
 }
 if(id===30){
  let body=slabel(141,24,'Open pit')+slabel(463,24,'Tailings dam and pond')
  const polyFill=(pts,c)=>poly(pts,inkC,1.6,c)
  body+=polyFill([[11,75],[74,75],[102,121],[135,121],[163,168],[193,168],[220,215],[291,215],[291,262],[11,262],[11,75]],'var(--soft)')
  body+=polyFill([[325,216],[400,216],[463,72],[499,72],[586,216],[610,216],[610,262],[325,262],[325,216]],'var(--soft)')+
  polyFill([[325,113],[445,113],[400,216],[325,216],[325,113]],'var(--tint)')+sline(325,112,445,112,tealC,3)+slabel(370,139,'Pond',tealC)+slabel(142,245,'Rock')+slabel(472,245,'Foundation')
  const phase=(xx,yy,i)=>spoint(xx,yy,C[i],7)+slabel(xx,yy-15,'V'+(i+1),C[i])
  body+=phase(68,75,0)+phase(154,168,1)+phase(233,215,2)+phase(483,72,0)+phase(546,150,1)+phase(594,216,2)
  body+=sline(309,51,309,268,gridC,1.5,'5 5')
  return graph(body,['V1 · 0°','V2 · '+dec(v/2)+'°','V3 · '+dec(v)+'°'],275)+'<p>Use synchronized histories in the upper, middle and lower zones. Weight them by the mass of each zone in the mechanism. Sensor count alone cannot determine the weights. Both sections are schematic.</p>'
 }
 return ''
}


