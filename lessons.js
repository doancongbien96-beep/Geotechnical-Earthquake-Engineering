const lessons=[
 {
  "id": 1,
  "vi": "How does an earthquake reach a mine?",
  "en": "From a locked fault to a sliding block and a saturated tailings layer",
  "intro": "Imagine standing at the toe of a tailings dam. The ground shakes. A few minutes later a bulletin reports a magnitude 6.25 earthquake, with its epicenter 40 km away. A colleague asks, “How hard did the dam shake?”",
  "pit": "Identify the release surface before resolving force. Mark the crest, toe and candidate mass on the same section. Ask which recordings could represent the mass.",
  "tsf": "Locate the input rock, the foundation, the embankment and the tailings separately. Track the load carried by the skeleton throughout shaking.",
  "warn": "Magnitude describes the source, PGA describes a point and a resultant force describes a mass. Keep the three beside their locations.",
  "q": [
   "Which point is the surface projection of the hypocenter?",
   "Rupture tip",
   "Epicenter",
   "Recording station",
   "1",
   "The epicenter lies vertically above the start of rupture. It need not be the closest part of the fault to the station."
  ],
  "bridge": "The spring needed a hand to pull it. What keeps pulling on real faults? Lesson 02 starts beneath the plates."
 },
 {
  "id": 2,
  "vi": "Plate tectonics and the stress field",
  "en": "From slow plate motion to Anderson’s faulting regimes",
  "intro": "A fault can stay locked for centuries while the rock on either side moves. How can both statements be true? Put a mark on each side of the locked patch, then put another pair much farther away. The far marks can move relative to each other while the rock between them distorts.",
  "pit": "Map joint orientation and the excavation sequence. A daylighting discontinuity can govern even if its orientation differs from the ideal new fault.",
  "tsf": "Check the stress paths beneath the centerline, upstream slope and downstream toe separately. Placement and impoundment change those paths.",
  "warn": "Always label whether an angle belongs to a plane, its normal, or a radius on the Mohr diagram.",
  "q": [
   "If SH > Sv > Sh, which Anderson regime applies?",
   "Normal",
   "Reverse",
   "Strike-slip",
   "2",
   "The vertical stress is intermediate. The largest and smallest principal stresses are horizontal."
  ],
  "bridge": "Lesson 03 keeps the plane fixed and asks what brings it to slip."
 },
 {
  "id": 3,
  "vi": "Fault mechanics and slip",
  "en": "Strike, dip, rake, effective stress and instability",
  "intro": "Press two flat pieces of rock together. Push sideways, then reduce your grip while keeping the sideways push constant. The pieces can slide even though your pushing force never increased. What plays the role of your grip inside a wet slope?",
  "pit": "Check whether mapped structures daylight. Separate peak friction on interlocked surfaces from residual friction after large sliding.",
  "tsf": "Test effective stress changes on weak foundation seams. Look for a continuous path that connects the affected zones.",
  "warn": "Reaching a local strength envelope does not predict a rupture date or the displacement of the entire slope.",
  "q": [
   "At constant total stress and μ = 0.6, how does a 40 kPa pressure increase change frictional resistance?",
   "It falls by 24 kPa",
   "It rises by 24 kPa",
   "It falls by 40 kPa",
   "0",
   "The change is −μΔu = −0.6 × 40 = −24 kPa."
  ],
  "bridge": "Two waves leave the same slipping patch but reach a station at different times. Lesson 04 uses the difference as a distance measurement."
 },
 {
  "id": 4,
  "vi": "Seismic waves and travel times",
  "en": "Particle motion, arrival times, refraction and surface waves",
  "intro": "Two groups of arrivals appear on one recording. Did the fault fail twice? Before looking for a second source, ask whether one rupture could have sent energy along two different wave modes.",
  "pit": "Rotate synchronized components into slope-normal, slope-parallel and vertical directions before interpreting particle motion near a bench.",
  "tsf": "Use travel-time contrasts to identify layers that may trap waves. Check whether a vertical SH representation misses important vertical or lateral input.",
  "warn": "Arrival speed, particle velocity and wavelength have different units and different engineering uses.",
  "q": [
   "Double the frequency in a nondispersive material. What happens to wavelength?",
   "It doubles",
   "It halves",
   "It stays fixed",
   "1",
   "At constant V, the same travel distance per second contains twice as many cycles."
  ],
  "bridge": "Lesson 05 returns to the source. Does one magnitude imply one level of shaking everywhere?"
 },
 {
  "id": 5,
  "vi": "Magnitude, intensity and radiated energy",
  "en": "Reconstructing Mw 6.25 from a fault plane",
  "intro": "You are standing on rock and a colleague is on soft sediment during the same earthquake. You report light shaking and your colleague reports objects falling from shelves. Can both observations be correct?",
  "pit": "Compare scenarios using distance to the rupture and the frequencies relevant to the slope. A smaller nearby rupture can dominate short periods.",
  "tsf": "Keep magnitude in duration and cyclic-demand assessments even when selecting records to the same PGA. Strong-motion duration can differ.",
  "warn": "Do not attach one measured PGA or one intensity rating to an entire earthquake.",
  "q": [
   "What can differ between two towns experiencing the same earthquake?",
   "The total rupture area",
   "The scalar source moment",
   "The observed shaking intensity",
   "2",
   "Source properties belong to the rupture. Local intensity depends on the waves that reach each location and the effects observed there."
  ],
  "bridge": "In Module 02 we move from the source to the station and reconstruct what a point on the ground actually did."
 },
 {
  "id": 6,
  "vi": "Acceleration, velocity and displacement",
  "en": "What the peak values leave out",
  "intro": "A report gives you one number, PGA = 0.33 g. The instrument file contains thousands of signed samples. What was discarded when the report condensed the file to one line?",
  "pit": "Resolve simultaneous components toward the potential slide. A short acceleration peak and a sustained velocity pulse can have different implications for block motion.",
  "tsf": "Compare the base and crest histories in common units and directions. Use relative movement of nearby points to estimate strain.",
  "warn": "PGA, PGV and PGD generally occur at different times. Keep a time label beside each peak.",
  "q": [
   "At equal harmonic PGA, what happens to PGD if frequency falls from 4 to 2 Hz?",
   "It halves",
   "It doubles",
   "It quadruples",
   "2",
   "Displacement varies with 1/f² for a single tone at fixed acceleration amplitude."
  ],
  "bridge": "The Kobe example has no single representative sinusoid. Lesson 07 looks at its frequency content."
 },
 {
  "id": 7,
  "vi": "Frequency content and the FFT",
  "en": "Reading a spectrum before selecting a record",
  "intro": "In Lesson 06 we chose 2 and 5 Hz ourselves. A real accelerogram arrives as a jagged trace. Where do the frequencies come from, and which of them might affect an embankment?",
  "pit": "Check the frequency range of the shaking against both bench dimensions and overall wall geometry. Do not assign a single layer period to a jointed rock mass.",
  "tsf": "Compare the foundation and dam periods with the record band. Include softer strain-compatible states when checking possible overlap.",
  "warn": "Zero padding produces more plotted frequencies. More real data provide the longer observation needed to distinguish close frequencies.",
  "q": [
   "Keep Δt fixed and double the actual observation length. What happens to Δf?",
   "It halves",
   "It doubles",
   "It stays fixed",
   "0",
   "The bin spacing is the reciprocal of the observation window."
  ],
  "bridge": "How long does a strong rhythm last? Lesson 08 introduces several clocks for one record."
 },
 {
  "id": 8,
  "vi": "Duration and number of loading cycles",
  "en": "Threshold clocks, cumulative Arias intensity and equivalent uniform loading",
  "intro": "Your file is 40 seconds long. It contains quiet lead-in, two strong bursts and a weak tail. Should a cyclic laboratory test run at full amplitude for 40 seconds? First decide which part of the motion you want the test to represent.",
  "pit": "For a block, identify pulses above yield and subsequent deceleration. For a discontinuity, count stress reversals on the joint itself.",
  "tsf": "Use stress histories in the susceptible layer. Match initial static bias, drainage conditions and the failure criterion to the cyclic test.",
  "warn": "A long D5–95 does not uniquely specify loading frequency, cycle count or pore-pressure buildup.",
  "q": [
   "Which threshold duration includes the quiet gap between two exceedances?",
   "Uniform",
   "Bracketed",
   "Time above threshold only",
   "1",
   "The bracket extends from the first crossing to the last crossing."
  ],
  "bridge": "Normalizing removed the overall amplitude. Lesson 09 restores it and asks what each cumulative measure can predict."
 },
 {
  "id": 9,
  "vi": "Arias intensity and cumulative absolute velocity",
  "en": "From a signed record to soil work and permanent sliding",
  "intro": "A pulse accelerates a particle in one direction and a second pulse brakes it to rest. The net velocity change is zero. Did the material experience no demand? Compare three ways of adding the same samples.",
  "pit": "Compute the driving history in the direction of the sliding mechanism. Evaluate displacement sensitivity to yield acceleration and record selection.",
  "tsf": "Compare dissipated work with matching cyclic tests. Check for evolving strength and effective stress before assuming a constant yield resistance.",
  "warn": "Newmark sliding-block integration predicts relative slip. The Newmark time integrator in Lesson 20 solves an oscillator equation. Their outputs differ.",
  "q": [
   "Triple all accelerations at fixed duration. By what factor does IA increase?",
   "3",
   "6",
   "9",
   "2",
   "Squaring a factor of three gives nine. The duration and normalization are unchanged."
  ],
  "bridge": "Before trusting any of these integrals, check the smallest persistent error in the recording system."
 },
 {
  "id": 10,
  "vi": "Processing a ground-motion record",
  "en": "Baseline correction, filtering, numerical integration and spectral matching",
  "intro": "A trace returns to nearly zero acceleration after shaking. Its integrated displacement continues to drift. Has the slope moved permanently? First calculate how much apparent movement a small instrument error can create.",
  "pit": "Inspect velocity drift and pulse direction before estimating permanent sliding. A filter can alter both exceedance and braking intervals.",
  "tsf": "Keep a processing log with original and adjusted spectra. Recheck long-period demands after strain softening shifts the dam period.",
  "warn": "Scaling a linear oscillator by 1.5 scales its response by 1.5. Nonlinear site response must be solved again at the new intensity.",
  "q": [
   "What does forward–backward filtering do in the ideal interior?",
   "Cancels phase and squares magnitude",
   "Preserves every amplitude",
   "Adds a constant delay",
   "0",
   "The reverse filter contributes the conjugate response. Their product has magnitude squared."
  ],
  "bridge": "Where does the target spectrum come from? Module 03 starts with the possible earthquake sources."
 },
 {
  "id": 11,
  "vi": "Characterizing earthquake sources",
  "en": "Fault geometry, catalog completeness and recurrence",
  "intro": "On a map you see a fault trace close to a mine and a dense cluster of recorded earthquakes farther away. Which belongs in the hazard model? The line and the dots describe different evidence. We need a model that accounts for that evidence without counting the same activity twice.",
  "pit": "Update the site point or section as the pit expands. Preserve a map and cross-section showing how each distance was constructed.",
  "tsf": "For a Vietnamese site, document the catalog coverage, regional tectonic interpretation and alternative source boundaries. A drawn surface trace alone cannot fix the controlling magnitude.",
  "warn": "Random occurrence and variation between events are aleatory. Competing interpretations of a hidden fault are epistemic uncertainty. Treat each according to the model.",
  "q": [
   "What can happen directly above a buried rupture?",
   "Both Rjb and Rrup must vanish",
   "Rjb can be zero while Rrup is positive",
   "Rrup must be less than Rjb",
   "1",
   "The projected rectangle includes the site, but every part of the actual rupture remains underground."
  ],
  "bridge": "With a magnitude and a correctly defined distance we can ask for the distribution of motion at a site."
 },
 {
  "id": 12,
  "vi": "Ground motion models and attenuation",
  "en": "A physical interpretation of magnitude, distance, site effects and scatter",
  "intro": "Hold magnitude and rupture distance fixed. Could two events still produce different records? Change the direction of rupture, the fractured rock along the ray path or the soil beneath the receiver. A ground motion model (GMM), also called a ground motion prediction equation (GMPE), describes a distribution conditional on the predictors it includes.",
  "pit": "Compare candidate wall locations on the same component and reference condition. The GMM does not resolve individual bench or crest geometry.",
  "tsf": "Use a reference horizon consistent with the dynamic model. Check for double counting if the GMM already includes the soil profile statistically.",
  "warn": "Choosing alternative defensible GMMs addresses epistemic uncertainty. ε describes a realization within a selected distribution.",
  "q": [
   "Keep μ fixed and increase σ. What happens to the 50th percentile?",
   "It stays fixed",
   "It increases",
   "It decreases",
   "0",
   "At ε = 0 the factor exp(εσ) is one regardless of σ."
  ],
  "bridge": "Lesson 13 compares scenario spectra and shows how the controlling source can change when a different percentile is selected."
 },
 {
  "id": 13,
  "vi": "Deterministic seismic hazard analysis",
  "en": "How the controlling rupture changes with period and percentile",
  "intro": "A nearby fault can produce a moderate event. A more distant fault can produce a large one. Which should control the check? Instead of deciding by magnitude or distance alone, calculate both motions at the same receiver.",
  "pit": "Retain short-period and displacement-sensitive scenarios. Check whether a near rupture produces a strong directional pulse at a particular wall.",
  "tsf": "Carry controlling magnitude, distance, mechanism and duration into record selection. Check both the initial and softened period ranges.",
  "warn": "The envelope can switch sources. A single event need not generate the entire envelope simultaneously.",
  "q": [
   "Which source controls the median ordinate at one second in the two-source case?",
   "A",
   "Both equally",
   "B",
   "2",
   "Source B gives 0.36 g compared with 0.22 g from A. Source A still controls PGA."
  ],
  "bridge": "Lesson 14 changes the question from the largest motion under specified scenarios to how frequently a given motion is exceeded."
 },
 {
  "id": 14,
  "vi": "Probabilistic seismic hazard analysis",
  "en": "From event rates to a hazard curve and a uniform hazard spectrum",
  "intro": "Suppose two faults can both produce 0.25 g at a site. One ruptures more frequently. The other is less active but more likely to produce strong shaking when it does rupture. Which contributes more to hazard? Count expected exceedances from each.",
  "pit": "Deaggregate the level of interest by wall and frequency range before selecting motions for displacement analysis.",
  "tsf": "Check the hazard at initial and softened periods. Preserve relevant magnitude and duration ranges for cyclic response.",
  "warn": "Ground-motion exceedance is one part of risk. Failure also depends on vulnerability, operating state and exposure.",
  "q": [
   "What is the annual exceedance rate from the two cells?",
   "0.025",
   "0.0021",
   "0.18",
   "1",
   "Multiply each event rate by its conditional probability, then sum the two products."
  ],
  "bridge": "Lesson 15 turns hazard into a performance question that can be checked in an engineering model."
 },
 {
  "id": 15,
  "vi": "Design earthquakes and performance objectives",
  "en": "Connecting earthquake levels to mine and tailings facility checks",
  "intro": "Two dams could have identical shaking hazard and very different downstream consequences. Conversely, two facilities with the same consequence class can have very different design accelerations. Separate the consequences, the loading criterion and the engineering response.",
  "pit": "Develop wall-specific operational and life-safety objectives. Evaluate rockfall reach, road access and residual displacement for the time people are exposed.",
  "tsf": "Check active and passive phases independently. Link motions to containment, water management, monitoring and post-earthquake inspection.",
  "warn": "Example elevations, loading and margins are fictional. A ground-motion probability is never interchangeable with a probability of failure.",
  "q": [
   "What establishes the usable post-event freeboard?",
   "The return period alone",
   "PGA divided by gravity",
   "The deformed crest and the corresponding water level",
   "2",
   "Use consistent elevations and include the required allowances for the adopted combination."
  ],
  "bridge": "Lesson 16 asks how a moving foundation creates deformation and force in the first place."
 },
 {
  "id": 16,
  "vi": "The single-degree-of-freedom oscillator",
  "en": "How motion at the base creates force, deformation and absolute acceleration",
  "intro": "Place a small mass on a flexible rod fixed to a moving table. Slide the table slowly and the mass follows. Jerk the table to the right. At first the mass appears to move left when viewed from the table. A camera fixed to the room sees almost no motion of the mass at that instant. Both observations can be correct.",
  "pit": "Use a dominant-mode idealization to examine a flexible platform or a wall vibration. Sliding on an open discontinuity requires a separate contact model.",
  "tsf": "A single mode can explain why a crest responds strongly near a particular period. Verify mode shape, participating mass and strain distribution in a distributed model.",
  "warn": "Use relative motion for deformation and absolute motion for inertial demand. A crest and its foundation can have different peaks at different times.",
  "q": [
   "The mass and base move together at constant speed with zero relative deformation. What is the spring force?",
   "kx",
   "Zero",
   "m times base speed",
   "1",
   "The spring extension x − u_g is zero. The dashpot also sees zero relative velocity."
  ],
  "bridge": "Lesson 17 derives the free response used in the integral and measures damping from a decay record."
 },
 {
  "id": 17,
  "vi": "Free vibration and damping",
  "en": "Reading stiffness, damping and energy from a ring-down test",
  "intro": "Pull the oscillator aside by 10 mm, hold it still and release it. You know the displacement and velocity at release. Why does it pass through equilibrium instead of stopping there? The spring has converted its stored energy into speed. At zero extension the restoring force vanishes, while the mass is still moving.",
  "pit": "Use ring-down segments after excitation has stopped. Check individual sensor directions and separate close wall modes before fitting decay.",
  "tsf": "Compare decay estimates with strain-dependent laboratory damping and radiation at the model boundary.",
  "warn": "Using opposite-sign adjacent extrema as full cycles can roughly double the estimated damping. Count periods on the trace.",
  "q": [
   "How many full cycles separate four consecutive positive peaks?",
   "Three",
   "Four",
   "Six",
   "0",
   "Count the intervals. Each pair of adjacent positive maxima is one cycle apart."
  ],
  "bridge": "Lesson 18 keeps supplying energy and asks how fast the response can grow."
 },
 {
  "id": 18,
  "vi": "Forced vibration and resonance",
  "en": "Why the smallest frequency component can dominate the response",
  "intro": "A ground record contains three cosine waves. Their amplitudes are 0.08 g, 0.04 g and 0.15 g. A structure responds most strongly to the **0.04 g** component. How can the smallest input become the largest output? Imagine pushing a swing. The timing of each push matters as much as its size.",
  "pit": "Check whether repeated pulses overlap a dominant vibration mode of a wall, platform or supported equipment. Compare duration with the buildup time.",
  "tsf": "Compare input frequency bands with initial and softened frequencies. Soil yielding changes the transfer function during shaking.",
  "warn": "Superposition of fixed gains and phases assumes a linear time-invariant model.",
  "q": [
   "Which component dominates the three-tone absolute response?",
   "4 Hz",
   "1.5 Hz",
   "0.5 Hz",
   "1",
   "The 1.5 Hz tone is resonant. Its 0.04 g amplitude becomes approximately 0.402 g."
  ],
  "bridge": "Lesson 19 extracts amplitudes and phases directly from a sampled record."
 },
 {
  "id": 19,
  "vi": "Fourier transform and FFT",
  "en": "From rotating vectors to power spectra and site transfer functions",
  "intro": "In Lesson 18 someone gave us the frequencies of three waves. In a field record the instrument gives us thousands of numbers in time order. How do we identify the waves inside them? Try a candidate frequency and see whether the data keep adding in step with it.",
  "pit": "Compare synchronized toe and crest signals, retaining phase. A large ratio near an input spectral zero can be unstable.",
  "tsf": "Separate the Fourier amplification of individual frequencies from the peak response of damped oscillators.",
  "warn": "State whether the ordinate is DFT magnitude, physical Fourier amplitude, one-sided tone amplitude or PSD. Their units and scaling differ.",
  "q": [
   "Which operation checks Parseval with the forward convention used here?",
   "Sum phases",
   "Sum magnitudes only",
   "Sum squared magnitudes and divide by N",
   "2",
   "For the four samples this gives 8/4 = 2, equal to the sum of squares in time."
  ],
  "bridge": "Lesson 20 lets oscillators respond to the same time history and keeps their largest demands."
 },
 {
  "id": 20,
  "vi": "Response spectrum analysis",
  "en": "From one accelerogram to displacement, velocity and acceleration demand",
  "intro": "A report shows PGA = 0.30 g. At 0.66 s the plotted acceleration is 0.80 g. Was the ground acceleration measured incorrectly? Picture a row of small oscillators standing on a shaking table. One sensor on the table measures the input. Sensors on the oscillators see different motions because their springs and masses differ.",
  "pit": "Read the period band of the potential mechanism, then check sliding displacement or contact response with compatible histories where needed.",
  "tsf": "Compare foundation and crest spectra and investigate softened periods. The 86.6 mm oscillator displacement is not a prediction of permanent crest settlement.",
  "warn": "Keep damping, component definition, output units and whether acceleration is pseudo or absolute beside every spectrum.",
  "q": [
   "Which quantity follows directly from PSA and period?",
   "Spectral displacement",
   "Permanent settlement",
   "Number of damaging cycles",
   "0",
   "Divide dimensional PSA by ωₙ². The other two require additional information."
  ],
  "bridge": "Lesson 21 starts with a measured wave speed and builds the stiffness used in site response."
 },
 {
  "id": 21,
  "vi": "Shear wave velocity and small-strain stiffness",
  "en": "Deriving Gmax from a moving slice of soil",
  "intro": "Hold the bottom of a stack of soft rubber sheets and move the top sideways. Each sheet pulls its neighbor. When you make the material stiffer the disturbance travels faster. When you add mass, more force is needed for the same acceleration. The ratio between stiffness and density sets the square of the wave speed.",
  "pit": "Measure across weathering zones and joint orientations. Check whether a path samples intact blocks or the discontinuities governing deformation.",
  "tsf": "Compare measured velocities at matching effective stresses in embankment, foundation and deposited tailings. Update the profile as consolidation changes.",
  "warn": "Use mass density. Divide unit weight in N/m³ by gravity before computing Gmax.",
  "q": [
   "If wave speed doubles at fixed density, Gmax becomes what multiple?",
   "Two",
   "One half",
   "Four",
   "2",
   "Both factors of Vₛ double. The stiffness therefore quadruples."
  ],
  "bridge": "Lesson 22 asks how much of this stiffness survives when the shaking grows."
 },
 {
  "id": 22,
  "vi": "Shear modulus reduction and nonlinear stiffness",
  "en": "Reading a backbone curve at the strain actually mobilized",
  "intro": "A small wave gives Gmax = 80 MPa. Extrapolate that slope to 0.15% strain and you predict 120 kPa of shear stress. A cyclic test on the same material gives only 48 kPa at the reversal point. Which measurement should we use?",
  "pit": "Contrast weathered cover and jointed rock with intact samples. Include joint compliance where discontinuities control deformation.",
  "tsf": "Compare reduction curves across stress levels, density and deposition method. Check strength compatibility at large strain and pore-pressure effects separately.",
  "warn": "Use identical strain units in ratios. Always convert percent to a fraction for τ = Gγ.",
  "q": [
   "Which slope reproduces the stress at a specified strain using a line from the origin?",
   "Secant",
   "Tangent",
   "Only the initial slope",
   "0",
   "At the illustrated point the secant gives exactly 48 kPa. The tangent describes the next small increment."
  ],
  "bridge": "Lesson 23 follows unloading and reloading to measure the energy lost around a loop."
 },
 {
  "id": 23,
  "vi": "Material damping and energy dissipation",
  "en": "Measuring a loop and understanding the factor 4π",
  "intro": "Push a soil specimen sideways and bring it back. Loading and unloading follow different paths. The actuator did work on the outward trip and recovered less on the way back. Where is the missing work on a plot of shear stress against shear strain?",
  "pit": "Consider joint slip, wave radiation and support damping separately. Check actual modal decay against the assembled model.",
  "tsf": "Use modulus and damping at compatible strain, confinement and cycle number. Check for double counting between constitutive loops and Rayleigh damping.",
  "warn": "A damping value needs its definition, units, strain, frequency and test conditions.",
  "q": [
   "What energy per volume is represented by 1 kPa times 0.001 strain?",
   "1 kJ/m³",
   "1 J/m³",
   "100 J/m³",
   "1",
   "One kPa is 1,000 N/m². Multiplying by 0.001 leaves 1 N/m², equivalent to 1 J/m³."
  ],
  "bridge": "Lesson 24 follows the specimen through several cycles when the state itself evolves."
 },
 {
  "id": 24,
  "vi": "Cyclic behavior of soils and rock masses",
  "en": "How repeated loading changes pressure, strength and deformation",
  "intro": "Picture two saturated specimens with equal density and identical stress pulses. Open the drainage valves of one. Keep the other closed. Both grain skeletons tend to contract under shearing. One specimen can settle while expelling water. What can the other one do?",
  "pit": "For a discontinuity under sustained shear, measure accumulated displacement and dilation with appropriate normal stiffness and drainage.",
  "tsf": "Investigate both triggering and post-trigger stability, including static bias, changing pore pressure and the state of the tailings.",
  "warn": "A single rᵤ value cannot distinguish all failure mechanisms. Check the stress path, strain criterion and residual capacity.",
  "q": [
   "For a range from −10 to +70 kPa what is the single cyclic amplitude?",
   "70 kPa",
   "40 kPa",
   "80 kPa",
   "1",
   "Subtract the extremes and halve the range. Their mean gives the separate static bias of 30 kPa."
  ],
  "bridge": "Lesson 25 turns these distinctions into a test matrix with explicit controls and measurements."
 },
 {
  "id": 25,
  "vi": "Designing a dynamic testing program",
  "en": "From sample preparation and field measurements to defensible model inputs",
  "intro": "A laboratory offers twelve cyclic tests. Should you ask for twelve different stresses or repeat the same condition? Start with the uncertainty that could change the engineering decision. A site response model needs stiffness and damping. A triggering assessment needs resistance at a defined number of cycles. A post-shaking stability calculation needs the strength remaining after a stated history.",
  "pit": "Select representative joint roughness, infill, scale, moisture and normal load. Test joint slip explicitly where it controls, even if intact rock has a high Vₛ.",
  "tsf": "Cover loose and dense zones, stress ranges and bias. Reserve specimens for post-cyclic strength and independent validation of the constitutive model.",
  "warn": "The proposed matrix is illustrative. Prioritize uncertain states that materially affect the engineering decision.",
  "q": [
   "Which test directly targets cyclic simple shear under the constant-volume procedure listed here?",
   "ASTM D8296",
   "ASTM D4015",
   "ASTM D8295",
   "0",
   "The latter two cover resonant column and bender element measurements."
  ],
  "bridge": "Lesson 26 assembles measured stiffness, density and damping into a wave propagation model."
 },
 {
  "id": 26,
  "vi": "Wave propagation, impedance and site amplification",
  "en": "Why a wave can grow in amplitude while carrying less energy",
  "intro": "A vertically travelling shear wave passes from stiff rock into soft soil. The transmitted acceleration amplitude is larger than the incident amplitude. Has the soil created energy? Follow particle motion, shear stress and energy flux separately through the interface.",
  "pit": "Look for a weathered layer over rock. Use the quarter-wave estimate as a first check, then consider scattering and topography at a wall.",
  "tsf": "Compare impedance contrasts below the dam, beach and basin. Use consistent outcrop or buried motion at the stated reference depth.",
  "warn": "The free-surface factor two belongs to the ideal incident and reflected pair. Applying it again to an outcrop record doubles the intended input.",
  "q": [
   "At a traction-free SH surface what cancels?",
   "Particle velocity",
   "Displacement",
   "Shear stress",
   "2",
   "The reflected velocity has the same sign, while reflected shear stress reverses sign."
  ],
  "bridge": "Lesson 27 uses the wave solution repeatedly as stiffness and damping change with strain."
 },
 {
  "id": 27,
  "vi": "Linear and equivalent-linear site response",
  "en": "Work through a SHAKE column and interpret the Yerba Buena exercise",
  "intro": "A rock outcrop input is scaled to 0.20 g. A surface record reaches about 0.50 g. Yet the upper 5 ft of the profile has a tiny peak shear strain. How can the surface shake so hard without severely distorting the material right beneath it? We will answer the question twice, first from a wave solution and then from a layered exercise.",
  "pit": "Use the column as a reference beneath a bench or weathering zone, then examine lateral changes and free faces independently.",
  "tsf": "Plot peak acceleration, shear stress, strain, compatible G and damping against depth. Compare spectra at rock, foundation and crest-relevant elevations. Check large strains against the measured curve limits.",
  "warn": "The single-tone solver and the Yerba Buena readings are separate examples. Reproducing the latter requires the actual processed record, densities, curves and boundary settings.",
  "q": [
   "What does one SHAKE property iteration represent?",
   "A single load cycle",
   "A solution of the full input using the current layer properties",
   "A single sample at the crest",
   "1",
   "The update is based on strain histories from an entire wave solution."
  ],
  "bridge": "Lesson 28 follows the evolving material state during each actual time step."
 },
 {
  "id": 28,
  "vi": "Nonlinear site response analysis",
  "en": "Following plastic strain and effective stress through an earthquake",
  "intro": "A 20 kPa stress state receives a shear strain increment. The next increment unloads it. If we know only the current strain, can we recover stress? An elastic material has a unique answer. A yielding specimen remembers how far it slid, which way it last moved and how much pore pressure it developed.",
  "pit": "Allow opening and sliding on identified discontinuities where appropriate. Compare residual slip and crest movement with a baseline elastic model.",
  "tsf": "Check pressure generation, shear localization, crest settlement, lateral movement and the later dissipation phase using appropriate drainage conditions.",
  "warn": "Converged equilibrium only indicates numerical balance. Check the constitutive mechanisms and validity of their calibration.",
  "q": [
   "Which state variable records the irrecoverable part in the slider example?",
   "Time step",
   "Elastic modulus",
   "Plastic shear strain",
   "2",
   "After elastic unloading 0.0002 remains because the slider moved."
  ],
  "bridge": "Lesson 29 checks whether the intended motion is entering the model at the correct boundary."
 },
 {
  "id": 29,
  "vi": "Ground motion input and dynamic boundaries",
  "en": "Which motion belongs at the base of a numerical model?",
  "intro": "You receive a file marked “0.30 g rock motion.” A colleague halves it before applying it to a model. Another enters the full record. A third converts it to stress. To judge their choices we need the reference location, the wave components in the file and the physical quantity expected at the boundary.",
  "pit": "Keep side boundaries far enough from the wall to test artificial reflections. Compare responses at the toe and near the crest.",
  "tsf": "Verify the reference column before adding valley geometry, water pressure coupling or the embankment.",
  "warn": "The equations apply to specified idealizations. Confirm version-specific conventions before entering records. A program may perform part of the conversion internally.",
  "q": [
   "Which signal is multiplied by impedance for the outcrop-based traction formula here?",
   "Signed outcrop velocity",
   "Outcrop acceleration alone",
   "Peak displacement",
   "0",
   "Z times velocity gives stress, and the full history carries the required timing."
  ],
  "bridge": "Lesson 30 introduces lateral changes in geometry, material and phase."
 },
 {
  "id": 30,
  "vi": "Choosing 1D, 2D or 3D site response",
  "en": "From a crest peak to the inertia of a whole sliding mass",
  "intro": "In Lesson 01 we stood near the toe of a dam. Walk toward the crest. The thickness of soil changes, the ground surface slopes and the distance to a valley wall can shrink. Two points at the same depth may now receive different waves. Which of those differences can your model represent?",
  "pit": "Test several wall sections against a 1D reference. Use 3D where geometry controls a finite wedge, pit corner or interaction between walls.",
  "tsf": "Check basin-edge effects and abutment restraint, then compare crest deformation, differential movement and the seismic demand on potentially weak zones.",
  "warn": "A local crest peak, mass-average history and permanent displacement describe three different engineering questions.",
  "q": [
   "Which operation preserves cancellation between regions?",
   "Average each region’s PGA",
   "Average signed accelerations by mass at each time",
   "Choose the largest crest sensor",
   "1",
   "Find the resultant from simultaneous values, then take its maximum over time."
  ],
  "bridge": "You can now trace a motion from rupture to a time-dependent inertial force. The next question for slope stability is how that force changes the driving and resisting components on a possible slip surface."
 }
]
