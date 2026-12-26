const form=[
 {
  "title": "Hypocentral distance",
  "note": "Use a local flat section with source depth h measured from station elevation.",
  "eq": "R_{\\mathrm{hyp}}=\\sqrt{R_{\\mathrm{epi}}^2+h^2}",
  "id": 1,
  "key": "f1-0",
  "deep": false
 },
 {
  "title": "Travel time through a uniform material",
  "note": "R is path length and V is propagation speed. Match km with km/s or m with m/s.",
  "eq": "t=\\frac{R}{V}",
  "id": 1,
  "key": "f1-1",
  "deep": false
 },
 {
  "title": "Arrival from a finite rupture",
  "note": "t₀ is the origin time. The rupture travels distance sⱼ at speed Vr to a patch. An S wave travels the remaining path Rⱼ at Vs.",
  "eq": "t_j=t_0+\\frac{s_j}{V_r}+\\frac{R_j}{V_s}",
  "id": 1,
  "key": "d1-1",
  "deep": true
 },
 {
  "title": "Crest-to-toe spectral ratio",
  "note": "The hats denote Fourier transforms of synchronized records in the same direction. Compare amplitudes at the same frequency f.",
  "eq": "A(f)=\\frac{|\\hat a_{\\mathrm{crest}}(f)|}{|\\hat a_{\\mathrm{toe}}(f)|}",
  "id": 1,
  "key": "d1-3",
  "deep": true
 },
 {
  "title": "Overburden stress",
  "note": "Here γᵢ is unit weight in kN/m³ and hᵢ is thickness in metres. The result is total vertical stress in kPa.",
  "eq": "\\sigma_v\\simeq\\sum_i \\gamma_i h_i",
  "id": 2,
  "key": "f2-0",
  "deep": false
 },
 {
  "title": "Resolve stress on a plane",
  "note": "C = (σ₁ + σ₃)/2 and R = (σ₁ − σ₃)/2. Choose the tangent so τ is positive for angles between 0° and 90°.",
  "eq": "\\sigma_n=C+R\\cos 2\\theta,\\quad \\tau=R\\sin 2\\theta",
  "id": 2,
  "key": "d2-1",
  "deep": true
 },
 {
  "title": "Effective Mohr circle",
  "note": "u_w acts equally on both principal normal stresses. The normal coordinate becomes σ′ₙ = σₙ − u_w.",
  "eq": "(\\sigma'_n-C+u_w)^2+\\tau^2=R^2",
  "id": 2,
  "key": "d2-2",
  "deep": true
 },
 {
  "title": "Angle of a new failure plane",
  "note": "Here θ means the angle of the plane itself to σ₁. In the stress transformation θ described its normal. Draw both before substituting.",
  "eq": "\\theta=45^\\circ-\\frac{\\phi}{2}",
  "id": 2,
  "key": "f2-1",
  "deep": false
 },
 {
  "title": "Effective normal stress",
  "note": "σₙ is total normal force per gross area. u is pressure on the same basis. Compression is positive.",
  "eq": "\\sigma'_n=\\sigma_n-u",
  "id": 3,
  "key": "f3-0",
  "deep": false
 },
 {
  "title": "Mohr–Coulomb resistance",
  "note": "The intercept c′ has stress units. The friction coefficient μ = tan φ′ is dimensionless.",
  "eq": "\\tau_f=c'+\\sigma'_n\\tan\\phi'",
  "id": 3,
  "key": "f3-1",
  "deep": false
 },
 {
  "title": "Change in Coulomb failure stress",
  "note": "Normal compression is positive. A positive ΔCFS moves the selected mechanism toward slip.",
  "eq": "\\Delta{\\mathrm{CFS}}=\\Delta\\tau-\\mu(\\Delta\\sigma_n-\\Delta u)",
  "id": 3,
  "key": "f3-2",
  "deep": false
 },
 {
  "title": "Static stress drop",
  "note": "Compare shear stresses on the same patch before and after rupture along the same direction.",
  "eq": "\\Delta\\tau=\\tau_{\\mathrm{before}}-\\tau_{\\mathrm{after}}",
  "id": 3,
  "key": "d3-3",
  "deep": true
 },
 {
  "title": "Double-couple moment tensor",
  "note": "s and n are unit slip and normal vectors with s·n = 0. M₀ scales the source.",
  "eq": "M_{ij}=M_0(s_i n_j+n_i s_j)",
  "id": 3,
  "key": "d3-1",
  "deep": true
 },
 {
  "title": "Body-wave velocities",
  "note": "K and G are bulk and shear moduli in Pa. ρ is bulk mass density in kg/m³. Assume an isotropic, homogeneous elastic solid.",
  "eq": "V_P^2=\\frac{K+4G/3}{\\rho},\\qquad V_S^2=\\frac{G}{\\rho}",
  "id": 4,
  "key": "d4-1",
  "deep": true
 },
 {
  "title": "Wavelength",
  "note": "V is propagation speed, T is the time for one cycle and f counts cycles per second.",
  "eq": "\\lambda=\\frac{V}{f}=VT",
  "id": 4,
  "key": "f4-0",
  "deep": false
 },
 {
  "title": "Distance from S minus P",
  "note": "tP and tS are arrival times in seconds. Use consistent speed units along a common straight path.",
  "eq": "R=\\frac{t_S-t_P}{1/V_S-1/V_P}",
  "id": 4,
  "key": "f4-2",
  "deep": false
 },
 {
  "title": "Snell’s law",
  "note": "Angles are measured from the interface normal. The quantity sin i/V is horizontal slowness.",
  "eq": "\\frac{\\sin i_1}{V_1}=\\frac{\\sin i_2}{V_2}",
  "id": 4,
  "key": "f4-1",
  "deep": false
 },
 {
  "title": "Critical incidence",
  "note": "For a specified transmitted mode, the limiting real ray lies parallel to the interface.",
  "eq": "i_c=\\arcsin\\left(\\frac{V_1}{V_2}\\right),\\quad V_2>V_1",
  "id": 4,
  "key": "d4-3",
  "deep": true
 },
 {
  "title": "Scalar seismic moment",
  "note": "μ is shear modulus, A is rupture area measured on the plane and D̄ is average slip. μ here means rigidity, whereas in Lesson 03 it represented friction.",
  "eq": "M_0=\\mu A \\bar D",
  "id": 5,
  "key": "f5-0",
  "deep": false
 },
 {
  "title": "Moment magnitude",
  "note": "Take the base-10 logarithm of the numerical value of M₀ in N·m. The constant changes with the unit convention.",
  "eq": "M_w=\\frac23(\\log_{10}M_0-9.1)",
  "id": 5,
  "key": "f5-1",
  "deep": false
 },
 {
  "title": "Moment ratio",
  "note": "Compare two earthquakes on the same magnitude scale.",
  "eq": "\\frac{M_{0,2}}{M_{0,1}}=10^{1.5(M_{w,2}-M_{w,1})}",
  "id": 5,
  "key": "d5-1",
  "deep": true
 },
 {
  "title": "Approximate energy scaling",
  "note": "E is the estimated radiated energy in joules for this common magnitude relation.",
  "eq": "\\log_{10} E\\simeq1.5M_w+4.8",
  "id": 5,
  "key": "f5-2",
  "deep": false
 },
 {
  "title": "Apparent stress",
  "note": "Use independently estimated radiated energy Es and seismic moment M₀. Their ratio is dimensionless in consistent SI units.",
  "eq": "\\sigma_a=\\mu\\frac{E_s}{M_0}",
  "id": 5,
  "key": "d5-3",
  "deep": true
 },
 {
  "title": "Three independent peaks",
  "note": "Use a consistent component and reference. Report acceleration in m/s² or g, velocity in m/s and displacement in m or mm.",
  "eq": "{\\mathrm{PGA}}=\\max|a|,\\quad {\\mathrm{PGV}}=\\max|v|,\\quad{\\mathrm{PGD}}=\\max|u|",
  "id": 6,
  "key": "f6-0",
  "deep": false
 },
 {
  "title": "Displacement from signed acceleration",
  "note": "u₀ and v₀ are the starting displacement and velocity. s is the instant a small acceleration impulse acts.",
  "eq": "u(t)=u_0+v_0t+\\int_0^t(t-s)a(s)\\,ds",
  "id": 6,
  "key": "d6-1",
  "deep": true
 },
 {
  "title": "Harmonic peak conversion",
  "note": "ω = 2πf in rad/s. These identities assume a single sinusoid and no added drift.",
  "eq": "{\\mathrm{PGV}}=\\frac{\\mathrm{PGA}}{\\omega},\\quad {\\mathrm{PGD}}=\\frac{\\mathrm{PGA}}{\\omega^2}",
  "id": 6,
  "key": "f6-1",
  "deep": false
 },
 {
  "title": "Rotate two horizontal records",
  "note": "θ is measured from positive x toward positive y. The time series must have the same clock, units and coordinate convention.",
  "eq": "a_\\theta(t)=a_x(t)\\cos\\theta+a_y(t)\\sin\\theta",
  "id": 6,
  "key": "d6-3",
  "deep": true
 },
 {
  "title": "Period and angular frequency",
  "note": "T measures seconds per cycle. f measures cycles per second. Angular frequency ω measures radians per second.",
  "eq": "T=\\frac1f,\\qquad\\omega=2\\pi f",
  "id": 7,
  "key": "f7-0",
  "deep": false
 },
 {
  "title": "Fourier spacing and Nyquist limit",
  "note": "N is the number of samples and Δt the time step. The DFT window NΔt exceeds the first-to-last timestamp span by one step.",
  "eq": "\\Delta f=\\frac{1}{N\\Delta t},\\qquad f_{\\mathrm{Ny}}=\\frac{1}{2\\Delta t}",
  "id": 7,
  "key": "f7-1",
  "deep": false
 },
 {
  "title": "Mean period from Fourier amplitudes",
  "note": "Cₖ is the amplitude at positive fₖ in a declared frequency interval. Exclude zero. Use consistent windows and smoothing.",
  "eq": "T_m=\\frac{\\sum_k C_k^2/f_k}{\\sum_k C_k^2}",
  "id": 7,
  "key": "d7-1",
  "deep": true
 },
 {
  "title": "Quarter-wavelength estimate",
  "note": "H is thickness and Vs is the effective shear-wave speed of a uniform layer with a large basal contrast.",
  "eq": "f_0\\simeq\\frac{V_s}{4H}",
  "id": 7,
  "key": "f7-2",
  "deep": false
 },
 {
  "title": "Normalized cumulative Arias intensity",
  "note": "D is the chosen record end. The denominator must be positive. Both integrals use the same baseline correction and units.",
  "eq": "F(t)=\\frac{\\int_0^t a^2(s)\\,ds}{\\int_0^D a^2(s)\\,ds}",
  "id": 8,
  "key": "f8-0",
  "deep": false
 },
 {
  "title": "Significant durations",
  "note": "tₚ is the first time cumulative intensity reaches p percent. The labels refer to cumulative fractions, not percentages of PGA.",
  "eq": "D_{5-75}=t_{75}-t_5,\\quad D_{5-95}=t_{95}-t_5",
  "id": 8,
  "key": "f8-1",
  "deep": false
 },
 {
  "title": "Locate a crossing between samples",
  "note": "Use a target fraction p such as 0.95. Fⱼ and Fⱼ₊₁ must bracket p with a nonzero increase.",
  "eq": "t_p=t_j+\\frac{p-F_j}{F_{j+1}-F_j}\\Delta t",
  "id": 8,
  "key": "d8-1",
  "deep": true
 },
 {
  "title": "Cumulative damage fraction",
  "note": "At amplitude i the specimen reaches a specified criterion after Nf,i uniform cycles. The record supplies nᵢ cycles at that amplitude.",
  "eq": "\\mathcal D=\\sum_i\\frac{n_i}{N_{f,i}}=\\frac{N_{\\mathrm{eq}}}{N_{f,\\mathrm{ref}}}",
  "id": 8,
  "key": "d8-4",
  "deep": true
 },
 {
  "title": "Equivalent uniform cycles",
  "note": "Use positive stress amplitudes with a common reference τref. The exponent m comes from the resistance curve.",
  "eq": "N_{\\mathrm{eq}}=\\sum_i n_i\\left(\\frac{\\tau_i}{\\tau_{\\mathrm{ref}}}\\right)^m",
  "id": 8,
  "key": "f8-2",
  "deep": false
 },
 {
  "title": "Cumulative absolute velocity",
  "note": "CAV uses the magnitude of instantaneous acceleration on one component. The units are m/s with SI input or g·s when using fractions of gravity.",
  "eq": "{\\mathrm{CAV}}=\\int_0^D |a(t)|\\,dt",
  "id": 9,
  "key": "f9-1",
  "deep": false
 },
 {
  "title": "Arias intensity",
  "note": "IA uses the integral of squared acceleration multiplied by π/(2g). With a in m/s² and g = 9.81 m/s² the result is in m/s.",
  "eq": "I_A(t)=\\frac{\\pi}{2g}\\int_0^t a^2(\\tau)\\,d\\tau",
  "id": 9,
  "key": "f9-0",
  "deep": false
 },
 {
  "title": "Squared area for a linear acceleration segment",
  "note": "The two endpoints are signed accelerations separated by Δt. Use this rule only for the stated interpolation model.",
  "eq": "\\int_{t_i}^{t_{i+1}}a^2dt=\\frac{\\Delta t}{3}(a_i^2+a_i a_{i+1}+a_{i+1}^2)",
  "id": 9,
  "key": "d9-1",
  "deep": true
 },
 {
  "title": "Specific energy density of the record",
  "note": "Under the signal-processing convention used here, SED integrates squared ground velocity over time.",
  "eq": "{\\mathrm{SED}}=\\int_0^D v^2(t)\\,dt",
  "id": 9,
  "key": "f9-2",
  "deep": false
 },
 {
  "title": "Hysteretic energy per unit volume",
  "note": "τ is shear stress and γ is dimensionless shear strain at the same material point.",
  "eq": "W_D=\\left|\\oint\\tau\\,d\\gamma\\right|",
  "id": 9,
  "key": "f9-3",
  "deep": false
 },
 {
  "title": "Normalized cyclic energy demand",
  "note": "Use the initial effective vertical stress and the same stress units as the loop areas. Specify how loops and incomplete cycles are treated.",
  "eq": "W^*=\\frac{\\sum_j\\left|\\oint_j\\tau\\,d\\gamma\\right|}{\\sigma'_{v0}}",
  "id": 9,
  "key": "d9-3",
  "deep": true
 },
 {
  "title": "Trapezoidal time integration",
  "note": "aᵢ and aᵢ₊₁ are signed endpoint accelerations. Δt is in seconds. Supply v₀ and u₀.",
  "eq": "v_{i+1}=v_i+\\frac{a_i+a_{i+1}}{2}\\Delta t",
  "id": 10,
  "key": "f10-0",
  "deep": false
 },
 {
  "title": "Acceleration to displacement in frequency space",
  "note": "Use the convention in which differentiation multiplies the transform by iω. Assume compatible endpoints or an appropriate extension.",
  "eq": "\\hat u(\\omega)=-\\frac{\\hat a(\\omega)}{\\omega^2},\\qquad \\omega\\ne0",
  "id": 10,
  "key": "d10-1",
  "deep": true
 },
 {
  "title": "Butterworth low-pass magnitude",
  "note": "n is the filter order. fc is the single-pass corner frequency in Hz. This is the idealized analog magnitude response.",
  "eq": "|H(f)|=\\frac{1}{\\sqrt{1+(f/f_c)^{2n}}}",
  "id": 10,
  "key": "f10-1",
  "deep": false
 },
 {
  "title": "Single-period amplitude scaling",
  "note": "Use compatible components and damping. The denominator is positive spectral acceleration at the same period as the target.",
  "eq": "s=\\frac{S_{a,\\mathrm{target}}(T)}{S_{a,\\mathrm{record}}(T)}",
  "id": 10,
  "key": "f10-2",
  "deep": false
 },
 {
  "title": "Least-squares scaling in log space",
  "note": "Use positive target and record ordinates and nonnegative weights with a positive total.",
  "eq": "\\ln s=\\frac{\\sum_i w_i\\ln(S_{t,i}/S_{a,i})}{\\sum_i w_i}",
  "id": 10,
  "key": "d10-3",
  "deep": true
 },
 {
  "title": "Gutenberg–Richter recurrence",
  "note": "ν(M ≥ m) is an annual cumulative rate within one source region. a controls productivity and b controls the slope.",
  "eq": "\\log_{10}\\nu(M\\ge m)=a-bm",
  "id": 11,
  "key": "f11-0",
  "deep": false
 },
 {
  "title": "Estimating b from grouped magnitudes",
  "note": "M̄ is the sample mean above completeness and ΔM is the reported magnitude increment. This approximation assumes exponential behavior without important upper truncation.",
  "eq": "b\\simeq\\frac{\\log_{10}e}{\\bar M-(M_c-\\Delta M/2)}",
  "id": 11,
  "key": "d11-1",
  "deep": true
 },
 {
  "title": "Bounded magnitude distribution",
  "note": "Let β = b ln 10. The density applies between Mmin and Mmax. ν is the total rate over this chosen interval.",
  "eq": "f_M(m)=\\frac{\\beta e^{-\\beta(m-M_{\\min})}}{1-e^{-\\beta(M_{\\max}-M_{\\min})}}",
  "id": 11,
  "key": "d11-3",
  "deep": true
 },
 {
  "title": "Moment accumulation rate",
  "note": "μ is rigidity, A is contributing area, Vslip is long-term slip rate and η is the fraction assigned to seismic release.",
  "eq": "\\frac{dM_0}{dt}\\simeq\\mu A V_{\\mathrm{slip}}\\eta",
  "id": 11,
  "key": "f11-1",
  "deep": false
 },
 {
  "title": "Characteristic recurrence interval",
  "note": "D is representative slip per rupture. Use the corresponding accumulated slip rate for the same patch.",
  "eq": "T_{\\mathrm{rep}}\\simeq\\frac{D}{V_{\\mathrm{slip}}}",
  "id": 11,
  "key": "f11-2",
  "deep": false
 },
 {
  "title": "Spreading and absorption at one frequency",
  "note": "R₀ is the reference distance, V is wave speed, Q is a quality factor and b is the spreading exponent. Use consistent distance units.",
  "eq": "A(f,R)=A_0(f)\\left(\\frac{R}{R_0}\\right)^{-b}\\exp\\left[-\\frac{\\pi f(R-R_0)}{Q V}\\right]",
  "id": 12,
  "key": "d12-1",
  "deep": true
 },
 {
  "title": "Schematic GMM in natural logs",
  "note": "μ denotes the mean of ln Y for a stated intensity measure and unit. The fault and site terms are logarithmic corrections.",
  "eq": "\\mu=F_M-b\\ln\\frac{R_{\\mathrm{eff}}}{R_0}-cR_{\\mathrm{eff}}+F_{\\mathrm{fault}}+F_{\\mathrm{site}}",
  "id": 12,
  "key": "f12-0",
  "deep": false
 },
 {
  "title": "A worked magnitude–distance–site model",
  "note": "A₀ is the reference median for M = 6, Re = 10 km and Vs30 = 760 m/s. The site term here is linear in log velocity.",
  "eq": "\\ln\\frac{Y_{50}}{A_0}=0.9(M-6)-\\ln\\frac{R_e}{10}-0.003(R_e-10)-0.25\\ln\\frac{V_{S30}}{760}",
  "id": 12,
  "key": "d12-3",
  "deep": true
 },
 {
  "title": "Total log standard deviation",
  "note": "τ represents between-event variability and φ within-event variability. Assume the two residual terms are uncorrelated.",
  "eq": "\\sigma=\\sqrt{\\tau^2+\\phi^2}",
  "id": 12,
  "key": "f12-1",
  "deep": false
 },
 {
  "title": "Median, epsilon and percentile",
  "note": "If ln Y is normal, ε is the standardized log residual. The median is exp μ and the arithmetic mean is exp(μ + σ²/2).",
  "eq": "Y_p=\\exp(\\mu+\\varepsilon_p\\sigma)",
  "id": 12,
  "key": "f12-2",
  "deep": false
 },
 {
  "title": "One scenario at one period",
  "note": "μᵢ(T) is the model log median at period T and σᵢ(T) the applicable log scatter.",
  "eq": "S_i(T)=\\exp[\\mu_i(T)+\\varepsilon\\sigma_i(T)]",
  "id": 13,
  "key": "f13-0",
  "deep": false
 },
 {
  "title": "Envelope of compatible spectra",
  "note": "The index i runs over candidate scenarios at the same reference condition.",
  "eq": "S_{\\mathrm{env}}(T)=\\max_i S_i(T)",
  "id": 13,
  "key": "f13-1",
  "deep": false
 },
 {
  "title": "Crossover of two scenario percentiles",
  "note": "Set the log ordinates of A and B equal at a common ε. The two sigmas must differ for a unique crossing.",
  "eq": "\\varepsilon_*=\\frac{\\ln(Y_{50,A}/Y_{50,B})}{\\sigma_B-\\sigma_A}",
  "id": 13,
  "key": "d13-1",
  "deep": true
 },
 {
  "title": "Annual exceedance rate",
  "note": "Y is an intensity measure such as PGA. The lower-case y is a fixed threshold. The joint density integrates to one over the source model.",
  "eq": "\\lambda(y)=\\sum_i\\nu_i\\iint P(Y>y\\mid m,r,i)\\,f_i(m,r)\\,dm\\,dr",
  "id": 14,
  "key": "f14-0",
  "deep": false
 },
 {
  "title": "The tail of the ground motion model",
  "note": "μ is the mean of ln Y in consistent units. Φ is the standard normal cumulative distribution function. σ is the log standard deviation.",
  "eq": "P(Y>y\\mid m,r)=1-\\Phi\\left(\\frac{\\ln y-\\mu}{\\sigma}\\right)",
  "id": 14,
  "key": "f14-1",
  "deep": false
 },
 {
  "title": "Return period and exposure",
  "note": "Tᵣ is the reciprocal rate in years. It describes a long-run average spacing. Exposure t is the actual period of interest.",
  "eq": "P_t=1-e^{-\\lambda t},\\qquad T_R=\\frac1\\lambda",
  "id": 14,
  "key": "f14-2",
  "deep": false
 },
 {
  "title": "Invert the probability",
  "note": "The design statement must include both probability and exposure.",
  "eq": "T_R=\\frac{-t}{\\ln(1-P_t)}",
  "id": 14,
  "key": "f14-3",
  "deep": false
 },
 {
  "title": "Deaggregation",
  "note": "A weight is one bin's contribution divided by the total rate at the same level and period.",
  "eq": "w_{ijk}=\\frac{\\nu_i p_{ij}\\,p_{ik\\mid j}\\,P(Y>y\\mid m_j,r_k,i)}{\\lambda(y)}",
  "id": 14,
  "key": "d14-1",
  "deep": true
 },
 {
  "title": "Read between calculated points",
  "note": "Two positive levels y₁ and y₂ must bracket the target rate λ*.",
  "eq": "\\ln y_*=\\ln y_1+\\frac{\\ln(\\lambda_*/\\lambda_1)}{\\ln(\\lambda_2/\\lambda_1)}\\ln\\frac{y_2}{y_1}",
  "id": 14,
  "key": "d14-3",
  "deep": true
 },
 {
  "title": "Exposure from an annual probability",
  "note": "Here p is the probability of at least one exceedance during a year. It differs slightly from the expected count λ per year.",
  "eq": "P_t=1-(1-p)^t",
  "id": 15,
  "key": "f15-0",
  "deep": false
 },
 {
  "title": "Geometry after settlement",
  "note": "Elevations are positive upward and share one datum. Δs is crest settlement expressed as a positive loss of height.",
  "eq": "F_{\\text{after}}=z_{\\text{crest}}-\\Delta s-z_{\\text{water}}",
  "id": 15,
  "key": "f15-1",
  "deep": false
 },
 {
  "title": "Remaining margin",
  "note": "F₀ is initial freeboard. Δz_w denotes the water rise. F_req is the required freeboard for the particular combination.",
  "eq": "M_F=F_0-\\Delta s-\\Delta z_w-F_{\\mathrm{req}}",
  "id": 15,
  "key": "d15-2",
  "deep": true
 },
 {
  "title": "Equation of motion",
  "note": "An external load p(t) may also act directly on the mass. The effective force −ma_g appears because we use relative displacement.",
  "eq": "m\\ddot u+c\\dot u+ku=p(t)-m a_g(t)",
  "id": 16,
  "key": "f16-0",
  "deep": false
 },
 {
  "title": "Natural angular frequency, frequency and period",
  "note": "ωₙ counts radians per second. fₙ counts complete oscillations per second. Tₙ counts seconds per oscillation.",
  "eq": "\\omega_n=\\sqrt{\\frac{k}{m}},\\quad f_n=\\frac{\\omega_n}{2\\pi},\\quad T_n=2\\pi\\sqrt{\\frac m k}",
  "id": 16,
  "key": "f16-1",
  "deep": false
 },
 {
  "title": "Damping ratio",
  "note": "ξ compares the actual viscous coefficient to the value at the transition between oscillating and non-oscillating free motion.",
  "eq": "\\xi=\\frac{c}{2m\\omega_n}",
  "id": 16,
  "key": "f16-2",
  "deep": false
 },
 {
  "title": "Absolute acceleration from internal forces",
  "note": "Use the forces transmitted to the mass to check the sum ü + a_g independently.",
  "eq": "a_{\\mathrm{abs}}=\\frac{p}{m}-2\\xi\\omega_n\\dot u-\\omega_n^2u",
  "id": 16,
  "key": "d16-1",
  "deep": true
 },
 {
  "title": "Duhamel integral",
  "note": "Here s is the time of a kick. The influence function depends on elapsed time t − s. This expression assumes linear underdamped motion from rest and base excitation only.",
  "eq": "u(t)=-\\int_0^t a_g(s)\\frac{e^{-\\xi\\omega_n(t-s)}\\sin[\\omega_d(t-s)]}{\\omega_d}\\,ds",
  "id": 16,
  "key": "d16-3",
  "deep": true
 },
 {
  "title": "The two characteristic roots",
  "note": "The real part controls decay. Imaginary parts produce oscillation.",
  "eq": "s_{1,2}=-\\xi\\omega_n\\pm\\omega_n\\sqrt{\\xi^2-1}",
  "id": 17,
  "key": "d17-1",
  "deep": true
 },
 {
  "title": "Underdamped frequency",
  "note": "When 0 ≤ ξ < 1, the motion oscillates at ω_d inside a decaying envelope.",
  "eq": "\\omega_d=\\omega_n\\sqrt{1-\\xi^2}",
  "id": 17,
  "key": "f17-0",
  "deep": false
 },
 {
  "title": "Apply the initial conditions",
  "note": "B stores the initial velocity contribution and a correction for the falling envelope.",
  "eq": "u(t)=e^{-\\xi\\omega_n t}[u_0\\cos(\\omega_dt)+B\\sin(\\omega_dt)]",
  "id": 17,
  "key": "f17-1",
  "deep": false
 },
 {
  "title": "Amplitude and phase",
  "note": "A = √(u₀² + B²). θ is measured using the displacement and sine coefficients together.",
  "eq": "u=A e^{-\\xi\\omega_n t}\\cos(\\omega_dt-\\theta),\\quad \\theta=\\operatorname{atan2}(B,u_0)",
  "id": 17,
  "key": "d17-2",
  "deep": true
 },
 {
  "title": "Logarithmic decrement",
  "note": "n counts whole cycles between the selected peaks. δ measures decay per cycle on a logarithmic scale.",
  "eq": "\\delta=\\frac1n\\ln\\frac{A_0}{A_n},\\quad\\xi=\\frac{\\delta}{\\sqrt{4\\pi^2+\\delta^2}}",
  "id": 17,
  "key": "f17-2",
  "deep": false
 },
 {
  "title": "Mechanical energy balance",
  "note": "Kinetic plus elastic energy decreases at the rate of dashpot power.",
  "eq": "E=\\frac12 m\\dot u^2+\\frac12 ku^2,\\quad\\frac{dE}{dt}=-c\\dot u^2",
  "id": 17,
  "key": "f17-3",
  "deep": false
 },
 {
  "title": "Frequency response function",
  "note": "H = U/P₀ is complex compliance in m/N. The real term k − mω² compares stiffness and inertia. The imaginary term cω represents loss.",
  "eq": "H(\\omega)=\\frac{1}{k-m\\omega^2+ic\\omega}",
  "id": 18,
  "key": "f18-0",
  "deep": false
 },
 {
  "title": "Normalize by static displacement",
  "note": "r = ω/ωₙ. The complex ratio carries both magnitude and timing information.",
  "eq": "\\frac{U}{P_0/k}=\\frac{1}{1-r^2+2i\\xi r}",
  "id": 18,
  "key": "d18-1",
  "deep": true
 },
 {
  "title": "Dynamic magnification factor",
  "note": "DMF is the displacement amplitude relative to P₀/k. The lag angle is atan2(2ξr, 1 − r²).",
  "eq": "{\\mathrm{DMF}}=\\frac{1}{\\sqrt{(1-r^2)^2+(2\\xi r)^2}}",
  "id": 18,
  "key": "f18-1",
  "deep": false
 },
 {
  "title": "Absolute acceleration transmissibility",
  "note": "The numerator accounts for both spring and damper transmission. At low frequency the mass follows the base.",
  "eq": "T_{\\mathrm{abs}}=\\sqrt{1+(2\\xi r)^2}\\ {\\mathrm{DMF}}",
  "id": 18,
  "key": "f18-2",
  "deep": false
 },
 {
  "title": "Resonance without damping",
  "note": "This special solution starts from rest under P₀ sin(ωₙt) with zero damping.",
  "eq": "u(t)=\\frac{P_0}{2k}\\left[\\sin(\\omega_nt)-\\omega_nt\\cos(\\omega_nt)\\right]",
  "id": 18,
  "key": "d18-3",
  "deep": true
 },
 {
  "title": "Extract one Fourier coefficient",
  "note": "cₘ is a signed complex amplitude. The zero-frequency coefficient is the mean.",
  "eq": "c_m=\\frac{1}{L}\\int_0^L x(t)e^{-i2\\pi mt/L}\\,dt",
  "id": 19,
  "key": "d19-1",
  "deep": true
 },
 {
  "title": "Continuous Fourier transform",
  "note": "For acceleration in m/s² this transform has units of m/s. Its complex phase retains timing relative to the record origin.",
  "eq": "X(f)=\\int_{-\\infty}^{\\infty} x(t)e^{-i2\\pi ft}\\,dt",
  "id": 19,
  "key": "f19-0",
  "deep": false
 },
 {
  "title": "Discrete Fourier transform",
  "note": "The DFT uses N equally spaced samples xₙ with spacing Δt. The FFT computes this same sum efficiently.",
  "eq": "X_k=\\sum_{n=0}^{N-1} x_ne^{-i2\\pi kn/N},\\qquad f_k=\\frac{k}{N\\Delta t}",
  "id": 19,
  "key": "f19-1",
  "deep": false
 },
 {
  "title": "The radix-two FFT",
  "note": "Eₖ and Oₖ are transforms of the even and odd samples.",
  "eq": "X_k=E_k+e^{-i2\\pi k/N}O_k,\\qquad X_{k+N/2}=E_k-e^{-i2\\pi k/N}O_k",
  "id": 19,
  "key": "d19-3",
  "deep": true
 },
 {
  "title": "Parseval's identity",
  "note": "This normalization relates the sum of squared samples to the sum of squared DFT magnitudes.",
  "eq": "\\sum_{n=0}^{N-1}|x_n|^2=\\frac1N\\sum_{k=0}^{N-1}|X_k|^2",
  "id": 19,
  "key": "f19-2",
  "deep": false
 },
 {
  "title": "Two-sided power spectral density",
  "note": "This rectangular-window periodogram measures mean square per Hz. For a transient the chosen record interval matters.",
  "eq": "S_2(f_k)=\\frac{|X_k|^2}{N f_s}",
  "id": 19,
  "key": "f19-3",
  "deep": false
 },
 {
  "title": "Transfer estimate and coherence",
  "note": "x is the input and y the output. Sᵧₓ averages Y times the conjugate of X. Coherence describes the consistency of the linear relation across averages.",
  "eq": "H_1=\\frac{S_{yx}}{S_{xx}},\\qquad \\gamma^2_{xy}=\\frac{|S_{yx}|^2}{S_{xx}S_{yy}}",
  "id": 19,
  "key": "d19-4",
  "deep": true
 },
 {
  "title": "True response maxima",
  "note": "S_d measures relative displacement, S_v relative velocity and S_a,abs the absolute acceleration of the mass.",
  "eq": "S_d=\\max|u|,\\quad S_v=\\max|\\dot u|,\\quad S_{a,\\mathrm{abs}}=\\max|\\ddot u+a_g|",
  "id": 20,
  "key": "f20-0",
  "deep": false
 },
 {
  "title": "Peak restoring force",
  "note": "PSA measures the peak elastic spring force per unit mass.",
  "eq": "F_{s,\\max}=kS_d=m\\omega_n^2 S_d=m\\,PSA",
  "id": 20,
  "key": "d20-3",
  "deep": true
 },
 {
  "title": "Peak elastic strain energy",
  "note": "PSV is the speed that would give a free mass the same kinetic energy as the maximum stored spring energy.",
  "eq": "E_{s,\\max}=\\tfrac12 k S_d^2=\\tfrac12 m\\,PSV^2",
  "id": 20,
  "key": "d20-4",
  "deep": true
 },
 {
  "title": "Three views of one displacement peak",
  "note": "PSA and PSV are algebraic transforms of S_d. An axis labelled Sa commonly reports PSA. Check the source definition.",
  "eq": "{\\mathrm{PSV}}=\\omega_n S_d,\\quad{\\mathrm{PSA}}=\\omega_n^2 S_d",
  "id": 20,
  "key": "f20-1",
  "deep": false
 },
 {
  "title": "Back-calculate spectral displacement",
  "note": "If the ordinate is expressed in g, convert to m/s² before multiplying by time squared.",
  "eq": "S_d={\\mathrm{PSA}}\\left(\\frac{T}{2\\pi}\\right)^2",
  "id": 20,
  "key": "f20-2",
  "deep": false
 },
 {
  "title": "Solve one time step",
  "note": "The new displacement is u* + h²aₙ₊₁/4 and the new velocity is v* + haₙ₊₁/2.",
  "eq": "a_{n+1}=\\frac{-a_{g,n+1}-2\\xi\\omega_n v_*- \\omega_n^2u_*}{1+\\xi\\omega_n h+\\omega_n^2 h^2/4}",
  "id": 20,
  "key": "d20-1",
  "deep": true
 },
 {
  "title": "Small-strain shear modulus",
  "note": "Use bulk mass density at the test state, in kg/m³, and shear speed in m/s. The result is Pa. Gmax refers to the limiting small-strain stiffness at that state.",
  "eq": "G_{\\max}=\\rho V_s^2",
  "id": 21,
  "key": "f21-0",
  "deep": false
 },
 {
  "title": "Isotropic elastic constants",
  "note": "E relates axial stress and strain in uniaxial loading. ν is minus lateral strain divided by axial strain. K measures resistance to volume change.",
  "eq": "E=2G(1+\\nu),\\quad K=\\frac{E}{3(1-2\\nu)}",
  "id": 21,
  "key": "f21-1",
  "deep": false
 },
 {
  "title": "Compressional wave speed",
  "note": "A P wave in an unbounded isotropic medium sees the constrained modulus M = K + 4G/3.",
  "eq": "V_P=\\sqrt{\\frac{K+4G/3}{\\rho}}",
  "id": 21,
  "key": "f21-2",
  "deep": false
 },
 {
  "title": "Recover elastic constants from two wave speeds",
  "note": "Use speeds measured in compatible directions, material states and drainage or frequency regimes.",
  "eq": "K=\\rho(V_P^2-\\tfrac43V_S^2),\\quad \\nu=\\frac{V_P^2-2V_S^2}{2(V_P^2-V_S^2)}",
  "id": 21,
  "key": "d21-3",
  "deep": true
 },
 {
  "title": "How timing error enters Gmax",
  "note": "Here L is path length and t is corrected travel time. Small signed changes describe bias.",
  "eq": "\\frac{dG_{\\max}}{G_{\\max}}\\simeq\\frac{d\\rho}{\\rho}+2\\frac{dL}{L}-2\\frac{dt}{t}",
  "id": 21,
  "key": "d21-1",
  "deep": true
 },
 {
  "title": "Travel-time average over 30 m",
  "note": "The sum in the denominator is the one-way shear travel time. Clip the final layer at 30 m.",
  "eq": "V_{s30}=\\frac{30}{\\sum_i h_i/V_{s,i}}",
  "id": 21,
  "key": "f21-3",
  "deep": false
 },
 {
  "title": "Symmetric hyperbolic backbone",
  "note": "γᵣ is the reference shear strain. The absolute value in the denominator keeps the curve symmetric on reversing the sign of strain.",
  "eq": "\\tau=\\frac{G_{\\max}\\gamma}{1+|\\gamma|/\\gamma_r}",
  "id": 22,
  "key": "f22-0",
  "deep": false
 },
 {
  "title": "Secant modulus",
  "note": "Draw the line from the origin to the current point. Its slope τ/γ is the stiffness of a straight line reaching the same stress at that strain.",
  "eq": "\\frac{G_{\\mathrm{sec}}}{G_{\\max}}=\\frac{1}{1+|\\gamma|/\\gamma_r}",
  "id": 22,
  "key": "f22-1",
  "deep": false
 },
 {
  "title": "Tangent modulus",
  "note": "The slope dτ/dγ gives the local stress increment for a small extra strain along the backbone.",
  "eq": "\\frac{G_{\\mathrm{tan}}}{G_{\\max}}=\\frac{1}{(1+|\\gamma|/\\gamma_r)^2}",
  "id": 22,
  "key": "f22-2",
  "deep": false
 },
 {
  "title": "Modified hyperbola",
  "note": "The exponent a adjusts curvature. The formula on the left finds γᵣ if a and one point are given. Use positive amplitudes.",
  "eq": "\\gamma_r=\\frac{\\gamma}{(1/R-1)^{1/a}},\\quad R=\\frac{1}{1+(\\gamma/\\gamma_r)^a}",
  "id": 22,
  "key": "d22-1",
  "deep": true
 },
 {
  "title": "Darendeli reference strain",
  "note": "This empirical expression gives γᵣ in percent. Enter PI in percentage points and normalize mean effective confining pressure by atmospheric pressure in the same units.",
  "eq": "\\gamma_r[\\%]=(0.0352+0.0010\\,PI\\,OCR^{0.3246})(p'/p_a)^{0.3483}",
  "id": 22,
  "key": "d22-3",
  "deep": true
 },
 {
  "title": "Recenter the reversals",
  "note": "Read stress and strain at corresponding positive and negative strain reversals. A static bias may shift the loop away from the origin.",
  "eq": "\\gamma_a=\\frac{\\gamma_+-\\gamma_-}{2},\\quad \\tau_a=\\frac{\\tau_+-\\tau_-}{2},\\quad G_{\\mathrm{sec}}=\\frac{\\tau_a}{\\gamma_a}",
  "id": 23,
  "key": "d23-1",
  "deep": true
 },
 {
  "title": "Integrate a measured loop",
  "note": "Keep acquisition order. For a closed cycle set the final endpoint equal to the first. Record whether there is drift before closing anything.",
  "eq": "\\Delta W\\simeq\\left|\\sum_{j=1}^{n}\\frac{\\tau_j+\\tau_{j+1}}{2}(\\gamma_{j+1}-\\gamma_j)\\right|",
  "id": 23,
  "key": "d23-3",
  "deep": true
 },
 {
  "title": "Equivalent damping ratio",
  "note": "Wₛ is the reference triangle. ΔW is area inside the loop. This comparison defines an equivalent damping at the stated amplitude.",
  "eq": "\\xi_{\\mathrm{eq}}=\\frac{\\Delta W}{4\\pi W_s},\\quad W_s=\\frac{\\tau_a\\gamma_a}{2}",
  "id": 23,
  "key": "f23-0",
  "deep": false
 },
 {
  "title": "Complex shear modulus",
  "note": "With time dependence exp(iωt), the real part is storage stiffness and the imaginary part describes loss for positive frequencies.",
  "eq": "G^*\\simeq G_{\\mathrm{sec}}(1+2i\\xi)",
  "id": 23,
  "key": "f23-1",
  "deep": false
 },
 {
  "title": "Small-strain damping in the Darendeli model",
  "note": "The regression uses PI in percentage points, OCR, normalized mean effective pressure and frequency f in Hz. The output here is percent.",
  "eq": "D_{\\min}[\\%]=(0.8005+0.0129\\,PI\\,OCR^{-0.1069})(p'/p_a)^{-0.2889}(1+0.2919\\ln f)",
  "id": 23,
  "key": "d23-7",
  "deep": true
 },
 {
  "title": "Amplitude and cycle adjustment",
  "note": "R is G/Gmax. D_Masing is the compatible model's Masing damping term, including its curvature convention. N is cycle count.",
  "eq": "D=D_{\\min}+b\\,R^{0.1}D_{\\mathrm{Masing}},\\quad b=0.6329-0.0057\\ln N",
  "id": 23,
  "key": "d23-6",
  "deep": true
 },
 {
  "title": "Rayleigh damping",
  "note": "Mass-proportional damping dominates low frequencies. Stiffness-proportional damping dominates high frequencies.",
  "eq": "\\mathbf C=\\alpha\\mathbf M+\\beta\\mathbf K,\\quad \\xi(\\omega)=\\frac{\\alpha}{2\\omega}+\\frac{\\beta\\omega}{2}",
  "id": 23,
  "key": "f23-2",
  "deep": false
 },
 {
  "title": "Fit the same damping at two frequencies",
  "note": "α has units s⁻¹ and β has units s. Convert both frequencies to radians per second.",
  "eq": "\\alpha=\\frac{2\\xi\\omega_1\\omega_2}{\\omega_1+\\omega_2},\\qquad\\beta=\\frac{2\\xi}{\\omega_1+\\omega_2}",
  "id": 23,
  "key": "d23-8",
  "deep": true
 },
 {
  "title": "Cyclic stress ratio",
  "note": "Direct simple shear uses cyclic shear amplitude over initial vertical effective stress. The triaxial form shown uses single-amplitude deviator stress and initial effective confining stress for isotropic consolidation.",
  "eq": "{\\mathrm{CSR}}_{\\mathrm{DSS}}=\\frac{\\tau_{\\mathrm{cyc}}}{\\sigma'_{v0}},\\quad {\\mathrm{CSR}}_{\\mathrm{TX}}=\\frac{q_{\\mathrm{cyc}}}{2\\sigma'_{3c}}",
  "id": 24,
  "key": "f24-0",
  "deep": false
 },
 {
  "title": "Mean effective stress and deviator stress",
  "note": "σ′ₐ and σ′ᵣ are axial and radial effective stresses. Compression is positive here.",
  "eq": "p'=\\frac{\\sigma'_a+2\\sigma'_r}{3},\\qquad q=\\sigma'_a-\\sigma'_r",
  "id": 24,
  "key": "d24-1",
  "deep": true
 },
 {
  "title": "Excess pore pressure ratio",
  "note": "Δu is the increase above the initial pressure. State whether the normalizing stress is vertical, confining or another reference value.",
  "eq": "r_u=\\frac{\\Delta u}{\\sigma'_{v0}}",
  "id": 24,
  "key": "f24-1",
  "deep": false
 },
 {
  "title": "State parameter",
  "note": "e is current void ratio. e_cs is the critical-state void ratio at the same mean effective stress.",
  "eq": "\\psi=e-e_{\\mathrm{cs}}(p')",
  "id": 24,
  "key": "f24-2",
  "deep": false
 },
 {
  "title": "Cyclic stiffness degradation",
  "note": "I_G measures retained stiffness relative to cycle one. D_G measures its loss.",
  "eq": "I_G(N)=\\frac{G_{{\\mathrm{sec}},N}}{G_{{\\mathrm{sec}},1}},\\qquad D_G=1-I_G",
  "id": 24,
  "key": "d24-2",
  "deep": true
 },
 {
  "title": "Skempton B check",
  "note": "B compares the measured pore pressure increment with an isotropic cell pressure increment under undrained conditions.",
  "eq": "B=\\frac{\\Delta u}{\\Delta\\sigma_3}",
  "id": 25,
  "key": "f25-0",
  "deep": false
 },
 {
  "title": "Bender element velocity",
  "note": "L is the effective tip-to-tip distance after consolidation. Time is corrected for calibrated system delay.",
  "eq": "V_S=\\frac{L_{\\mathrm{tt}}}{t_{\\text{arrival}}-t_{\\text{delay}}}",
  "id": 25,
  "key": "f25-1",
  "deep": false
 },
 {
  "title": "Convert triaxial strain under ideal constraints",
  "note": "εₐ and εᵣ are axial and radial strains. This conversion assumes nearly constant volume and axisymmetry.",
  "eq": "\\gamma_{\\max}=|\\varepsilon_a-\\varepsilon_r|\\simeq1.5|\\varepsilon_a|",
  "id": 25,
  "key": "d25-3",
  "deep": true
 },
 {
  "title": "Equivalent pressure in constant-volume DSS",
  "note": "The change in vertical stress required to hold height can represent an equivalent pore pressure under the method assumptions.",
  "eq": "\\Delta u_{\\mathrm{eq}}=\\sigma'_{v0}-\\sigma'_v(t),\\quad r_{u,\\mathrm{eq}}=1-\\frac{\\sigma'_v(t)}{\\sigma'_{v0}}",
  "id": 25,
  "key": "d25-1",
  "deep": true
 },
 {
  "title": "Count specimens by independent factors",
  "note": "The factors represent states, stress levels, CSR levels and replicates. Additional bias, frequency or drainage series require their own allocation.",
  "eq": "N_{\\text{samples}}=N_{\\text{state}}N_{\\text{stress}}N_{\\mathrm{CSR}}N_{\\text{rep}}",
  "id": 25,
  "key": "f25-2",
  "deep": false
 },
 {
  "title": "Wave equation and impedance",
  "note": "Vₛ is the speed of the disturbance. Particle velocity v = ∂u/∂t describes a moving grain. Z relates the stress amplitude to this particle velocity.",
  "eq": "\\frac{\\partial^2u}{\\partial t^2}=V_S^2\\frac{\\partial^2 u}{\\partial z^2},\\quad Z=\\rho V_S",
  "id": 26,
  "key": "f26-0",
  "deep": false
 },
 {
  "title": "Velocity reflection and transmission",
  "note": "R = B/I and T = C/I. The same amplitude ratios hold for displacement and acceleration at a common harmonic frequency.",
  "eq": "R=\\frac{Z_1-Z_2}{Z_1+Z_2},\\quad T=\\frac{2Z_1}{Z_1+Z_2}",
  "id": 26,
  "key": "f26-1",
  "deep": false
 },
 {
  "title": "Partition of incident energy",
  "note": "R_E and T_E compare reflected and transmitted flux magnitudes with the incident flux.",
  "eq": "R_E=R^2,\\qquad T_E=\\frac{Z_2}{Z_1}T^2",
  "id": 26,
  "key": "f26-2",
  "deep": false
 },
 {
  "title": "Separate the two traveling waves",
  "note": "In the chosen convention v = vᵢ + vᵣ and τ/Z = vᵢ − vᵣ at the same point and time.",
  "eq": "v_i=\\frac12\\left(v+\\frac{\\tau}{Z}\\right),\\quad v_r=\\frac12\\left(v-\\frac{\\tau}{Z}\\right)",
  "id": 26,
  "key": "d26-1",
  "deep": true
 },
 {
  "title": "Surface motion divided by rock outcrop motion",
  "note": "Hₛ is layer thickness. The impedance ratio is α = Zₛ/Zᵣ. The imaginary term carries the phase associated with traction.",
  "eq": "H(\\omega)=\\frac1{\\cos(kH_s)+i(Z_s/Z_r)\\sin(kH_s)}",
  "id": 26,
  "key": "f26-3",
  "deep": false
 },
 {
  "title": "Propagate displacement and traction together",
  "note": "U(0) and τ(0) now denote the state at the top of each layer. h is its thickness. The matrix carries that state to the bottom.",
  "eq": "\\begin{bmatrix} U(h) \\\\ \\tau(h) \\end{bmatrix}=\\begin{bmatrix} \\cos kh & \\frac{\\sin kh}{Gk} \\\\ -Gk\\sin kh & \\cos kh \\end{bmatrix}\\begin{bmatrix} U(0) \\\\ \\tau(0) \\end{bmatrix}",
  "id": 26,
  "key": "d26-3",
  "deep": true
 },
 {
  "title": "One layer over elastic rock",
  "note": "D is the complex denominator for the outcrop-to-surface solution. Use G* = G(1 + 2iξ), Vₛ* = √(G*/ρ), k* = ω/Vₛ* and α* = ρVₛ*/Zᵣ at positive frequency.",
  "eq": "D=\\cos(k^*H)+i\\alpha^*\\sin(k^*H),\\qquad A_s=\\frac{A_o}{|D|}",
  "id": 27,
  "key": "d27-1",
  "deep": true
 },
 {
  "title": "Recover the depth profiles",
  "note": "Aₒ is dimensional acceleration in this equation. U, γ and τ are complex amplitudes. Use the wave number of the current layer.",
  "eq": "U(z)=\\frac{-A_o\\cos(k^*z)}{\\omega^2D},\\quad \\gamma(z)=\\frac{A_o k^*\\sin(k^*z)}{\\omega^2D},\\quad \\tau(z)=G^*\\gamma(z)",
  "id": 27,
  "key": "d27-2",
  "deep": true
 },
 {
  "title": "Effective strain",
  "note": "The strain weighting factor rγ is chosen for the analysis. It describes the amplitude at which we read the degradation and damping curves.",
  "eq": "\\gamma_{\\mathrm{eff}}=r_\\gamma\\max_t|\\gamma(t)|",
  "id": 27,
  "key": "f27-0",
  "deep": false
 },
 {
  "title": "Update stiffness and speed",
  "note": "R is the ratio G/Gmax at that effective strain. The damping curve must use the same material state.",
  "eq": "G_{\\mathrm{new}}=G_{\\max}R(\\gamma_{\\mathrm{eff}}),\\quad V_{s,\\mathrm{new}}=\\sqrt{\\frac{G_{\\mathrm{new}}}{\\rho}}",
  "id": 27,
  "key": "f27-1",
  "deep": false
 },
 {
  "title": "Convergence across layers",
  "note": "Evaluate the largest relative change in stiffness and an analogous change in damping. Near zero damping specify a sensible absolute tolerance.",
  "eq": "e_G=\\max_i\\frac{|G_{i,\\mathrm{new}}-G_{i,\\mathrm{old}}|}{G_{i,\\mathrm{old}}}",
  "id": 27,
  "key": "f27-2",
  "deep": false
 },
 {
  "title": "Nonlinear dynamic equilibrium",
  "note": "M represents inertia. C represents any separately justified damping. The state s includes internal variables such as plastic strain, hardening and pressure. Here r distributes base translation.",
  "eq": "\\mathbf M\\ddot{\\mathbf u}+\\mathbf C\\dot{\\mathbf u}+\\mathbf f_{\\mathrm{int}}(\\mathbf u,\\mathbf s)=-\\mathbf M\\mathbf r a_g(t)",
  "id": 28,
  "key": "f28-0",
  "deep": false
 },
 {
  "title": "Internal force and equilibrium residual",
  "note": "In this equation r is a force residual, distinct from the influence vector above. p includes all applied or effective nodal loads.",
  "eq": "\\mathbf f_{\\mathrm{int}}=\\int_V\\mathbf B^T\\boldsymbol\\sigma\\,dV,\\quad \\mathbf r=\\mathbf p-\\mathbf M\\ddot{\\mathbf u}-\\mathbf C\\dot{\\mathbf u}-\\mathbf f_{\\mathrm{int}}",
  "id": 28,
  "key": "d28-1",
  "deep": true
 },
 {
  "title": "Central difference acceleration",
  "note": "Store displacements at successive instants. The expression uses a constant integration interval Δt.",
  "eq": "\\ddot u_n\\simeq\\frac{u_{n+1}-2u_n+u_{n-1}}{\\Delta t^2}",
  "id": 28,
  "key": "f28-1",
  "deep": false
 },
 {
  "title": "Update effective stress",
  "note": "Positive compression is used. u_w is water pressure. The effective stress tensor subtracts pressure from normal components.",
  "eq": "\\Delta\\sigma'=\\Delta\\sigma-\\Delta u_w",
  "id": 28,
  "key": "f28-2",
  "deep": false
 },
 {
  "title": "Estimate the period after softening",
  "note": "The pressure exponent n and reduction ratio R are illustrative. For this test only, assume the mean effective stress ratio follows the vertical effective stress ratio.",
  "eq": "G_{\\mathrm{sec}}=G_{\\max,0}\\left(\\frac{p'}{p'_0}\\right)^nR,\\quad T_{\\mathrm{eq}}\\simeq4H\\sqrt{\\frac{\\rho}{G_{\\mathrm{sec}}}}",
  "id": 28,
  "key": "d28-3",
  "deep": true
 },
 {
  "title": "Incident, reflected, within and outcrop",
  "note": "I is the upward component, R the returning component in this notation, W the buried total and O the equivalent exposed-rock motion for vertically incident SH waves.",
  "eq": "W=I+R,\\qquad O=2I",
  "id": 29,
  "key": "f29-0",
  "deep": false
 },
 {
  "title": "Regularized deconvolution",
  "note": "The bar means complex conjugation. λ controls how strongly small transfer magnitudes are suppressed.",
  "eq": "Y=HX,\\qquad X_{\\mathrm{est}}=\\frac{\\overline H Y}{|H|^2+\\lambda^2}",
  "id": 29,
  "key": "f29-1",
  "deep": false
 },
 {
  "title": "Invert the layer solution",
  "note": "S, O, I and W are complex harmonic amplitudes at one frequency. W refers to the base of the layer.",
  "eq": "O=S(\\cos kH+i\\alpha\\sin kH),\\quad I=O/2,\\quad W=S\\cos kH",
  "id": 29,
  "key": "d29-1",
  "deep": true
 },
 {
  "title": "Force at one shear dashpot",
  "note": "A is tributary area. A dashpot opposes local velocity v. A separate applied force generates the incoming wave in this formulation.",
  "eq": "c_s=\\rho V_s A,\\quad F_d=-c_s v,\\quad F_{\\mathrm{app}}=2c_s v_i",
  "id": 29,
  "key": "d29-4",
  "deep": true
 },
 {
  "title": "Stress input for this absorbing base",
  "note": "Use the signed velocity history. The traction direction depends on the boundary normal and the program sign convention.",
  "eq": "\\tau_{\\mathrm{app}}=2\\rho V_s v_{\\mathrm{inc}}=\\rho V_s v_{\\mathrm{out}}",
  "id": 29,
  "key": "f29-2",
  "deep": false
 },
 {
  "title": "Two-dimensional momentum balance",
  "note": "The x and z equations contain normal and shear stress gradients. Body force b is per unit volume.",
  "eq": "\\rho\\ddot u_x=\\frac{\\partial\\sigma_{xx}}{\\partial x}+\\frac{\\partial\\tau_{xz}}{\\partial z}+b_x,\\quad \\rho\\ddot u_z=\\frac{\\partial\\tau_{xz}}{\\partial x}+\\frac{\\partial\\sigma_{zz}}{\\partial z}+b_z",
  "id": 30,
  "key": "d30-1",
  "deep": true
 },
 {
  "title": "Elastic waves in several dimensions",
  "note": "λ_L is the first Lamé constant. G is shear modulus. The divergence measures local volume change. The Laplacian includes spatial curvature in each direction.",
  "eq": "\\rho\\ddot{\\mathbf u}=(\\lambda_L+G)\\nabla(\\nabla\\cdot\\mathbf u)+G\\nabla^2\\mathbf u+\\mathbf b",
  "id": 30,
  "key": "f30-0",
  "deep": false
 },
 {
  "title": "Recover out-of-plane normal stress",
  "note": "Use isotropic linear elasticity with consistent stress conventions and no imposed free strains.",
  "eq": "\\sigma_{yy}=\\nu(\\sigma_{xx}+\\sigma_{zz}),\\qquad \\varepsilon_{yy}=0",
  "id": 30,
  "key": "d30-3",
  "deep": true
 },
 {
  "title": "A first period check",
  "note": "Use a sum of one-way layer travel times as a starting estimate for the fundamental SH period over a stronger contrast.",
  "eq": "T_0\\simeq4\\sum_i\\frac{h_i}{V_{s,i}}",
  "id": 30,
  "key": "d30-6",
  "deep": true
 },
 {
  "title": "Crest amplification by period",
  "note": "Take spectral accelerations with the same damping, component definition, period and processing at crest and reference locations.",
  "eq": "A(T)=\\frac{S_{a,\\text{crest}}(T)}{S_{a,\\text{ref}}(T)}",
  "id": 30,
  "key": "f30-3",
  "deep": false
 },
 {
  "title": "Resolve short wavelengths",
  "note": "h is an element dimension, fmax the highest useful frequency and Vₛ,min the lowest relevant shear speed after softening.",
  "eq": "h\\lesssim\\frac{\\lambda_{\\min}}{10}=\\frac{V_{s,\\min}}{10 f_{\\max}}",
  "id": 30,
  "key": "f30-1",
  "deep": false
 },
 {
  "title": "Representative acceleration of a mass",
  "note": "Use signed synchronous absolute accelerations projected along a common direction. The summation spans a defined potential moving mass.",
  "eq": "a_m(t)=\\frac{\\sum_i m_i a_i(t)}{\\sum_i m_i}",
  "id": 30,
  "key": "f30-2",
  "deep": false
 }
]
