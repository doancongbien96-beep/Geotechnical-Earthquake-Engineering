const modules=[
 [
  "Earthquake fundamentals",
  "Faults, waves and magnitude",
  "Start with a block on a slope. Follow stress accumulation, rupture and wave arrivals to explain what a station measures."
 ],
 [
  "Ground motion characteristics",
  "Amplitude, duration and energy",
  "Read an accelerogram, separate its frequency components, compare energy measures and check how processing changes the result."
 ],
 [
  "Seismic hazard assessment",
  "Sources, probabilities and design",
  "Connect fault recurrence and ground motion models to deterministic scenarios, probabilistic hazard and performance criteria."
 ],
 [
  "Structural dynamics",
  "Vibration and response spectra",
  "Solve one oscillator, change its natural period and damping, then build a response spectrum from the same ground motion."
 ],
 [
  "Dynamic soil and rock properties",
  "Stiffness, damping and cyclic tests",
  "Derive stiffness from wave travel, interpret stress–strain loops and design a laboratory and field investigation."
 ],
 [
  "Site response analysis",
  "Layering, boundaries and deformation",
  "Track waves across layers, work through a SHAKE example and decide when a nonlinear or multidimensional model is needed."
 ]
].map(([title,en,desc],i)=>({title,en,desc,id:i+1,list:lessons.slice(i*5,i*5+5)}))
const references=[
 [
  [
   "USGS · Recording and measuring earthquakes",
   "https://www.usgs.gov/faqs/how-are-earthquakes-recorded-how-are-earthquakes-measured-how-magnitude-earthquake-determined"
  ],
  [
   "USGS · Magnitude scales",
   "https://www.usgs.gov/programs/earthquake-hazards/magnitude-types"
  ],
  [
   "MIT · Normal fault mechanics",
   "https://web.mit.edu/oeit/pgt/index-part%3D6.0.3.html"
  ],
  [
   "USGS · Reading a focal mechanism",
   "https://www.usgs.gov/programs/earthquake-hazards/focal-mechanisms-or-beachballs"
  ],
  [
   "USGS · Rupture directivity",
   "https://earthquake.usgs.gov/data/rupture/directivity.php"
  ],
  [
   "Byerlee · Friction of rocks",
   "https://earthquake.usgs.gov/static/lfs/research/rockphysics/Friction_of_rocks.pdf"
  ],
  [
   "USGS · Magnitude, energy and shaking intensity",
   "https://www.usgs.gov/programs/earthquake-hazards/earthquake-magnitude-energy-release-and-shaking-intensity"
  ],
  [
   "MIT · Stress transformation and Mohr’s circle",
   "https://ocw.mit.edu/courses/3-032-mechanical-behavior-of-materials-fall-2007/6e90475e58ce6975b034dab5f48cc2a2_lec7.pdf#page=1"
  ]
 ],
 [
  [
   "Boore, USGS · On pads and filters",
   "https://pubs.usgs.gov/publication/70029312"
  ],
  [
   "EPRI · One-second windows for CAV, p. 84",
   "https://restservice.epri.com/publicdownload/000000003002005284/0/Product#page=84"
  ],
  [
   "SeismoSignal · Ground motion parameters",
   "https://seismosoft.com/products/seismosignal/"
  ],
  [
   "CESMD · Strong motion data for Kobe, 1995",
   "https://www.strongmotioncenter.org/vdc/scripts/event.plx?evt=1098"
  ],
  [
   "Jibson · Regression models for earthquake-induced sliding displacement",
   "https://www.usgs.gov/publications/regression-models-estimating-coseismic-landslide-displacement"
  ],
  [
   "Kempton and Stewart · Significant duration",
   "https://apps.peer.berkeley.edu/ngawest/documents/nga_selected_publications/kempton_stewart_eeri.pdf#page=3"
  ],
  [
   "Jibson et al. · USGS Open-File Report 98-113, displacement regression",
   "https://pubs.usgs.gov/of/1998/ofr-98-113/ofr-98-113.pdf#page=10"
  ]
 ],
 [
  [
   "Cornell et al. (1979) · Historical model in a Wiley textbook example",
   "https://catalogimages.wiley.com/images/db/pdf/9780470824610.excerpt.pdf#page=23"
  ],
  [
   "Baker · An Introduction to Probabilistic Seismic Hazard Analysis",
   "https://www.jackwbaker.com/Publications/Baker_%282008%29_Intro_to_PSHA_v1_3.pdf"
  ],
  [
   "USGS · Earthquake Hazards 101",
   "https://www.usgs.gov/programs/earthquake-hazards/science/earthquake-hazards-101-basics"
  ],
  [
   "PEER · Five horizontal NGA-West2 models",
   "https://peer.berkeley.edu/node/535/"
  ],
  [
   "USGS · Hazard deaggregation",
   "https://www.usgs.gov/publications/displaying-seismic-deaggregation-importance-various-sources"
  ],
  [
   "GISTM 2020 · Annex 2, Table 3 and notes",
   "https://globaltailingsreview.org/wp-content/uploads/2020/08/global-industry-standard-on-tailings-management.pdf"
  ],
  [
   "VSQI · TCVN 9386-1:2025",
   "https://tieuchuan.vsqi.gov.vn/tieuchuan/view?sohieu=TCVN+9386-1%3A2025"
  ],
  [
   "VSQI · TCVN 9386-5:2025",
   "https://tieuchuan.vsqi.gov.vn/tieuchuan/view?sohieu=TCVN+9386-5%3A2025"
  ],
  [
   "PEER · Ground motion selection",
   "https://peer.berkeley.edu/sites/default/files/2020_14_mazzoni_groundmotionselection.pdf"
  ],
  [
   "ICOLD · Seismic parameters for dam design",
   "https://www.icold-cigb.org/popup/publications.asp?ID=201&langue=2&type=1"
  ],
  [
   "CDA · Dam safety management",
   "https://cda.ca/dams-in-canada/what-dam-owners-need-to-know"
  ],
  [
   "ANCOLD · Earthquake design criteria and performance",
   "https://www.ancold.org.au/wp-content/uploads/2014/09/seismic-design-and-performance-criteria.pdf"
  ],
  [
   "GEM OpenQuake · PSHA fundamentals",
   "https://docs.openquake.org/oq-engine/3.19/manual/underlying-science/PSHA-with-OQ-engine.html"
  ]
 ],
 [
  [
   "MIT OpenCourseWare · Engineering Dynamics",
   "https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/"
  ],
  [
   "MIT · Vibration and excitation",
   "https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/eda60f1dbd47e4c1b1786f5c02cf9ee8_MIT2_72s09_lec16.pdf"
  ],
  [
   "PEER · Site response and spectra",
   "https://peer.berkeley.edu/publications/2014-16"
  ],
  [
   "OpenSees · Newmark integrator",
   "https://opensees.berkeley.edu/wiki/index.php/Newmark_Method"
  ],
  [
   "MIT · Damped vibration problems",
   "https://ocw.mit.edu/courses/res-8-005-vibrations-and-waves-problem-solving-fall-2012/pages/problem-solving-videos/harmonic-oscillators-with-damping-1/problems/"
  ],
  [
   "SciPy · Power spectral density convention",
   "https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.periodogram.html"
  ],
  [
   "SciPy · Magnitude-squared coherence",
   "https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.coherence.html"
  ]
 ],
 [
  [
   "Kottke and Rathje · Strata manual, PEER 2008/10",
   "https://peer.berkeley.edu/sites/default/files/web_peer810_albert_r._kottke_ellen_m._rathje.pdf"
  ],
  [
   "ASTM D8295 · Bender elements",
   "https://store.astm.org/d8295-19.html"
  ],
  [
   "ASTM D4015 · Resonant column",
   "https://store.astm.org/d4015-21.html"
  ],
  [
   "ASTM D3999 · Triaxial modulus and damping",
   "https://store.astm.org/standards/d3999"
  ],
  [
   "ASTM D5311 · Cyclic triaxial strength",
   "https://store.astm.org/standards/d5311"
  ],
  [
   "ASTM D8296 · Cyclic direct simple shear",
   "https://store.astm.org/d8296-19.html"
  ],
  [
   "ASTM D7400 · Downhole seismic testing",
   "https://store.astm.org/standards/d7400"
  ],
  [
   "WSDOT · Seismic geotechnical characterization",
   "https://wsdot.wa.gov/publications/manuals/fulltext/m46-03/chapter6.pdf#page=13"
  ],
  [
   "ASTM D6467 · Drained residual strength by ring shear",
   "https://store.astm.org/d6467-21.html"
  ],
  [
   "USGS · Vs30 and measurements",
   "https://earthquake.usgs.gov/data/vs30/"
  ],
  [
   "WSDOT · Darendeli model parameters",
   "https://wsdot.wa.gov/publications/manuals/fulltext/M46-03/M46-03.09Revision.pdf#page=28"
  ]
 ],
 [
  [
   "Stewart, Afshari and Hashash · PEER 2014/16",
   "https://peer.berkeley.edu/publications/2014-16"
  ],
  [
   "University of Illinois · DEEPSOIL v7 manual",
   "https://deepsoil.cee.illinois.edu/Files/DEEPSOIL_User_Manual_v7.pdf"
  ],
  [
   "Itasca · Dynamic modeling considerations, FLAC3D 7.0",
   "https://docs.itascacg.com/flac3d700/flac3d/docproject/source/options/dynamic/considerations/considerations.html"
  ],
  [
   "UC Davis · PM4Sand",
   "https://pm4sand.engr.ucdavis.edu/"
  ],
  [
   "UC Davis · PM4Silt",
   "https://pm4silt.engr.ucdavis.edu/"
  ],
  [
   "Bentley · Compliant base example in PLAXIS 3D",
   "https://bentleysystems.service-now.com/sys_attachment.do?sys_id=341dbad79751a61081d373b0f053afa2#page=180"
  ],
  [
   "Seequent · Earthquake modeling with QUAKE/W",
   "https://files.seequent.com/GeoStudio/Manuals/Dynamic%20Earthquake%20Modeling.pdf#page=110"
  ],
  [
   "Itasca · Dynamic boundaries and loads in FLAC3D 9.2",
   "https://docs.itascacg.com/itasca920/flac3d/docproject/source/options/dynamic/considerations/considerations.html"
  ],
  [
   "Itasca · Verification of earthquake models",
   "https://docs.itascacg.com/flac3d700/flac3d/docproject/source/options/dynamic/solving/recommendedsteps.html"
  ]
 ]
]
const paths={
 grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 list:'M8 5h13M8 12h13M8 19h13M3 5h.4M3 12h.4M3 19h.4',
 sum:'M19 6V3H5l8 9-8 9h14v-3',
 calc:'M6 2h12q2 0 2 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 2-2z M8 6h8v3H8z M8 13h.1m4 0h.1m4 0h.1M8 17h.1m4 0h.1m4 0h.1',
 quiz:'M2 9l10-5 10 5-10 5z M6 11v6q6 5 12 0v-6M22 9v7',
 save:'M6 3h12q1 0 1 1v17l-7-4.7L5 21V4q0-1 1-1z',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0a7.5 7.5 0 1 1 15 0M16 16l5 5',
 moon:'M21 13A9.3 9.3 0 1 1 11 3a7.2 7.2 0 0 0 10 10z',
 sun:'M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0 M12 1v2M12 21v2M1 12h2M21 12h2M4 4l1.5 1.5M18.5 18.5L20 20M20 4l-1.5 1.5M4 20l1.5-1.5',
 book:'M12 5q-5-3.5-10-1v15q5-2.5 10 1 5-3.5 10-1V4q-5-2.5-10 1v15',
 layers:'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',
 wave:'M1 12h4l2-6 3 14 3-17 3 13 2-7 1.5 3H23',
 x:'M6 6l12 12M18 6L6 18',
 check:'M5 12l5 5L20 6',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5M12 7v.4',
 file:'M14 2H6q-2 0-2 2v16q0 2 2 2h12q2 0 2-2V8z M14 2v6h6M8 12h8M8 16h6',
 print:'M6 9V3h12v6M6 17H3V9h18v8h-3 M6 14h12v7H6z',
 pit:'M2 20L10 5l4 8 3-5 6 12z M7 11l3 2 2-2',
 dam:'M2 17q2-2 5 0t5 0t5 0t5 0M2 21q2-2 5 0t5 0t5 0t5 0M4 13l5-9h6l5 9M9 13l3-5',
 chart:'M3 3v18h18M6 16l5-8 4 5 5-7',
 down:'M6 9l6 6 6-6',
 copy:'M9 9h12v12H9z M5 15H3V3h12v2'
}
function icon(i,size=20){return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="${paths[i]}"/></svg>`}



