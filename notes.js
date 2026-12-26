const howTo={
 "f1-0": [
  "Draw a horizontal side R_epi and a perpendicular side h. The straight path is the hypotenuse. Apply Pythagoras and take the positive root.",
  "A station directly over the origin still has R_hyp = h. A finite rupture may come closer than the origin."
 ],
 "f1-1": [
  "At constant speed the wave travels V metres every second. Solving R = Vt for t gives the arrival delay.",
  "At 5 km/s the delay is 42.72/5 = 8.54 s. Through several uniform segments add the individual travel times, not the velocities."
 ],
 "d1-1": [
  "Put two clocks in series. The first measures the delay before radiation from the patch. The second measures propagation to the receiver.",
  "For the first patch sⱼ = 0. For later patches a shorter path to the station can offset part of the delay."
 ],
 "d1-3": [
  "Take the magnitude of the complex crest spectrum and divide by the magnitude at the toe. Common source effects can approximately cancel if the incident motions are comparable.",
  "A large ratio where the toe signal is almost zero can be dominated by noise. Check coherence, time windows and a separate free-field reference."
 ],
 "f2-0": [
  "Use γ = ρg for a uniform material. For a continuous profile replace the sum by the integral of ρg over depth.",
  "400 m of rock at 25 kN/m³ gives 10,000 kPa or 10 MPa. Subtract pore pressure only when effective stress is required."
 ],
 "d2-1": [
  "Replace cos²θ by (1 + cos 2θ)/2, sin²θ by (1 − cos 2θ)/2 and the product by sin 2θ/2. The two coordinates trace a circle.",
  "A real rotation of 45° moves the plotted radius through 90°. At θ = 0, the normal stress is σ₁ and shear vanishes."
 ],
 "d2-2": [
  "Subtract the same pressure from both endpoints. The center shifts to C − u_w while their difference and the radius stay fixed.",
  "If total stresses stay fixed, increasing u moves the circle left toward the friction envelope. Shear on a fixed plane does not change in this operation."
 ],
 "f2-1": [
  "The normal makes 45° + φ′/2 to σ₁. Subtract that from 90° to get the angle of the plane to σ₁.",
  "At φ′ = 30° the plane is 30° to σ₁. With vertical σ₁ its dip is 60°. With horizontal σ₁ in the dip section its dip is 30°."
 ],
 "f3-0": [
  "Divide the force balance by A. If pressure varies, integrate it over the wetted area first.",
  "At σₙ = 300 kPa with u = 100 kPa the contact stress is 200 kPa. If the joint opens, reconsider the contact law."
 ],
 "f3-1": [
  "The resisting force is c′A plus μ times the effective clamping force. Divide by area to obtain the strength envelope.",
  "At a fixed orientation and total stress, a pressure increase of 1 kPa removes tan φ′ kPa of frictional strength."
 ],
 "f3-2": [
  "Start with τ − c′ − μ(σₙ − u). Subtract the old value from the new one. The constant intercept cancels.",
  "A rise in compression acts oppositely to a rise in water pressure. If a source uses tension positive, translate the signs before combining data."
 ],
 "d3-3": [
  "Subtract final stress from initial stress. The result is a stress, not an amount of slip or a travel distance.",
  "Transient strength during slip may fall below the final stress. Dynamic weakening and static stress drop need not coincide."
 ],
 "d3-1": [
  "Form the products sᵢnⱼ and nᵢsⱼ and add them. This makes the tensor symmetric. Its trace is twice M₀s·n, hence zero.",
  "Exchanging slip and normal leaves the tensor unchanged. This explains why a focal mechanism admits two candidate planes."
 ],
 "d4-1": [
  "For longitudinal plane strain the restoring modulus is K + 4G/3. For transverse motion it is G. Dividing each modulus by density gives squared speed, as derived for S in Lesson 21.",
  "K and G positive imply Vp exceeds Vs. A fluid with negligible shear stiffness can carry P waves. A saturated soil can still carry S waves through its grain skeleton."
 ],
 "f4-0": [
  "During one cycle a crest moves a distance VT. Since T = 1/f, divide speed by frequency.",
  "At 5 Hz and Vs = 250 m/s two crests are 50 m apart. The soil particle does not travel 50 m."
 ],
 "f4-2": [
  "Subtract the two arrival equations. The unknown origin time disappears. Divide the measured delay by the extra seconds the S wave takes per unit distance.",
  "1/3.5 − 1/6 = 0.11905 s/km. The delay of 3 s gives 25.2 km. Substituting in either equation gives t₀ = −1.0 s relative to the recording clock."
 ],
 "f4-1": [
  "Continuity of phase along the interface requires identical horizontal slowness for the two waves. Frequency stays fixed, so wavelength changes when speed changes.",
  "A ray entering a faster layer bends away from the normal, except at normal incidence."
 ],
 "d4-3": [
  "Set sin i₂ = 1 in Snell’s law. The inverse sine exists below 90° only when V₂ exceeds V₁.",
  "Above the critical angle that transmitted bulk ray is absent. A field decaying away from the interface can still satisfy the boundary conditions."
 ],
 "f5-0": [
  "With representative rigidity and mean slip, take the common terms outside the area integral. Convert GPa to Pa and km² to m².",
  "Pa × m² × m = N·m. Moment and energy share dimensions but measure different physical quantities."
 ],
 "f5-1": [
  "log₁₀(3 × 10¹⁸) = 18 + log₁₀3 ≈ 18.4771. Subtract 9.1 and multiply by 2/3.",
  "The result is 6.2514, reported as Mw 6.25. To reverse the calculation use M₀ = 10 raised to (1.5 Mw + 9.1)."
 ],
 "d5-1": [
  "Subtract their magnitude equations. The offset cancels. Use the logarithm of a ratio and then take 10 to that power.",
  "An increase of one magnitude unit multiplies moment by 31.62. Doubling moment adds only about 0.201 to Mw."
 ],
 "f5-2": [
  "For the unrounded magnitude above, 1.5 Mw + 4.8 is about 14.177. Raise 10 to this power.",
  "E ≈ 1.50 × 10¹⁴ J. A one-unit increase in Mw gives an estimated ratio of about 31.6. A station PGA ratio still requires path and site information."
 ],
 "d5-3": [
  "Multiply energy per unit moment by the source rigidity. This measures how strongly a source radiates relative to its size.",
  "Apparent stress is distinct from the difference in fault shear stress before and after rupture. Moment alone cannot determine it."
 ],
 "f6-0": [
  "Process the signed histories first. Take absolute values separately and search for the maximum of each column. Preserve the original signs and peak times for later work.",
  "Integrating absolute acceleration would give cumulative absolute velocity. It would erase the braking phases needed for displacement."
 ],
 "d6-1": [
  "An impulse a(s) ds adds velocity. That velocity contributes for the remaining time t − s. Multiply by that time and sum all contributions, then add the initial motion.",
  "A small offset early in a record can have a large displacement effect. A constant offset b produces an error bt²/2."
 ],
 "f6-1": [
  "From the amplitudes D, ωD and ω²D, eliminate D. One division by ω gives velocity. A second gives displacement.",
  "For PGA = 0.20 g = 1.962 m/s², increasing f from 2 to 5 Hz lowers PGD by (5/2)² = 6.25."
 ],
 "d6-3": [
  "Take the dot product of the horizontal acceleration vector and a unit vector in the chosen direction at each instant. Only then search for a peak.",
  "At 0° you recover x. At 90° you recover y. Combining separate component peaks as if simultaneous can overstate the result."
 ],
 "f7-0": [
  "Over a duration D containing N cycles, f = N/D and T = D/N. One cycle sweeps 2π radians, so multiply f by 2π.",
  "Eight cycles in four seconds give f = 2 Hz, T = 0.5 s and ω = 12.57 rad/s. Use ω inside sin(ωt)."
 ],
 "f7-1": [
  "One cycle divided by the window gives the bin spacing. The largest unambiguous band ends at half the sampling rate. Practical measurements need margin below that boundary.",
  "Here Δf = 0.025 Hz and Nyquist is 50 Hz. A 1.25 Hz component is bin 50 counted from zero. Bin 50 and 50 Hz are very different locations."
 ],
 "d7-1": [
  "Write each period as 1/fₖ. Multiply by Cₖ², sum, then divide by the sum of the weights. A uniformly spaced frequency increment cancels.",
  "If one component dominates, the mean approaches its period. Changing the band can change the value even for the same file."
 ],
 "f7-2": [
  "Set H ≈ λ/4. Substitute λ = Vs/f to obtain the first resonance estimate.",
  "With Vs = 200 m/s, f₀ = 200/160 = 1.25 Hz and T₀ = 0.8 s. Lowering Vs shifts this feature toward longer periods."
 ],
 "f8-0": [
  "Divide the running integral by its final value. The common factor π/(2g) in Arias intensity cancels. A uniform amplitude scale also cancels after squaring.",
  "The result grows from zero to one. A flat segment contributes little. The steepest segment is where squared acceleration accumulates rapidly."
 ],
 "f8-1": [
  "Mark 5%, 75% and 95% on the vertical axis. Move across to the curve, down to the time axis, then subtract the first time from the others.",
  "If the crossings are 2.4, 8.6 and 10.8 s, D5–75 is 6.2 s and D5–95 is 8.4 s. The two windows contain 70% and 90% of total Arias intensity."
 ],
 "d8-1": [
  "The fraction of the vertical rise needed is (p − Fⱼ)/(Fⱼ₊₁ − Fⱼ). Move that same fraction of one time step horizontally.",
  "If a plateau already equals the target, select the first attainment. Dividing by a zero increment would have no physical meaning."
 ],
 "d8-4": [
  "A single cycle consumes 1/Nf,i of the assumed capacity. Sum the fractions and equate them to the fraction consumed at one reference amplitude.",
  "This linear rule ignores sequence effects. A different failure strain, material state or loading direction can change the calibration."
 ],
 "f8-2": [
  "Each group contributes its count times its amplitude ratio to the power m. Report the reference stress with the result.",
  "Four cycles at 40 kPa and eight at 20 kPa give 4 + 8(0.5)² = 6 equivalent cycles at 40 kPa when m = 2. The observed count is still 12."
 ],
 "f9-1": [
  "Each velocity increment has magnitude equal to the absolute acceleration area while the sign is fixed. Add the magnitudes, splitting intervals at sign changes.",
  "First second 0.10 g·s, second 0.02 g·s. Total 0.12 g·s = 1.1772 m/s. The final signed velocity increment is zero."
 ],
 "f9-0": [
  "The normalization belongs to the Arias definition motivated by the integrated response of an ideal oscillator family. For a record in g, substitute a = gα. One of the two factors g cancels the denominator.",
  "A double-amplitude copy has four times the IA. This mathematical weighting does not imply four times the damage."
 ],
 "d9-1": [
  "The integrals of 1, x and x² on the unit interval are 1, 1/2 and 1/3. Collect coefficients and multiply by Δt.",
  "Equal endpoints a give a²Δt. Opposite endpoints +a and −a give a²Δt/3. Applying a trapezoid directly to squared endpoints would give a²Δt in the second case."
 ],
 "f9-2": [
  "Integrate corrected acceleration to obtain velocity. Square that velocity and integrate once more. A uniform scale factor s changes SED by s².",
  "The units are m²/s. A residual velocity offset can dominate the tail. This measure has different units from work per unit soil volume."
 ],
 "f9-3": [
  "An increment of shear work per volume is τ dγ. Integrate along loading and unloading. The work returned has the opposite sign. The magnitude of the closed loop is the loss.",
  "Stress in kPa times strain as a ratio gives kJ/m³. Using strain in percent without dividing by 100 inflates the area a hundredfold."
 ],
 "d9-3": [
  "Add the work losses of complete cycles and divide by the reference stress. Compare with a capacity calibrated to the same state, drainage and strain criterion.",
  "For a demand/capacity ratio of 0.867, demand is 86.7% of that specific calibrated capacity. This is not a probability of liquefaction."
 ],
 "f10-0": [
  "Multiply the interval width by its average acceleration and add it to the previous velocity. Repeat using velocities to approximate displacement.",
  "When endpoints have the same constant acceleration this update is exact. Halve the step on a suitable reference signal to check numerical sensitivity."
 ],
 "d10-1": [
  "Two differentiations multiply by (iω)² = −ω². Divide by this factor to invert away from zero frequency.",
  "A noise component at 0.1 Hz produces 100 times the displacement amplitude of the same acceleration at 1 Hz. At zero frequency this inverse does not exist."
 ],
 "f10-1": [
  "The Butterworth squared gain has the form 1/(1 + x²ⁿ). Choose x = f/fc for low-pass and invert the frequency ratio for high-pass.",
  "At fc the gain is 1/√2 ≈ 0.707. Applying the same real filter forward and backward cancels phase in the interior but squares the gain, leaving 0.5 at that corner."
 ],
 "f10-2": [
  "For a linear oscillator the response scales by the input multiplier. Solve s × record = target for s.",
  "0.48 g divided by 0.32 g at 0.8 s gives 1.50. A PGA of 0.20 g becomes 0.30 g. IA of 0.40 m/s becomes 0.90 m/s."
 ],
 "d10-3": [
  "Set x = ln s. Minimize the weighted sum of squared differences between x and each ln(target/record). Differentiate with respect to x and set the sum of weighted residuals to zero.",
  "Exponentiate the weighted mean to get a geometric mean ratio. Inspect individual spectral residuals after scaling."
 ],
 "f11-0": [
  "A straight line of slope −b on a base-10 log-rate plot gives an exponential rate in magnitude. Raising the threshold by one multiplies the rate by 10 to the power −b.",
  "With a = 4 and b = 1, M ≥ 5 has rate 0.1/year. M ≥ 6 has 0.01/year. Subtract cumulative rates to count only the lower band."
 ],
 "d11-1": [
  "An exponential distribution has mean excess 1/β. Use the lower bin edge Mc − ΔM/2 and convert β to a base-10 slope by dividing by ln 10.",
  "For Mc = 4.0, ΔM = 0.1 and mean 4.3843, b ≈ 0.4343/(4.3843 − 3.95) ≈ 1. A biased completeness threshold changes the result."
 ],
 "d11-3": [
  "Differentiate the exponential survival curve with a minus sign. Integrate from Mmin to Mmax and divide by that probability mass so the bounded density integrates to one.",
  "Rates assigned to nonoverlapping magnitude bins must sum to ν. A characteristic-event model instead concentrates more weight near a preferred rupture size."
 ],
 "f11-1": [
  "Take moment μAD and replace slip by its rate. Apply the seismic fraction once. Compare the resulting budget with the sum of event rates times event moments.",
  "With μ = 30 GPa, A = 450 km², V = 0.002 m/year and η = 1, the budget is 2.7 × 10¹⁶ N·m/year."
 ],
 "f11-2": [
  "Equate the accumulated deficit Vslip T to D under full locking and complete release in the representative events.",
  "A metre divided by 2 mm/year gives 500 years. Multiplying by the moment rate above recovers 1.35 × 10¹⁹ N·m."
 ],
 "d12-1": [
  "Solve dA/dR = −πfA/(QV) for absorption and multiply by the geometric factor. At R₀ both correction terms equal one.",
  "With Q constant the exponential attenuates higher frequencies faster. A broadband PGA equation needs empirical calibration beyond this illustration."
 ],
 "f12-0": [
  "Choose an effective distance such as √(R² + h²) to bound the near-source term. Add a magnitude function, geometric spreading, absorption and corrections for mechanism and site.",
  "The regression length h is not automatically source depth. At R = 0 the expression remains finite. Never transplant coefficients between units or distance definitions."
 ],
 "d12-3": [
  "At M = 6.5 and R = 8 km, Re = 10 km. Both distance corrections vanish. At Vs30 = 380 m/s the site term is −0.25 ln(0.5) = 0.17329.",
  "The log ratio is 0.45 + 0.17329 = 0.62329. The multiplier exp(0.62329) ≈ 1.865 gives median PGA 0.466 g and PSA 0.933 g."
 ],
 "f12-1": [
  "Add their variances. Take the square root to return to standard deviation. If residuals are correlated, covariance terms are required.",
  "τ = 0.30 and φ = 0.40 give σ = √(0.09 + 0.16) = 0.50. Adding 0.30 and 0.40 directly overstates this scatter."
 ],
 "f12-2": [
  "Choose ε as the desired standard normal quantile. Move εσ in log space and exponentiate. For a measured y, invert with ε = ln(y/Y50)/σ.",
  "At ε = 1, 0.20 exp(0.50) = 0.330 g, about the 84th percentile. An observed 0.30 g has ε ≈ 0.81."
 ],
 "f13-0": [
  "Calculate the median at each positive period. To represent the chosen percentile, multiply by exp(εσᵢ). Use the PGA model for the zero-period limit.",
  "At σ = 0.5, ε = 1 multiplies the median by 1.649. The resulting curve is a family of marginal percentiles."
 ],
 "f13-1": [
  "Read down the column of values at one period and retain the maximum. Save the controlling scenario ID as well as its ordinate.",
  "With median triples A = (0.28, 0.65, 0.22) g and B = (0.19, 0.42, 0.36) g for PGA, 0.2 and 1 s, the envelope is (0.28, 0.65, 0.36) g."
 ],
 "d13-1": [
  "Move median terms to one side, then divide the log median ratio by σB − σA.",
  "If both sigmas are equal, a common ε cannot reverse the order. Equal medians as well would give coincidence."
 ],
 "f14-0": [
  "Multiply the occurrence rate of each possible rupture by its conditional exceedance probability and sum over sources. Include relevant fault mechanisms, site conditions and other predictors in the conditioning.",
  "A consistent model gives λ no greater than the sum of event rates. Lower the threshold far enough and nearly every modeled event counts."
 ],
 "f14-1": [
  "Subtract μ and divide by σ to express the threshold in standard deviations. The area to its right is the probability of exceeding it given this rupture.",
  "With median 0.15 g, σ = 0.60 and threshold 0.25 g, ε* = ln(0.25/0.15)/0.60 = 0.851. The upper tail is about 0.197. This is a separate example of computing one cell."
 ],
 "f14-2": [
  "Use the zero-count result above. At an exposure equal to Tᵣ the exponent is −1, whatever the particular rate.",
  "Our two cells give 476.19 years and 1 − exp(−0.0021 × 50) = 9.97% in fifty years. A previous exceedance does not reset a clock under this assumption."
 ],
 "f14-3": [
  "Take the logarithm of the no-exceedance probability. Solve for the reciprocal rate.",
  "10% in 50 years gives 474.56 years. For 2% in 50 years the interval grows to 2,474.92 years."
 ],
 "d14-1": [
  "Retain the terms before summing. Subdivide the residual distribution into ε intervals and integrate only their portions above the threshold. Normalize once at the end.",
  "A contributes 0.0016/0.0021 = 76.19%. B supplies the remaining 23.81%. A high positive ε means stronger shaking than the model median for that event."
 ],
 "d14-3": [
  "Approximate ln y as a straight line against ln λ over this small interval. Use the same fraction of the log distance on both axes.",
  "At T = 0.66 s take 0.50 g at 0.004/year and 0.80 g at 0.001/year. The 500-year rate is halfway in log space. The ordinate is √(0.50 × 0.80) = 0.6325 g."
 ],
 "f15-0": [
  "The probability of no exceedance for t independent years with identical p is the product of t factors of 1 − p. Take the complement. Substituting p = 1 − exp(−λ) recovers Lesson 14.",
  "A hypothetical High case with p = 1/2,475 gives about 2.00% in 50 years. A reference p = 1/10,000 gives about 0.50%. The chart below uses the corresponding reciprocal-rate convention."
 ],
 "f15-1": [
  "Lower the crest by Δs and subtract the water elevation used for this case. Use the critical crest location, including differential deformation.",
  "An initial crest at 102.00 m and water at 100.00 m leave 2.00 m. A calculated 0.35 m settlement leaves 1.65 m at unchanged water level."
 ],
 "d15-2": [
  "Subtract each independent loss exactly once, then compare with the specified minimum. Check which allowances are already included in F_req.",
  "A further 0.20 m rise leaves 1.45 m. With an illustrative requirement of 1.25 m, the remaining margin is 0.20 m."
 ],
 "f16-0": [
  "Write p − c(ẋ − u̇_g) − k(x − u_g) = m ẍ. Substitute x = u_g + u. Never add the ground inertia term a second time.",
  "At m = 1,000 kg and a_g = +0.33 g, the equivalent right-hand load is −3,237.3 N if p = 0."
 ],
 "f16-1": [
  "With fixed base and zero forcing and damping, try u = A cos ωt. Its acceleration is −ω²u. Substitution gives (k − mω²)u = 0. A nonzero oscillation requires k = mω².",
  "For k = 100,000 N/m and m = 1,000 kg, k/m = 100 s⁻². Thus ωₙ = 10 rad/s, fₙ = 1.592 Hz and Tₙ = 0.628 s. Quadrupling mass doubles the period."
 ],
 "f16-2": [
  "In the free equation try exp(st). The roots merge when c² = 4mk. Thus c_cr = 2√(mk) = 2mωₙ.",
  "For this same mass, c_cr = 20,000 N·s/m. Five percent means c = 1,000 N·s/m. It does not mean a 5% amplitude loss per cycle."
 ],
 "d16-1": [
  "Divide the original force balance by m. Replace c/m by 2ξωₙ and k/m by ωₙ².",
  "When u = −0.020 m and u̇ = −0.10 m/s the spring pulls right with 2,000 N and the dashpot with 100 N. Their total gives ẍ = +2.10 m/s², or 0.214 g."
 ],
 "d16-3": [
  "A unit initial velocity with zero displacement produces exp(−ξωₙt) sin(ω_d t)/ω_d. Multiply that response by each velocity increment and integrate. For nonzero initial conditions add the free response.",
  "A short 2 m/s² pulse lasting 0.01 s gives roughly −0.02 m/s of relative velocity change if spring and damper impulses are negligible over that interval."
 ],
 "d17-1": [
  "Complete the square to get (s + ξωₙ)² = (ξ² − 1)ωₙ². The sign of the right side separates three regimes.",
  "At ξ = 0.05 and ωₙ = 10 the roots are −0.50 ± 9.9875i per second. At ξ = 1 both roots are −10."
 ],
 "f17-0": [
  "Write the complex roots as −ξωₙ ± iω_d. Euler's identity converts the complex exponentials into sine and cosine.",
  "At 5% damping the frequency ratio is 0.99875, only 0.125% below unity. Amplitude can decay rapidly even when period barely changes."
 ],
 "f17-1": [
  "At zero time the product rule gives v₀ = −ξωₙu₀ + ω_d B. Hence B = (v₀ + ξωₙu₀)/ω_d.",
  "For release from 10 mm at rest with ωₙ = 10 and ξ = 5%, B = 0.501 mm. Setting B to zero would give an unintended initial velocity."
 ],
 "d17-2": [
  "Expand cos(ω_d t − θ). Matching terms gives A cos θ = u₀ and A sin θ = B. The two-argument arctangent preserves the quadrant.",
  "For the preceding release, A ≈ 10.013 mm and θ ≈ 2.87°. The initial displacement is A cos θ."
 ],
 "f17-2": [
  "Take the natural logarithm of the peak ratio and divide by n. Square the expression above and solve for the positive ξ.",
  "Two positive peaks of 10 and 4 mm separated by three cycles give δ = 0.30543 and ξ = 0.04855, about 4.86%."
 ],
 "f17-3": [
  "Multiply the unforced equation by velocity. The mass term becomes the derivative of kinetic energy, the spring term the derivative of elastic energy. The remaining c times speed squared is always nonnegative.",
  "At displacement peaks all energy is elastic. Falling from 10 to 4 mm leaves 16% of the initial energy. About 84% was lost over three cycles."
 ],
 "f18-0": [
  "Substitute the two derivatives into the equation of motion. Divide through by the coefficient multiplying U. At zero frequency this becomes the static compliance 1/k.",
  "For k = 100 kN/m, a static 1 kN load moves the mass 10 mm. At resonance and ξ = 5%, sustained motion can reach 100 mm in this linear model."
 ],
 "d18-1": [
  "Divide dynamic stiffness by k and insert k = mωₙ² and c = 2mξωₙ. Invert the resulting complex number.",
  "At r = 1, ξ = 0.05, the ratio becomes 1/(0.1i) = −10i. Its magnitude is 10 and the displacement lags the force by 90°."
 ],
 "f18-1": [
  "The magnitude of a complex denominator a + ib is √(a² + b²). Take the reciprocal to get DMF. Differentiate its squared denominator to locate the peak.",
  "For ξ below 1/√2 the force response peaks at r = √(1 − 2ξ²). At 5% this is 0.9975. The value at exactly r = 1 is 10."
 ],
 "f18-2": [
  "Take the magnitude of numerator and denominator separately. Relative acceleration alone would give a different numerator r².",
  "At r = 1 and ξ = 0.05 the complex ratio is 1 − 10i. The absolute gain is √101 = 10.0499 and the phase shift is −84.29°."
 ],
 "d18-3": [
  "The usual trial sine is already a free solution. Try t cos(ωₙt), substitute and then add the free sine needed for zero initial speed. The amplitude grows with time because work accumulates.",
  "After n complete cycles the displacement magnitude equals nπ times P₀/k. A finite-duration resonant input produces finite motion."
 ],
 "d19-1": [
  "All terms except k = m integrate to zero. Divide the surviving term by L. For real signals the negative-frequency coefficient is the conjugate of its positive partner.",
  "For A cos(2πt/L + θ), c₁ = A exp(iθ)/2. Its partner supplies the other half. This explains the factor of two on a one-sided spectrum."
 ],
 "f19-0": [
  "Take the limit described above. The inverse integral uses exp(+i2πft) and integrates over frequency in Hz.",
  "Delaying a pulse by 0.25 s multiplies each coefficient by exp(−i2πf × 0.25). At 1 Hz its phase decreases by 90° while its magnitude is unchanged."
 ],
 "f19-1": [
  "Use t = nΔt and fₖ = k/(NΔt) in the transform. Our unnormalized DFT omits Δt. Multiply by Δt for a rectangular approximation to the physical transform. The inverse DFT divides by N.",
  "For [0, 1, 0, −1] m/s² with Δt = 0.25 s, the sampling rate is 4 Hz, bin spacing 1 Hz and Nyquist frequency 2 Hz."
 ],
 "d19-3": [
  "Set n = 2j and n = 2j + 1 in the DFT. The odd group retains one rotation factor. Shifting k by N/2 reverses its sign. Reuse both short transforms recursively to reduce work to order N log N.",
  "Here E = [0, 0] and O = [0, 2]. For k = 1, rotation by −i yields −2i in bin 1 and +2i in bin 3."
 ],
 "f19-2": [
  "Insert the inverse DFT into the time sum multiplied by its complex conjugate. Orthogonality removes cross terms. The N surviving factors leave a net 1/N.",
  "Time sum = 0 + 1 + 0 + 1 = 2. Frequency sum = (4 + 4)/4 = 2. Multiplying by Δt gives 0.50 m²/s³ for the sampled acceleration-squared integral."
 ],
 "f19-3": [
  "Divide each squared coefficient by N times the sampling rate. Summing against Δf recovers the time mean square. Combine conjugate pairs for a one-sided PSD.",
  "At +1 Hz the two-sided PSD is 4/16 = 0.25. The one-sided value is 0.50 (m/s²)²/Hz. Integrated over one 1 Hz bin it gives the mean square 2/4."
 ],
 "d19-4": [
  "Use Y = HX plus uncorrelated output noise. Multiply by the conjugate of X and average. Divide the resulting cross spectrum by the input auto spectrum where signal is adequate.",
  "With Sₓₓ = 4, Sᵧᵧ = 25 and Sᵧₓ = 8, H₁ = 2 and coherence = 64/100 = 0.64. Check timing and noise before interpreting a peak."
 ],
 "f20-0": [
  "Store three separate histories. For each take the largest magnitude, preserving the time index if you need to reconstruct the event. Add the two accelerations at each instant before taking the maximum.",
  "Suppose at one instant ü = −2.0 and a_g = +3.0 m/s². The absolute acceleration is +1.0 m/s². Adding the magnitudes would give a spurious 5.0."
 ],
 "d20-3": [
  "Insert k = mωₙ² into kS_d. With damping, the actual mass acceleration also contains the damper force per unit mass.",
  "A mass of 1,000 tonnes with an 80 mm displacement amplitude at 0.66 s has k ≈ 90.63 MN/m and a peak spring force of 7.25 MN."
 ],
 "d20-4": [
  "Set ½m PSV² = ½k S_d² and take the positive square root. The maximum relative velocity may occur at a different time.",
  "Here PSV ≈ 0.762 m/s. Peak elastic energy = ½ × 7.25 MN × 0.080 m ≈ 290 kJ. Energy dissipated over many cycles is a different quantity."
 ],
 "f20-1": [
  "At zero damping, absolute acceleration equals −ωₙ²u for base excitation alone. For nonzero damping, −2ξωₙu̇ also contributes, so peak absolute acceleration can differ from PSA.",
  "With S_d = 0.0866 m and ωₙ = 9.52 rad/s, PSV ≈ 0.824 m/s and PSA ≈ 7.85 m/s²."
 ],
 "f20-2": [
  "Substitute 2π/T for ωₙ and rearrange the PSA definition. The result has units of length.",
  "For a different spectrum with 0.42 g at this same period, PSA = 4.120 m/s². The next two lines give 43.3 cm/s and 4.55 cm."
 ],
 "d20-1": [
  "Substitute these expressions into equilibrium at n + 1. Collect every multiple of the unknown acceleration on the left. Divide by that coefficient and correct both predictors.",
  "For h = 0.005 s, ωₙ = 9.52, ξ = 0.05 and zero predictors, the denominator is 1.00295. A new 0.10 g input gives a ≈ −0.9781 m/s², v ≈ −0.00245 m/s and u ≈ −0.00611 mm."
 ],
 "f21-0": [
  "Rearrange the wave-speed result. Check units by multiplying kg/m³ by m²/s². This gives N/m².",
  "For ρ = 1,800 kg/m³ and Vₛ = 200 m/s, Gmax = 72 MPa. Increasing Vₛ to 300 m/s at fixed density gives 162 MPa, a factor of 2.25."
 ],
 "f21-1": [
  "Resolve pure shear into equal and opposite principal stresses. The principal strain difference is 2(1 + ν)τ/E. Equate that to τ/G. Under hydrostatic loading sum the three equal normal strains to derive K.",
  "For G = 72 MPa and ν = 0.30, E = 187.2 MPa and K = 156 MPa. Near ν = 0.5 a small change in ν causes a large change in K."
 ],
 "f21-2": [
  "For axial strain ε with zero lateral strain the mean stress increment is Kε. The axial deviatoric increment is 4Gε/3. Repeat the slice balance with their sum.",
  "With the preceding moduli M = 252 MPa. At 1,800 kg/m³, Vₚ ≈ 374.2 m/s. P waves in saturated soil can be strongly influenced by the pore fluid."
 ],
 "d21-3": [
  "Eliminate G from the two wave relations. Substitute K and G into ν = (3K − 2G)/(6K + 2G).",
  "With Vₚ = 500 m/s, Vₛ = 200 m/s and ρ = 1,800 kg/m³, K = 354 MPa, ν = 0.405 and E ≈ 202.3 MPa."
 ],
 "d21-1": [
  "Take the logarithm of G = ρL²/t² and differentiate. Contributions add with their signs. Independent random uncertainties need a statistical combination.",
  "An arrival picked 2% late with all else exact biases G roughly 4% low. Exact division by 1.02² gives a 3.88% loss."
 ],
 "f21-3": [
  "Set the travel time through a uniform replacement column equal to the sum of layer times. Solve 30/Vₛ₃₀ = Σhᵢ/Vₛᵢ.",
  "For 10 m at 150 m/s and 20 m at 300 m/s, each contributes 0.06667 s. Vₛ₃₀ = 225 m/s. The thickness-weighted arithmetic mean gives 250 m/s and underestimates travel time."
 ],
 "f22-0": [
  "Invert the compliance relation and multiply top and bottom by Gmax. For negative strain extend the curve as an odd function. This is an empirical backbone, so reversal paths need their own rules.",
  "If Gmax = 80 MPa and γᵣ = 0.10% = 0.001, the model limit is 80 kPa. At γᵣ the stress is 40 kPa. Check the fitted limit independently against measured strength."
 ],
 "f22-1": [
  "Divide the hyperbolic stress by strain. At zero use the limit. At γ = γᵣ the reduction ratio R is exactly 0.50.",
  "At γ = 0.15% the ratio γ/γᵣ is 1.5. Then R = 1/2.5 = 0.40 and Gsec = 32 MPa."
 ],
 "f22-2": [
  "Differentiate numerator and denominator with the quotient rule. The two terms containing γ/γᵣ cancel in the numerator. The denominator remains squared.",
  "Gtan = 80/2.5² = 12.8 MPa. An added 0.001 percentage point of strain is 0.00001 as a fraction. This raises stress by roughly 0.128 kPa."
 ],
 "d22-1": [
  "Invert R, subtract one, take the power 1/a and solve for γᵣ. With several test points estimate a and γᵣ together and examine residuals on a log strain axis.",
  "If R = 0.4 at 0.15% and a = 1, γᵣ = 0.15%/1.5 = 0.10%. Values very close to R = 1 provide weak control on γᵣ."
 ],
 "d22-3": [
  "The pressure exponent and coefficients come from fitted data. They are separate from the algebra that defines secant modulus. Use the associated curvature a ≈ 0.919 for this illustration.",
  "With PI = 20, OCR = 1 and p′ = pₐ, γᵣ = 0.0552%. At γ = 0.10%, R = 1/[1 + (0.10/0.0552)^0.919] ≈ 0.367. For Gmax = 76 MPa, Gsec ≈ 27.9 MPa and τ ≈ 27.9 kPa."
 ],
 "d23-1": [
  "Subtract the two reversal coordinates to remove an offset. Divide both ranges by two. The slope joining the two points is the cyclic secant modulus.",
  "Reversals at +0.12% and −0.08% with stresses +60 and −40 kPa give γₐ = 0.10% and τₐ = 50 kPa. Gsec = 50 MPa."
 ],
 "d23-3": [
  "Replace each short path segment by a straight line. Its work is mean stress times signed strain change. Take the absolute value only after summing all segments.",
  "From 20 to 40 kPa while strain moves from 0.0002 to 0.0006 the segment contributes 0.012 kJ/m³. A return over that range at mean stress 10 kPa contributes −0.004."
 ],
 "f23-0": [
  "Equate the loss per cycle to that of the comparison oscillator. Divide by 4πWₛ. A viscous oscillator forced away from resonance would have the additional frequency ratio in its energy ratio.",
  "For τₐ = 50 kPa, γₐ = 0.001 and ΔW = 0.018 kJ/m³, Wₛ = 0.025 kJ/m³. Thus ξ = 0.0573 or 5.73%."
 ],
 "f23-1": [
  "For sinusoidal strain the out-of-phase stress encloses area πG″γₐ². Divide by 4π times ½G′γₐ² to obtain ξ = G″/(2G′).",
  "For G′ = 50 MPa and ξ = 5.73%, G* ≈ (50 + 5.73i) MPa. A conjugate convention reverses the imaginary sign consistently."
 ],
 "d23-7": [
  "This is a measured-data fit. As strain tends to zero a simple hyperbolic Masing loop narrows strongly. The fitted baseline represents loss remaining at very small strain.",
  "At PI = 20, OCR = 1, p′ = pₐ and f = 1 Hz, ln f = 0. Dmin = 0.8005 + 0.258 = 1.0585%. Avoid extrapolation beyond calibration."
 ],
 "d23-6": [
  "The empirical multiplier adjusts the loop-based contribution. Keep both damping terms in the same units. The factor b depends on natural log of N.",
  "At N = 10, b = 0.6198. If R = 0.40 and the supplied Masing term is 12%, D ≈ 1.0585 + 0.6198 × 0.9124 × 12 = 7.85%."
 ],
 "f23-2": [
  "Project C onto a mode. Modal stiffness is modal mass times ω². Divide the modal damping coefficient by twice modal mass times ω to get the frequency dependence.",
  "Doubling frequency halves the mass term and doubles the stiffness term. Inspect the full frequency band before adding this loss to a nonlinear model."
 ],
 "d23-8": [
  "Write the preceding expression at ω₁ and ω₂. Multiply each by 2ω and subtract to solve for β. Substitute back for α.",
  "For 5% at 1 and 10 Hz, α ≈ 0.5712 s⁻¹ and β ≈ 0.001447 s. Near 3.16 Hz the damping is only about 2.87%."
 ],
 "f24-0": [
  "In axisymmetric triaxial loading the maximum shear stress is half the principal stress difference. That gives the factor 2 in the denominator. Normalizing does not make the stress paths interchangeable.",
  "DSS with τ_cyc = 40 kPa and σ′ᵥ₀ = 200 kPa gives CSR = 0.20. A triaxial test at 200 kPa effective confinement needs q_cyc = 80 kPa to give the same numerical ratio."
 ],
 "d24-1": [
  "Average the three normal principal stresses with two equal radial components. A uniform pore pressure shifts all three equally and cancels from q.",
  "If σ′ₐ = 260 and σ′ᵣ = 140 kPa, p′ = 180 kPa and q = 120 kPa. Raising pore pressure by 50 kPa at fixed total stresses moves the point left to p′ = 130 kPa."
 ],
 "f24-1": [
  "Divide the effective stress equation by σ′ᵥ₀. For constant total vertical stress the remaining fraction is 1 − rᵤ. Under changing total stress retain its increment too.",
  "With Δu = 150 kPa the ratio is 0.75. Only 50 kPa vertical effective stress remains if total stress is fixed. The same 40 kPa amplitude is now 80% of that remaining stress."
 ],
 "f24-2": [
  "At a given p′ subtract the height of the critical state line from the sample's void ratio. A positive separation often indicates contractive behavior for sand-like materials. Examine the actual stress path.",
  "With e_cs = 0.80 − 0.06 ln(p′/100 kPa) at p′ = 200 kPa, e_cs = 0.7584. An e of 0.84 gives ψ = +0.0816. At e = 0.70 it is −0.0584."
 ],
 "d24-2": [
  "Measure each secant between corresponding reversals. Normalize to remove the stress units. Compare at matched amplitude if the aim is to isolate the effect of cycle count.",
  "A decrease from 30 to 18 MPa gives I_G = 0.60 and D_G = 0.40. The original stiffness may already have been below Gmax."
 ],
 "f25-0": [
  "In a compliant, fully saturated specimen, nearly incompressible water transmits much of the pressure increase. Entrained gas or compressible tubing reduces the measured response.",
  "A 50 kPa increment producing 48 kPa gives B = 0.96. Review the specified criterion, system compliance, stability and skeleton stiffness. A single number does not certify the whole test."
 ],
 "f25-1": [
  "Identify a defensible shear arrival rather than automatically taking the first disturbance. Compare traces at several input frequencies and reverse polarity to identify artifacts.",
  "With 100 mm, 0.55 ms arrival and 0.05 ms delay, Vₛ = 200 m/s. Repeat the small-strain measurement after a stress stage to check the change."
 ],
 "d25-3": [
  "Set εₐ + 2εᵣ ≈ 0. Maximum engineering shear strain is the magnitude of the principal strain difference. Pair it with maximum shear stress q/2.",
  "With q amplitude 60 kPa and axial amplitude 0.10%, Esec = 60 MPa. Maximum shear amplitude is 30 kPa at 0.15% shear strain, giving Gsec ≈ 20 MPa."
 ],
 "d25-1": [
  "Compare effective vertical stress at each stage with the initial value. Normalize the reduction. Label this equivalent measurement separately from a pore transducer reading.",
  "A drop from 200 to 50 kPa gives Δu_eq = 150 kPa and rᵤ,eq = 0.75. Do not attach this result to the separate triaxial specimen."
 ],
 "f25-2": [
  "Multiply the counts only for a fully crossed design. Repeated cycles on one specimen are a single loading history.",
  "Two states × three stresses × three amplitudes × two independent replicates gives 36 specimens before pilots and contingency."
 ],
 "f26-0": [
  "The slice balance in Lesson 21 gives ρü = ∂τ/∂z. Insert τ = G ∂u/∂z for constant G. For an upward wave τ = Gv/Vₛ = ρVₛv. For a downward wave τ = −Zv.",
  "At ρ = 2,500 kg/m³ and Vₛ = 1,000 m/s, Z = 2.50 MPa·s/m. Particle velocity of 0.10 m/s in a single wave implies shear stress amplitude 250 kPa."
 ],
 "f26-1": [
  "Substitute C = I + B into traction continuity. Collect the B terms and divide by I. Then T = 1 + R. The stress reflection coefficient has the opposite sign to R.",
  "Take Z₁ = 2.60 and Z₂ = 0.27 MPa·s/m. R = 2.33/2.87 = 0.812 and T = 1.812. A 0.20 g incident harmonic transmits about 0.362 g on the first pass."
 ],
 "f26-2": [
  "The reflected wave is in the original material, so its impedance cancels. For the transmitted wave retain Z₂/Z₁. Expanding (Z₁ − Z₂)² + 4Z₁Z₂ gives (Z₁ + Z₂)², proving conservation.",
  "The preceding contrast reflects 65.9% and transmits 34.1%. The larger transmitted particle motion acts against much smaller impedance."
 ],
 "d26-1": [
  "Add the two observations to isolate twice the upward velocity. Subtract to isolate the downward velocity. A single buried velocity observation alone leaves two unknown waves.",
  "At Z = 2.5 MPa·s/m, v = 0.18 m/s and τ = 150 kPa, τ/Z = 0.06 m/s. Then vᵢ = 0.12, vᵣ = 0.06 and equivalent outcrop velocity = 0.24 m/s."
 ],
 "f26-3": [
  "Divide the recovered rock outcrop amplitude by the surface amplitude to get cos(kHₛ) + iα sin(kHₛ). Invert it. The squared denominator magnitude is cos² + α² sin².",
  "For 40 m of 200 m/s soil with Zₛ = 0.38 and Zᵣ = 2.50 MPa·s/m, α = 0.152. The first quarter-wave peak occurs at 200/(4 × 40) = 1.25 Hz. The undamped gain is 1/0.152 = 6.58."
 ],
 "d26-3": [
  "Use U = A cos kz + B sin kz. The top conditions give A = U(0) and B = τ(0)/(Gk). Differentiate and multiply by G for the second row. Apply each layer matrix in physical order.",
  "At h = 0 the matrix becomes the identity. At kh = π/2 the displacement at the base of a layer with zero top traction vanishes while the base traction can be large."
 ],
 "d27-1": [
  "The cosine solution satisfies zero surface traction. Match displacement and shear stress to rock at H. Divide the known outcrop amplitude Aₒ by the magnitude of D to get the surface amplitude Aₛ.",
  "Use 40 m thickness, ρ = 1,900 kg/m³, Vₛ = 200 m/s, Zᵣ = 2.50 MPa·s/m and 2% damping. For 1.25 Hz input of 0.050 g the first surface amplitude is 0.27247 g."
 ],
 "d27-2": [
  "For a harmonic component divide acceleration by −ω² to obtain displacement at nonzero frequency. Differentiate displacement in depth to get strain. Multiply by G* for stress. Combine all components in time before taking a broadband peak.",
  "At z = 0 the sine term vanishes, so shear traction is zero. At z = 20 m the first solution gives peak strain 0.12025%. The value at mid-depth represents this single layer in the iteration below."
 ],
 "f27-0": [
  "Find the largest absolute shear strain in the history and multiply by the chosen factor. The value 0.65 is an illustrative convention. Document the selection and examine sensitivity.",
  "At 0.12025% peak the representative strain is about 0.07816%. It must be read on a percent axis or converted to 0.0007816 on a fractional axis."
 ],
 "f27-1": [
  "Apply the reduction to the initial Gmax each time. Do not multiply the previously reduced modulus by R again. Recompute velocity from the new modulus.",
  "Use R = 1/(1 + γ_eff/0.10%) and ξ = 0.02 + 0.15(1 − R) for this exercise. The next three lines are the full first update."
 ],
 "f27-2": [
  "Compare each proposed value with the value used in the current wave solution. Continue until all selected tolerances are satisfied or a documented iteration cap is reached.",
  "The plot uses 0.0001 relative change for both positive properties, with a 50-pass cap. At 0.05 g it approaches G ≈ 51.29 MPa, ξ ≈ 6.88%, Vₛ ≈ 164.3 m/s and surface amplitude ≈ 0.1201 g."
 ],
 "f28-0": [
  "Assemble element forces at shared nodes. For relative coordinates under uniform prescribed base acceleration, moving the known part of inertia to the right gives the effective load shown.",
  "If internal forces equal Ku throughout, the system reduces to the familiar linear equation. With a compliant base use its appropriate traction formulation instead of adding a second base input."
 ],
 "d28-1": [
  "Subtract inertial, damping and resisting forces from applied loads. An implicit solution uses the tangent to correct its trial displacement, then reevaluates the material response.",
  "An applied 100 kN balanced by 24 kN of inertia, 6 kN of damping and 68 kN of internal force leaves 2 kN imbalance. Check its significance with the adopted force and displacement criteria."
 ],
 "f28-1": [
  "Write Taylor expansions of u at t + Δt and t − Δt. Add them to remove first derivatives. Rearrange for acceleration. In an explicit solve use the computed acceleration to update the next displacement.",
  "If the previous and current displacements are 1.0 and 1.2 mm and a = −2 m/s² with Δt = 0.005 s, u_next = 2(1.2) − 1.0 − 0.05 = 1.35 mm."
 ],
 "f28-2": [
  "Differentiate the effective stress relation. At constant total normal stress a positive pressure increment reduces the effective normal stress by an equal amount.",
  "At 200 kPa initial effective vertical stress and Δu_w = 150 kPa with constant total load, 50 kPa remains. A total stress increase of 20 kPa would instead leave 70 kPa."
 ],
 "d28-3": [
  "Reduce Gmax for the current pressure. Apply the strain reduction R. Substitute Vₛ = √(Gsec/ρ) into the quarter-wave period 4H/Vₛ.",
  "With n = 0.5, R = 0.40 and pressure ratio 50/200, Gmax falls from 76 to 38 MPa. Then Gsec = 15.2 MPa. At 1,900 kg/m³, Vₛ = 89.44 m/s. A 40 m column shifts from 0.80 to 1.79 s."
 ],
 "f29-0": [
  "At depth superpose the two signed waves. At an ideal free rock surface reflected and incident velocities match to cancel shear traction. Thus only the exposed-rock pair has the simple factor two.",
  "If I = 0.12 and R = −0.04 m/s at one instant, W = 0.08 m/s while O = 0.24 m/s. Dividing W by two would seriously underestimate I."
 ],
 "f29-1": [
  "Minimize squared reconstruction error plus λ² times squared input amplitude at each frequency. The normal equation is (∣H∣² + λ²)X = H̄Y. Choose the usable band and validate by forward propagation.",
  "At one frequency with real H = 0.02 and Y = 0.01 g, direct division gives 0.5 g. With λ = 0.05 the estimate falls to 0.069 g and reconstructed Y to 0.00138 g. Stability costs fidelity."
 ],
 "d29-1": [
  "Multiply S by the denominator of the surface transfer function to obtain O. Halve O to recover I. The cosine profile gives W directly.",
  "At 1.25 Hz, kH = π/2. O = 0.0456i g, I = 0.0228i g and W = 0. The node in displacement has nonzero traction, so a zero buried acceleration does not imply zero incoming energy."
 ],
 "d29-4": [
  "Per unit area the desired stress is Z(vᵢ − vᵣ). The dashpot contributes −Z(vᵢ + vᵣ). Subtracting the dashpot contribution leaves 2Zvᵢ for the external excitation. Multiply by area for nodal force.",
  "With Z = 2.5 MPa·s/m and A = 2 m², cₛ = 5 MN·s/m. At +0.08 m/s the dashpot reaction is −400 kN."
 ],
 "f29-2": [
  "Replace twice the incident velocity by the outcrop velocity under the stated SH assumptions. This step already accounts for the factor of two.",
  "For rock with ρ = 2,600 kg/m³ and Vₛ = 1,200 m/s, Z = 3.12 MPa·s/m. An outcrop PGV of 0.25 m/s corresponds to a peak applied stress of 780 kPa. Its 0.30 g PGA alone cannot provide PGV."
 ],
 "d30-1": [
  "Set spatial variation along y to zero and retain in-plane displacement components. Each derivative describes the imbalance on a pair of faces. If only horizontal displacement varies with z, the SH column equation reappears under the corresponding shear assumptions.",
  "A net horizontal stress change of 4 kPa over 2 m gives 2,000 N/m³. In ground with density 2,000 kg/m³ this term alone produces 1 m/s²."
 ],
 "f30-0": [
  "Substitute σ = λ_L tr(ε) I + 2Gε with the symmetric displacement gradient into ρü = div σ + b. For constant isotropic properties collect the derivatives. Across material boundaries keep the stress-divergence form.",
  "Pure shear with zero divergence travels at √(G/ρ). A longitudinal disturbance travels at √[(λ_L + 2G)/ρ]. A sloping interface can convert incident in-plane waves between these modes."
 ],
 "d30-3": [
  "Write εᵧᵧ = [σᵧᵧ − ν(σₓₓ + σzz)]/E. Set the strain to zero and solve. Plane stress instead sets σᵧᵧ to zero.",
  "For σₓₓ = 105.77 kPa, σzz = −9.62 kPa, E = 100 MPa and ν = 0.30, plane strain gives σᵧᵧ = 28.85 kPa. Plane stress gives εᵧᵧ = −0.00028845 or −0.02885%."
 ],
 "d30-6": [
  "At a free surface and approximately fixed base the lowest standing-wave shape occupies one quarter wavelength. Multiply the transit time by four. The estimate loses accuracy with complex layering and compliant bases.",
  "The teaching column of Lesson 27 gives 4 × 0.15997 ≈ 0.64 s. Compare actual 1D and 2D peaks around that range before attributing differences to topography."
 ],
 "f30-3": [
  "Solve the oscillator histories at both locations and divide their maxima. State whether the reference is free field, rock outcrop or toe.",
  "A crest PSA of 0.56 g and reference PSA of 0.32 g at 0.66 s give 1.75. This ratio cannot be assumed at other periods or substituted for a Fourier transfer function."
 ],
 "f30-1": [
  "A wave travels one wavelength in one period. Divide Vₛ by f and allocate several elements along that wavelength. Ten is a starting rule for many low-order discretizations, subject to verification.",
  "At 150 m/s and 10 Hz the shortest shear wavelength is 15 m. Try 1.5 m elements and repeat at 0.75 m. If softening lowers Vₛ to 90 m/s the initial estimate drops to 0.9 m."
 ],
 "f30-2": [
  "Sum mᵢaᵢ at each instant to obtain the resultant. Divide by total mass. In a moving-frame force balance the equivalent inertia acts in the opposite direction.",
  "For mass fractions 0.2, 0.3 and 0.5, simultaneous accelerations +0.60 g, +0.35 g and −0.10 g give +0.175 g. The third region offsets some of the first two."
 ]
}
