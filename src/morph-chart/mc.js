/* ---------- Morph Chart: principles, generic icons, embodiment library ---------- */
const MC_PR=[
 ['mech','Mechanical','Could a solid part, a linkage, a spring, friction, or gravity do this?'],
 ['elec','Electrical and magnetic','Could current, a motor, a magnet, or a field do this?'],
 ['fluid','Fluid and pneumatic','Could air, water, pressure, or vacuum do this?'],
 ['therm','Thermal','Could heating, cooling, or a change of temperature do this?'],
 ['chem','Chemical','Could a reaction, an adhesive, a solvent, or a coating do this?'],
 ['rad','Light and radiation','Could visible light, infrared, UV, or other radiation do this?'],
 ['soft','Software and logic','Could code, timing, or data do this with no new hardware?'],
 ['bio','Biological and natural','How does nature do this? Could a natural material or organism do it?'],
 ['human','Human and procedure','Could the operator or a written procedure do this?']
];
const MC_PRN=Object.fromEntries(MC_PR.map(p=>[p[0],p[1]]));
const MC_RESEARCH=['How do existing products perform this function? List three.','Search patents for the function, verb and noun, not for a product name.','Which standards or regulations name accepted methods?','How is the same function done in a different industry?','Ask a stakeholder or technical expert which methods they trust and why.'];
/* generic line icons, 24 by 24. Labels carry brand names. Icons stay generic. */
const MC_ICON={
 gear:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1l2.1-2.1M17 7l2.1-2.1"/>',
 motor:'<rect x="3" y="7" width="13" height="10" rx="2"/><path d="M16 12h5M6 7V5M12 7V5"/>',
 spring:'<path d="M3 12h2l1.5-5 3 10 3-10 3 10L17 12h4"/>',
 bolt:'<path d="M8 3h8l-1 4H9zM10 7v13l2 1 2-1V7M10 11h4M10 15h4"/>',
 drop:'<path d="M12 3c3 4.5 5 7 5 10a5 5 0 0 1-10 0c0-3 2-5.5 5-10z"/>',
 magnet:'<path d="M6 4v8a6 6 0 0 0 12 0V4h-4v8a2 2 0 0 1-4 0V4zM6 8h4M14 8h4"/>',
 battery:'<rect x="3" y="8" width="16" height="9" rx="1.5"/><path d="M19 11h2v3h-2M7 12.5h3M8.5 11v3M13 12.5h3"/>',
 wireless:'<path d="M5 10a10 10 0 0 1 14 0M8 13a6 6 0 0 1 8 0"/><circle cx="12" cy="17" r="1.3"/>',
 code:'<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"/>',
 chip:'<rect x="7" y="7" width="10" height="10" rx="1"/><path d="M10 7V4M14 7V4M10 20v-3M14 20v-3M7 10H4M7 14H4M20 10h-3M20 14h-3"/>',
 eye:'<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.5"/>',
 switch:'<path d="M3 15h4M17 15h4M8 15l7-5"/><circle cx="8" cy="15" r="1.2"/><circle cx="16" cy="15" r="1.2"/>',
 flame:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z"/>',
 snow:'<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/>',
 rays:'<circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
 flask:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.5 15h9"/>',
 wave:'<path d="M2 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
 fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5c-1-4 0-7 3-7 2 0 2 4-3 7zM13.5 12c4-1 7 0 7 3 0 2-4 2-7-3zM12 13.5c1 4 0 7-3 7-2 0-2-4 3-7zM10.5 12c-4 1-7 0-7-3 0-2 4-2 7 3z"/>',
 hand:'<path d="M8 12V5a1.5 1.5 0 0 1 3 0v5V4a1.5 1.5 0 0 1 3 0v6V6a1.5 1.5 0 0 1 3 0v8c0 4-2 7-6 7-3 0-4-2-6-5l-1.5-3a1.4 1.4 0 0 1 2.5-1z"/>',
 leaf:'<path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 14zM5 19l8-8"/>',
 box:'<path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8"/>',
 wheel:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 3v7M12 14v7M3 12h7M14 12h7"/>',
 lever:'<path d="M3 16l18-8M10 20l2-7 2 7z"/>',
 slide:'<path d="M3 17h18M3 7h18"/><rect x="8" y="9" width="8" height="6"/>',
 pivot:'<circle cx="8" cy="16" r="2"/><path d="M9.5 14.5L20 4M4 20h8"/>',
 belt:'<circle cx="6" cy="12" r="3.5"/><circle cx="18" cy="12" r="2.5"/><path d="M6 8.5l12 1M6 15.5l12-1"/>',
 screw:'<path d="M3 12h18M6 9l2 6M10 9l2 6M14 9l2 6M18 9l2 6"/>',
 cable:'<path d="M4 4c8 0 0 8 8 8s0 8 8 8"/>',
 latch:'<path d="M12 4v7a4 4 0 1 1-4 4"/><circle cx="12" cy="3.5" r="1"/>',
 weld:'<path d="M3 14h7l2-3 2 3h7M3 18h18"/>',
 clamp:'<path d="M6 4h10v4h-6v8h6v4H6z"/><path d="M16 12h5"/>',
 valve:'<path d="M4 8l8 4-8 4zM20 8l-8 4 8 4zM12 12V6M9 6h6"/>',
 pump:'<circle cx="12" cy="13" r="6"/><path d="M12 7V3h6M9 13l6-3v6z"/>',
 piston:'<rect x="3" y="8" width="12" height="8"/><path d="M11 8v8M11 12h10"/>',
 light:'<path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 3H9c0-1 0-2-1-3z"/>',
 speaker:'<path d="M4 10v4h4l5 4V6l-5 4zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
 screen:'<rect x="3" y="5" width="18" height="12" rx="1.5"/><path d="M9 21h6M12 17v4"/>',
 filter:'<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
 shield:'<path d="M12 3l8 3v6c0 5-3 8-8 9-5-1-8-4-8-9V6z"/>',
 layers:'<path d="M3 8l9-4 9 4-9 4zM3 12l9 4 9-4M3 16l9 4 9-4"/>',
 clock:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
 frame:'<path d="M3 19h18L12 5zM7.5 12h9M12 5v14"/>',
 chute:'<path d="M3 11a9 9 0 0 1 18 0zM3 11l9 10 9-10M12 11v10"/>',
 ramp:'<path d="M3 19h18V7z"/>',
 doc:'<path d="M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7"/>',
 zap:'<path d="M13 2L5 13h6l-1 9 8-11h-6z"/>',
 pin:'<path d="M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>',
 camera:'<rect x="3" y="7" width="18" height="12" rx="2"/><circle cx="12" cy="13" r="3.5"/><path d="M8 7l1.5-3h5L16 7"/>',
 ruler:'<path d="M3 16L16 3l5 5L8 21zM7 14l2 2M10 11l2 2M13 8l2 2"/>',
 bucket:'<path d="M4 6h16l-2 14H6zM4 10h16"/>',
 tape:'<circle cx="9" cy="12" r="6"/><circle cx="9" cy="12" r="2"/><path d="M9 18h12v-3"/>',
 dots:'<circle cx="6" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="18" cy="12" r="1.5"/>'
};
const mcIcon=(k,sz)=>`<svg class="mci" viewBox="0 0 24 24" width="${sz||40}" height="${sz||40}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${MC_ICON[k]||MC_ICON.dots}</svg>`;
/* Label|icon|principle|verbs it can embody|animated mechanism (optional) */
const MC_ROWS={
guide:`Pin joint|pivot|mech|rotate pivot swing tilt|revolute
Hinge|pivot|mech|rotate pivot swing
Ball bearing|wheel|mech|rotate pivot roll support
Bushing|wheel|mech|rotate slide guide allow
Living hinge (flexure)|pivot|mech|rotate pivot swing
Linear rail and carriage|slide|mech|translate slide guide|prismatic
Drawer slide|slide|mech|translate slide guide
Rod in a sleeve|slide|mech|translate slide guide allow|cylindrical
Slot and pin|slide|mech|guide slide translate
Track or channel|slide|mech|guide transport
Ball joint|pivot|mech|orient swivel tilt|spherical
Gimbal|pivot|mech|orient tilt swivel stabilize hold
Turntable|wheel|mech|rotate orient position
Caster wheel|wheel|mech|roll position steer
Wheels on an axle|wheel|mech|roll transport propel|wheel
Tracks (treads)|belt|mech|roll transport propel
Omni or mecanum wheels|wheel|mech|roll position steer
Skids or runners|slide|mech|slide roll transport
Air cushion (hover)|wave|fluid|slide position roll
Magnetic levitation|magnet|elec|slide guide support`,
transmit:`Gear pair|gear|mech|transmit change increase reverse amplify|gear
Belt and pulleys|belt|mech|transmit change|belt
Chain and sprockets|belt|mech|transmit change
Universal joint|pivot|mech|transmit|ujoint
Flexible shaft|cable|mech|transmit
Worm gear|gear|mech|transmit increase change prevent
Planetary gearbox|gear|mech|increase change transmit
Lead screw and nut|screw|mech|convert advance lift lower amplify|screw
Rack and pinion|gear|mech|convert advance lift|rack
Slider-crank|lever|mech|convert|crank
Cam and follower|wheel|mech|convert time|cam
Scotch yoke|slide|mech|convert
Four-bar linkage|lever|mech|convert transmit lift
Lever|lever|mech|amplify increase lift|lever
Scissor lift|lever|mech|lift lower amplify
Winch and cable|cable|mech|lift lower pull retract|spool
Block and tackle|cable|mech|lift pull amplify
Ratchet and pawl|gear|mech|index prevent|ratchet
Geneva drive|gear|mech|index time
One-way bearing|wheel|mech|prevent
Hydraulic cylinder|piston|fluid|lift amplify advance push
Pneumatic cylinder|piston|fluid|lift advance push actuate
Electric linear actuator|screw|elec|lift lower advance actuate
Counterweight|box|mech|lift lower balance return
Gravity (let it fall)|ramp|mech|lower transport feed deliver release
Spring-loaded reel|spring|mech|retract pull return`,
secure:`Bolt and nut|bolt|mech|fasten join mount
Machine screw in a tapped hole|bolt|mech|fasten mount
Wood screw|bolt|mech|fasten join
Rivet|bolt|mech|fasten join
Threadlocker (Loctite)|drop|chem|fasten prevent
Epoxy|drop|chem|fasten join
Hot glue|drop|therm|fasten join
Super glue (cyanoacrylate)|drop|chem|fasten join
Double-sided tape|tape|chem|fasten mount
Hook and loop (Velcro)|layers|mech|fasten hold mount release detach
Zip tie|clamp|mech|fasten hold
Snap fit|latch|mech|fasten join hold release detach
Press fit|clamp|mech|fasten join couple locate
Dowel pins|bolt|mech|locate
Weld or solder|weld|therm|join fasten
Heat-set insert|bolt|therm|fasten mount
Clamp|clamp|mech|hold fasten
Set screw|bolt|mech|couple fasten
Shaft collar or coupler|clamp|mech|couple
Keyway or D-shaft|wheel|mech|couple
Permanent magnet|magnet|elec|hold fasten locate release detach
Electromagnet|magnet|elec|hold release detach
Latch|latch|mech|hold release detach
Quick-release pin|latch|mech|hold release detach
Gripper or claw|hand|mech|hold release collect detach
Suction cup or vacuum|pump|fluid|hold release collect
Friction pad|layers|mech|hold stop
Detent|latch|mech|hold locate index
Burn wire (fusible link)|flame|therm|release detach
Solenoid latch|magnet|elec|release hold actuate detach
Servo-driven latch|motor|elec|release hold actuate detach
Trap door|pivot|mech|release dispense
String pull|cable|mech|release actuate pull
Jig or fixture|frame|mech|locate hold
Three-point (kinematic) mount|frame|mech|locate hold`,
energy:`Lithium battery (Li-ion, LiPo)|battery|chem|store supply provide
NiMH or alkaline battery|battery|chem|store supply provide
Supercapacitor|battery|elec|store supply
Wall power supply|zap|elec|supply provide
Solar cell|rays|rad|supply provide generate
Compression spring|spring|mech|store return absorb|spring
Torsion spring|spring|mech|store return
Constant-force spring|spring|mech|store return lower
Rubber band or elastic cord|spring|mech|store return launch
Mousetrap spring|spring|mech|store launch
Flywheel|wheel|mech|store regulate
Raised weight|box|mech|store supply
Compressed air tank|pump|fluid|store supply
Foam padding|layers|mech|absorb protect
Crumple zone|layers|mech|absorb protect
Damper (shock absorber)|piston|fluid|absorb slow
Air cushion|wave|fluid|absorb protect
Hand crank|hand|human|supply provide`,
control:`Push button or switch|switch|elec|start stop actuate
Limit switch|switch|elec|limit stop detect sense
Relay or MOSFET|chip|elec|start stop actuate regulate
Motor driver with PWM|chip|elec|regulate actuate slow
Timer|clock|soft|start time stop
PID control loop|code|soft|regulate stabilize steer hold
State machine|code|soft|decide start stop
Disc or drum brake|wheel|mech|stop slow|brake
Friction clutch|wheel|mech|limit start stop
Hard stop|shield|mech|limit stop
Governor|wheel|mech|regulate limit
Valve|valve|fluid|regulate start stop
Flow restrictor|valve|fluid|slow regulate limit
Parachute or drag surface|chute|fluid|slow stabilize lower
Eddy current brake|magnet|elec|slow stop
Motor braking (short the windings)|zap|elec|stop slow
Fuse or breaker|zap|elec|limit protect
Servo motor|motor|elec|actuate steer rotate orient
Solenoid|magnet|elec|actuate push
Stepper motor|motor|elec|actuate index position rotate
Differential drive (two motors)|wheel|elec|steer navigate
Rudder or control surface|pivot|fluid|steer stabilize
Steering linkage|lever|mech|steer
Emergency stop button|switch|human|stop protect
Operator control|hand|human|steer actuate start decide navigate`,
convert:`Brushed DC motor|motor|elec|convert propel rotate generate
Brushless motor and speed controller|motor|elec|convert propel generate
Gearmotor|motor|elec|convert propel lift
Propeller|fan|fluid|generate propel convert
Ducted fan|fan|fluid|generate propel cool
Compressed air jet|wave|fluid|propel launch generate
Catapult arm|lever|mech|launch
Spring plunger|spring|mech|launch
Spinning-wheel launcher|wheel|mech|launch feed
Slingshot|spring|mech|launch
Pneumatic launcher|piston|fluid|launch
Resistive heater|flame|elec|heat
Peltier module|snow|elec|cool heat
Ice or gel pack|snow|therm|cool insulate
Heat sink|layers|therm|dissipate cool
Fan cooling|fan|fluid|cool dissipate
Chemical heat pack|flask|chem|heat insulate
Foam insulation|layers|therm|insulate
Vacuum insulation|layers|therm|insulate
Reflective foil|rays|rad|insulate
Generator (motor run backward)|motor|elec|generate convert
Piezo element|chip|elec|generate sense indicate`,
material:`Conveyor belt|belt|mech|transport feed deliver load
Chute or ramp|ramp|mech|transport feed deliver guide export
Hopper (gravity feed)|filter|mech|feed load contain dispense
Auger (screw feeder)|screw|mech|feed dispense transport
Carousel or magazine|wheel|mech|feed dispense index load
Pick and place arm|lever|mech|load transport deliver position
Tether line|cable|mech|deliver lower
Flying carrier (drone)|fan|fluid|transport deliver
Wheeled cart|wheel|mech|transport deliver
Pump|pump|fluid|transport import export feed dispense
Gravity drain|drop|fluid|export
Vacuum pickup|pump|fluid|import collect load
Scoop|bucket|mech|import collect load
Rigid box or bin|box|mech|contain enclose protect
Bag or pouch|bucket|mech|contain
Bottle or tank|flask|fluid|contain store
Net or basket|bucket|mech|contain collect
Gate or door|pivot|mech|dispense release contain
Hand loading|hand|human|load import
Drop-in cradle|box|mech|load contain locate`,
branch:`Sieve or screen|filter|mech|separate sort
Filter|filter|fluid|separate
Size gate (slot)|slide|mech|sort separate
Color sensor with diverter|eye|elec|sort
Weight-based tipping|lever|mech|sort
Magnetic separation|magnet|elec|separate sort collect
Centrifuge|wheel|mech|separate
Settling by gravity|drop|fluid|separate
Funnel|filter|mech|collect guide feed
Sweeper or brush|hand|mech|collect
Manifold or splitter|valve|fluid|distribute
Stirrer or paddle|fan|mech|mix
Shaker|spring|mech|mix sort`,
signal:`Ultrasonic distance sensor|wireless|elec|sense detect measure
Infrared distance sensor|rays|rad|sense detect measure
Lidar or time of flight|rays|rad|sense detect measure
Bump (contact) switch|switch|elec|detect sense
Line (reflectance) sensor|eye|rad|detect track sense
Camera with vision|camera|soft|detect sense track measure
Encoder|wheel|elec|measure sense track
Potentiometer|chip|elec|measure sense
IMU (accelerometer and gyro)|chip|elec|sense measure stabilize track
GPS|pin|elec|sense track measure navigate
Hall effect sensor|magnet|elec|detect sense measure
Load cell or force sensor|ruler|elec|measure sense
Thermistor or thermocouple|flame|elec|measure sense
Photoresistor or photodiode|rays|rad|detect sense
Microphone|speaker|elec|detect sense
Microcontroller (Teensy, Arduino)|chip|soft|decide
Hard-coded sequence|code|soft|decide time navigate
Lookup table|doc|soft|decide
Path planning algorithm|code|soft|decide navigate
Operator decision|hand|human|decide
LED indicator|light|elec|indicate
Buzzer or speaker|speaker|elec|indicate
Display screen|screen|elec|indicate
Flag or mechanical indicator|pivot|mech|indicate
Phone notification|wireless|soft|indicate communicate
Bluetooth|wireless|elec|communicate
Wi-Fi|wireless|elec|communicate
Radio control|wireless|elec|communicate steer
Wired serial (USB, UART)|cable|elec|communicate
I2C or SPI bus|chip|elec|communicate
Infrared remote|rays|rad|communicate
Data logging to SD card|doc|soft|track
Dead reckoning|code|soft|track navigate
Beacon or marker following|pin|rad|navigate track`,
support:`Plate chassis|frame|mech|support mount
Truss or space frame|frame|mech|support
Extruded aluminum frame|frame|mech|support mount
3D printed bracket|box|mech|support mount
Shell (monocoque)|shield|mech|support enclose protect
Wide base, low center of mass|frame|mech|stabilize balance
Outriggers|frame|mech|stabilize
Reaction wheel (gyroscope)|wheel|mech|stabilize balance
Active balance control|code|soft|stabilize balance
Ballast|box|mech|balance stabilize
Guard or cage|shield|mech|protect enclose shield
Sealed enclosure with gasket|box|mech|protect enclose shield
Overhanging cover or hood|shield|mech|shield protect
Water-repellent coating|drop|chem|protect shield
Bumper|shield|mech|protect absorb
Strain relief|cable|mech|protect
Warning label and procedure|doc|human|protect indicate
Interlock|switch|elec|protect stop`
};
const MC_LIB=[];Object.entries(MC_ROWS).forEach(([fam,txt])=>txt.split('\n').forEach(l=>{const [label,icon,pr,verbs,mech]=l.split('|');MC_LIB.push({id:label.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),label,icon,pr,verbs:verbs.split(' '),mech:mech||'',fam})}));

/* ---------- Morph Chart tool ---------- */
V.mc={row:null,opt:null,pane:'ideas',q:'',guide:{on:false,i:0},pendingDel:null};
const MC_MAXC=6,MC_L='ABCDEF';
const MC_VAGUE=/^(tbd|other|others|misc|miscellaneous|something|stuff|etc|n\/?a|none|idk|option ?\d*|idea ?\d*|\?+)$/i;
function mcRows(){const R=fnRoot();if(!R)return [];const out=[];fnKids(R.id).forEach((sb,si)=>{const kids=fnKids(sb.id);if(!kids.length||S.mc.roll.includes(sb.id))out.push({n:sb,sub:sb,si});else{const w=id=>fnKids(id).forEach(k=>{if(fnKids(k.id).length)w(k.id);else out.push({n:k,sub:sb,si})});w(sb.id)}});return out.filter(r=>fnText(r.n))}
const mcOpts=id=>S.mc.rows[id]||(S.mc.rows[id]=[]);
const mcOpt=(r,o)=>(S.mc.rows[r]||[]).find(x=>x.id===o);
const mcVerb=n=>(fnWords(n.verb)[0]||'');
function mcSuggest(n){const v=mcVerb(n),have=new Set(mcOpts(n.id).map(o=>o.label.toLowerCase()));let L=MC_LIB.filter(x=>x.verbs.includes(v));if(L.length<4){const e=fnLib(n);if(e)L=[...L,...MC_LIB.filter(x=>x.fam===e.fam&&!L.includes(x))]}return L.filter(x=>!have.has(x.label.toLowerCase()))}
const mcNewOpt=(o={})=>({id:uid('o'),label:'',pr:'',icon:'dots',mech:'',img:'',credit:'',note:'',...o});
const mcFromLib=x=>mcNewOpt({label:x.label,pr:x.pr,icon:x.icon,mech:x.mech});
function mcOptIcon(o,sz){if(o.img)return `<img class="mc-img" src="${o.img}" alt="" width="${sz||44}" height="${sz||44}">`;return `<span class="mc-ic"${o.mech?` data-thumb="${o.mech}"`:''}>${mcIcon(o.icon,sz||40)}</span>`}
const mcConceptsOf=(r,o)=>S.mc.concepts.map((c,i)=>c.pick[r]===o?i:-1).filter(i=>i>=0);
/* ---------- checks ---------- */
function mcRowFlags(row){const F=[],O=mcOpts(row.n.id),n=row.n,add=(sev,msg)=>F.push({sev,msg});
 if(!O.length){add('warn',n.risk==='high'?'No options yet. This is a prototype-first function, so it needs alternatives most of all.':'No options yet. Brainstorm at least three ways to perform this function.');return F}
 if(O.length<3){if(n.cots)add('note','Fewer than three options. For an off-the-shelf function, compare at least two purchasable parts. If the rules fix the part, say so in the option note.');else add('warn',`${O.length===1?'Only one option':'Only two options'}. One option is a decision already made, not an alternative. Brainstorm at least three, each working a different way.`)}
 const pr=new Set(O.map(o=>o.pr).filter(Boolean));if(O.length>=3&&pr.size===1&&O.every(o=>o.pr))add('warn',`Every option is ${MC_PRN[[...pr][0]].toLowerCase()}. Options that work the same way are variations, not alternatives. Use the principle prompts to find one that works differently.`);
 if(O.length>7)add('note','More than seven options. Keep the strongest and most different, and move the rest to a note.');
 const seen={};O.forEach(o=>{const k=o.label.trim().toLowerCase();if(!k)add('warn','An option has no label.');else if(seen[k])add('warn',`"${o.label}" appears twice in this row.`);seen[k]=1;if(MC_VAGUE.test(o.label.trim()))add('warn',`"${o.label}" is a placeholder. Identify a specific way to perform the function.`);if(o.img&&!o.credit.trim())add('note',`"${o.label}" uses an added image with no credit. Free icons require credit to the creator. Add it, or note that the team drew it.`);if(!o.pr&&o.label.trim())add('note',`"${o.label}" has no working principle set.`)});
 return F}
function mcChecks(){const out=[],R=mcRows(),add=(sev,grp,msg,row,opt)=>out.push({sev,grp,msg,row,opt});
 if(!R.length){add('warn','Rows','No rows yet. The rows come from the lowest function in each branch of the function tree. Build the function tree first.');return out}
 R.forEach(r=>mcRowFlags(r).forEach(f=>add(f.sev,'Options',`${fnCap(fnText(r.n))}: ${f.msg}`,r.n.id)));
 if(R.length>15)add('note','Rows',`${R.length} rows. A chart this long is hard to combine into concepts. Use a sub-function as one row where its tasks will share a single solution.`);
 const C=S.mc.concepts;if(R.some(r=>mcOpts(r.n.id).length)){if(C.length<3)add('note','Concepts',`${C.length?`Only ${C.length} concept${C.length>1?'s':''}.`:'No concepts yet.'} Combine one option from each row into at least three concepts that differ in the high-risk rows.`);
  C.forEach((c,i)=>{const miss=R.filter(r=>!mcOpt(r.n.id,c.pick[r.n.id]));if(miss.length)add('warn','Concepts',`${c.name||'Concept '+MC_L[i]}: ${miss.length} row${miss.length>1?'s have':' has'} no option chosen. A concept needs one option in every row.`,miss[0].n.id)});
  for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){const d=R.filter(r=>C[i].pick[r.n.id]&&C[j].pick[r.n.id]&&C[i].pick[r.n.id]!==C[j].pick[r.n.id]).length,both=R.filter(r=>C[i].pick[r.n.id]&&C[j].pick[r.n.id]).length;if(both>=3&&d===0)add('warn','Concepts',`${C[i].name} and ${C[j].name} choose the same options. Change at least one row, or remove one.`);else if(both>=4&&d===1)add('note','Concepts',`${C[i].name} and ${C[j].name} differ in only one row. They are variations of one concept. Evaluation works best when concepts differ in several rows.`)}}
 return out}
const mcSev=row=>{const f=mcRowFlags(row);return f.some(x=>x.sev==='crit')?'crit':f.some(x=>x.sev==='warn')?'warn':''};
/* ---------- main view ---------- */
function mcOptH(r,o){const sel=V.mc.opt===o.id&&V.mc.row===r;return `<li class="mco${sel?' sel':''}"><button class="mco-b" data-act="mcOpt" data-r="${r}" data-o="${o.id}" aria-pressed="${sel}">${mcOptIcon(o)}<span class="mco-l">${esc(o.label)||'<span class="ph">New option</span>'}</span></button>${S.mc.concepts.length?`<span class="mco-c" role="group" aria-label="Concepts using ${esc(o.label)}">${S.mc.concepts.map((c,i)=>{const on=c.pick[r]===o.id;return `<button class="mcp${on?' on':''}" style="--cc:${FT_SLIDE[i%FT_SLIDE.length]}" data-act="mcPick" data-r="${r}" data-o="${o.id}" data-c="${c.id}" aria-pressed="${on}" aria-label="${on?'Remove':'Use'} ${esc(o.label)} ${on?'from':'in'} ${esc(c.name)}">${MC_L[i]}</button>`}).join('')}</span>`:''}</li>`}
function mcRowH(row){const n=row.n,O=mcOpts(n.id),sev=mcSev(row),sel=V.mc.row===n.id&&!V.mc.opt;
 return `<div class="mc-row${V.mc.row===n.id?' cur':''}" data-row="${n.id}"><div class="mc-fn"><button class="mc-fnb" data-act="mcRow" data-r="${n.id}" aria-pressed="${sel}" aria-label="Ideas for ${esc(fnText(n))}${sev?', has a check':''}"><b>${esc(fnCap(mcVerb(n)))}</b> ${esc([String(n.verb).trim().split(/\s+/).slice(1).join(' '),n.noun,n.ctx].map(x=>String(x||'').trim()).filter(Boolean).join(' '))}${sev?` <span class="ftn-flag" aria-hidden="true">⚠</span>`:''}</button><span class="ftn-m">${n.risk==='high'?'<span class="ftk">Prototype first</span>':''}${n.cots?'<span class="ftn-dof">COTS</span>':''}</span></div><ul class="mc-opts">${O.map(o=>mcOptH(n.id,o)).join('')}<li><button class="mc-add" data-act="mcRow" data-r="${n.id}" data-focus="1" aria-label="Add an option for ${esc(fnText(n))}">+ Add</button></li></ul></div>`}
function mcConceptBar(){const R=mcRows(),C=S.mc.concepts;
 return `<section class="mc-cbar" aria-label="Concepts"><h2>Concepts</h2><p class="small">A concept is one option from every row. Use the lettered buttons under each option to build concepts. Aim for at least three that differ in the rows that matter most.</p><ul class="mc-cl">${C.map((c,i)=>{const n=R.filter(r=>mcOpt(r.n.id,c.pick[r.n.id])).length;return `<li><span class="mc-cb" style="--cc:${FT_SLIDE[i%FT_SLIDE.length]}" aria-hidden="true">${MC_L[i]}</span><label class="sr" for="mcc-${c.id}">Name of concept ${MC_L[i]}</label><input id="mcc-${c.id}" data-mcc="${c.id}" value="${esc(c.name)}" placeholder="Concept ${MC_L[i]}"><span class="small">${n} of ${R.length} rows</span><button class="linkb" data-act="mcCdel" data-c="${c.id}">${V.mc.pendingDel===c.id?'Confirm remove':'Remove'}</button></li>`}).join('')}</ul>${C.length<MC_MAXC?`<button class="ghost sm" data-act="mcCadd">+ Add concept</button>`:''}</section>`}
function mcSumH(){const R=mcRows(),C=S.mc.concepts;if(!C.length||!R.length)return '';
 return `<section class="mc-sum" aria-label="Concept summary"><h2>Concept summary</h2><div class="ft-covw" tabindex="0" role="region" aria-label="Concept summary table"><table class="ft-covt mc-sumt"><thead><tr><th scope="col">Function</th>${C.map((c,i)=>`<th scope="col"><span class="mc-cb" style="--cc:${FT_SLIDE[i%FT_SLIDE.length]}" aria-hidden="true">${MC_L[i]}</span> ${esc(c.name)}</th>`).join('')}</tr></thead><tbody>${R.map(r=>`<tr><th scope="row">${esc(fnCap(fnText(r.n)))}</th>${C.map(c=>{const o=mcOpt(r.n.id,c.pick[r.n.id]);return `<td class="${o?'':'gap'}">${o?esc(o.label):'Not chosen'}</td>`}).join('')}</tr>`).join('')}</tbody></table></div></section>`}
function mcMainH(){const R=mcRows(),root=fnRoot();
 if(!R.length)return `<div class="ft-empty"><p>The morph chart takes its rows from the function tree: the lowest function in each branch. ${root?'Add sub-functions and tasks to the function tree first.':'Build the function tree first.'}</p><button class="pri" data-act="tool" data-v="ft">Open the Function Tree</button></div>`;
 const subs=fnKids(root.id).filter(sb=>R.some(r=>r.sub===sb));
 return `${mcConceptBar()}<section class="mc-chart" aria-label="Morph chart">${subs.map(sb=>{const si=fnKids(root.id).indexOf(sb),col=FT_SLIDE[si%FT_SLIDE.length],kids=fnKids(sb.id).length,rolled=S.mc.roll.includes(sb.id);
  return `<div class="mc-grp" style="--gc:${col}"><div class="mc-gh"><h2>${esc(fnCap(fnText(sb)))}</h2>${kids?`<button class="linkb small" data-act="mcRoll" data-id="${sb.id}" aria-pressed="${rolled}">${rolled?'Use its tasks as rows':'Use this sub-function as one row'}</button>`:''}</div>${R.filter(r=>r.sub===sb).map(mcRowH).join('')}</div>`}).join('')}</section>${mcSumH()}`}
/* ---------- side panes ---------- */
function mcOptPane(row,o){const n=row.n;const q=encodeURIComponent(o.label.trim()||fnText(n));
 return `<div class="ft-pane"><div class="ihd"><h2 class="ih" tabindex="-1">Option</h2><button class="ghost sm" data-act="mcRow" data-r="${n.id}">Back to ideas</button></div><p class="small">For: <b>${esc(fnCap(fnText(n)))}</b></p>
<label class="ftf wide"><span>Label</span><input data-mcf="label" data-r="${n.id}" data-o="${o.id}" value="${esc(o.label)}" placeholder="Name this way of doing it" autocomplete="off"></label>
<label class="ftf wide"><span>Working principle</span><select data-mcf="pr" data-r="${n.id}" data-o="${o.id}"><option value="">Choose one</option>${MC_PR.map(p=>`<option value="${p[0]}" ${o.pr===p[0]?'selected':''}>${p[1]}</option>`).join('')}</select></label>
<h3 class="ish">Picture</h3><div class="mc-pic"><span class="mc-prev">${mcOptIcon(o,64)}</span><div class="mc-picb"><label class="ghost sm mc-up">Add an image<input type="file" accept="image/*" data-mcimg="${o.id}" data-r="${n.id}" class="sr"></label>${o.img?`<button class="ghost sm" data-act="mcImgDel" data-r="${n.id}" data-o="${o.id}">Remove image</button>`:''}<a class="linkb small" href="https://thenounproject.com/search/icons/?q=${q}" target="_blank" rel="noopener">Find an icon on the Noun Project (opens a new tab)</a></div></div>
<p class="small">A sketch, photo, or downloaded icon all work. Download the file, then add it here.</p>
${o.img?`<label class="ftf wide"><span>Image credit</span><input data-mcf="credit" data-r="${n.id}" data-o="${o.id}" value="${esc(o.credit)}" placeholder="Icon name by Creator, Noun Project, CC BY 3.0" autocomplete="off"></label>`:`<details class="mc-icons"><summary>Choose a generic icon</summary><div class="mc-icg" role="group" aria-label="Generic icons">${Object.keys(MC_ICON).map(k=>`<button class="mc-icb${o.icon===k&&!o.mech?' on':''}" data-act="mcIcon" data-r="${n.id}" data-o="${o.id}" data-k="${k}" aria-pressed="${o.icon===k&&!o.mech}" aria-label="${k} icon">${mcIcon(k,26)}</button>`).join('')}</div></details>`}
<h3 class="ish">Note</h3><label class="ftf wide"><span class="sr">Note</span><textarea data-mcf="note" data-r="${n.id}" data-o="${o.id}" rows="2" placeholder="Part number, source, why it might work, open questions">${esc(o.note)}</textarea></label>
<div class="irow"><button class="ghost sm del" data-act="mcOdel" data-r="${n.id}" data-o="${o.id}">Delete option</button></div></div>`}
function mcIdeasPane(){const R=mcRows(),row=R.find(r=>r.n.id===V.mc.row);
 if(!row)return `<div class="ft-pane"><h2 class="ih" tabindex="-1">Ideas</h2><p class="mut">Select a function in the chart to brainstorm options for it.</p></div>`;
 const o=V.mc.opt&&mcOpt(row.n.id,V.mc.opt);if(o)return mcOptPane(row,o);
 const n=row.n,S2=mcSuggest(n),fl=mcRowFlags(row),q=V.mc.q.trim().toLowerCase();
 const chip=x=>`<button class="chip" data-act="mcAddLib" data-r="${n.id}" data-lib="${x.id}">+ ${esc(x.label)}</button>`;
 const found=q?MC_LIB.filter(x=>(x.label+' '+x.verbs.join(' ')+' '+MC_PRN[x.pr]).toLowerCase().includes(q)).slice(0,30):[];
 return `<div class="ft-pane"><div class="ihd"><h2 class="ih" tabindex="-1">Ideas</h2><button class="ghost sm" data-act="mcDesel">Close</button></div><p class="ft-prev">${esc(fnCap(fnText(n)))}</p>
${fl.length?`<ul class="spf">${fl.map(f=>`<li>${tagH(f.sev)} ${esc(f.msg)}</li>`).join('')}</ul>`:''}
<form class="mc-new" data-mcnew="${n.id}"><label class="ftf wide"><span>Add an option</span><input id="mcNew" name="t" placeholder="Any way to ${esc(fnText(n).toLowerCase())}" autocomplete="off"></label><button class="pri sm" type="submit">Add</button></form>
<p class="small">Quantity first. Write every idea down, including the odd ones. A part, a material, a method, software, or a procedure are all valid: Bluetooth, threadlocker, a checklist.</p>
<h3 class="ish">Prompt by working principle</h3><p class="small">Work down the list. The goal is options that work in different ways, not five versions of one idea.</p><div class="mc-prs">${MC_PR.map(p=>{const L=S2.filter(x=>x.pr===p[0]).slice(0,8),have=mcOpts(n.id).filter(x=>x.pr===p[0]).length;return `<div class="mc-pr"><div class="mc-prh"><b>${p[1]}</b>${have?` <span class="ftn-dof">${have} in the row</span>`:''}</div><p class="small">${p[2]}</p>${L.length?`<div class="chips">${L.map(chip).join('')}</div>`:''}</div>`}).join('')}</div>
<h3 class="ish">Search the library</h3><label class="ftf wide"><span class="sr">Search the embodiment library</span><input type="search" data-mcq="1" value="${esc(V.mc.q)}" placeholder="Search ${MC_LIB.length} embodiments, for example latch, wireless, heat"></label>${q?(found.length?`<div class="chips">${found.map(chip).join('')}</div>`:'<p class="small mut">Nothing in the library matches. Add it as a custom option above.</p>'):''}
<h3 class="ish">Beyond the library</h3><p class="small">No library covers every field. For specialized functions, research the options:</p><ul class="mc-res">${MC_RESEARCH.map(t=>`<li>${t}</li>`).join('')}</ul></div>`}
function mcChecksPane(){const A=mcChecks(),G=['Rows','Options','Concepts'];
 return `<div class="ft-pane"><div class="ihd"><h2 class="ih" tabindex="-1">Morph chart checks</h2></div>${A.length?G.filter(g=>A.some(x=>x.grp===g)).map(g=>`<h3 class="ish">${g}</h3>${A.filter(x=>x.grp===g).map(x=>`<div class="t gi">${tagH(x.sev)}<span>${esc(x.msg)}${x.row?` <button class="linkb" data-act="mcRow" data-r="${x.row}">Show</button>`:''}</span></div>`).join('')}`).join(''):'<p class="ok">No issues flagged.</p>'}</div>`}
function mcText(){const R=mcRows(),C=S.mc.concepts,L=[`Morph chart: ${S.meta.title||'project'}`,''];let sub=null;R.forEach(r=>{if(r.sub!==sub){sub=r.sub;if(r.sub!==r.n)L.push(`${fnCap(fnText(sub))}:`)}const O=mcOpts(r.n.id);L.push(`${r.sub!==r.n?'  ':''}${fnCap(fnText(r.n))}: ${O.length?O.map(o=>{const cs=mcConceptsOf(r.n.id,o.id).map(i=>MC_L[i]).join('');return o.label+(cs?` [${cs}]`:'')}).join('; '):'no options yet'}.`)});
 if(C.length){L.push('');C.forEach((c,i)=>L.push(`Concept ${MC_L[i]}, ${c.name}: ${R.map(r=>{const o=mcOpt(r.n.id,c.pick[r.n.id]);return o?o.label:'not chosen'}).join('; ')}.`))}
 const cr=mcCredits();if(cr.length){L.push('','Image credits:');cr.forEach(x=>L.push(`  ${x}`))}return L.join('\n')}
function mcCredits(){const out=[];mcRows().forEach(r=>mcOpts(r.n.id).forEach(o=>{if(o.img&&o.credit.trim())out.push(`${o.label}: ${o.credit.trim()}`)}));return out}
function mcTableHTML(pics){const R=mcRows(),C=S.mc.concepts;const td='border:1px solid #1a1a1a;padding:6px 8px;vertical-align:top;text-align:left;font-size:11pt';
 const cell=(r,o)=>{const cs=mcConceptsOf(r.n.id,o.id).map(i=>MC_L[i]).join(' ');return pics?`<span class="mc-pc">${o.img?`<img src="${o.img}" alt="" width="44" height="44">`:mcIcon(o.icon,36)}<span>${esc(o.label)}</span>${cs?`<span class="mc-pcl">${cs}</span>`:''}</span>`:`${esc(o.label)}${cs?` [${cs}]`:''}`};
 let h=`<table style="border-collapse:collapse;font-family:Roboto,Arial,sans-serif" class="mc-pt"><thead><tr><th style="${td}">Function</th><th style="${td}">Options</th></tr></thead><tbody>`;
 R.forEach(r=>{const O=mcOpts(r.n.id);h+=`<tr><th scope="row" style="${td};font-weight:500">${esc(fnCap(fnText(r.n)))}${r.n.risk==='high'?' ★':''}</th><td style="${td}">${O.length?O.map(o=>cell(r,o)).join(pics?'':'; '):'No options yet'}</td></tr>`});h+='</tbody></table>';
 if(C.length){h+=`<p style="font-family:Roboto,Arial,sans-serif;font-size:11pt;margin:14px 0 6px"><b>Concepts</b></p><table style="border-collapse:collapse;font-family:Roboto,Arial,sans-serif"><thead><tr><th style="${td}">Function</th>${C.map((c,i)=>`<th style="${td}">${MC_L[i]}: ${esc(c.name)}</th>`).join('')}</tr></thead><tbody>${R.map(r=>`<tr><th scope="row" style="${td};font-weight:500">${esc(fnCap(fnText(r.n)))}</th>${C.map(c=>{const o=mcOpt(r.n.id,c.pick[r.n.id]);return `<td style="${td}">${o?esc(o.label):'Not chosen'}</td>`}).join('')}</tr>`).join('')}</tbody></table>`}
 const cr=mcCredits();if(R.some(r=>r.n.risk==='high'))h+=`<p style="font-family:Roboto,Arial,sans-serif;font-size:9pt">★ Prototype first. Letters mark the concepts that use an option.</p>`;if(cr.length)h+=`<p style="font-family:Roboto,Arial,sans-serif;font-size:9pt"><b>Image credits.</b> ${cr.map(esc).join('. ')}.</p>`;return h}
function mcCSV(){const q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';const L=[['Sub-function','Function','Option','Working principle','Concepts','Note','Image credit'].map(q).join(',')];mcRows().forEach(r=>{const O=mcOpts(r.n.id);(O.length?O:[null]).forEach(o=>L.push([fnCap(fnText(r.sub)),fnCap(fnText(r.n)),o?o.label:'',o?MC_PRN[o.pr]||'':'',o?mcConceptsOf(r.n.id,o.id).map(i=>S.mc.concepts[i].name).join('; '):'',o?o.note:'',o?o.credit:''].map(q).join(',')))});return L.join('\r\n')}
function mcExportPane(){return `<div class="ft-pane"><div class="ihd"><h2 class="ih" tabindex="-1">Export</h2></div><p class="small">The print-ready chart is monochrome with pictures, concept letters, the concept table, and image credits. The table copy pastes into Word or Google Docs as text.</p><div class="irow"><button class="ghost sm" data-act="mcPrint">Print-ready chart</button><button class="ghost sm" data-act="mcCopyT">Copy as table</button><button class="ghost sm" data-act="mcCsv">CSV</button><button class="ghost sm" data-act="mcCopy">Copy text version</button></div><h3 class="ish">Text version</h3><pre class="ft-out" tabindex="0" aria-label="Text version of the morph chart">${esc(mcText())}</pre></div>`}
/* ---------- guide ---------- */
const MGUIDE=[
 {sel:'.mc-gh,.mc-fnb',title:'Check the rows',body:`<p>Each row is a function the design must perform. Rows come straight from the function tree: the lowest function in each branch. To change a row, change the tree.</p><p>A chart with more than about 15 rows is hard to combine. Where the tasks under a sub-function will share one solution, select <b>Use this sub-function as one row</b>.</p><p>Prototype-first and COTS markers carry over from the tree. Start brainstorming with the prototype-first rows.</p>`,stat:()=>`${mcRows().length} rows.`},
 {sel:'.mc-add,.mc-prs',title:'Brainstorm by working principle',body:`<p>Select a row, then work down the principle prompts: mechanical, electrical, fluid, thermal, chemical, light, software, natural, and human. Ask each question even when it sounds unlikely.</p><p>Quantity first, with no judging yet. Options do not need to be hardware. Bluetooth, threadlocker, and a written checklist are all valid entries.</p><p>Aim for at least three options per row that work in different ways. Five versions of one idea is one option.</p>`,stat:()=>{const R=mcRows(),k=R.filter(r=>mcOpts(r.n.id).length>=3).length;return `${k} of ${R.length} rows have three or more options.`}},
 {sel:'.mc-prs .chips,.mc-res,.mc-add',title:'Use the library, then research',body:`<p>The chips under each prompt come from a library of common embodiments. Select one to add it. Search the library for anything else.</p><p>No library covers every field. For a specialized function, such as sterilizing an instrument, the principle prompts still work: heat, chemical, radiation, filtration. Then research: existing products, patents, standards, and other industries.</p>`,stat:()=>`${MC_LIB.length} embodiments in the library.`},
 {sel:'.mco-b',title:'Add a picture to each option',body:`<p>A morph chart is read at a glance, so every option needs a simple picture. Library options come with one. For custom options, choose a generic icon, or add a sketch, photo, or downloaded icon.</p><p>Free icons from the Noun Project require credit to the creator. Enter it in the credit field. Credits print under the chart.</p>`,stat:()=>{let n=0;mcRows().forEach(r=>mcOpts(r.n.id).forEach(o=>{if(!o.img&&!o.mech&&o.icon==='dots')n++}));return n?`${n} option${n>1?'s':''} with no picture yet.`:'Every option has a picture.'}},
 {sel:'.mc-cbar,.mcp',title:'Combine options into concepts',body:`<p>Add a concept, then choose one option in every row with the lettered buttons. Build at least three concepts.</p><p>Make the concepts differ where it matters: the prototype-first rows and the rows tied to the top-ranked customer requirements. Check that the options within a concept can work together.</p><p>Give each concept a short descriptive name, such as "Tethered drop", so it can be discussed.</p>`,stat:()=>`${S.mc.concepts.length} concept${S.mc.concepts.length===1?'':'s'}.`},
 {sel:'.mc-sum',title:'Review and export',body:`<p>Open <b>Checks</b> and clear the fixes and checks. Then export the chart for the report. The concepts carry forward to the evaluation matrix, where they are compared against the customer requirements.</p><p>The morph chart is a living document. Add options as research and prototyping reveal them.</p>`,stat:()=>{const n=mcChecks().filter(x=>x.sev!=='note').length;return n?`${n} check${n>1?'s':''} open.`:'No checks open.'}}
];
function mcGuideH(){if(!V.mc.guide.on)return '';const g=MGUIDE[V.mc.guide.i];return `<div class="ft-guide" id="mcGuide"><div class="gh"><span class="gk">Guided walkthrough · ${V.mc.guide.i+1} of ${MGUIDE.length}</span><button class="ghost sm" data-act="guideClose" aria-label="Close guide">Close</button></div><h2 id="gT" tabindex="-1">${g.title}</h2>${g.body}<p class="gstat">${esc(g.stat())}</p><div class="gn"><button class="ghost sm" data-act="guidePrev" ${V.mc.guide.i?'':'disabled'}>Back</button><button class="pri sm" data-act="guideNext" ${V.mc.guide.i<MGUIDE.length-1?'':'disabled'}>Next</button></div></div>`}
function mcSpot(){document.querySelectorAll('#pMc .gspot').forEach(e=>e.classList.remove('gspot'));if(!V.mc.guide.on)return;const g=MGUIDE[V.mc.guide.i];[...document.querySelectorAll(g.sel.split(',').map(x=>'#pMc '+x).join(','))].slice(0,14).forEach(e=>e.classList.add('gspot'))}
/* ---------- render ---------- */
function mcH(){const A=mcChecks(),nw=A.filter(x=>x.sev!=='note').length,P=V.mc.pane;
 const tab=(v,l)=>`<button role="tab" class="ftab" data-act="mcPane" data-v="${v}" aria-selected="${P===v}" tabindex="${P===v?0:-1}" id="mct-${v}" aria-controls="mcPaneB">${l}</button>`;
 return `<div class="ft"><div class="ft-main"><div class="sp-top"><div><div class="kicker">Morph chart</div><h1>${esc(S.meta.title||'Untitled project')}</h1><p class="lead">A morph chart lists the functions the design must perform and several different ways to perform each one. Choosing one option from every row creates a concept. Each row is a function from the function tree.</p></div></div>${mcMainH()}</div>
<aside class="ft-side" aria-label="Morph chart tools">${mcGuideH()}<div class="ftabs" role="tablist" aria-label="Morph chart panels">${tab('ideas','Ideas')}${tab('checks',`Checks${nw?` <span class="cnt">${nw}</span>`:''}`)}${tab('export','Export')}</div><div id="mcPaneB" role="tabpanel" aria-labelledby="mct-${P}">${P==='checks'?mcChecksPane():P==='export'?mcExportPane():mcIdeasPane()}</div></aside></div>`}
function renderMc(){const el=$('#pMc');if(!el)return;if(V.mc.row&&!mcRows().some(r=>r.n.id===V.mc.row)){V.mc.row=null;V.mc.opt=null}el.innerHTML=mcH();mcSpot();mcThumbs()}
function mcThumbs(){const sp=document.querySelectorAll('#pMc [data-thumb],#ov .mc-pt [data-thumb]');if(!sp.length)return;FTM.load().then(()=>{let i=0;const step=()=>{[...sp].slice(i,i+4).forEach(s=>{if(document.body.contains(s)){const w=s.querySelector('svg'),z=w?+w.getAttribute('width'):40;s.innerHTML=`<img src="${FTM.thumb(s.dataset.thumb)}" alt="" width="${Math.round(z*1.4)}" height="${z}">`;s.removeAttribute('data-thumb')}});i+=4;if(i<sp.length)requestAnimationFrame(step)};step()}).catch(()=>{})}
function mcFocus(sel){const e=document.querySelector('#pMc '+sel);if(e)e.focus({preventScroll:false});return e}
function mcAdd(r,o){mcOpts(r).push(o);persist()}
function mcImage(file,cb){const rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{const Z=160,c=document.createElement('canvas');c.width=c.height=Z;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,Z,Z);const w=im.naturalWidth||Z,h=im.naturalHeight||Z,k=Math.min(Z/w,Z/h);x.drawImage(im,(Z-w*k)/2,(Z-h*k)/2,w*k,h*k);cb(c.toDataURL('image/png'))};im.onerror=()=>toast('That file is not an image the browser can read.');im.src=rd.result};rd.readAsDataURL(file)}
document.addEventListener('input',ev=>{const t=ev.target;if(!t.closest||!t.closest('#pMc'))return;
 if(t.dataset.mcq){V.mc.q=t.value;clearTimeout(renderMc.q);renderMc.q=setTimeout(()=>{const p=t.selectionStart;renderMc();const i=document.querySelector('#pMc [data-mcq]');if(i){i.focus();try{i.setSelectionRange(p,p)}catch(e){}}},250);return}
 if(t.dataset.mcc){const c=S.mc.concepts.find(x=>x.id===t.dataset.mcc);if(c){c.name=t.value;persist();clearTimeout(renderMc.c);renderMc.c=setTimeout(()=>{const s=document.querySelector('#pMc .mc-sum');if(s){const d=document.createElement('div');d.innerHTML=mcSumH();if(d.firstChild)s.replaceWith(d.firstChild)}},400)}return}
 const f=t.dataset.mcf,o=f&&mcOpt(t.dataset.r,t.dataset.o);if(!o||t.tagName==='SELECT')return;o[f]=t.value;persist();
 if(f==='label'){const l=document.querySelector(`#pMc .mco-b[data-o="${o.id}"] .mco-l`);if(l)l.textContent=o.label}});
document.addEventListener('change',ev=>{const t=ev.target;if(!t.closest||!t.closest('#pMc'))return;
 if(t.dataset.mcimg){const o=mcOpt(t.dataset.r,t.dataset.mcimg),f=t.files&&t.files[0];if(o&&f)mcImage(f,d=>{o.img=d;persist();renderMc();toast('Image added. Add a credit if someone else made it.');mcFocus('[data-mcf="credit"]')});return}
 if(t.dataset.mcf==='pr'){const o=mcOpt(t.dataset.r,t.dataset.o);if(o){o.pr=t.value;persist();renderMc();mcFocus('select[data-mcf="pr"]')}}});
document.addEventListener('submit',ev=>{const f=ev.target;if(!f.dataset||!f.dataset.mcnew)return;ev.preventDefault();const v=f.elements.t.value.trim();if(!v)return;const r=f.dataset.mcnew;const hit=MC_LIB.find(x=>x.label.toLowerCase()===v.toLowerCase());mcAdd(r,hit?mcFromLib(hit):mcNewOpt({label:v}));renderMc();toast(`Added "${v}"`);mcFocus('#mcNew')});
document.addEventListener('keydown',ev=>{const t=ev.target;if(!t.classList||!t.classList.contains('ftab')||!t.closest('#pMc'))return;const T=[...document.querySelectorAll('#pMc .ftab')],i=T.indexOf(t);const j=ev.key==='ArrowRight'?(i+1)%T.length:ev.key==='ArrowLeft'?(i-1+T.length)%T.length:ev.key==='Home'?0:ev.key==='End'?T.length-1:-1;if(j<0)return;ev.preventDefault();ev.stopImmediatePropagation();V.mc.pane=T[j].dataset.v;renderMc();mcFocus('#mct-'+V.mc.pane)},true);
Object.assign(act,{
 mcPane(b){V.mc.pane=b.dataset.v;renderMc();mcFocus('.ft-pane .ih')},
 mcRow(b){V.mc.row=b.dataset.r;V.mc.opt=null;V.mc.pane='ideas';V.mc.q='';renderMc();const row=document.querySelector(`#pMc .mc-row[data-row="${b.dataset.r}"]`);if(row)row.scrollIntoView({block:'nearest'});mcFocus(b.dataset.focus?'#mcNew':'.ft-pane .ih')},
 mcDesel(){const r=V.mc.row;V.mc.row=null;V.mc.opt=null;renderMc();mcFocus(`.mc-fnb[data-r="${r}"]`)},
 mcOpt(b){V.mc.row=b.dataset.r;V.mc.opt=b.dataset.o;V.mc.pane='ideas';renderMc();mcFocus('[data-mcf="label"]')},
 mcAddLib(b){const x=MC_LIB.find(y=>y.id===b.dataset.lib);if(!x)return;mcAdd(b.dataset.r,mcFromLib(x));renderMc();toast(`Added "${x.label}"`);mcFocus('.mc-prs .chip')||mcFocus('#mcNew')},
 mcOdel(b){const r=b.dataset.r,o=b.dataset.o;S.mc.rows[r]=mcOpts(r).filter(x=>x.id!==o);S.mc.concepts.forEach(c=>{if(c.pick[r]===o)delete c.pick[r]});V.mc.opt=null;persist();renderMc();toast('Option deleted');mcFocus(`.mc-fnb[data-r="${r}"]`)},
 mcIcon(b){const o=mcOpt(b.dataset.r,b.dataset.o);if(!o)return;o.icon=b.dataset.k;o.mech='';persist();renderMc();const d=document.querySelector('#pMc .mc-icons');if(d)d.open=true;mcFocus(`.mc-icb[data-k="${b.dataset.k}"]`)},
 mcImgDel(b){const o=mcOpt(b.dataset.r,b.dataset.o);if(!o)return;o.img='';o.credit='';persist();renderMc();mcFocus('.mc-up')},
 mcRoll(b){const id=b.dataset.id;S.mc.roll=S.mc.roll.includes(id)?S.mc.roll.filter(x=>x!==id):[...S.mc.roll,id];persist();renderMc();mcFocus(`[data-act="mcRoll"][data-id="${id}"]`)},
 mcCadd(){if(S.mc.concepts.length>=MC_MAXC)return;const c={id:uid('c'),name:'Concept '+MC_L[S.mc.concepts.length],pick:{}};S.mc.concepts.push(c);persist();renderMc();const i=mcFocus(`[data-mcc="${c.id}"]`);if(i)i.select()},
 mcCdel(b){const id=b.dataset.c;if(V.mc.pendingDel!==id){V.mc.pendingDel=id;renderMc();mcFocus(`[data-act="mcCdel"][data-c="${id}"]`);return}S.mc.concepts=S.mc.concepts.filter(c=>c.id!==id);V.mc.pendingDel=null;persist();renderMc();toast('Concept removed');mcFocus('[data-act="mcCadd"]')},
 mcPick(b){const c=S.mc.concepts.find(x=>x.id===b.dataset.c);if(!c)return;const r=b.dataset.r,o=b.dataset.o;if(c.pick[r]===o)delete c.pick[r];else c.pick[r]=o;persist();renderMc();mcFocus(`.mcp[data-o="${o}"][data-c="${c.id}"]`)},
 mcCopy(){copyText(mcText())},
 mcCsv(){saveFile(slug()+'_morph-chart.csv',mcCSV())},
 async mcCopyT(){const html=mcTableHTML(false);try{await navigator.clipboard.write([new ClipboardItem({'text/html':new Blob([html],{type:'text/html'}),'text/plain':new Blob([mcText()],{type:'text/plain'})})]);toast('Table copied')}catch(e){copyText(mcText())}},
 mcPrint(b){V.ovFrom=b;$('#ovT').textContent='Morph chart';$('#ovB').innerHTML='<button class="ghost sm" data-act="mcCopyT">Copy as table</button>';$('#ovS').innerHTML=`<div class="prpage mc-print"><h1>Morph chart</h1><p>${esc(S.meta.title||'')}${S.meta.team?' · Team '+esc(S.meta.team):''}</p>${mcTableHTML(true)}</div><div class="alt"><b>Text version</b><pre>${esc(mcText())}</pre></div>`;$('#ov').hidden=false;document.body.style.overflow='hidden';mcThumbs();const c=document.querySelector('#ov [data-act="closeOv"]');if(c)c.focus()}
});
/* ---------- sample ---------- */
(()=>{const M={'fn-a1':['Lithium battery (Li-ion, LiPo)','Supercapacitor','NiMH or alkaline battery'],'fn-a2':['Brushless motor and speed controller','Brushed DC motor','Ducted fan'],'fn-a3':['Motor driver with PWM','PID control loop','Operator control'],'fn-b1':['GPS','Camera with vision','Beacon or marker following'],'fn-b2':['Ultrasonic distance sensor','Lidar or time of flight','Camera with vision'],'fn-b3':['Path planning algorithm','Hard-coded sequence','Operator decision'],'fn-c1':['Foam insulation','Vacuum insulation','Chemical heat pack','Reflective foil'],'fn-c2':['Gimbal','PID control loop','Three-point (kinematic) mount'],'fn-c3':['Sealed enclosure with gasket','Overhanging cover or hood','Water-repellent coating'],'fn-c4':['Drop-in cradle','Hook and loop (Velcro)','Snap fit'],'fn-d1':['Winch and cable','Parachute or drag surface','Constant-force spring'],'fn-d2':['Servo-driven latch','Electromagnet','Burn wire (fusible link)'],'fn-d3':['Winch and cable','Spring-loaded reel'],'fn-e1':['Motor braking (short the windings)','Emergency stop button','Interlock'],'fn-e2':['Buzzer or speaker','LED indicator','Phone notification']};
 const rows={},K=Object.keys(M);K.forEach(k=>rows[k]=M[k].map((l,i)=>{const x=MC_LIB.find(y=>y.label===l);return {...mcNewOpt(x?{label:x.label,pr:x.pr,icon:x.icon,mech:x.mech}:{label:l}),id:`o-${k}-${i}`}}));
 const P=[['Tethered lower',[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],['Parachute drop',[0,0,1,1,1,0,2,2,1,1,1,1,1,0,1]],['Low-cost manual',[2,1,2,2,0,2,3,2,1,2,2,1,1,1,2]]];
 SAMPLE.mc={roll:[],rows,concepts:P.map(([name,ix],i)=>({id:'c-s'+i,name,pick:Object.fromEntries(K.map((k,j)=>[k,rows[k][Math.min(ix[j],rows[k].length-1)].id]))}))}})();
