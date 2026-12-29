/* ---------- Function Tree tool ---------- */
V.ft={sel:null,pane:'node',mech:{},libQ:'',libFam:'',libSel:null,libView:'verbs',guide:{on:false,i:0,seen:false},cov:true,pendingDel:null,collapsed:{}};
const FT_QUAL=['smoothly','smooth','quietly','quiet','silently','safely','safe','quickly','quick','fast','rapidly','reliably','reliable','efficiently','efficient','accurately','accurate','precisely','precise','gently','gentle','securely','consistently','easily','easy','comfortably','comfortable','stably','steadily','steady','cheaply','cheap','lightly','robustly','durably','firmly','evenly','cleanly','hot','warm','cold','fresh','intact','neatly','well','properly','effectively','strongly','strong','tightly','slowly'];
const FT_PROBLEM=/\b(needs?|wants?|way to|problem|so that|in order to|because|without having to|struggles?)\b/i;
const FT_DESIGN=/\b(using|use of|with an? |via|by means of|powered by|made of|made from)\b/i;
const fnAll=()=>S.ft.nodes;
const fnById=id=>fnAll().find(n=>n.id===id);
const fnKids=id=>fnAll().filter(n=>n.parent===id);
const fnRoot=()=>fnAll().find(n=>!n.parent);
const fnDepth=n=>{let d=0,p=n;while(p&&p.parent){p=fnById(p.parent);d++;if(d>20)break}return d};
const fnDesc=n=>{const out=[];const w=id=>fnKids(id).forEach(k=>{out.push(k);w(k.id)});w(n.id);return out};
const fnText=n=>[n.verb,n.noun,n.ctx].map(x=>String(x||'').trim()).filter(Boolean).join(' ');
const fnCap=s=>s?s.charAt(0).toUpperCase()+s.slice(1):s;
const fnLib=n=>{if(n.lib){const e=FT_LIB.find(x=>x.id===n.lib);if(e&&e.verb.toLowerCase()===String(n.verb||'').trim().toLowerCase())return e}const v=String(n.verb||'').trim().toLowerCase();return v?FT_LIB.find(x=>x.verb.toLowerCase()===v)||null:null};
const fnTagsDeep=n=>{const s=new Set(n.tags);fnDesc(n).forEach(k=>k.tags.forEach(t=>s.add(t)));return s};
const fnLevel=d=>d===0?'Primary function':d===1?'Sub-function':'Task';
const fnNew=(parent,o={})=>({id:uid('fn'),parent:parent||null,verb:'',noun:'',ctx:'',lib:'',dof:null,tags:[],q:[],risk:'',cots:false,deps:[],note:'',...o});
const DOFK=['tx','ty','tz','rx','ry','rz'],DOFL={tx:'Slide X',ty:'Slide Y',tz:'Slide Z',rx:'Turn X',ry:'Turn Y',rz:'Turn Z'};
const fnWords=s=>String(s||'').toLowerCase().match(/[a-z][a-z'-]*/g)||[];
const FT_VERBSET=new Set([...FT_LIB.map(x=>x.verb.toLowerCase()),...FT_VERBS_EXTRA]);
/* ---------- common mistakes ---------- */
const FT_OBJ={safety:'Ask which functions make it safe, for example "Detect obstacles", "Stop motion on command", or "Shield people from moving parts".',reliability:'Ask which functions must keep working, and measure how often they do.',durability:'Ask which loads and cycles it must survive. Those become engineering requirement targets.',efficiency:'Ask efficiency of what: energy, time, or cost. That becomes an engineering requirement.',quality:'Quality is the result of meeting the requirements. Identify the need behind it.',performance:'Ask which output must perform, and measure it.',comfort:'Ask what the user feels, for example pressure, heat, or vibration, and measure that.',aesthetics:'Appearance is a customer requirement, not a function.',appearance:'Appearance is a customer requirement, not a function.',usability:'Ask which tasks the user performs, and make those the functions.','ease of use':'Ask which tasks the user performs, and make those the functions.',affordability:'Cost is a constraint. Capture it as a customer requirement and an engineering requirement target.',cost:'Cost is a constraint. Capture it as a customer requirement and an engineering requirement target.',value:'Value is a customer judgment, not a function.',accuracy:'Ask what must be accurate, for example position, and make the function "Position payload" with an accuracy target.',precision:'Ask what must be precise, and set the precision as an engineering requirement target.',stability:'Use the verb instead: "Stabilize vehicle".',robustness:'Ask which loads, impacts, or conditions it must survive.',sustainability:'Capture it as a customer requirement with measurable targets.',portability:'Ask what portable means: mass, size, or carrying. Those are engineering requirements.',convenience:'Ask which tasks the user performs, and make those the functions.',simplicity:'Simplicity is a design goal, not a function.',style:'Style is a customer requirement, not a function.',satisfaction:'Satisfaction is the result of meeting the customer requirements.',success:'Success is the result of meeting the customer requirements.',fun:'Fun is a customer requirement. Ask what makes it fun.',experience:'Experience is a customer requirement. Ask which tasks make it up.',functionality:'Functionality is what the tree breaks down. Name the actual functions.',effectiveness:'Ask effective at what, and name that function.',versatility:'Ask which different tasks it must do, and make each one a function.',maintainability:'Ask which service tasks it must allow, for example "Allow access to battery".',compliance:'Rules are constraints. Capture them in the specification sheet.',lightness:'Mass is an engineering requirement target, not a function.',strength:'Ask which loads it must carry. "Support payload" is the function. The load is the target.'};
const FT_PART2FN={battery:'Store energy',batteries:'Store energy',motor:'Convert electrical energy to rotation',motors:'Convert electrical energy to rotation',servo:'Rotate arm to a set angle',wheel:'Roll vehicle',wheels:'Roll vehicle',sensor:'Sense position',sensors:'Sense position',camera:'Sense surroundings',frame:'Support loads',chassis:'Support loads',spring:'Store energy',springs:'Store energy',gripper:'Hold payload',claw:'Hold payload',switch:'Start motion',button:'Start motion',led:'Indicate status',hinge:'Rotate lid',gear:'Transmit rotation',gears:'Transmit rotation',arduino:'Decide next action',teensy:'Decide next action',microcontroller:'Decide next action',propeller:'Generate thrust',propellers:'Generate thrust',rotor:'Generate thrust',bracket:'Mount payload to frame',magnet:'Hold payload',solenoid:'Actuate release',piston:'Push payload',ramp:'Guide ball',funnel:'Guide balls to the next step',box:'Contain payload',container:'Contain payload',lid:'Enclose contents',string:'Pull load',belt:'Transmit rotation over a distance',pulley:'Transmit rotation over a distance',linkage:'Convert rotation to back and forth motion',lever:'Amplify force',screw:'Fasten cover to base',bolt:'Fasten cover to base'};
const FT_PROCESS=['design','build','test','buy','purchase','program','code','assemble','manufacture','fabricate','research','brainstorm','prototype','model','cad','plan','schedule','order','print','solder','wire','debug','sketch','iterate','redesign','calibrate'];
const FT_CONSTRAINT=['weigh','fit','cost','comply','meet','follow','obey','satisfy','last','survive'];
const FT_SUBJECT=['user','users','operator','driver','robot','system','it','the','a','an','device','product','drone','vehicle','machine','we','team','student','students'];
const FT_TARGET=['maximize','minimize','optimize','improve','enhance','boost','achieve','guarantee'];
function fnMistakes(n,v,vl,nn,ctx,rest,all,d){const M=[],add=(sev,s,msg,verb)=>M.push({sev,s,msg,verb});const W=fnWords(all),w1=fnWords(v)[0]||'',lw=all.toLowerCase();
 const obj=Object.keys(FT_OBJ).find(k=>k.includes(' ')?lw.includes(k):W.includes(k));
 if(obj){const t=fnCap(obj);add('crit','Objective, not a function',`"${t}" is an objective, not a function. A product does not "do" ${obj}. Capture it in a customer requirement, measure it with a constellation of engineering requirements, and keep the functions that deliver it in the tree. ${FT_OBJ[obj]}`,!!FT_OBJ[w1]||FT_TARGET.includes(w1)||FT_VAGUE_VERBS.includes(w1));return M}
 if(FT_PART2FN[w1]||(RX.form.test(v)&&!FT_VERBSET.has(w1))){const sg=FT_PART2FN[w1];add('crit','Part, not a function',`"${fnCap(v)}" is a part, not a function. Ask what the part does${sg?`, for example "${sg}"`:''}. The part itself is a design decision for the Morph Chart.`,true);return M}
 if(FT_PROCESS.includes(w1))add('crit','Team activity',`"${fnCap(w1)}" is an action of the team, not of the product. The function tree lists what the product must do in use.`,true);
 if(FT_SUBJECT.includes(w1))add('warn','Has a subject','Drop the subject and start with the verb: "Steer vehicle", not "Robot steers vehicle" or "User steers".',true);
 if(FT_CONSTRAINT.includes(w1)||/\b(less than|more than|no more than|at most|at least|under|within|below|above)\b[^.]*\d/i.test(rest))add('warn','Constraint, not a function','This is a constraint, not a function. Constraints such as mass, size, cost, and the rules belong in the specification sheet as engineering requirements.',FT_CONSTRAINT.includes(w1));
 if(FT_TARGET.includes(w1))add('warn','Target, not a function',`"${fnCap(w1)}" sets a target, not a function. Direction and targets belong on engineering requirements. State what the product does, for example "Store energy", and put the amount in the specification sheet.`,true);
 if(/\b(not|no|don't|doesn't|never|without)\b/i.test(all))add('warn','Negative','State the function positively: "Stabilize vehicle", not "Not tip over". Prevent and Limit are good verbs for unwanted outcomes.',/^(not|no|don't|never)$/.test(w1));
 if(/^(be|look|feel|seem|appear|become)$/.test(w1))add('warn','Property, not a function',`"${fnCap(v)} ${nn}" describes a property, not an action. Capture the property in a customer requirement, and name what the product does to deliver it.`,true);
 return M}
/* ---------- lint ---------- */
/* tags implied by strong relationships in the HoQ. Offered one at a time, never added automatically */
function fnSuggest(n){const has=id=>n.tags.includes(id),out=[];S.crs.forEach(c=>S.ers.forEach(e=>{if(relv(S,c,e)!==9||!c.text.trim()||!e.name.trim())return;if(has(e.id)&&!has(c.id))out.push({id:c.id,t:c.text,why:e.name});if(has(c.id)&&!has(e.id))out.push({id:e.id,t:e.name,why:c.text})}));return out.filter((x,i)=>out.findIndex(y=>y.id===x.id)===i)}
function fnSugH(n){const L=fnSuggest(n);return L.length?`<div class="small mut">Suggested from strong relationships in the HoQ. Add only the ones this function delivers.</div><div class="chips">${L.map(x=>`<button class="tchip sug" data-act="ftTag" data-id="${n.id}" data-t="${x.id}" title="Strong relationship with ${esc(x.why)}">+ ${esc(x.t)}</button>`).join('')}</div>`:''}
function fnFlags(n){const F=[],d=fnDepth(n),v=String(n.verb||'').trim(),vl=v.toLowerCase(),nn=String(n.noun||'').trim(),ctx=String(n.ctx||'').trim(),rest=(nn+' '+ctx).trim(),all=(v+' '+rest).trim();
 const add=(sev,s,msg,fix)=>F.push({sev,s,msg,fix});
 if(!v&&!rest){add('warn','Empty','Empty function. Identify what the system must do, or delete the node.');return F}
 if(!v)add('crit','No verb','Add an action verb. Use the format [Verb] [noun].');
 const mist=fnMistakes(n,v,vl,nn,ctx,rest,all,d);mist.forEach(m=>add(m.sev,m.s,m.msg));const mv=mist.some(m=>m.verb);
 if(!nn&&!mv)add('crit','No noun','Add the noun the verb acts on. What is rotated, stored, sensed, or delivered?');
 if(v&&!mv){const w1=fnWords(v)[0]||'';
  if(/ing$/.test(w1)&&!FT_VERBSET.has(w1)){const st=w1.slice(0,-3),base=[st+'e',st,st.slice(0,-1)].find(x=>FT_VERBSET.has(x));add('warn','Gerund',base?`Use the base form of the verb: "${fnCap(base)}", not "${fnCap(w1)}".`:`Use the base form of the verb, not "${fnCap(w1)}".`)}
  else if(FT_VAGUE_VERBS.includes(w1))add('warn','Vague verb',`"${fnCap(w1)}" hides the function. Identify the transformation: what moves, changes, or is held?`);
  else if(!FT_VERBSET.has(w1)){if(/(tion|sion|ment|ness|ity|ance|ence|er|or|ism)$/.test(w1))add('warn','Not a verb',`"${v}" reads as a noun. Start with an action verb, for example "Store energy", not "Energy storage".`);else add('note','Unlisted verb',`"${v}" is not in the verb library. Confirm it describes an action, not a part.`)}}
 if(v.trim().split(/\s+/).length>2)add('note','Long verb','Keep the verb to one word and move the rest into the noun.');
 const form=[...(all.toLowerCase().match(RX.form)||[]),...FT_FORM_EXTRA.filter(w=>new RegExp('\\b'+w.replace(/[-]/g,'[- ]')+'\\b','i').test(all))];
 const how=FT_DESIGN.test(rest)||/^(use|utilize)$/.test(vl);
 if(mist.some(m=>m.s==='Part, not a function'));
 else if(how)add('crit','Design decision',`${form.length?`"${form[0]}" is a design decision. `:''}This describes how the function is done. Keep design decisions out of the function tree. State what must happen, for example "Store energy", not "Use a battery".`);
 else if(form.length&&d<2)add('warn','Names a part',`"${form[0]}" names a part. The primary function and sub-functions stay solution neutral. State what must happen without the part.`);
 else if(form.length)add('note','Names a part',`"${form[0]}" names a part. That is fine when the part is already fixed by the rules or an earlier decision. Otherwise state the function without it.`);
 const q=[...fnWords(v).slice(1),...fnWords(rest)].filter(w=>FT_QUAL.includes(w));
 q.forEach(w=>add('warn','Quality word',`"${w}" describes how well, not what. It is not a function. It is a quality the customer cares about. Move it to Qualities, then capture it in a customer requirement measured by independent engineering requirements.`,{act:'ftQual',w}));
 if(/\b(and|while|plus)\b|&|\//i.test(rest))add('warn','Two functions','This may hold two functions. Split them into sibling nodes.');
 if(RX.comp.test(all))add('warn','Points',`Points and winning describe the result, not a function. Identify what the design must do to earn them.`);
 if(RX.vague.test(rest))add('note','Vague word','Use plain, specific words. Vague words cannot be verified.');
 if(/\d/.test(all)){if(d<2)add('warn','Number','Numbers belong in engineering requirements or lower-level tasks. Keep the primary function and sub-functions qualitative.');else if(!n.tags.some(t=>t.startsWith('er')))add('note','Number','Trace this number to an engineering requirement so the target lives in one place.')}
 if(all.split(/\s+/).length>8)add('note','Long','Shorten to a verb, a noun, and only the context that matters.');
 if(d===0&&FT_PROBLEM.test(all))add('warn','Problem statement','This reads like the problem statement, which explains why a need exists. The primary function states what the solution does: "Transport people on roads", not "People need a way to travel".');
 if(n.parent){const p=fnById(n.parent);if(p&&fnText(p).toLowerCase()===fnText(n).toLowerCase())add('warn','Repeats parent','This repeats its parent. A child must be more specific than the function above it.');
  const dup=fnKids(n.parent).filter(k=>k!==n&&fnText(k).toLowerCase()===fnText(n).toLowerCase()&&fnText(n));if(dup.length)add('warn','Duplicate','The same function appears twice at this level. Merge them.')}
 const e=fnLib(n);
 if(n.dof){const free=n.dof.length;if(e&&e.dof&&e.dof.length&&!free)add('warn','Motion',`"${e.verb}" needs motion, but every degree of freedom is fixed. Free the motion this function needs.`);if(e&&e.dof&&!e.dof.length&&free)add('warn','Motion',`"${e.verb}" removes motion, but ${free} degree${free>1?'s':''} of freedom ${free>1?'are':'is'} free. Fix the tiles or change the verb.`)}
 const kids=fnKids(n.id);if(kids.length===1)add('note','Single child','Only one function under this one. A complete breakdown usually has two or more, because the children together must do everything the parent does. If this child repeats the parent in more detail, merge it into the parent. If siblings are missing, add them.');
 if(kids.length>7)add('note','Many children','More than seven functions at one level. Group related ones under a new sub-function.');
 if(d>4)add('note','Deep','Five or more levels deep. Stop once a task is specific enough to guide design or testing.');
 if(n.q.length&&(!n.tags.some(t=>t.startsWith('cr'))||n.tags.filter(t=>t.startsWith('er')).length<2))add('warn','Quality not traced',`Qualities (${n.q.join(', ')}) need a home. What does the customer care about that requires "${n.q[0]}"? Tag that customer requirement and at least two independent engineering requirements that together predict it.`);
 return F}
function fnTreeChecks(){const out=[],R=fnRoot(),N=fnAll(),add=(sev,grp,msg,id)=>out.push({sev,grp,msg,id});
 if(!R){add('warn','Structure','No primary function yet. Start with one statement of what the product does.');return out}
 const MK=['Objective, not a function','Part, not a function','Team activity','Has a subject','Constraint, not a function','Target, not a function','Negative','Property, not a function','Quality word','Design decision'];
 N.forEach(n=>fnFlags(n).forEach(f=>add(f.sev,MK.includes(f.s)?'Common mistakes':f.s==='Motion'?'Motion':['Single child','Many children','Deep','Repeats parent','Duplicate'].includes(f.s)?'Structure':f.s==='Quality not traced'?'Traceability':'Wording',`${fnText(n)||'(empty)'}: ${f.msg}`,n.id)));
 const subs=fnKids(R.id);if(subs.length<2)add('note','Structure','Break the primary function into three to six sub-functions that are necessary, independent, and together cover everything it must do.');
 if(subs.length>=3)subs.filter(s=>!fnKids(s.id).length).forEach(s=>add('note','Structure',`${fnText(s)||'(empty)'}: Decompose into tasks specific enough to guide design or testing.`,s.id));
 const tagged=new Set();N.forEach(n=>n.tags.forEach(t=>tagged.add(t)));const top=new Set(topCRs(S,3).map(c=>c.id));
 S.crs.filter(c=>c.text.trim()&&!tagged.has(c.id)).forEach(c=>add(top.has(c.id)?'warn':'note','Traceability',`"${c.text}" is not traced to any function. Identify the function that delivers it.`));
 S.ers.filter(e=>e.name.trim()&&!tagged.has(e.id)).forEach(e=>add('note','Traceability',`"${e.name}" is not traced to any function. Tag the function it measures.`));
 if(S.crs.length)subs.forEach(s=>{const t=fnTagsDeep(s);if(!t.size)add('note','Traceability',`${fnText(s)||'(empty)'}: Why does the design need this function? Trace it to a requirement, or confirm it enables another function.`,s.id)});
 N.filter(n=>n.tags.filter(t=>t.startsWith('cr')).length>=4).forEach(n=>add('note','Traceability',`${fnText(n)}: Serves four or more customer requirements. Functions that carry this much are often the riskiest. Consider decomposing it.`,n.id));
 N.filter(fnCycle).forEach(n=>add('warn','Risk',`${fnText(n)}: Circular dependency. Two functions cannot each need the other first. Remove one of the links.`,n.id));
 N.filter(n=>n.cots&&n.risk==='high').forEach(n=>add('note','Risk',`${fnText(n)}: Marked both COTS and High risk. A purchased part is usually low risk. If the risk is integration, keep High and clear COTS.`,n.id));
 if(N.length>=6&&!N.some(n=>n.risk==='high'))add('note','Risk','Identify the killer experiment. Mark the riskiest function, the one to prototype first.');
 return out}
function fnDependents(n,deep){const out=[],seen=new Set([n.id]);let q=[n.id];while(q.length){const nx=[];fnAll().forEach(x=>{if(!seen.has(x.id)&&x.deps.some(d=>q.includes(d))){seen.add(x.id);out.push(x);nx.push(x.id)}});q=deep?nx:[]}return out}
function fnCycle(n){const seen=new Set();const go=id=>{if(id===n.id&&seen.size)return true;if(seen.has(id))return false;seen.add(id);const x=fnById(id);return x?x.deps.some(go):false};return n.deps.some(d=>go(d))}
function fnPlan(){const R=fnRoot();const N=fnAll().filter(n=>n!==R&&fnText(n));const RK={};[...S.crs].filter(c=>c.text.trim()).sort((a,b)=>(b.weight||0)-(a.weight||0)).forEach((c,i)=>RK[c.id]=i+1);
 const info=n=>{const dep=fnDependents(n,true);const crs=[...fnTagsDeep(n)].filter(t=>t.startsWith('cr'));const rk=crs.map(c=>RK[c]).filter(Boolean);const w=rk.length?Math.min(...rk):99;const ers=[...fnTagsDeep(n)].filter(t=>t.startsWith('er')).map(t=>S.ers.find(e=>e.id===t)).filter(Boolean);
  const why=[];if(n.risk==='high')why.push('High risk');if(dep.length)why.push(`${dep.length} function${dep.length>1?'s depend':' depends'} on it`);if(w<99)why.push(w===1?'serves the top-weighted customer requirement':`serves the customer requirement ranked ${w} by weight`);return {n,dep,w,ers,why,leaf:!fnKids(n.id).length}};
 const A=N.map(info);const by=(a,b)=>(b.dep.length-a.dep.length)||(a.w-b.w);
 const first=A.filter(x=>x.n.risk==='high'&&!x.n.cots).sort(by);
 const early=A.filter(x=>x.n.risk!=='high'&&!x.n.cots&&x.dep.length>=2).sort(by);
 const cots=A.filter(x=>x.n.cots).sort(by);
 const later=A.filter(x=>x.leaf&&!first.includes(x)&&!early.includes(x)&&!cots.includes(x)).sort(by);
 return {first,early,cots,later,unset:A.filter(x=>x.leaf&&!x.n.risk&&!x.n.cots).length,hiCots:A.filter(x=>x.n.cots&&x.n.risk==='high')}}
const FT_PLAN=[['first','1. Prototype first','High-risk functions. Build the cheapest test that proves each one works, before investing in anything else. These are the killer experiments.'],['early','2. Prototype early','Functions that two or more others depend on. A failure here forces rework downstream, so prove them while the design is still cheap to change.'],['cots','3. Buy and verify','Off-the-shelf (COTS) functions. Low risk: check the datasheet against the engineering requirement targets, then verify on arrival. No prototype needed.'],['later','4. Build later','Remaining tasks: low risk, with at most one dependent. Schedule them after the riskier work is proven.']];
function fnPlanItem(x){const n=x.n,val=x.ers.map(e=>e.validation&&e.validation.trim()?`${e.name}: ${e.validation.trim()}`:'').filter(Boolean);return {t:fnCap(fnText(n)),why:x.why,dep:x.dep.map(d=>fnCap(fnText(d))),ers:x.ers.map(e=>`${e.name}${tgt(e)?` (${tgt(e)})`:''}`),val,note:n.note.trim(),id:n.id}}
function fnPlanText(){const P=fnPlan();const L=[`Prototyping plan: ${S.meta.title||'project'}`,''];FT_PLAN.forEach(([k,h,d])=>{L.push(h);L.push(d);if(!P[k].length)L.push('  None.');P[k].map(fnPlanItem).forEach(i=>{L.push(`  - ${i.t}${i.why.length?` (${i.why.join(', ')})`:''}`);if(i.ers.length)L.push(`    Measure: ${i.ers.join('; ')}`);if(i.val.length)L.push(`    Validate: ${i.val.join('; ')}`);if(i.note)L.push(`    Note: ${i.note}`);if(i.dep.length&&k!=='later')L.push(`    Needed by: ${i.dep.join('; ')}`)});L.push('')});return L.join('\n').trim()}
function fnPlanPane(){const P=fnPlan();const blk=([k,h,d])=>`<h3 class="ish">${h}</h3><p class="small">${d}</p>${P[k].length?`<ol class="ft-plan">${P[k].map(fnPlanItem).map(i=>`<li><button class="linkb ft-pt" data-act="ftSel" data-id="${i.id}">${esc(i.t)}</button>${i.why.length?`<span class="small"> ${esc(i.why.join(' · '))}</span>`:''}${i.ers.length?`<div class="small">Measure: ${esc(i.ers.join('; '))}</div>`:''}${i.val.length?`<div class="small">Validate: ${esc(i.val.join('; '))}</div>`:''}${i.note?`<div class="small">Note: ${esc(i.note)}</div>`:''}${i.dep.length&&k!=='later'?`<div class="small">Needed by: ${esc(i.dep.join('; '))}</div>`:''}</li>`).join('')}</ol>`:'<p class="small mut">None.</p>'}`;
 return `<div class="ft-pane"><div class="ihd"><h2 class="ih" tabindex="-1">Prototyping plan</h2></div><p class="small">Generated from each function's risk, its Off the shelf (COTS) flag, and its dependencies. Measures and validation come from the tagged engineering requirements. Set these in the Function panel. The team owns the order: adjust the flags, not the plan.</p>${P.unset?`<p class="small">${tagH('note')} ${P.unset} task${P.unset>1?'s have':' has'} no risk set and ${P.unset>1?'are':'is'} not COTS. Assess them so the plan is complete.</p>`:''}${P.hiCots.length?`<p class="small">${tagH('warn')} Marked both COTS and High risk: ${esc(P.hiCots.map(x=>fnCap(fnText(x.n))).join('; '))}. A purchased part is usually low risk. If the risk is integration, keep High and clear COTS.</p>`:''}${FT_PLAN.map(blk).join('')}<div class="irow"><button class="ghost sm" data-act="ftPlanCopy">Copy plan as text</button><button class="ghost sm" data-act="ftPlanPrint">Print-ready plan</button></div></div>`}
/* ---------- view helpers ---------- */
const fnTagChips=(n,deep)=>{const t=deep?fnTagsDeep(n):new Set(n.tags);const crs=S.crs.filter(c=>t.has(c.id)),ers=S.ers.filter(e=>t.has(e.id));if(!crs.length&&!ers.length)return '';
 return `<span class="ftn-tags" aria-hidden="true">${crs.map(c=>`<i class="ftd${n.tags.includes(c.id)?'':' inh'}" style="background:${crColor(c)}"></i>`).join('')}${ers.length?`<span class="fte">${ers.length} ER</span>`:''}</span>`};
function fnDofN(n){if(!n.dof)return null;const e=fnLib(n),m=e&&e.mech.length?FTM.M[e.mech[0]]:null;const k=n.dof.length;return m&&m.coupled&&k>=2&&e.dof&&e.dof.every(x=>n.dof.includes(x))?k-e.dof.length+1:k}
function fnSev(n){const f=fnFlags(n);return f.some(x=>x.sev==='crit')?'crit':f.some(x=>x.sev==='warn')?'warn':''}
function fnEdCard(n){const d=fnDepth(n),sev=fnSev(n);const f=(k,lab,ph)=>`<label class="ul ul-${k}"><input data-f="${k}" data-id="${n.id}" value="${esc(n[k])}" placeholder="${ph}" autocomplete="off" spellcheck="true"><span>${lab}</span></label>`;
 return `<div class="ftn ftn-ed lv${Math.min(d,3)} sel${sev?' f-'+sev:''}" data-id="${n.id}" role="group" aria-label="Edit ${esc(fnLevel(d).toLowerCase())}">${sev?`<span class="ftn-flag" aria-hidden="true">⚠</span>`:''}${f('verb','Verb','Rotate')}${f('noun','Noun','load')}${f('ctx','Context, optional','about the hinge')}<span class="ftn-m">${fnTagChips(n,true)}${n.q.length?`<span class="ftq">${esc(n.q.join(', '))}</span>`:''}${n.dof?`<span class="ftn-dof">${fnDofN(n)} DOF</span>`:''}${n.risk==='high'?'<span class="ftk">Prototype first</span>':''}${n.cots?'<span class="ftn-dof">COTS</span>':''}</span><button class="ftn-done" data-act="ftDesel" aria-label="Done editing">Done</button></div>`}
function fnCard(n){if(V.ft.sel===n.id)return fnEdCard(n);const d=fnDepth(n),sev=fnSev(n),sel=V.ft.sel===n.id,v=String(n.verb||'').trim(),rest=[n.noun,n.ctx].map(x=>String(x||'').trim()).filter(Boolean).join(' ');
 const dofs=n.dof?`<span class="ftn-dof" title="Degrees of freedom left free">${fnDofN(n)} DOF</span>`:'';
 const lab=`${fnLevel(d)}: ${fnText(n)||'empty'}${sev?sev==='crit'?', has a fix':', has a check':''}`;
 return `<button class="ftn lv${Math.min(d,3)}${sel?' sel':''}${sev?' f-'+sev:''}" data-act="ftSel" data-id="${n.id}" aria-pressed="${sel}" aria-label="${esc(lab)}">${sev?`<span class="ftn-flag" aria-hidden="true">⚠</span>`:''}<span class="ftn-t">${v?`<b>${esc(fnCap(v))}</b> `:''}${rest?esc(rest):(v?'':'<span class="ph">New function</span>')}</span>${(n.q.length||dofs||n.risk==='high'||n.cots||n.tags.length||fnTagsDeep(n).size)?`<span class="ftn-m">${fnTagChips(n,true)}${n.q.length?`<span class="ftq">${esc(n.q.join(', '))}</span>`:''}${dofs}${n.risk==='high'?'<span class="ftk">Prototype first</span>':''}${n.cots?'<span class="ftn-dof">COTS</span>':''}</span>`:''}</button>`}
function fnListH(id){const K=fnKids(id);if(!K.length)return '';return `<ul class="ftl">${K.map(k=>`<li>${fnCard(k)}${fnListH(k.id)}</li>`).join('')}</ul>`}
function fnTreeH(){const R=fnRoot();
 if(!R)return `<div class="ft-empty"><p>Start with the primary function: one statement of what the product does, in the form <b>[Verb] [noun]</b>.</p><button class="pri" data-act="ftAddRoot">Add the primary function</button></div>`;
 const subs=fnKids(R.id);
 return `<div class="ftt"><div class="ftt-root">${fnCard(R)}</div>${subs.length?`<ul class="ftt-cols">${subs.map(s=>`<li class="ftt-col">${fnCard(s)}${fnListH(s.id)}<button class="ftt-add" data-act="ftAddChild" data-id="${s.id}" aria-label="Add a task under ${esc(fnText(s)||'this sub-function')}">+ Task</button></li>`).join('')}</ul>`:''}<div class="ftt-addsub"><button class="ghost sm" data-act="ftAddChild" data-id="${R.id}">+ Sub-function</button></div></div>`}
/* ---------- coverage ---------- */
function fnCovH(){const R=fnRoot();if(!R||!S.crs.length)return '';const subs=fnKids(R.id);if(!subs.length)return '';
 const crs=[...S.crs].filter(c=>c.text.trim()).sort((a,b)=>(b.weight||0)-(a.weight||0));
 const deep=subs.map(s=>{const m={};[s,...fnDesc(s)].forEach(n=>n.tags.forEach(t=>m[t]=(m[t]||0)+1));return m});
 const rowC=c=>{const tot=deep.reduce((a,m)=>a+(m[c.id]||0),0)+(R.tags.includes(c.id)?1:0);return `<tr><th scope="row"><i class="ftd" style="background:${crColor(c)}"></i>${esc(c.text)} <span class="mut">${c.weight??'none'}</span></th>${deep.map(m=>`<td>${m[c.id]?`<span class="cv" aria-label="${m[c.id]} function${m[c.id]>1?'s':''}">${m[c.id]}</span>`:''}</td>`).join('')}<td class="${tot?'':'gap'}">${tot?tot:'Gap'}</td></tr>`};
 const ers=S.ers.filter(e=>e.name.trim());
 const rowE=e=>{const tot=deep.reduce((a,m)=>a+(m[e.id]||0),0)+(R.tags.includes(e.id)?1:0);return `<tr><th scope="row">${esc(e.name)}</th>${deep.map(m=>`<td>${m[e.id]?`<span class="cv e">${m[e.id]}</span>`:''}</td>`).join('')}<td class="${tot?'':'gap'}">${tot?tot:'Gap'}</td></tr>`};
 const gaps=crs.filter(c=>!deep.some(m=>m[c.id])&&!R.tags.includes(c.id)).length;
 return `<details class="ft-cov" ${V.ft.cov?'open':''} data-ftcov><summary><h2>Coverage</h2><span class="mut">${gaps?`${gaps} customer requirement${gaps>1?'s':''} not traced`:'Every customer requirement is traced'}</span></summary>
<p class="small">Counts show how many functions in each branch carry the tag, including tags on tasks. A row with no counts is a gap. A column with no counts is a branch no requirement asks for. One branch carrying most of a row is a single point of failure for that need.</p>
<div class="ft-covw" tabindex="0" role="region" aria-label="Coverage table"><table class="ft-covt"><thead><tr><th scope="col">Customer requirement <span class="mut">weight</span></th>${subs.map(s=>`<th scope="col">${esc(fnText(s)||'(empty)')}</th>`).join('')}<th scope="col">Total</th></tr></thead><tbody>${crs.map(rowC).join('')}${ers.length?`<tr class="sep"><th scope="row" colspan="${subs.length+2}">Engineering requirements</th></tr>${ers.map(rowE).join('')}`:''}</tbody></table></div></details>`}
/* ---------- illustrations ---------- */
const FLOWN={E:'Energy',M:'Material',S:'Signal'};
function fnFlowSVG(e,big){const [a,b]=(e.flow||'E>E').split('>');const W=big?420:220,H=big?150:90,bx=W*.34,bw=W*.32,by=H*.26,bh=H*.48,cy=H/2;const st=t=>t==='M'?'stroke-width="4"':t==='S'?'stroke-width="1.8" stroke-dasharray="6 4"':'stroke-width="1.8"';const fs=big?14:11;
 const dots=(x0,x1,t,cls)=>[0,1,2].map(i=>`<circle class="fl-dot ${cls}" r="${t==='M'?4:3}" cx="${x0}" cy="${cy}" style="--dx:${x1-x0}px;animation-delay:${i*-0.6}s"/>`).join('');
 return `<svg class="ft-flow" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(e.label)}: ${FLOWN[a]} in, ${FLOWN[b]} out"><g fill="none" stroke="currentColor"><line x1="8" y1="${cy}" x2="${bx-8}" y2="${cy}" ${st(a)}/><path d="M${bx-14} ${cy-6} L${bx-4} ${cy} L${bx-14} ${cy+6}" stroke-width="2"/><line x1="${bx+bw+4}" y1="${cy}" x2="${W-12}" y2="${cy}" ${st(b)}/><path d="M${W-18} ${cy-6} L${W-8} ${cy} L${W-18} ${cy+6}" stroke-width="2"/><rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="3" stroke-width="1.5"/></g><g class="fl-dots">${dots(8,bx-12,a,'a')}${dots(bx+bw+6,W-16,b,'b')}</g><text x="${bx+bw/2}" y="${cy+fs*.35}" text-anchor="middle" font-size="${fs}" font-weight="500" fill="currentColor">${esc(e.verb)}</text><text x="8" y="${cy-10}" font-size="${fs-2}" fill="currentColor">${FLOWN[a]}</text><text x="${W-12}" y="${cy-10}" font-size="${fs-2}" text-anchor="end" fill="currentColor">${FLOWN[b]}</text></svg>`}
const fnFlowKey=`<p class="small ft-fkey"><span><svg width="34" height="8" aria-hidden="true"><line x1="0" y1="4" x2="34" y2="4" stroke="currentColor" stroke-width="4"/></svg> Material</span><span><svg width="34" height="8" aria-hidden="true"><line x1="0" y1="4" x2="34" y2="4" stroke="currentColor" stroke-width="1.8"/></svg> Energy</span><span><svg width="34" height="8" aria-hidden="true"><line x1="0" y1="4" x2="34" y2="4" stroke="currentColor" stroke-width="1.8" stroke-dasharray="6 4"/></svg> Signal</span></p>`;
function fnTiles(dof,editable,id){const free=new Set(dof||[]);return `<div class="dof6" role="group" aria-label="Degrees of freedom">${DOFK.map(k=>{const f=free.has(k);return editable?`<button class="dt${f?' free':''}" data-act="ftDof" data-id="${id}" data-k="${k}" aria-pressed="${f}"><span class="dt-k">${DOFL[k]}</span><span class="dt-s">${f?'Free':'Fixed'}</span></button>`:`<span class="dt${f?' free':''}"><span class="dt-k">${DOFL[k]}</span><span class="dt-s">${f?'Free':'Fixed'}</span></span>`}).join('')}</div>`}
function fnMotionSum(dof,mechId){const n=(dof||[]).length,m=FTM.M[mechId];const cp=m&&m.coupled&&n>=2;
 return `<p class="ft-dofsum"><b>${cp?`${n} motions linked as 1 DOF`:`${n} of 6 free`}</b>${n===0?' The parts are held together. Nothing moves between them.':cp?` ${esc(m.note||'')}`:n===1?' One motion. The function moves along or about exactly one axis.':` ${n} independent motions.`}</p>`}
function fnViewerH(key,mechs,cur,live){if(!mechs.length)return '';const m=mechs[cur]||mechs[0];
 return `<div class="ft-ill"><div class="ft-view" id="ftView" data-key="${esc(key)}" data-mech="${m}" role="img" aria-label="${esc(FTM.M[m]?FTM.M[m].name:m)}, animated. Orange arrows mark each degree of freedom."><span class="mut small">Loading illustration…</span></div>
<div class="ft-vbar">${mechs.length>1?`<label class="small">One way to embody this motion <select data-ftmech="${esc(key)}">${mechs.map((x,i)=>`<option value="${i}" ${i===cur?'selected':''}>${esc(FTM.M[x]?FTM.M[x].name:x)}</option>`).join('')}</select></label>`:`<span class="small">One way to embody this motion: <b>${esc(FTM.M[m]?FTM.M[m].name:m)}</b></span>`}<span class="ft-vbtn"><button class="ghost sm" data-act="ftPlay" aria-pressed="false" id="ftPlay">Play</button><button class="ghost sm" data-act="ftTurn" data-d="-0.4" aria-label="Turn view left">◀</button><button class="ghost sm" data-act="ftTurn" data-d="0.4" aria-label="Turn view right">▶</button></span></div>
<p class="small mut">The tree records the motion, not the mechanism. Mechanisms are design decisions, and they belong in the Morph Chart.</p></div>`}
/* ---------- panes ---------- */
function fnNodePane(){const n=fnById(V.ft.sel);if(!n)return `<div class="ft-pane"><h2 class="ih" tabindex="-1">Function</h2><p class="mut">Select a function in the tree to edit it, or open the <button class="linkb" data-act="ftPane" data-v="lib">verb library</button>.</p></div>`;
 const d=fnDepth(n),e=fnLib(n);
 const sug=fnVerbSug(n.verb);
 return `<div class="ft-pane"><div class="ihd"><h2 class="ih" tabindex="-1">${fnLevel(d)}</h2><button class="ghost sm" data-act="ftDesel">Close</button></div>
<p class="ft-prev" id="ftPrev">${esc(fnCap(fnText(n)))||'<span class="ph">[Verb] [noun]</span>'}</p><p class="small mut">Edit the verb, noun, and context in the tree.</p>
<div id="ftSug" class="ft-sug">${sug}</div>
<div id="ftMore">${fnMoreH(n)}</div></div>`}
function fnVerbSug(v){const q=String(v||'').trim().toLowerCase();const L=q?FT_LIB.filter(x=>x.verb.toLowerCase().startsWith(q)||x.label.toLowerCase().startsWith(q)):[];const shown=L.slice(0,8);
 return shown.length&&!(shown.length===1&&shown[0].verb.toLowerCase()===q&&false)?`<div class="small mut">From the library</div><div class="chips">${shown.map(x=>`<button class="chip" data-act="ftUse" data-lib="${x.id}" title="${esc(x.def)}">${esc(x.label)}</button>`).join('')}</div>`:`<button class="linkb small" data-act="ftPane" data-v="lib">Browse the verb library</button>`}
function fnMoreH(n){const e=fnLib(n),fl=fnFlags(n);
 const flags=`<div id="ftFlags">${fl.length?`<ul class="spf">${fl.map(f=>`<li>${tagH(f.sev)} ${esc(f.msg)}${f.fix?` <button class="linkb" data-act="ftQual" data-id="${n.id}" data-w="${esc(f.fix.w)}">Move "${esc(f.fix.w)}" to Qualities</button>`:''}</li>`).join('')}</ul>`:'<p class="ok small">No issues flagged.</p>'}</div>`;
 const def=e?`<p class="small"><b>${esc(e.label)}.</b> ${esc(e.def)} <span class="mut">Examples: ${esc(e.ex)}</span></p>`:'';
 const mechs=e?e.mech:[];const motion=n.dof!=null;
 let mot='';
 if(motion){const cur=V.ft.mech[n.id]||0;mot=`<h3 class="ish">Motion</h3><p class="small">Set what this function leaves free. A function that moves a part frees only the motion it needs. A function that holds a part frees nothing.</p>${fnTiles(n.dof,true,n.id)}${fnMotionSum(n.dof,mechs[cur])}${mechs.length?fnViewerH('n:'+n.id,mechs,cur):'<p class="small mut">No illustration for this verb yet.</p>'}<button class="linkb small" data-act="ftNoMotion" data-id="${n.id}">This function does not move anything</button>`}
 else{mot=`${e&&e.flow?`<h3 class="ish">Flow</h3>${fnFlowSVG(e,true)}${fnFlowKey}`:''}<button class="linkb small" data-act="ftMotion" data-id="${n.id}">This function moves a part: define its motion</button>`}
 const inh=new Set([...fnTagsDeep(n)].filter(t=>!n.tags.includes(t)));
 const chip=(id,txt,col,w)=>{const on=n.tags.includes(id);return `<button class="tchip${on?' on':''}${inh.has(id)?' inh':''}" data-act="ftTag" data-id="${n.id}" data-t="${id}" aria-pressed="${on}">${col?`<i class="ftd" style="background:${col}"></i>`:''}${esc(txt)}${w!=null?` <span class="mut">${w}</span>`:''}${inh.has(id)&&!on?' <span class="mut">(from a task)</span>':''}</button>`};
 const trace=`<h3 class="ish">Traces to</h3><p class="small">Tag the requirements this function delivers. Tags on tasks also count for the function above them.</p>${S.crs.length?`<div class="small mut">Customer requirements</div><div class="chips">${[...S.crs].filter(c=>c.text.trim()).sort((a,b)=>(b.weight||0)-(a.weight||0)).map(c=>chip(c.id,c.text,crColor(c),c.weight)).join('')}</div>`:'<p class="small mut">No customer requirements yet. Add them in the HoQ.</p>'}${S.ers.length?`<div class="small mut">Engineering requirements</div><div class="chips">${S.ers.filter(x=>x.name.trim()).map(x=>chip(x.id,x.name,'',null)).join('')}S.ers.filter(x=>x.name.trim()).map(x=>chip(x.id,x.name,'',null)).join('')}</div>`:''}${fnSugH(n)}`; const qual=n.q.length?`<h3 class="ish">Qualities</h3><p class="small">How well this function must work. Qualities are not functions. Each one needs a customer requirement that explains why it matters and a constellation of independent engineering requirements that together predict it.</p><div class="chips">${n.q.map(w=>`<span class="chip static">${esc(w)} <button class="linkb" data-act="ftQdel" data-id="${n.id}" data-w="${esc(w)}" aria-label="Remove ${esc(w)}">×</button></span>`).join('')}</div>`:'';
 const others=fnAll().filter(x=>x!==n&&!fnDesc(n).includes(x)&&!n.deps.includes(x.id)&&fnText(x));const need=fnDependents(n,false);
 const deps=`<h3 class="ish">Depends on</h3><p class="small">Functions that must work before this one can be built or tested. The prototyping plan moves functions that many others depend on earlier.</p>${n.deps.length?`<div class="chips">${n.deps.map(id=>fnById(id)).filter(Boolean).map(x=>`<span class="chip static">${esc(fnCap(fnText(x)))} <button class="linkb" data-act="ftDepDel" data-id="${n.id}" data-d="${x.id}" aria-label="Remove dependency on ${esc(fnText(x))}">×</button></span>`).join('')}</div>`:''}<label class="ftf wide"><span class="sr">Add a dependency</span><select data-ftdep="${n.id}"><option value="">Add a function this one depends on…</option>${others.map(x=>`<option value="${x.id}">${esc('  '.repeat(fnDepth(x))+fnCap(fnText(x)))}</option>`).join('')}</select></label>${need.length?`<p class="small">Needed by: ${need.map(x=>esc(fnCap(fnText(x)))).join('; ')}</p>`:''}`;
 const risk=`<h3 class="ish">Risk</h3><span class="seg" role="group" aria-label="Risk">${[['','Not set'],['low','Low'],['high','High: prototype first']].map(([v,l])=>`<button data-act="ftRisk" data-id="${n.id}" data-v="${v}" aria-pressed="${n.risk===v}">${l}</button>`).join('')}</span><label class="ft-cots"><input type="checkbox" data-ftcots="${n.id}" ${n.cots?'checked':''}> Off the shelf (COTS): a purchased part or proven module already does this</label>`+deps;
 const isRoot=!n.parent;
 const struct=`<h3 class="ish">Structure</h3><div class="irow ft-struct"><button class="ghost sm" data-act="ftAddChild" data-id="${n.id}">+ ${fnDepth(n)===0?'Sub-function':'Task'} under this</button>${isRoot?'':`<button class="ghost sm" data-act="ftAddSib" data-id="${n.id}">+ Sibling</button><button class="ghost sm" data-act="ftMove" data-id="${n.id}" data-d="-1" aria-label="Move up">Move up</button><button class="ghost sm" data-act="ftMove" data-id="${n.id}" data-d="1" aria-label="Move down">Move down</button>${fnDepth(n)>1?`<button class="ghost sm" data-act="ftOut" data-id="${n.id}">Move out a level</button>`:''}${fnPrevSib(n)?`<button class="ghost sm" data-act="ftIn" data-id="${n.id}">Move under the one above</button>`:''}`}<button class="ghost sm del" data-act="ftDel" data-id="${n.id}">${V.ft.pendingDel===n.id?`Confirm: delete${fnDesc(n).length?` with ${fnDesc(n).length} below`:''}`:'Delete'}</button></div>`;
 return flags+def+mot+qual+trace+risk+`<h3 class="ish">Note</h3><label class="ftf wide"><span class="sr">Note</span><textarea data-f="note" data-id="${n.id}" rows="2" placeholder="Assumptions, open questions, test ideas">${esc(n.note)}</textarea></label>`+struct}
function fnPrevSib(n){const sib=fnKids(n.parent);const i=sib.indexOf(n);return i>0?sib[i-1]:null}
/* ---------- functions working together (Library > Working together) ---------- */
const FTSYS=(()=>{
let hover=null,fail=null,failT=0,guess=false,found=new Set(),t=0,last=0,held=null,cur='rotate',paused=matchMedia('(prefers-reduced-motion:reduce)').matches,raf=0,host=null;
const D=Math.PI/180,K=2.5,OX=520,OY=305,CS=Math.cos(30*D);
const P=(x,y,z)=>[(x-z)*CS*K+OX,(-y+(x+z)*.5)*K+OY];
const P3=p=>P(p[0],p[1],p[2]);
const LT=[.35,.85,.55],LN=Math.hypot(...LT);
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const shade=(h,n)=>{const d=(n[0]*LT[0]+n[1]*LT[1]+n[2]*LT[2])/LN;const f=.6+.5*Math.max(0,d);return 'rgb('+hex(h).map(c=>Math.min(255,Math.round(c*f))).join(',')+')'};
const pts=a=>a.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const nrm=a=>{const m=Math.hypot(...a)||1;return a.map(v=>v/m)};
// general convex prism: face A (3D points) swept by vector v
function ext(A,v,col,smooth){
 const n=A.length,B=A.map(p=>add(p,v)),c=A.reduce((s,p)=>add(s,p.map(q=>q/n)),[0,0,0]);
 let s='';
 for(let i=0;i<n;i++){
  const a=A[i],b=A[(i+1)%n];let nn=cross(sub(b,a),v);
  if(dot(nn,sub(add(a,b).map(q=>q/2),c))<0)nn=nn.map(q=>-q);
  if(nn[0]+nn[1]+nn[2]<=1e-6)continue;
  const f=shade(col,nrm(nn));
  s+=`<polygon points="${pts([P3(a),P3(b),P3(B[(i+1)%n]),P3(B[i])])}" fill="${f}"${smooth?` stroke="${f}"`:''}/>`;
 }
 const vn=nrm(v),sg=vn[0]+vn[1]+vn[2];
 const cap=sg>0?B:A,cn=sg>0?vn:vn.map(q=>-q);
 return s+`<polygon points="${pts(cap.map(P3))}" fill="${shade(col,cn)}" stroke="#1B2633"/>`;
}
// z-extruded prism from an XY outline
const prism=(xy,z0,z1,col,sm)=>ext(xy.map(p=>[p[0],p[1],z0]),[0,0,z1-z0],col,sm);
const box=(x0,x1,y0,y1,z0,z1,col)=>ext([[x0,y0,z0],[x0,y1,z0],[x0,y1,z1],[x0,y0,z1]],[x1-x0,0,0],col);
const rect=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const circ=(cx,cy,r,n=30)=>Array.from({length:n},(_,i)=>[cx+r*Math.cos(i/n*2*Math.PI),cy+r*Math.sin(i/n*2*Math.PI)]);
function stadium(px,py,len,w,th){
 const o=[];
 for(let i=0;i<=12;i++){const a=-90+i*15;o.push([len+w*Math.cos(a*D),w*Math.sin(a*D)])}
 for(let i=0;i<=12;i++){const a=90+i*15;o.push([w*Math.cos(a*D),w*Math.sin(a*D)])}
 const c=Math.cos(th),s=Math.sin(th);
 return o.map(([x,y])=>[px+x*c-y*s,py+x*s+y*c]);
}
function arrow(a,b,col,w=3.5,lab,lx=8,ly=-8){
 const an=Math.atan2(b[1]-a[1],b[0]-a[0]),h=12;
 const p1=[b[0]-h*Math.cos(an-.45),b[1]-h*Math.sin(an-.45)],p2=[b[0]-h*Math.cos(an+.45),b[1]-h*Math.sin(an+.45)];
 return `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${(b[0]-8*Math.cos(an)).toFixed(1)}" y2="${(b[1]-8*Math.sin(an)).toFixed(1)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${pts([b,p1,p2])}" fill="${col}"/>`+(lab?`<text x="${(b[0]+lx).toFixed(1)}" y="${(b[1]+ly).toFixed(1)}" font-size="15" font-weight="600" fill="${col}" font-family="Inter,sans-serif">${lab}</text>`:'');
}
const ease=u=>u<0?0:u>1?1:u*u*(3-2*u);

// highlight helpers: ids = feature ids this geometry belongs to
function att(ids){ids=[].concat(ids);const dim=hover&&!ids.includes(hover);return `data-part="${ids[0]}" opacity="${dim?.3:1}" stroke-linejoin="round" stroke-width="1"`}
function col(ids,base){ids=[].concat(ids);const sel=hover||fail;const l=EX[cur].leaves.find(x=>x.id===sel);return l&&ids.includes(sel)?l.col:base}

const EX={
rotate:{
 root:'Rotate: swing the lever on a fixed axis',
 br:['Revolute joint: allow rotation about one axis','Lever: transmit motion to the load'],
 leaves:[
 {id:'pin',br:0,part:'Pin',fn:'Locate lever radially',col:'#0f9d8a',
  on:'The pin fills the lever bore, so the only motion left is rotation about the pin axis.',
  off:'Bore too loose or pin missing. The lever has radial play, sits off center and does not repeat its path.'},
 {id:'clip',br:0,part:'Retaining clip',fn:'Constrain axial travel',col:'#7a4fd6',
  on:'The clip, or a shoulder on the pin, stops the lever from sliding along the axis.',
  off:'Nothing holds the lever along the axis. It slides off the end of the pin and falls.'},
 {id:'upright',br:0,part:'Upright',fn:'Carry radial load to ground',col:'#1f6fe0',
  on:'Every load on the lever passes through the pin into the upright and base. Red arrow shows the reaction.',
  off:'With no upright, the pin has no reaction force. The whole joint falls.'},
 {id:'bush',br:0,part:'Bushing',fn:'Minimize friction during rotation',col:'#d99a00',
  on:'A smooth sleeve, or a clearance hole with a slick material, lets the lever swing evenly.',
  off:'Plastic on plastic alternates between sticking and slipping. The lever moves in jerks, and the bore heats and wears.'},
 {id:'lever',br:1,part:'Lever',fn:'Amplify input force',col:'#e8590c',
  on:'Force F at the tip, 60 mm from the pin, delivers 3.3F at 18 mm. The pin is only the fulcrum.',
  off:'Arm shortened to 18 mm. Input and output sit at the same radius, so the gain drops to 1x.'}],
 draw(){
  let th=(-30+35*Math.sin(t*1.1))*D,lx=0,ly=0,lz=0,fall=0,len=60;
  const ft=t-failT;
  if(fail==='pin'){lx=2.5*Math.sin(t*9);ly=-3-2.5*Math.abs(Math.sin(t*6));th+=7*D*Math.sin(t*7.3)}
  if(fail==='clip'){const u=ft%4.5;lz=Math.min(u*14,27);if(u*14>27){const v=u-27/14;ly=-Math.min(v*v*90,60)}}
  if(fail==='upright'){const u=ft%3.5;fall=-Math.min(u*u*30,40)}
  if(fail==='bush'){if(held===null||Math.abs(th-held)>10*D)held=th;th=held}else held=null;
  if(fail==='lever')len=18;
  const px=-20,py=56+fall;
  let s=`<g ${att('base')}>${prism(rect(-55,-8,60,0),-40,40,'#4E77A3')}</g>`;
  s+=fail==='upright'
   ?`<polygon points="${pts([P(-50,0,-28),P(10,0,-28),P(10,70,-28),P(-50,70,-28)])}" fill="none" stroke="#b3261e" stroke-dasharray="6 5" stroke-width="2" data-part="upright"/>`
   :`<g ${att('upright')}>${prism(rect(-50,0,10,70),-40,-28,col('upright','#3B5E86'))}</g>`;
  const pc=col('pin','#A3ABB5'),pinFull=fail==='clip'&&lz>0;
  s+=`<g ${att('pin')}>${prism(circ(px,py,4),-28,pinFull?-6:-25,pc,1)}</g>`;
  s+=`<g ${att('lever')}>${prism(stadium(px+lx,py+ly,len,8,th),-25+lz,-15+lz,col('lever','#B4704F'),1)}</g>`;
  s+=`<g ${att('bush')}>${prism(circ(px+lx,py+ly,6.8),-25+lz,-14.4+lz,fail==='bush'?'#b3261e':col('bush','#b8a27a'),1)}</g>`;
  if(!pinFull)s+=`<g ${att('pin')}>${prism(circ(px,py,4),-15,-6,pc,1)}</g>`;
  if(fail!=='clip')s+=`<g ${att('clip')}>${prism(circ(px,py,7.5),-13,-11,col('clip','#7E8794'),1)}</g>`+(pinFull?'':`<g ${att('pin')}>${prism(circ(px,py,4),-11,-6,pc,1)}</g>`);
  if(fail==='bush'){const c=P(px,py,-14),r=1+.5*Math.abs(Math.sin(t*8));s+=`<ellipse cx="${c[0]}" cy="${c[1]}" rx="${24*r}" ry="${17*r}" fill="none" stroke="#b3261e" stroke-width="2.5" opacity=".7"/>`}
  if(!fail||fail==='bush'||fail==='lever'){
   const a=[];for(let k=0;k<=20;k++){const g=(20+k*4.5)*D;a.push(P(px+30*Math.cos(g),py+30*Math.sin(g),-6))}
   s+=`<polyline points="${pts(a)}" fill="none" stroke="#F08A00" stroke-width="4" stroke-linecap="round"/>`+arrow(a[18],a[20],'#F08A00',4);
  }
  const sel=hover||fail;
  if(sel==='lever'){
   const c=Math.cos(th),sn=Math.sin(th),d=[sn,-c],tip=[px+len*c,py+len*sn],out=[px+18*c,py+18*sn];
   s+=arrow(P(tip[0]-28*d[0],tip[1]-28*d[1],-15),P(tip[0],tip[1],-15),'#e8590c',4,'F',8,0);
   if(len>18)s+=arrow(P(out[0],out[1],-15),P(out[0]-40*d[0],out[1]-40*d[1],-15),'#0E2236',4,'3.3F',8,6);
  }
  if(sel==='upright'&&fail!=='upright')s+=arrow(P(px,py+30,-30),P(px,py+6,-30),'#b3261e',4,'radial load',10,-14);
  return s;
 }
},
slide:{
 root:'Slide: move the carriage along a fixed line',
 br:['Prismatic joint: allow translation along one axis','Spring: store and return energy'],
 leaves:[
 {id:'rail',br:0,part:'Rail',fn:'Guide carriage in a straight line',col:'#0f9d8a',
  on:'The rail fits the carriage slot, which removes side-to-side motion and yaw. Only travel along the rail remains.',
  off:'No rail. The carriage yaws and drifts sideways on the base under the push.'},
 {id:'dove',br:0,part:'Dovetail',fn:'Hold carriage down on the rail',col:'#7a4fd6',
  on:'The undercut profile wraps the carriage around the rail, so it cannot lift or roll.',
  off:'Plain rectangular rail. The push sits above the rail, so the carriage lifts and tips as it moves.'},
 {id:'stops',br:0,part:'End stop',fn:'Limit travel',col:'#1f6fe0',
  on:'The right stop catches the carriage at the end of the return stroke. Red arrow shows the reaction.',
  off:'Nothing ends the stroke. The spring drives the carriage past the end of the rail and it falls.'},
 {id:'pads',br:0,part:'Wear strips',fn:'Minimize friction while sliding',col:'#d99a00',
  on:'Slick strips between carriage and rail keep the stroke smooth and protect the printed surfaces.',
  off:'Printed plastic on printed plastic alternates between sticking and slipping. The carriage moves in jerks.'},
 {id:'spring',br:1,part:'Spring',fn:'Return carriage to start',col:'#e8590c',
  on:'The push compresses the spring. Its stored energy drives the carriage back to the stop.',
  off:'No return force. The carriage stays at the end of the push.'}],
 draw(){
  const u=(t-(fail?failT:0))%3.4,sel=hover||fail;
  let cx,push=false,y=0,z=0,yaw=0,roll=0,cxs;
  if(u<1.3){cx=42-52*ease(u/1.3);push=true}else if(u<1.6)cx=-10;else cx=-10+52*ease((u-1.6)/1);
  if(fail==='spring')cx=u<1.3?42-52*ease(u/1.3):-10;
  if(fail==='stops'&&u>=1.6){cx=-10+95*(u-1.6);if(cx>72){const d=cx-72;y=-Math.min(d*d*.06,70);roll=-Math.min(d*.9,50)*D}}
  if(fail==='pads'){if(held===null||Math.abs(cx-held)>9)held=cx;cx=held}else held=null;
  if(fail==='rail'){yaw=14*D*Math.sin(t*3.1);z=7*Math.sin(t*1.9);y=-10}
  if(fail==='dove'){const m=push?Math.sin(Math.PI*u/1.3):0;y=7*m;roll=12*D*m}
  // carriage transform about its center
  const cc=[cx,12+y,z];
  const T=p=>{let [a,b,c]=sub(p,[cx,12,0]);
   let b1=b*Math.cos(roll)-c*Math.sin(roll),c1=b*Math.sin(roll)+c*Math.cos(roll);b=b1;c=c1;
   let a1=a*Math.cos(yaw)+c*Math.sin(yaw);c1=-a*Math.sin(yaw)+c*Math.cos(yaw);a=a1;c=c1;
   return add([a,b,c],cc)};
  const TV=v=>sub(T(add(v,[cx,12,0])),T([cx,12,0]));
  let s=`<g ${att('base')}>${box(-70,70,-8,0,-30,30,'#4E77A3')}</g>`;
  // rail
  const rc=col(['rail','dove'],'#A3ABB5');
  if(fail!=='rail'){
   const prof=fail==='dove'?[[-56,0,-8],[-56,0,8],[-56,10,8],[-56,10,-8]]:[[-56,0,-6],[-56,0,6],[-56,10,9],[-56,10,-9]];
   s+=`<g ${att(['rail','dove'])}>${ext(prof,[112,0,0],rc)}</g>`;
  }
  // left stop
  s+=`<g ${att('seat')}>${box(-62,-56,0,26,-14,14,'#3B5E86')}</g>`;
  // spring
  if(fail!=='spring'){
   const x0=-56,x1=Math.min(T([cx-14,16,0])[0],cx-14,28),n=9,q=[];
   for(let k=0;k<=n*16;k++){const f=k/(n*16),ph=f*n*2*Math.PI;q.push(P(x0+(x1-x0)*f,18+4*Math.sin(ph),z*f+4*Math.cos(ph)))}
   s+=`<polyline ${att('spring')} points="${pts(q)}" fill="none" stroke="${col('spring','#6b7380')}" stroke-width="3" stroke-linejoin="round"/>`;
  }
  // carriage with dovetail slot hidden inside
  const A=[[cx-14,3,-16],[cx-14,24,-16],[cx-14,24,16],[cx-14,3,16]].map(T);
  s+=`<g ${att('carriage')}>${ext(A,TV([28,0,0]),'#B4704F')}</g>`;
  // wear strip on the visible side
  if(fail!=='pads'){const W=[[cx-12,3,16],[cx-12,7,16],[cx-12,7,17.5],[cx-12,3,17.5]].map(T);s+=`<g ${att('pads')}>${ext(W,TV([24,0,0]),col('pads','#b8a27a'))}</g>`}
  else{const c=P3(T([cx,3,16]));const r=1+.4*Math.abs(Math.sin(t*8));s+=`<ellipse cx="${c[0]}" cy="${c[1]}" rx="${42*r}" ry="${16*r}" fill="none" stroke="#b3261e" stroke-width="2.5" opacity=".7"/>`}
  // right stop
  if(fail!=='stops')s+=`<g ${att('stops')}>${box(56,62,0,26,-14,14,col('stops','#3B5E86'))}</g>`;
  // push arrow
  if(push){const f=T([cx+14,16,0]);s+=arrow(P(f[0]+30,f[1],f[2]),P3(f),'#F08A00',4,'push',-10,-16)}
  // travel arrow on base
  if(!fail||fail==='pads'){s+=arrow(P(-10,0,25),P(44,0,25),'#F08A00',4)+arrow(P(44,0,25),P(-14,0,25),'#F08A00',4)}
  if(sel==='spring'&&fail!=='spring'){const f=T([cx-14,18,0]);s+=arrow(P3(f),P(f[0]+28,f[1]+12,f[2]),'#e8590c',4,'spring force',8,-6)}
  if(sel==='stops'&&fail!=='stops'&&!push&&cx>40)s+=arrow(P(56,18,14),P(40,18,14),'#b3261e',4,'reaction',-60,-14);
  if(fail==='dove'&&push)s+=`<polygon points="${pts([P(-56,0,-8),P(-56,0,8),P(-56,10,8),P(-56,10,-8)])}" fill="none" stroke="#b3261e" stroke-width="2"/>`;
  return s;
 }
}
};

const VB={rotate:'290 0 470 470',slide:'290 105 470 400'};
const st=()=>V.ft.sys||(V.ft.sys={ex:'rotate',fail:null,guess:false,found:[]});
function load(){const s=st();cur=s.ex;fail=s.fail;guess=s.guess;found=new Set(s.found)}
function save(){const s=st();s.ex=cur;s.fail=fail;s.guess=guess;s.found=[...found]}
const q=sel=>host&&host.querySelector(sel);
function treeH(){const E=EX[cur];
 const leaf=l=>{const hid=guess&&!found.has(l.id);
  return `<button class="fs-leaf${hid?' hid':''}" data-id="${l.id}" aria-pressed="${fail===l.id}"${hid?' aria-disabled="true"':''}><i style="background:${l.col}"></i><span>${hid?'? Click a feature on the model':`<b>${l.part}:</b> ${l.fn}`}</span><span class="x">removed</span></button>`};
 return `<div class="fs-root">${E.root}</div>`+E.br.map((b,i)=>`<div class="fs-br"><div class="fs-bh">${b}</div>${E.leaves.filter(l=>l.br===i).map(leaf).join('')}</div>`).join('')}
function capH(){const L=EX[cur].leaves,id=hover||fail,l=L.find(x=>x.id===id);
 if(!l)return guess?`<b>Guess first.</b> Click each feature on the model and name its function before the leaf appears. <span class="mut">${found.size} of ${L.length} found.</span>`:`<b>Hover a leaf</b> to light up its feature. Click it to remove that feature. Every leaf is required. The motion fails if any one is removed.`;
 const off=fail===l.id;return `<b style="color:${l.col}">${l.part}: ${l.fn}.</b> ${off?l.off:l.on}${off?' <span class="fs-rm">Removed. Click again to restore.</span>':''}`}
function paint(){if(!host)return;const T=q('.fs-tree');if(T)T.innerHTML=treeH();const c=q('.fs-cap');if(c)c.innerHTML=capH();
 host.querySelectorAll('[data-fsex]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.fsex===cur));const g=q('[data-fsg]');if(g)g.setAttribute('aria-pressed',guess);save()}
function capOnly(){const c=q('.fs-cap');if(c)c.innerHTML=capH()}
function frame(now){const svg=document.getElementById('fsVp');if(!svg){raf=0;host=null;return}
 const dt=Math.min((now-(last||now))/1000,.05);last=now;if(!paused)t+=dt;svg.setAttribute('viewBox',VB[cur]);svg.innerHTML=EX[cur].draw();raf=requestAnimationFrame(frame)}
function setFail(id){fail=fail===id?null:id;failT=t;held=null;paint()}
function mount(){const h=document.getElementById('ftSys');if(!h)return;host=h;load();
 h.innerHTML=`<div class="fs-ctl" role="group" aria-label="Example"><button class="chip" data-fsex="rotate">Rotate</button><button class="chip" data-fsex="slide">Slide</button><span class="fs-sp"></span><button class="chip" data-fsg>Guess first</button><button class="chip" data-fsp aria-pressed="${paused}">${paused?'Play':'Pause'}</button></div>
<div class="fs-vp"><svg id="fsVp" viewBox="${VB[cur]}" role="img" aria-label="Animated mechanism with each feature in its function tree"></svg></div>
<div class="fs-tree"></div><p class="small fs-cap" aria-live="polite"></p>`;
 paint();
 h.addEventListener('click',e=>{const b=e.target.closest('button');
  if(b&&b.dataset.fsex){cur=b.dataset.fsex;fail=null;hover=null;found.clear();held=null;t=0;paint();return}
  if(b&&'fsg' in b.dataset){guess=!guess;found.clear();fail=null;hover=null;paint();return}
  if(b&&'fsp' in b.dataset){paused=!paused;b.setAttribute('aria-pressed',paused);b.textContent=paused?'Play':'Pause';return}
  if(b&&b.classList.contains('fs-leaf')){if(!b.classList.contains('hid'))setFail(b.dataset.id);return}
  const g=e.target.closest('[data-part]');if(!g)return;const id=g.dataset.part,L=EX[cur].leaves;if(!L.some(l=>l.id===id))return;
  if(guess&&!found.has(id)){found.add(id);hover=null;fail=null;paint();const l=L.find(x=>x.id===id);q('.fs-cap').innerHTML=`<b style="color:${l.col}">Found: ${l.part}.</b> ${l.fn}. ${l.on} <span class="mut">${found.size} of ${L.length} found.</span>`;return}
  setFail(id)});
 const T=q('.fs-tree');
 T.addEventListener('mouseover',e=>{const b=e.target.closest('.fs-leaf');const id=b&&!b.classList.contains('hid')?b.dataset.id:null;if(id!==hover){hover=id;capOnly()}});
 T.addEventListener('mouseleave',()=>{hover=null;capOnly()});
 T.addEventListener('focusin',e=>{const b=e.target.closest('.fs-leaf');if(b&&!b.classList.contains('hid')){hover=b.dataset.id;capOnly()}});
 T.addEventListener('focusout',()=>{hover=null;capOnly()});
 if(!raf){last=0;raf=requestAnimationFrame(frame)}}
return {mount};
})();
function fnSysPane(){return `<div class="ft-pane"><div class="ihd"><h2 class="ih" tabindex="-1">Functions work together</h2></div>${fnLibViewH()}<p class="small">No function is useful on its own. A pin that locates the lever does nothing without the clip that keeps it on, the upright that carries the load, and the bushing that lets it turn. Each example lists every function its motion needs. Remove any one leaf and the motion fails.</p><div id="ftSys"></div></div>`}
function fnLibViewH(){const v=V.ft.libView||'verbs';return `<div class="chips fs-view" role="group" aria-label="Library view"><button class="chip${v==='verbs'?' on':''}" data-act="ftLibView" data-v="verbs" aria-pressed="${v==='verbs'}">Verbs</button><button class="chip${v==='sys'?' on':''}" data-act="ftLibView" data-v="sys" aria-pressed="${v==='sys'}">Working together</button></div>`}

function fnLibPane(){if(V.ft.libView==='sys')return fnSysPane();const q=V.ft.libQ.trim().toLowerCase(),fam=V.ft.libFam;
 const L=FT_LIB.filter(x=>(!fam||x.fam===fam)&&(!q||(x.label+' '+x.def+' '+x.ex).toLowerCase().includes(q)));
 const sel=V.ft.libSel&&FT_LIB.find(x=>x.id===V.ft.libSel);
 let det='';if(sel){const cur=V.ft.mech['l:'+sel.id]||0;const n=fnById(V.ft.sel);
  det=`<div class="ft-libdet" id="ftLibDet"><div class="ihd"><h3 class="ish" tabindex="-1" id="ftLibH">${esc(sel.label)}</h3><button class="ghost sm" data-act="ftLibSel" data-lib="">Close</button></div><p class="small">${esc(sel.def)} <span class="mut">Examples: ${esc(sel.ex)}</span></p>
${sel.dof!=null?`${fnTiles(sel.dof,false)}${fnMotionSum(sel.dof,sel.mech[cur])}${fnViewerH('l:'+sel.id,sel.mech,cur)}`:''}${sel.flow?`${fnFlowSVG(sel,true)}${fnFlowKey}`:''}
<div class="irow">${n?`<button class="pri sm" data-act="ftUse" data-lib="${sel.id}">Use for "${esc(fnText(n)||'the selected function')}"</button>`:''}${fnRoot()?`<button class="ghost sm" data-act="ftUseNew" data-lib="${sel.id}">Add as a new ${n?(fnDepth(n)===0?'sub-function':'task')+' under the selected function':'sub-function'}</button>`:`<button class="ghost sm" data-act="ftUseNew" data-lib="${sel.id}">Use as the primary function</button>`}</div></div>`}
 const card=x=>`<button class="ft-lc${V.ft.libSel===x.id?' on':''}" data-act="ftLibSel" data-lib="${x.id}" aria-pressed="${V.ft.libSel===x.id}">${x.mech.length?`<img alt="" data-thumb="${x.mech[0]}" width="120" height="85">`:x.flow?fnFlowSVG(x,false).replace('role="img"','aria-hidden="true"'):''}<span class="ft-lt"><b>${esc(x.label)}</b><span class="small">${esc(x.def)}</span>${x.dof!=null?`<span class="ftn-dof">${fnDofN({dof:x.dof,verb:x.verb,lib:x.id})} DOF</span>`:''}</span></button>`;
 return `<div class="ft-pane"><div class="ihd"><h2 class="ih" tabindex="-1">Verb library</h2></div>${fnLibViewH()}<p class="small">Verbs grouped by the functional basis (Hirtz et al., 2002). Motion verbs show the degrees of freedom they define, with an animated example. Other verbs show the flow they act on.</p>
<label class="ftf wide"><span class="sr">Search verbs</span><input type="search" data-ftlib="q" value="${esc(V.ft.libQ)}" placeholder="Search verbs, for example rotate, store, sense"></label>
<div class="chips ft-fams" role="group" aria-label="Verb family"><button class="chip${!fam?' on':''}" data-act="ftFam" data-v="" aria-pressed="${!fam}">All</button>${FT_FAM.map(f=>`<button class="chip${fam===f.id?' on':''}" data-act="ftFam" data-v="${f.id}" aria-pressed="${fam===f.id}" title="${esc(f.desc)}">${esc(f.name)}</button>`).join('')}</div>
${det}${FT_FAM.filter(f=>L.some(x=>x.fam===f.id)).map(f=>`<h3 class="ish">${esc(f.name)}</h3><p class="small mut">${esc(f.desc)}</p><div class="ft-lg">${L.filter(x=>x.fam===f.id).map(card).join('')}</div>`).join('')||'<p class="mut">No verbs match.</p>'}</div>`}
function fnChecksPane(){const A=fnTreeChecks();const G=['Common mistakes','Structure','Wording','Motion','Traceability','Risk'];
 return `<div class="ft-pane"><div class="ihd"><h2 class="ih" tabindex="-1">Function tree checks</h2></div>${A.length?G.filter(g=>A.some(x=>x.grp===g)).map(g=>`<h3 class="ish">${g}</h3>${A.filter(x=>x.grp===g).map(x=>`<div class="t gi">${tagH(x.sev)}<span>${esc(x.msg)}${x.id?` <button class="linkb" data-act="ftSel" data-id="${x.id}">Show</button>`:''}</span></div>`).join('')}`).join(''):'<p class="ok">No issues flagged.</p>'}</div>`}
function fnExportPane(){return `<div class="ft-pane"><div class="ihd"><h2 class="ih" tabindex="-1">Export</h2></div>${FT_FIGS.map(f=>`<div class="ft-fig"><h3 class="ish">${f.title}</h3><p class="small">${f.desc}</p><div class="irow"><button class="ghost sm" data-act="ftPrint" data-fig="${f.id}">Preview</button><button class="ghost sm" data-act="ftSvg" data-fig="${f.id}">SVG</button><button class="ghost sm" data-act="ftPng" data-fig="${f.id}">PNG</button></div></div>`).join('')}
<h3 class="ish">Text version</h3><p class="small">The accessible alternative to every figure. Paste it under the figure in a report.</p><div class="irow"><button class="ghost sm" data-act="ftCopy">Copy text version</button></div><pre class="ft-out" tabindex="0" aria-label="Text version of the function tree">${esc(fnOutline())}</pre></div>`}
function fnOutline(){const R=fnRoot();if(!R)return '';const L=[`Primary function: ${fnCap(fnText(R))}.`];fnKids(R.id).forEach(s=>{L.push(`${fnCap(fnText(s))}:`);const w=(id,ind)=>fnKids(id).forEach(k=>{L.push(`${'  '.repeat(ind)}${fnCap(fnText(k))}.`);w(k.id,ind+1)});w(s.id,1)});return L.join('\n')}
/* ---------- figure ---------- */
function fnWrap(t,max){const W=String(t).split(/\s+/),L=[];let c='';W.forEach(w=>{if((c+' '+w).trim().length>max&&c){L.push(c);c=w}else c=(c+' '+w).trim()});if(c)L.push(c);return L}
const fnTagIds=()=>{const m={};S.crs.forEach((c,i)=>m[c.id]='C'+(i+1));S.ers.forEach((e,i)=>m[e.id]='E'+(i+1));return m};
function fnSVG(mode){const R=fnRoot();if(!R)return '';const paper=mode==='paper';const subs=fnKids(R.id),CW=paper?200:190,G=18,PAD=24,FS=12.5,LH=16,max=paper?28:26;const ID=fnTagIds();
 const tagLine=n=>{if(!paper)return '';const c=n.tags.filter(t=>t.startsWith('cr')).map(t=>ID[t]).filter(Boolean),e=n.tags.filter(t=>t.startsWith('er')).map(t=>ID[t]).filter(Boolean);const p=[c.join(' '),e.join(' ')].filter(Boolean).join(' · ');const extra=[n.dof?`${fnDofN(n)} DOF`:'',n.q.length?n.q.join(', '):''].filter(Boolean).join(' · ');return [p,extra].filter(Boolean).join(' · ')};
 const box=(x,y,w,n,b)=>{const t=fnCap(fnText(n));const L=fnWrap(t,b==='root'?Math.round(max*1.6):max);const tl=tagLine(n);const h=L.length*LH+14+(tl?13:0);const k=n.risk==='high';return{h,s:`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#fff" stroke="#0E2236" stroke-width="${k?2.6:b?1.6:1}"/>`+L.map((l,i)=>`<text x="${x+w/2}" y="${y+18+i*LH}" text-anchor="middle" font-size="${FS}" font-weight="${b?500:400}" fill="#0E2236">${esc(l)}</text>`).join('')+(tl?`<text x="${x+w/2}" y="${y+16+L.length*LH+6}" text-anchor="middle" font-size="10" fill="#44505E">${esc(tl)}</text>`:'')+(k&&paper?`<text x="${x+w-6}" y="${y+12}" text-anchor="end" font-size="11" fill="#0E2236">★</text>`:'')}};
 const W=Math.max(subs.length,1)*(CW+G)-G+PAD*2;let s='',y=PAD;const rw=Math.min(W-PAD*2,440),rb=box((W-rw)/2,y,rw,R,'root');s+=rb.s;y+=rb.h;
 const yb=y+26;s+=`<line x1="${W/2}" y1="${y}" x2="${W/2}" y2="${y+13}" stroke="#0E2236"/>`;if(subs.length>1)s+=`<line x1="${PAD+CW/2}" y1="${y+13}" x2="${PAD+(subs.length-1)*(CW+G)+CW/2}" y2="${y+13}" stroke="#0E2236"/>`;
 let H=yb;subs.forEach((sb,i)=>{const x=PAD+i*(CW+G);s+=`<line x1="${x+CW/2}" y1="${y+13}" x2="${x+CW/2}" y2="${yb}" stroke="#0E2236"/>`;const b=box(x,yb,CW,sb,true);s+=b.s;let cy=yb+b.h+10;
  const walk=(id,ind)=>fnKids(id).forEach(k=>{const ix=x+10+ind*12,w=CW-10-ind*12;const bb=box(ix,cy,w,k,false);s+=`<path d="M${ix-6} ${cy-10} V${cy+bb.h/2} H${ix}" fill="none" stroke="#5A6573"/>`;s+=bb.s;cy+=bb.h+8;walk(k.id,ind+1)});walk(sb.id,0);H=Math.max(H,cy)});
 if(paper){const crs=S.crs.filter(c=>c.text.trim()),ers=S.ers.filter(e=>e.name.trim());let ly=H+18;const colW=(W-PAD*2-24)/2;const lx1=PAD,lx2=PAD+colW+24;
  s+=`<line x1="${PAD}" y1="${ly-8}" x2="${W-PAD}" y2="${ly-8}" stroke="#C8CFD7"/>`;
  s+=`<text x="${lx1}" y="${ly+12}" font-size="11.5" font-weight="500" fill="#0E2236">Customer requirements (weight)</text><text x="${lx2}" y="${ly+12}" font-size="11.5" font-weight="500" fill="#0E2236">Engineering requirements (target)</text>`;
  const rows=(arr,x,lab,txt)=>{let yy=ly+30;arr.forEach(it=>{fnWrap(`${lab(it)}  ${txt(it)}`,Math.floor(colW/6.1)).forEach((l,i)=>{s+=`<text x="${x+(i?22:0)}" y="${yy}" font-size="10.5" fill="#0E2236">${esc(l)}</text>`;yy+=14})});return yy};
  const h1=rows(crs,lx1,c=>ID[c.id],c=>`${c.text}${c.weight?` (${c.weight})`:''}`),h2=rows(ers,lx2,e=>ID[e.id],e=>`${e.name}${tgt(e)?`: ${tgt(e)}`:''}`);
  H=Math.max(h1,h2)+8;s+=`<text x="${lx1}" y="${H}" font-size="10" fill="#44505E">Each box lists the requirements it delivers: customer requirements, then engineering requirements, then DOF and qualities. ★ and a heavy border mark the function to prototype first.</text>`;H+=6}
 H+=PAD;return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="Roboto, Arial, sans-serif" role="img" aria-label="Function tree for ${esc(S.meta.title||'the project')}${paper?', with traceability to customer and engineering requirements':''}"><rect width="${W}" height="${H}" fill="#fff"/>${s}</svg>`}
const FT_SLIDE=['#5B7FA6','#B9785A','#7E9F7A','#8E7CA3','#C4A55E','#5E9C9C','#B5707E','#8C949C'];
const fnTint=(h,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)+(255-parseInt(h.slice(i,i+2),16))*k).toString(16).padStart(2,'0')).join('');
function fnSlideSVG(){const R=fnRoot();if(!R)return '';const subs=fnKids(R.id),W=1600,H=900,M=48,G=28,n=Math.max(subs.length,1);const INK='#1a1a1a';
 const draw=k=>{let o='';const T=(x,y,t,sz,wt,anc)=>`<text x="${x}" y="${y}" font-size="${sz}" font-weight="${wt||'normal'}" fill="${INK}" text-anchor="${anc||'middle'}">${esc(t)}</text>`;
  const fp=Math.round(30*k),fs=Math.round(23*k),ft=Math.round(20*k),fm=Math.round(15*k);
  const cw=Math.min(340,(W-M*2-G*(n-1))/n),x0=(W-(n*cw+(n-1)*G))/2,cx=i=>x0+i*(cw+G)+cw/2;
  const pl=fnWrap(fnCap(fnText(R)),Math.floor(1000/(fp*.56))),pw=Math.min(W-M*2,Math.max(...pl.map(l=>l.length))*fp*.56+80),ph=pl.length*fp*1.3+30;
  o+=`<rect x="${(W-pw)/2}" y="${M}" width="${pw}" height="${ph}" rx="10" fill="#f3f5f7" stroke="${INK}" stroke-width="2.4"/>`+pl.map((l,i)=>T(W/2,M+15+fp*1.3*(i+.8),l,fp,'bold')).join('');
  const bus=M+ph+34,sy=bus+34;o+=`<line x1="${W/2}" y1="${M+ph}" x2="${W/2}" y2="${bus}" stroke="${INK}" stroke-width="1.8"/>`;if(n>1)o+=`<line x1="${cx(0)}" y1="${bus}" x2="${cx(n-1)}" y2="${bus}" stroke="${INK}" stroke-width="1.8"/>`;
  let maxY=sy;const cpl=w=>Math.max(8,Math.floor((w-24)/(ft*.5)));
  subs.forEach((sb,i)=>{const c=FT_SLIDE[i%FT_SLIDE.length],x=cx(i);o+=`<line x1="${x}" y1="${bus}" x2="${x}" y2="${sy}" stroke="${INK}" stroke-width="1.8"/>`;
   const sl=fnWrap(fnCap(fnText(sb)),Math.max(8,Math.floor((cw-28)/(fs*.5)))),sh=sl.length*fs*1.3+26;
   o+=`<rect x="${x-cw/2}" y="${sy}" width="${cw}" height="${sh}" rx="9" fill="#fff" stroke="${INK}" stroke-width="2"/>`+sl.map((l,j)=>T(x,sy+15+fs*1.3*(j+.85),l,fs,'500')).join('');
   const K=fnKids(sb.id);let y=sy+sh;if(K.length){const tw=cw*.88;const boxes=[];let yy=y+26;K.forEach(t=>{const hi=t.risk==='high'||fnDesc(t).some(z=>z.risk==='high');const tl=fnWrap(fnCap(fnText(t)),cpl(tw)-(hi?3:0)),more=fnDesc(t).length;const th=tl.length*ft*1.3+22+(more?fm*1.3:0);boxes.push({t,tl,th,y:yy,hi,more});yy+=th+18});
    const last=boxes[boxes.length-1];o+=`<line x1="${x}" y1="${y}" x2="${x}" y2="${last.y+last.th/2}" stroke="${INK}" stroke-width="1.8"/>`;
    boxes.forEach(b=>{o+=`<rect x="${x-tw/2}" y="${b.y}" width="${tw}" height="${b.th}" rx="9" fill="${fnTint(c,.82)}" stroke="${c}" stroke-width="3"/>`+b.tl.map((l,j)=>T(x,b.y+11+ft*1.3*(j+.85),l,ft)).join('')+(b.more?`<text x="${x}" y="${b.y+b.th-11}" font-size="${fm}" fill="#555555" text-anchor="middle">+${b.more} more</text>`:'');
     if(b.hi)o+=`<text x="${x+tw/2-12}" y="${b.y+ft*1.05}" text-anchor="end" font-size="${ft}" fill="${c}">★</text>`});
    y=last.y+last.th}
   maxY=Math.max(maxY,y)});
  return {o,maxY}};
 let k=1.3,r=draw(k);while(r.maxY>H-M&&k>.5){k-=.05;r=draw(k)}
 const dy=Math.max(0,(H-M-r.maxY)/4);
 const leg=fnAll().some(z=>z.risk==='high')?`<text x="${W-M}" y="${H-22}" text-anchor="end" font-size="18" fill="#555555">★ Prototype first</text>`:'';
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="Roboto, Arial, sans-serif" role="img" aria-label="Function tree for ${esc(S.meta.title||'the project')}, slide version"><rect width="${W}" height="${H}" fill="#fff"/><g transform="translate(0 ${dy.toFixed(0)})">${r.o}</g>${leg}</svg>`}
const FT_FIGS=[
 {id:'paper',title:'Report figure with traceability',desc:'Monochrome, sized for a report page. Each box lists the customer requirements (C1, C2) and engineering requirements (E1, E2) it delivers, with a key below. ★ marks the function to prototype first.',svg:()=>fnSVG('paper')},
 {id:'slide',title:'Slide figure',desc:'16:9 for PowerPoint or Google Slides, in the style of the Canvas figures. One muted color per sub-function, tinted task cards, large type, no tags. Deeper levels show as "+n more". A star marks the function to prototype first.',svg:fnSlideSVG},
 {id:'plain',title:'Plain tree',desc:'Monochrome tree with no tags, matching the Canvas example figure.',svg:()=>fnSVG('plain')}
];
/* ---------- guide ---------- */
const FGUIDE=[
 {sel:'.ftt-root>.ftn,.ft-empty .pri',title:'Define the primary function',body:`<p>Identify the main goal of the product in one statement: <b>[Verb] [noun]</b>. The primary function defines what the solution does and sets the scope of the design project: every function below it must serve it, and anything outside it is out of scope. The problem statement defines the problem.</p><p>Car example. Problem statement: "People with young children need a way to safely transport the entire family." Primary function: "Transport people on roads."</p><p>Keep it broad, qualitative, and focused on what the product does, not how.</p>`,stat:()=>{const R=fnRoot();return R?`Primary function: ${fnCap(fnText(R))||'empty'}.`:'No primary function yet.'}},
 {sel:'.ftt-cols>li>.ftn,.ftt-addsub button',title:'Break it into sub-functions',body:`<p>Ask: what must the system do to accomplish the primary function? Each sub-function is an independent task that, together with the others, fulfills it.</p><p>Check that sub-functions are <b>necessary</b> (each contributes directly), <b>independent</b> (no overlap), and <b>comprehensive</b> (together they cover everything). Three to six is typical.</p><p>Avoid design decisions: "Provide power", not "Use a battery".</p>`,stat:()=>{const R=fnRoot();return R?`${fnKids(R.id).length} sub-functions.`:'Add the primary function first.'}},
 {sel:'.ftl .ftn,.ftt-add',title:'Decompose into tasks',body:`<p>For each sub-function, identify the tasks required to achieve it, in the same format: <b>[Verb] [noun] [context]</b>.</p><p>Tasks should be specific enough to guide design or testing, and still solution neutral: "Store energy", not "Use a lithium-ion battery". Stop decomposing when a task is specific enough to test.</p><p>A node with a single child restates its parent. Add its siblings or merge it.</p>`,stat:()=>`${fnAll().filter(n=>fnDepth(n)>=2).length} tasks.`},
 {sel:'.ftn.f-crit,.ftn.f-warn',title:'Check the wording',body:`<p>Flagged nodes show ⚠. Select one to see why.</p><p>Watch for the common traps:</p><ul><li>An objective instead of a function: "Ensure safety". Safety is an objective. Capture it in a customer requirement and keep the functions that deliver it: "Detect obstacles", "Stop motion on command".</li><li>A part instead of a function: "Battery". Ask what it does: "Store energy".</li><li>A design decision: "Use a servo".</li><li>A team activity: "Design robot", "Test prototype".</li><li>A constraint or target: "Weigh less than 2 kg", "Maximize speed". Those belong in the specification sheet.</li><li>A property or a negative: "Be lightweight", "Not tip over".</li><li>Two functions in one node.</li></ul><p>A quality word describes how well, not what. "Smooth" is not a function. Ask what the customer cares about that requires it, capture that in a customer requirement, and measure it with a constellation of independent engineering requirements.</p>`,stat:()=>{const n=fnAll().filter(n=>fnSev(n)).length;return n?`${n} node${n>1?'s':''} flagged.`:'No wording flags.'}},
 {sel:'.ftn-dof,.dof6',title:'Define the motion',body:`<p>Some functions move a part. Select one and set the six tiles: <b>Slide X, Y, Z</b> and <b>Turn X, Y, Z</b>. A free tile is a degree of freedom the function needs. Every other motion must be removed.</p><p>The animation shows one way to embody that motion, using the same joints as SolidWorks mates. It is an example, not a decision. Mechanisms are chosen later in the Morph Chart.</p>`,stat:()=>`${fnAll().filter(n=>n.dof).length} functions with motion defined.`},
 {sel:'.ft-cov',title:'Trace to requirements',body:`<p>Tag each function with the customer requirements it delivers and the engineering requirements that measure it. Tags are manual on purpose. The tree and the HoQ describe the same design from two directions, and the team decides how they connect.</p><p>Read the coverage table. A customer requirement with no functions is a gap. A sub-function no requirement asks for needs a reason to exist, or it enables another function.</p>`,stat:()=>{const t=new Set();fnAll().forEach(n=>n.tags.forEach(x=>t.add(x)));const g=S.crs.filter(c=>c.text.trim()&&!t.has(c.id)).length;return S.crs.length?(g?`${g} customer requirement${g>1?'s':''} not traced.`:'Every customer requirement is traced.'):'Add customer requirements in the HoQ first.'}},
 {sel:'.ftk',title:'Identify the killer experiment',body:`<p>Some functions have a simple, low-risk solution, such as a spring that returns a lever. Others are risky or depend on subsystems that are not yet defined.</p><p>Mark the riskiest function <b>High: prototype first</b>. That is the killer experiment. Test it early, before spending time on the low-risk subsystems.</p><p>Mark functions a purchased part or proven module already performs as <b>Off the shelf (COTS)</b>. They are low risk: verify them, do not prototype them. Add <b>Depends on</b> links where one function cannot be built or tested until another works. The <b>Plan</b> tab turns these flags into a prototyping plan: prototype first, prototype early, buy and verify, build later.</p><p>The function tree is a living document. Update it as requirements and constraints change.</p>`,stat:()=>{const h=fnAll().filter(n=>n.risk==='high');return h.length?`Prototype first: ${h.map(n=>fnCap(fnText(n))).join('; ')}.`:'No function marked high risk yet.'}}
];
function fnGuideH(){if(!V.ft.guide.on)return '';const g=FGUIDE[V.ft.guide.i];
 return `<div class="ft-guide" id="ftGuide"><div class="gh"><span class="gk">Guided walkthrough · ${V.ft.guide.i+1} of ${FGUIDE.length}</span><button class="ghost sm" data-act="guideClose" aria-label="Close guide">Close</button></div><h2 id="gT" tabindex="-1">${g.title}</h2>${g.body}<p class="gstat">${esc(g.stat())}</p><div class="gn"><button class="ghost sm" data-act="guidePrev" ${V.ft.guide.i?'':'disabled'}>Back</button><button class="pri sm" data-act="guideNext" ${V.ft.guide.i<FGUIDE.length-1?'':'disabled'}>Next</button></div></div>`}
function fnSpot(){document.querySelectorAll('#pFt .gspot').forEach(e=>e.classList.remove('gspot'));if(!V.ft.guide.on)return;const g=FGUIDE[V.ft.guide.i];const el=[...document.querySelectorAll(g.sel.split(',').map(x=>'#pFt '+x).join(','))];el.slice(0,12).forEach(e=>e.classList.add('gspot'))}
/* ---------- render ---------- */
function ftH(){const A=fnTreeChecks(),nw=A.filter(x=>x.sev!=='note').length;const P=V.ft.pane;
 const tab=(v,l)=>`<button role="tab" class="ftab" data-act="ftPane" data-v="${v}" aria-selected="${P===v}" tabindex="${P===v?0:-1}" id="ftt-${v}" aria-controls="ftPaneB">${l}</button>`;
 return `<div class="ft"><div class="ft-main"><div class="sp-top"><div><div class="kicker">Function tree</div><h1>${esc(S.meta.title||'Untitled project')}</h1><p class="lead">A functions tree breaks the primary function into sub-functions and tasks, from what the product does down to tasks specific enough to guide design or testing. Every node is <b>[Verb] [noun]</b>, solution neutral, with no design decisions.</p></div></div>
<section class="ft-tree" aria-label="Function tree">${fnTreeH()}</section>${fnCovH()}</div>
<aside class="ft-side" aria-label="Function tree tools">${fnGuideH()}<div class="ftabs" role="tablist" aria-label="Function tree panels">${tab('node','Function')}${tab('lib','Library')}${tab('checks',`Checks${nw?` <span class="cnt">${nw}</span>`:''}`)}${tab('plan','Plan')}${tab('export','Export')}</div><div id="ftPaneB" role="tabpanel" aria-labelledby="ftt-${P}">${P==='lib'?fnLibPane():P==='checks'?fnChecksPane():P==='export'?fnExportPane():P==='plan'?fnPlanPane():fnNodePane()}</div></aside></div>`}
let ftViewer=null;
function renderFt(){const el=$('#pFt');if(!el)return;const old=ftViewer;el.innerHTML=ftH();fnSpot();ftMount(old);ftThumbs();FTSYS.mount()}
function fnOnMap(viewer,dof){const free=new Set(dof||[]);const keys=viewer.keys;const on={};const used=new Set();keys.forEach(k=>{if(free.has(k)){on[k]=true;used.add(k)}});keys.forEach(k=>{if(on[k])return;const alt=[...free].find(f=>f[0]===k[0]&&!used.has(f)&&!keys.includes(f));if(alt){on[k]=true;used.add(alt)}else on[k]=false});return on}
function ftMount(old){const host=document.getElementById('ftView');if(!host){if(old){old.destroy();ftViewer=null}return}
 const key=host.dataset.key,mech=host.dataset.mech;const dof=key.startsWith('n:')?(fnById(key.slice(2))||{}).dof:(FT_LIB.find(x=>'l:'+x.id===key)||{}).dof;
 FTM.load().then(()=>{if(!document.body.contains(host))return;let v=old&&old.key===key&&old.id===mech?old:null;if(old&&!v){old.destroy()}
  if(v)v.rehost(host);else{host.innerHTML='';v=FTM.view(host,mech,{play:false});v.key=key}
  ftViewer=v;const on=fnOnMap(v,dof);v.keys.forEach(k=>v.set(k,!!on[k]));const pb=$('#ftPlay');if(pb){pb.setAttribute('aria-pressed',v.playing);pb.textContent=v.playing?'Pause':'Play'}
 }).catch(()=>{host.innerHTML='<p class="small mut">The animation needs an internet connection the first time it loads. The degree of freedom tiles above still describe the motion.</p>'})}
function ftThumbs(){const imgs=document.querySelectorAll('#pFt img[data-thumb]');if(!imgs.length)return;FTM.load().then(()=>{let i=0;const step=()=>{const b=[...imgs].slice(i,i+4);b.forEach(im=>{if(document.body.contains(im))im.src=FTM.thumb(im.dataset.thumb)});i+=4;if(i<imgs.length)requestAnimationFrame(step)};step()}).catch(()=>{})}
function ftLight(n,f){persist();const card=document.querySelector(`#pFt .ftn[data-id="${n.id}"]`);if(card&&!card.classList.contains('ftn-ed')){const t=document.createElement('div');t.innerHTML=fnCard(n);card.replaceWith(t.firstChild)}
 const p=$('#ftPrev');if(p)p.innerHTML=esc(fnCap(fnText(n)))||'<span class="ph">[Verb] [noun]</span>';
 if(f==='verb'){const sg=$('#ftSug');if(sg)sg.innerHTML=fnVerbSug(n.verb)}
 clearTimeout(ftLight.t);ftLight.t=setTimeout(()=>{const ec=document.querySelector(`#pFt .ftn-ed[data-id="${n.id}"]`);if(ec){const sv=fnSev(n);ec.classList.toggle('f-crit',sv==='crit');ec.classList.toggle('f-warn',sv==='warn');let fg=ec.querySelector('.ftn-flag');if(sv&&!fg){fg=document.createElement('span');fg.className='ftn-flag';fg.setAttribute('aria-hidden','true');fg.textContent='⚠';ec.prepend(fg)}else if(!sv&&fg)fg.remove()}const m=$('#ftMore');if(m&&!m.contains(document.activeElement)){const old=ftViewer;m.innerHTML=fnMoreH(n);ftMount(old)}else{const fl=$('#ftFlags');if(fl){const t=document.createElement('div');t.innerHTML=fnMoreH(n);const nf=t.querySelector('#ftFlags');if(nf)fl.replaceWith(nf)}}fnSpot()},300)}
document.addEventListener('input',ev=>{const t=ev.target;if(!t.closest||!t.closest('#pFt'))return;
 if(t.dataset.ftlib==='q'){V.ft.libQ=t.value;clearTimeout(ftLight.q);ftLight.q=setTimeout(()=>{const pos=t.selectionStart;renderFt();const i=document.querySelector('#pFt [data-ftlib="q"]');if(i){i.focus();try{i.setSelectionRange(pos,pos)}catch(e){}}},250);return}
 const f=t.dataset.f,n=f&&fnById(t.dataset.id);if(!n)return;n[f]=t.value;
 if(f==='verb'){const e=fnLib(n);const was=n.lib;n.lib=e?e.id:'';if(e&&e.id!==was&&!n.dofSet)n.dof=e.dof?[...e.dof]:null}
 ftLight(n,f)});
document.addEventListener('change',ev=>{const t=ev.target;if(!t.dataset||!t.dataset.ftmech)return;const key=t.dataset.ftmech;V.ft.mech[key.startsWith('n:')?key.slice(2):key]=+t.value;renderFt();const s=document.querySelector(`#pFt [data-ftmech="${CSS.escape(key)}"]`);if(s)s.focus()});
document.addEventListener('change',ev=>{const t=ev.target;if(!t.dataset)return;if(t.dataset.ftdep!==undefined){const n=fnById(t.dataset.ftdep);if(n&&t.value&&!n.deps.includes(t.value)){n.deps.push(t.value);persist();renderFt();const s=document.querySelector(`#pFt [data-ftdep="${n.id}"]`);if(s)s.focus()}}else if(t.dataset.ftcots!==undefined){const n=fnById(t.dataset.ftcots);if(n){n.cots=t.checked;persist();renderFt();const c=document.querySelector(`#pFt [data-ftcots="${n.id}"]`);if(c)c.focus()}}});
document.addEventListener('toggle',ev=>{const d=ev.target;if(d&&d.dataset&&'ftcov' in d.dataset)V.ft.cov=d.open},true);
document.addEventListener('keydown',ev=>{const t=ev.target;if(!t.classList||!t.classList.contains('ftab'))return;const T=[...document.querySelectorAll('#pFt .ftab')],i=T.indexOf(t);const j=ev.key==='ArrowRight'?(i+1)%T.length:ev.key==='ArrowLeft'?(i-1+T.length)%T.length:ev.key==='Home'?0:ev.key==='End'?T.length-1:-1;if(j<0)return;ev.preventDefault();V.ft.pane=T[j].dataset.v;renderFt();const nt=document.getElementById('ftt-'+V.ft.pane);if(nt)nt.focus()});
document.addEventListener('keydown',ev=>{const t=ev.target;if(!t.closest||!t.closest('#pFt .ftn-ed'))return;if(ev.key==='Escape'){ev.preventDefault();act.ftDesel();return}if(ev.key==='Enter'){ev.preventDefault();const o=['verb','noun','ctx'],i=o.indexOf(t.dataset.f);if(i<2){const nx=t.closest('.ftn-ed').querySelector(`[data-f="${o[i+1]}"]`);if(nx){nx.focus();nx.select()}}else act.ftDesel()}});
const ftSel=(id,pane)=>{V.ft.sel=id;V.ft.pendingDel=null;if(pane!==false)V.ft.pane='node'};
Object.assign(act,{
 ftAddRoot(){const n=fnNew(null);S.ft.nodes.unshift(n);ftSel(n.id);persist();renderFt();const i=document.querySelector('#pFt .ftn-ed [data-f="verb"]');if(i)i.focus()},
 ftSel(b){ftSel(b.dataset.id);renderFt();const i=document.querySelector('#pFt .ftn-ed [data-f="verb"]');if(i){i.scrollIntoView({block:'nearest',inline:'nearest'});i.focus({preventScroll:true});const L=i.value.length;try{i.setSelectionRange(L,L)}catch(e){}}},
 ftDesel(){const id=V.ft.sel;V.ft.sel=null;V.ft.pendingDel=null;renderFt();const c=document.querySelector(`#pFt .ftn[data-id="${id}"]`);if(c)c.focus()},
 ftPane(b){V.ft.pane=b.dataset.v;renderFt();const h=document.querySelector('#pFt .ft-pane .ih');if(h)h.focus({preventScroll:true})},
 ftAddChild(b){const p=fnById(b.dataset.id);if(!p)return;const n=fnNew(p.id);const D=fnDesc(p);const last=D.length?D[D.length-1]:p;S.ft.nodes.splice(S.ft.nodes.indexOf(last)+1,0,n);ftSel(n.id);persist();renderFt();const i=document.querySelector('#pFt .ftn-ed [data-f="verb"]');if(i)i.focus()},
 ftAddSib(b){const s=fnById(b.dataset.id);if(!s)return;const n=fnNew(s.parent);const D=fnDesc(s);const last=D.length?D[D.length-1]:s;S.ft.nodes.splice(S.ft.nodes.indexOf(last)+1,0,n);ftSel(n.id);persist();renderFt();const i=document.querySelector('#pFt .ftn-ed [data-f="verb"]');if(i)i.focus()},
 ftMove(b){const n=fnById(b.dataset.id),d=+b.dataset.d;const sib=fnKids(n.parent),i=sib.indexOf(n),j=i+d;if(j<0||j>=sib.length)return;const o=sib[j];const A=S.ft.nodes;const blk=x=>[x,...fnDesc(x)];const bn=blk(n),bo=blk(o);const rest=A.filter(x=>!bn.includes(x)&&!bo.includes(x));const anchor=A.indexOf(d<0?o:n);const pre=A.slice(0,anchor).filter(x=>rest.includes(x)),post=rest.filter(x=>!pre.includes(x));S.ft.nodes=[...pre,...(d<0?[...bn,...bo]:[...bo,...bn]),...post];persist();renderFt();const t=document.querySelector(`#pFt [data-act="ftMove"][data-d="${d}"]`);if(t)t.focus()},
 ftOut(b){const n=fnById(b.dataset.id);const p=fnById(n.parent);if(!p||!p.parent)return;n.parent=p.parent;const blk=[n,...fnDesc(n)];S.ft.nodes=S.ft.nodes.filter(x=>!blk.includes(x));const D=fnDesc(p);const last=D.length?D[D.length-1]:p;S.ft.nodes.splice(S.ft.nodes.indexOf(last)+1,0,...blk);persist();renderFt()},
 ftIn(b){const n=fnById(b.dataset.id),p=fnPrevSib(n);if(!p)return;n.parent=p.id;persist();renderFt()},
 ftDel(b){const n=fnById(b.dataset.id);if(!n)return;const D=fnDesc(n);if(V.ft.pendingDel!==n.id&&(D.length||fnText(n))){V.ft.pendingDel=n.id;renderFt();const c=document.querySelector('#pFt [data-act="ftDel"]');if(c)c.focus();return}
  const gone=new Set([n.id,...D.map(x=>x.id)]);S.ft.nodes=S.ft.nodes.filter(x=>!gone.has(x.id));S.ft.nodes.forEach(x=>x.deps=x.deps.filter(d=>!gone.has(d)));V.ft.sel=n.parent||null;V.ft.pendingDel=null;persist();renderFt();toast('Deleted');const c=document.querySelector(`#pFt .ftn[data-id="${V.ft.sel}"]`)||document.querySelector('#pFt .ftt-addsub button,#pFt [data-act="ftAddRoot"]');if(c)c.focus()},
 ftDof(b){const n=fnById(b.dataset.id),k=b.dataset.k;if(!n||!n.dof)return;n.dof=n.dof.includes(k)?n.dof.filter(x=>x!==k):[...n.dof,k];n.dofSet=true;persist();renderFt();const t=document.querySelector(`#pFt [data-act="ftDof"][data-k="${k}"]`);if(t)t.focus()},
 ftMotion(b){const n=fnById(b.dataset.id);const e=fnLib(n);n.dof=e&&e.dof?[...e.dof]:[];n.dofSet=true;persist();renderFt();const t=document.querySelector('#pFt .dof6 .dt');if(t)t.focus()},
 ftNoMotion(b){const n=fnById(b.dataset.id);n.dof=null;n.dofSet=true;persist();renderFt();const t=document.querySelector('#pFt [data-act="ftMotion"]');if(t)t.focus()},
 ftTag(b){const n=fnById(b.dataset.id),t=b.dataset.t;n.tags=n.tags.includes(t)?n.tags.filter(x=>x!==t):[...n.tags,t];persist();renderFt();const c=document.querySelector(`#pFt .tchip:not(.sug)[data-t="${t}"]`);if(c)c.focus()},
 ftRisk(b){const n=fnById(b.dataset.id);n.risk=b.dataset.v;persist();renderFt();const c=document.querySelector(`#pFt [data-act="ftRisk"][data-v="${b.dataset.v}"]`);if(c)c.focus()},
 ftQual(b){const n=fnById(b.dataset.id),w=b.dataset.w;const re=new RegExp('\\s*\\b'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i');['verb','noun','ctx'].forEach(f=>{n[f]=String(n[f]||'').replace(re,'').replace(/\s{2,}/g,' ').trim()});if(!n.q.includes(w.toLowerCase()))n.q.push(w.toLowerCase());persist();renderFt();toast(`Moved "${w}" to Qualities`);const c=document.querySelector('#pFt [data-act="ftQdel"]');if(c)c.focus()},
 ftDepDel(b){const n=fnById(b.dataset.id);n.deps=n.deps.filter(x=>x!==b.dataset.d);persist();renderFt();const s=document.querySelector(`#pFt [data-ftdep="${n.id}"]`);if(s)s.focus()},
 ftPlanCopy(){copyText(fnPlanText())},
 ftPlanPrint(b){V.ovFrom=b;$('#ovT').textContent='Prototyping plan';$('#ovB').innerHTML='<button class="ghost sm" data-act="ftPlanCopy">Copy as text</button>';$('#ovS').innerHTML=`<div class="prpage ft-planp"><h1>Prototyping plan</h1><p>${esc(S.meta.title||'')}${S.meta.team?' · '+esc(S.meta.team):''}</p>${fnPlanPane().replace(/<div class="irow">[\s\S]*?<\/div><\/div>$/,'</div>').replace(/<button class="linkb ft-pt"[^>]*>([^<]*)<\/button>/g,'<b>$1</b>').replace(/<h2[^>]*>Prototyping plan<\/h2>/,'')}</div>`;$('#ov').hidden=false;document.body.style.overflow='hidden';const c=document.querySelector('#ov [data-act="closeOv"]');if(c)c.focus()},
 ftQdel(b){const n=fnById(b.dataset.id);n.q=n.q.filter(x=>x!==b.dataset.w);persist();renderFt()},
 ftUse(b){const e=FT_LIB.find(x=>x.id===b.dataset.lib),n=fnById(V.ft.sel);if(!e||!n)return;n.verb=e.verb;if(!String(n.noun||'').trim())n.noun=e.noun;n.lib=e.id;n.dof=e.dof?[...e.dof]:null;n.dofSet=false;V.ft.pane='node';persist();renderFt();const i=document.querySelector('#pFt .ftn-ed [data-f="noun"]');if(i){i.focus();i.select()}},
 ftUseNew(b){const e=FT_LIB.find(x=>x.id===b.dataset.lib);if(!e)return;const R=fnRoot();const par=R?(fnById(V.ft.sel)||R):null;const n=fnNew(par?par.id:null,{verb:e.verb,noun:e.noun,lib:e.id,dof:e.dof?[...e.dof]:null});if(!par)S.ft.nodes.unshift(n);else{const D=fnDesc(par);const last=D.length?D[D.length-1]:par;S.ft.nodes.splice(S.ft.nodes.indexOf(last)+1,0,n)}ftSel(n.id);persist();renderFt();const i=document.querySelector('#pFt .ftn-ed [data-f="noun"]');if(i){i.focus();i.select()}},
 ftLibSel(b){V.ft.libSel=b.dataset.lib||null;renderFt();const h=document.getElementById(V.ft.libSel?'ftLibH':'');if(h){h.focus();h.scrollIntoView({block:'nearest'})}else{const c=document.querySelector('#pFt .ft-lc');if(c)c.focus()}},
 ftLibView(b){V.ft.libView=b.dataset.v;renderFt();const c=document.querySelector(`#pFt [data-act="ftLibView"][data-v="${b.dataset.v}"]`);if(c)c.focus()},
 ftFam(b){V.ft.libFam=b.dataset.v;renderFt();const c=document.querySelector(`#pFt [data-act="ftFam"][data-v="${b.dataset.v}"]`);if(c)c.focus()},
 ftPlay(b){if(!ftViewer)return;ftViewer.play(!ftViewer.playing);b.setAttribute('aria-pressed',ftViewer.playing);b.textContent=ftViewer.playing?'Pause':'Play'},
 ftTurn(b){if(ftViewer)ftViewer.turn(+b.dataset.d)},
 ftCopy(){copyText(fnOutline())},
 ftSvg(b){const f=FT_FIGS.find(x=>x.id===(b&&b.dataset.fig))||FT_FIGS[0];saveFile(`${slug()}_function-tree-${f.id}.svg`,f.svg())},
 async ftPng(b){const f=FT_FIGS.find(x=>x.id===(b&&b.dataset.fig))||FT_FIGS[0];try{saveFile(`${slug()}_function-tree-${f.id}.png`,await pngOf(f.svg(),f.id==='slide'?1.2:3))}catch(e){toast('PNG export failed. Use SVG.')}},
 ftPrint(b){const f=FT_FIGS.find(x=>x.id===b.dataset.fig)||FT_FIGS[0];V.ovFrom=b;$('#ovT').textContent=f.title;$('#ovB').innerHTML=`<button class="ghost sm" data-act="ftSvg" data-fig="${f.id}">SVG</button><button class="ghost sm" data-act="ftPng" data-fig="${f.id}">PNG</button>`;$('#ovS').innerHTML=`<div class="prpage ft-prv">${f.svg()}</div><div class="alt"><b>Text version</b><pre>${esc(fnOutline())}</pre></div>`;$('#ov').hidden=false;document.body.style.overflow='hidden';const c=document.querySelector('#ov [data-act="closeOv"]');if(c)c.focus()}
});
