// Public content. See README.md for copyable examples. Keep source paths and drafts private.
globalThis.portfolio = {
// Homepage order. Use page for custom HTML or sections for the reusable project layout.
projects: [
  {id:'jet', page:'rc-jet', title:'RC Jet', image:'assets/jet-front.webp',
    methods:'Onshape · Surface design · 3D printing',highlight:['rc-jet.html#drafts','Compare all three drafts'],
    summary:'I developed three airframe drafts, built the jet from printed sections and tested the controls and propulsion system on the ground.'},
  {id:'v8', page:'v8', title:'Machine Works V8', image:'assets/v8.webp',
    methods:'CATIA · Surface design · Kinematics',highlight:['cad.html?study=V20&view=V04','Inspect my manifold'],
    summary:'I modeled the manifolds, sprockets and water pump for our team’s V8 and compared three timing belt profiles.'},
  {id:'race', page:'race-plane', title:'LEGO Race Plane', image:'assets/race-plane.webp',
    methods:'Excel · Macros · CATIA · FEA',highlight:['cad.html?study=L18&view=L17','Inspect my right wing'],
    summary:'I assembled our team’s 18-piece right wing, analyzed its main plate and used a design table to generate three plate sizes.'},
  {id:'radial-engine', title:'Radial Engine', study:'B08', context:'Individual project / CATIA V5',
    methods:'CATIA · Kinematics · FEA',highlight:['cad.html?study=B08&view=B10','Inspect the piston'],
    alt:'Five pistons and connecting rods arranged around the crankshaft of the radial engine',
    replay:{src:'assets/radial-replay.mp4',poster:'assets/radial-replay.webp',label:'CATIA motion study · Slowed replay',description:'The crankshaft turns once as the five connecting rods drive the pistons in and out of their cylinders.'},
    summary:'I modeled every part of a five-piston engine from drawings. I later simulated piston motion and used the calculated load to analyze stress and displacement.',
    overview:'I modeled every part of the five-piston engine in CATIA using only the drawings provided. In a later assignment, I simulated the mechanism at 3,000 rpm and calculated a peak inertial load of 2.89 kN on one piston. I used that load to estimate stress and displacement with finite element analysis.',
    sections:[
      {heading:'One revolution',chart:'piston',id:'motion',jump:'Motion',
       text:'I tracked piston acceleration through one turn of the crankshaft. The largest value occurred at 180°, when the piston stopped and reversed direction. Move the slider to inspect the calculated load at each angle.'},
      {heading:'From motion to load',id:'load',jump:'Load',
       text:['I multiplied the piston mass by the peak acceleration to estimate the force needed to accelerate it.','For a 0.488 kg piston at 5,922 m/s², the peak inertial load was about 2.89 kN. I rounded that to 2.9 kN for the finite element model.'],
       image:'assets/cad/B07.webp',alt:'Radial engine with translucent cylinders revealing the pistons and rods',
       caption:'The transparent cylinders in my CATIA assembly reveal how the connecting rods link the pistons to the crankshaft.',
       link:['cad.html?study=B08&view=B10','Rotate the piston assembly']},
      {heading:'Piston response',id:'response',jump:'Piston FEA',
       text:'Under the 2.9 kN load, the model predicted a maximum displacement of 0.00312 mm and a peak von Mises stress of 7.47 MPa. These predictions describe one load case. Evaluating a running engine would also require combustion pressure, temperature and repeated loading.',
       image:'assets/cad/B09.webp',alt:'CATIA contours for piston displacement on the left and von Mises stress on the right',
       caption:'Predicted displacement in millimeters (left) and von Mises stress in pascals (right).',
       link:['cad.html?study=B08&view=B09','Inspect the FEA plots']}
    ]}
],

// First studies in the full gallery. All other items follow automatically.
featured: ['V20','A24','L18','B08','A27','F01','A11','A32','A31','A26'],

// Gallery type and card title for non-model views. Components inherit the
// first tag of the assembly, unless an individual type is specified here.
exhibits:{
  B07:['Renders','Radial engine cutaway'],
  B09:['Analysis','Piston stress and displacement'],
  'wing-exploded':['Drawings','Right wing exploded view'],
  'F02-1':['Drawings','Stapler assembly drawing'],
  'F02-2':['Drawings','Stapler top and base'],
  'F11-2':['Drawings','Magazine feed detail'],
  manifold:['Renders','Exhaust manifold render'],
  'D03-4':['Drawings','Piston sections'],
  'D03-2':['Drawings','Piston exterior views'],
  'D04-2':['Drawings','Exploded press tool'],
  'D04-4':['Drawings','Press tool bottom plate'],
  'wing-load':['Analysis','Wing loading and restraints'],
  'wing-stress':['Analysis','Wing stress distribution'],
  'wing-underside':['Analysis','Underside wall stress']
},

// Every study has a model unless model is false. The first tag is the default type. All tags are searchable.
studies: [
  {id:'B01',context:'CATIA V5 / ENGR 305',subtitle:'Yoke and cross assembly',title:'Universal joint',tags:['Assemblies'],model:'Browser animation',supplementary:true,
   text:'I assembled two yokes and a cross in CATIA. When the shafts line up, they turn at the same speed. At an angle, the output shaft speeds up and slows down twice per revolution.'},
  {id:'B08',context:'Individual project / CATIA V5 / ENGR 305',subtitle:'Kinematics and piston FEA',title:'Five-piston radial engine',tags:['Assemblies','Analysis'],model:'Engine',
   text:'I modeled every component in CATIA from the provided drawings. In a later assignment, I used a kinematic simulation to calculate the piston’s inertial load, then ran a finite element analysis to estimate stress and displacement.',
   link:['project.html?id=radial-engine','Explore the motion study'],
   parts:[['B10','Piston','Piston assembly','I assembled the piston, pin, plugs and rings in CATIA. Rotate the piston to see how the pin passes through the skirt.']],
   views:[['B07','Render'],['B09','Piston FEA','At 3,000 rpm, the kinematic model predicted a peak piston acceleration of 5,922 m/s². With a piston mass of 0.488 kg, I calculated an inertial force of 2.89 kN and used 2.9 kN in the finite element model. The plots show predicted displacement and von Mises stress.']]},
  {id:'L18',context:'CATIA / ENGR 305',subtitle:'18-piece wing and bending analysis',title:'LEGO Race Plane',tags:['Assemblies','Drafting','Analysis'],credit:'Team project',model:'Aircraft',
   text:'Our team modeled the complete aircraft in CATIA. I assembled the 18-piece right wing, modeled the wedge plate and analyzed how it bends under a tip load.',
   parts:[['L17','Right wing','Right wing assembly','I combined my wedge plate and tiles with parts my teammates modeled to build the 18-piece right wing. Rotate the assembly to see how the wheel mount attaches beneath the plate.'],
          ['L16','Plate','Right wing wedge plate','I modeled the 6 × 12 wedge plate. In the wing study I clamped the root and applied a 189.9 N load over the last two rows of studs.']],
   views:[['wing-exploded','Exploded','My exploded drawing shows how the wedge plate (1) supports the tiles above it. The wheel holder (11) attaches to the underside of the plate and carries the wheel (12).','Right wing assembly']],
   link:['race-plane.html#analysis','Wing analysis']},
  {id:'V20',context:'CATIA / ENGR 305',subtitle:'Belt routing and manifold surfacing',title:'Machine Works V8',tags:['Assemblies','Surfacing','Part design'],credit:'Team project',model:'Engine',
   text:'Our four-person team modeled this V8 kit. I built the timing belt, sprockets, pulleys, water pump and exhaust manifolds. The project page shows the engine and fan moving together in CATIA.',
   parts:[['V21','Belt path','V8 belt routing study','I used a spline to route the belt around three sprockets. Adjusting the path stretched the teeth, and I couldn’t align the ends. Adding spline points made the teeth more uniform but introduced waviness along the belt.',['v8.html#timing','Timing belt design']],
          ['V04','Manifold','V8 exhaust manifold','I shaped four curved branches with surface tools in CATIA, then mirrored the manifold for the opposite cylinder bank.',['v8.html#components','Component design']],
          ['V19','Water pump','V8 water pump','I modeled the front and back housings separately and brought them together in a subassembly. Rotate the pump to inspect the mounting holes and the joint between the housings.',['v8.html#components','Component design']]],
   link:['v8.html#kinematics','Watch the CATIA replay']},
  {id:'A26',context:'CATIA / ENGR 305',title:'Continuous chair surface',subtitle:'Surface design in CATIA',tags:['Surfacing'],
   text:'I modeled the backrest, seat and base as one continuous shell in CATIA. Rotate the chair to the side to trace the changes in curvature between them.'},
  {id:'A31',context:'CATIA / ENGR 305',title:'Reusable ribbed boss',subtitle:'CATIA PowerCopy',tags:['Knowledge templates','Part design','Surfacing'],model:'Basic boss',
   text:'I modeled a hollow boss with four reinforcing ribs and saved it as a CATIA PowerCopy. This let me reuse the design while keeping the individual features editable. In this version, all four ribs end on a flat base.',
   parts:[['A30','Adaptive boss','Fitting a boss to a curved surface','I used CATIA’s PowerCopy to reuse the boss and its four reinforcing ribs on a curved base. The ribs extend to meet the surface, so their heights vary with the curvature of the base.']]},
  {id:'F01',context:'CATIA / ENGR 120',subtitle:'Feed mechanism and exploded drawings',title:'Stapler mechanism',tags:['Assemblies','Drafting'],model:'Assembled',coverView:'F01X',
   text:'I modeled the stapler as a set of subassemblies. The magazine sits between the top and base. The hinge at the rear connects the mechanism to the base.',
   parts:[['F01X','Exploded','Exploded stapler','I modeled the stapler in CATIA and documented the assembly in exploded drawings. This view separates the 20 bodies into three groups so you can see where the magazine sits between the cap and base.'],
          ['F06','Magazine','Stapler magazine','I modeled the magazine as a separate assembly. The cap normally hides the rail, pusher and hinge. The feed drawing shows how the seven parts fit together.']],
   views:[['F02-1','Drawing'],['F02-2','Top / base','My exploded drawing separates the top assembly from the base.'],['F11-2','Feed detail','My magazine drawing shows the rail, pusher and hinge components separately.']]},
  {id:'V04',context:'CATIA / ENGR 305',title:'V8 exhaust manifold',tags:['Surfacing'],credit:'Individual component',
   text:'I used surface modeling to shape the four branches of the manifold and mirrored the part for the opposite cylinder bank.',
   views:[['manifold','Manifold • side A']],link:['v8.html#components','V8 component design']},
  {id:'D03',context:'CATIA / ENGR 305',model:false,title:'Piston detail drawings',tags:['Drafting'],credit:'Supplied geometry',
   text:'The outside views locate the bore and grooves. The two section cuts show the wall thickness and internal features that the exterior views hide.',
   views:[['D03-4','Sections'],['D03-2','Exterior']]},
  {id:'A25',context:'CATIA / ENGR 305',title:'Wing surface',tags:['Surfacing'],
   text:'This wing study uses cross sections to define the changing profile along the span. It was a separate exercise in importing geometry into CATIA.'},
  {id:'A11',context:'CATIA / ENGR 305',subtitle:'Curved teeth and shaft splines',title:'Splined pinion',tags:['Part design'],
   text:'I modeled two repeating features on the same axis. The teeth curve around the tapered head, while the splines run straight along the cylindrical shaft.'},
  {id:'A32',context:'CATIA / ENGR 305',title:'Folded mounting bracket',tags:['Sheet metal'],
   text:'The mounting tabs bend out from the sides of a pierced sheet. Slots separate the adjacent bends.'},
  {id:'D04',context:'CATIA / ENGR 305',model:false,title:'Press tool assembly',tags:['Drafting','Assemblies'],credit:'Supplied geometry',
   text:'I documented the relationship between the plates and guide pillars in an exploded view. The bottom plate drawing locates the two holes relative to the plate edges.',
   views:[['D04-2','Exploded'],['D04-4','Bottom plate']]},
  {id:'A14',context:'CATIA / ENGR 305',title:'Connecting rod',tags:['Part design'],text:'A recessed web connects the two ends of the rod. The larger end combines a circular bore with mounting features on either side.'},
  {id:'A24',context:'CATIA / ENGR 305',title:'Mouse housing',subtitle:'Freeform surfacing in CATIA',tags:['Surfacing'],
   text:'I shaped the upper shell to taper from the rounded palm rest toward the buttons. Rotate the mouse to follow the seam along the curved sides, then zoom in to see how the opening wraps around the scroll wheel.'},
  {id:'A16',context:'CATIA / ENGR 305',title:'Parametric transition',tags:['Part design'],text:'A circular neck transitions into a wide rectangular opening in this parametric modeling exercise.'},
  {id:'A04',context:'CATIA / ENGR 305',title:'Forked linkage',tags:['Part design'],text:'The forks and circular bores face different directions around a central web.'},
  {id:'A27',context:'CATIA / ENGR 305',subtitle:'Adaptive surface modeling',title:'Corrugated transition',tags:['Surfacing'],text:'I modeled a series of corrugations along a bend between two rectangular ends. The folds sit closer together on the inside of the bend and spread apart on the outside.'},
  {id:'P26',context:'CATIA / ENGR 120',title:'Twisted transition',tags:['Surfacing'],text:'The two square openings connect through a narrow, twisted middle section.'},
  {id:'A18',context:'CATIA / ENGR 305',title:'Bladed rotor',tags:['Part design'],text:'A circular pattern repeats the angled blades around the hub. Compare the side profile with the view down the bore to see the blade angle and spacing.'},
  {id:'L16',context:'CATIA / ENGR 305',title:'Right wing wedge plate',tags:['Part design','Analysis'],text:'I modeled the 6 × 12 wedge plate and analyzed the wing under a tip load. The load diagram shows the fixed root and the rows of studs where I applied the force.',views:[['wing-load','Load case'],['wing-stress','Stress plot'],['wing-underside','Underside','The red band along the underside wall near the clamped root shows where stress concentrated under the simulated tip load.']],link:['race-plane.html#analysis','Wing analysis']},
  {id:'L02',context:'CATIA / ENGR 305',title:'Rounded right panel',tags:['Part design'],text:'This curved race plane part combines a rounded exterior with a flat mounting face. The right-hand model is part 50956.',link:['race-plane.html','LEGO Race Plane']}
]
}

// Shared by the local pages and the offline checker.
portfolio.modelIds = [...new Set(portfolio.studies.flatMap(item => [
  ...(item.model === false ? [] : [item.id]),
  ...(item.parts || []).map(([id]) => id)
]))]
portfolio.projectURL = p => p.page ? p.page + '.html' : 'project.html?id=' + encodeURIComponent(p.id)
portfolio.cover = p => p.image || 'assets/cad/' + (p.view || p.study) + '-render.webp'
portfolio.viewImage = id => (['manifold','wing-load','wing-stress','wing-underside'].includes(id) ? 'assets/' : 'assets/cad/') + id + '.webp'
portfolio.studyURL = p => 'cad.html?study=' + encodeURIComponent(p.study) +
  (p.view ? '&view=' + encodeURIComponent(p.view) : '')
