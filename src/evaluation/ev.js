/* Shared ratings: benchmarking in the HoQ and the evaluation matrices.
   A candidate is an existing product (S.cmp.products) or a concept (S.mc.concepts). Both are rated
   against the same customer requirements on the same five levels, stored 0 to 4. */

/* ---------- data ---------- */
/* function declaration on purpose: normalize() runs before this block is evaluated */
function normCmp(raw,o){
 const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{},str=v=>String(v??''),c=obj(raw),m=obj(c.matrix),hop=(x,k)=>Object.prototype.hasOwnProperty.call(x,k);
 /* a requirement deleted from the house can come back from a snapshot, so its ratings stay with it */
 const all=k=>new Set([o,...o.snapshots.map(s=>obj(obj(s).data))].flatMap(d=>Array.isArray(d[k])?d[k]:[]).filter(Boolean).map(x=>x.id));
 const crs=all('crs'),ers=all('ers'),specs=new Set([...ers,...o.spec.rows.map(r=>r.id)]),con=new Set(o.mc.concepts.map(x=>x.id));
 const products=(Array.isArray(c.products)?c.products:[]).filter(p=>p&&p.id).slice(0,5).map(p=>({id:str(p.id),name:str(p.name),source:str(p.source),note:str(p.note)}));
 const pr=new Set(products.map(p=>p.id)),cand=new Set([...pr,...con]);
 const extra=(Array.isArray(m.extra)?m.extra:[]).filter(x=>x&&x.id).map(x=>({id:str(x.id),text:str(x.text)})),rows=new Set([...crs,...extra.map(x=>x.id)]);
 const map=(src,ok,val)=>{const out={};Object.entries(obj(src)).forEach(([k,v])=>{if(!ok(k.split('|')))return;const n=val(v);if(n!==undefined)out[k]=n});return out};
 return{...c,products,
  rate:map(c.rate,([r,x])=>rows.has(r)&&cand.has(x),v=>{const e=obj(v),n=Number.isInteger(e.v)&&e.v>=0&&e.v<=4?e.v:null,why=str(e.why);return n===null&&!why?undefined:{v:n,why}}),
  sign:map(c.sign,([d,r,x])=>cand.has(d)&&rows.has(r)&&con.has(x)&&d!==x,v=>['+','S','-'].includes(v)?v:undefined),
  meas:map(c.meas,([e,p])=>ers.has(e)&&pr.has(p),v=>{const e=obj(v),x=str(hop(e,'v')?e.v:'');return x?{v:x,source:str(e.source)}:undefined}),
  cite:map(c.cite,([e])=>ers.has(e),v=>pr.has(v)?v:undefined),
  gate:map(c.gate,([s,x])=>specs.has(s)&&con.has(x),v=>['yes','no','unknown'].includes(v)?v:undefined),
  matrix:{...m,datum:cand.has(m.datum)?m.datum:'',hidden:(Array.isArray(m.hidden)?m.hidden:[]).map(str).filter(x=>rows.has(x)||con.has(x)),extra,decision:str(m.decision)},
  rated:map(c.rated,([x])=>con.has(x),v=>Object.fromEntries(Object.entries(obj(v)).map(([r,p])=>[r,str(p)])))}}
const EV_SG={'+':'better than the datum',S:'same as the datum','-':'worse than the datum'},EV_SY={'+':'+',S:'S','-':'−'};
const EV_GT={yes:'Meets',no:'Does not meet',unknown:'Not yet known'};
const plu=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
const evProd=id=>S.cmp.products.find(p=>p.id===id);
const evConc=id=>S.mc.concepts.find(c=>c.id===id);
const evNm=x=>x?(x.name.trim()||(evProd(x.id)?'Unnamed product':'Concept '+MC_L[S.mc.concepts.indexOf(x)])):'';
const evRate=(D,r,c)=>{const e=D.cmp.rate[r+'|'+c];return e&&e.v!=null?e.v:null};
const evWhy=(r,c)=>(S.cmp.rate[r+'|'+c]||{}).why||'';
function evPut(r,c,f){const k=r+'|'+c,e={v:null,why:'',...S.cmp.rate[k],...f};if(e.v===null&&!e.why)delete S.cmp.rate[k];else S.cmp.rate[k]=e}

/* ---------- benchmarking: right side and bottom of the house ---------- */
const benchOpen=()=>V.bench??S.cmp.products.length>0;
function benchCols(ro){if(ro)return '';const n=S.cmp.products.length;return benchOpen()?` 14px${n?` repeat(${n},44px)`:''} 46px`:' 14px 46px'}
/* the cells that finish each row of the house grid */
function benchH(ro,row,c,r){if(ro)return '';
 const P=S.cmp.products,open=benchOpen(),w=open?P.length+1:1,gap='<div class="cell blank"></div>',edge='<div class="cell blank c-gap"></div>',blank=gap+`<div class="cell blank" style="grid-column:span ${w}"></div>`;
 if(!open){return row==='head'?gap+`<div class="cell hdr c-adder"><button class="hb add" data-act="benchTog" aria-expanded="false" aria-label="Show benchmarking: how well existing products meet each customer requirement"><span class="vt">+ Existing products</span></button></div>`:blank}
 if(row==='dir')return gap+`<div class="cell lab c-bnt" style="grid-column:span ${w}"><button class="linkb" data-act="benchTog" aria-expanded="true" aria-label="Hide benchmarking">Hide</button><span>1 to 5</span></div>`;
 if(row==='head')return edge+P.map(p=>`<div class="cell hdr c-bnh"><button class="hb" data-act="selPr" data-id="${p.id}" aria-pressed="${!!(V.sel&&V.sel.type==='pr'&&V.sel.id===p.id)}" aria-label="Existing product: ${esc(evNm(p))}. Open its source and measured values"><span class="vt">${esc(evNm(p))}</span>${prFlags(S,p).length?'<span class="flag w" aria-hidden="true">⚠</span><span class="sr">, no source</span>':''}</button></div>`).join('')+`<div class="cell hdr c-adder">${P.length<5?'<button class="hb add" data-act="prAdd" aria-label="Add an existing product"><span class="vt">+ Existing product</span></button>':''}</div>`;
 if(row==='cr')return edge+P.map((p,i)=>`<div class="cell c-bn">${gcH('bm',c.id+'|'+p.id,r,i,evRate(S,c.id,p.id),`${c.text||'Untitled'}, ${evNm(p)}`)}</div>`).join('')+'<div class="cell blank"></div>';
 return blank}
/* measured values under the engineering requirements */
function benchFoot(ro,ers){if(ro||!benchOpen()||!S.cmp.products.length||!ers.length)return '';
 return S.cmp.products.map(p=>`<div class="cell lab c-msh" style="grid-column:span 2"><span>${esc(evNm(p))} <span class="lc">measured, same unit as target</span></span></div>${ers.map(e=>`<div class="cell c-ms"><input class="msin" data-k="ms:${e.id}|${p.id}:v" value="${esc((S.cmp.meas[e.id+'|'+p.id]||{}).v||'')}" title="${esc(e.name)}${e.unit?', '+esc(e.unit):''}" aria-label="${esc(e.name||'Untitled')} measured for ${esc(evNm(p))}${e.unit?', in '+esc(e.unit):''}"></div>`).join('')}<div class="cell blank"></div>${benchH(false,'foot')}`).join('')}
/* one grid cell for every rating grid: one tab stop, arrow keys, direct entry, or a menu */
const GC={bm:v=>v===null?'':String(v+1),rt:v=>v===null?'':String(v),sg:v=>v?EV_SY[v]:'',gt:v=>v?EV_GT[v]:''};
const GCW={bm:v=>v===null?'not rated':`${v+1} of 5, ${EV_LV[v].toLowerCase()}`,rt:v=>v===null?'not rated':`${v} of 4, ${EV_LV[v].toLowerCase()}`,sg:v=>v?EV_SG[v]:'not compared',gt:v=>v?EV_GT[v]:'not answered'};
const gcOn=(kind,r,c,id)=>{const cur=(V.gcur||{})[kind];return cur?cur===id:r===0&&c===0};
function gcH(kind,id,r,c,v,name,o={}){return `<button class="gc${o.cls?' '+o.cls:''}" tabindex="${gcOn(kind,r,c,id)?0:-1}" data-act="gcell" data-kind="${kind}" data-id="${id}" data-r="${r}" data-c="${c}" aria-haspopup="menu" aria-label="${esc(name)}: ${GCW[kind](v)}">${GC[kind](v)||'<span class="ph" aria-hidden="true">·</span>'}</button>`}
/* a remembered cell can disappear (deleted row, hidden concept), which would leave a grid with no tab stop */
function gcFix(root){if(!root)return;['bm','rt','sg','gt'].forEach(k=>{const G=root.querySelectorAll(`.gc[data-kind="${k}"]`);if(G.length&&![...G].some(x=>x.tabIndex===0))G[0].tabIndex=0})}
function gcVal(kind,id){if(kind==='sg')return S.cmp.sign[S.cmp.matrix.datum+'|'+id]||'';if(kind==='gt')return S.cmp.gate[id]||'';const [r,c]=id.split('|'),v=evRate(S,r,c);return v===null?'':v}
function gcSet(kind,id,v){const has=v!==''&&v!=null;V.gcur={...V.gcur,[kind]:id};
 if(kind==='gt'){if(has)S.cmp.gate[id]=v;else delete S.cmp.gate[id];return}
 const [r,c]=id.split('|');
 if(kind==='sg'){const k=S.cmp.matrix.datum+'|'+id;if(has)S.cmp.sign[k]=v;else delete S.cmp.sign[k]}
 else evPut(r,c,{v:has?+v:null});
 if(kind!=='bm')V.ev.row=r;
 const x=evConc(c);if(x&&has&&!S.cmp.rated[c])S.cmp.rated[c]={...x.pick}}
function gcName(kind,id){const [r,c]=id.split('|'),x=evProd(c)||evConc(c);
 if(kind==='gt'){const d=evDemands().find(y=>y.id===r);return `${d?d.text:'Demand'}, ${evNm(x)}`}
 const row=S.crs.find(y=>y.id===r)||S.cmp.matrix.extra.find(y=>y.id===r);return `${row&&row.text||'Untitled'}, ${evNm(x)}`}
const measText=(D,eid,pid)=>{const m=D.cmp.meas[eid+'|'+pid],e=D.ers.find(x=>x.id===eid);return m&&e?tgt({target:m.v,unit:e.unit}):''};
/* where a Benchmark target came from: product, measured value, and the product's source */
function citeText(D,e){if(e.basis!=='Benchmark')return '';const p=D.cmp.products.find(x=>x.id===D.cmp.cite[e.id]);if(!p)return '';const m=measText(D,e.id,p.id);return [p.name.trim()||'Unnamed product',m&&`measured ${m}`,p.source.trim()].filter(Boolean).join(', ')}
const basisText=(D,e)=>{const c=citeText(D,e);return c?`Benchmark: ${c}`:e.basis||''};
function citeH(e){if(e.basis!=='Benchmark')return '';const P=S.cmp.products;
 if(!P.length)return `<p class="small">Add the product this target came from under <b>Existing products</b> on the right side of the HoQ. The specification sheet then shows it as the source.</p>`;
 const id=S.cmp.cite[e.id]||'',m=id?measText(S,e.id,id):'';
 return `<label class="f" for="i-cite">Product behind this benchmark</label><select id="i-cite" data-k="ct:${e.id}:p"><option value="">Choose a product</option>${P.map(p=>`<option value="${p.id}" ${p.id===id?'selected':''}>${esc(evNm(p))}${measText(S,e.id,p.id)?`, ${esc(measText(S,e.id,p.id))}`:''}</option>`).join('')}</select>${id?(m?(m===tgt(e)?'<p class="small">The target equals the measured value. The specification sheet cites it.</p>':`<div class="irow" style="margin-top:8px"><button class="ghost sm" data-act="citeUse" data-id="${e.id}">Use ${esc(m)} as the target</button></div>`):'<p class="small">No measured value for this product yet. Enter it in the row under the matrix.</p>'):''}`}
function prFlags(D,p){return D.cmp.products.includes(p)&&!p.source.trim()&&D.crs.some(c=>evRate(D,c.id,p.id)!==null)?[{sev:'warn',msg:'Ratings have no source. Record where they came from: reviews, interviews, or hands-on use. These are customer opinions, not the opinions of the team.'}]:[]}
function prInspH(id,close){const p=evProd(id);if(!p)return '';const i=S.cmp.products.indexOf(p),n=S.crs.filter(c=>evRate(S,c.id,id)!==null).length;
 return `<div class="ihd"><h2 class="ih" tabindex="-1">Existing product ${i+1}</h2>${close}</div>
<label class="f" for="i-prn">Product</label><input id="i-prn" data-k="pr:${id}:name" value="${esc(p.name)}" placeholder="Brand and model, or how people solve this now">
<label class="f" for="i-prs">Source of the ratings</label><textarea id="i-prs" data-k="pr:${id}:source" rows="2" placeholder="24 customer reviews, 5 interviews, or a hands-on test">${esc(p.source)}</textarea>
<label class="f" for="i-pro">Note</label><textarea id="i-pro" data-k="pr:${id}:note" rows="2" placeholder="Price, link, what it does well">${esc(p.note)}</textarea>
<div class="alt"><b>Rating scale</b>${EV_LV.map((t,k)=>`${k+1} ${esc(t.toLowerCase())}`).join('. ')}. Rate each product the way its customers do. ${n} of ${S.crs.length} customer requirements rated.</div>
<div id="inspChecks">${lintH(prFlags(S,p))||'<p class="ok">No issues flagged.</p>'}</div>
<div class="irow" style="margin-top:14px"><button class="ghost sm" data-act="prDel" data-id="${id}">${V.pendingDel===id?`Confirm delete${n?` (clears ${plu(n,'rating')})`:''}`:'Delete'}</button></div>`}
/* what the ratings say about strategy: important needs only, and only once two or more products are rated on them */
function benchInsight(D){const P=D.cmp.products,low=[],high=[];
 D.crs.filter(c=>c.weight>=7).sort((a,b)=>b.weight-a.weight).forEach(c=>{const R=P.map(p=>({p,v:evRate(D,c.id,p.id)})).filter(x=>x.v!==null);if(R.length<2)return;
  const mx=Math.max(...R.map(x=>x.v));if(mx<=1)low.push(c);else if(mx>=3)high.push({c,by:R.filter(x=>x.v===mx).map(x=>x.p.name.trim()||'an unnamed product')})});
 return{low,high}}
function benchEvidence(D){const {low,high}=benchInsight(D),E=[];
 if(low.length)E.push(['Needs existing products serve poorly',`${low.map(c=>q(c.text)).join(', ')}. No rated product meets ${low.length>1?'these needs':'this need'} better than 2 of 5. A design that does has a clear advantage.`]);
 if(high.length)E.push(['Needs an existing product already serves well',`${high.map(x=>`${q(x.c.text)} (${x.by.join(' and ')})`).join(', ')}. Match this level first. Customers already expect it.`]);
 return E}
function benchSVG(D){const P=D.cmp.products,C=D.crs,W=1100,L=430,R=W-60,top=150,rh=40,H=top+Math.max(C.length,1)*rh+50,X=v=>L+40+v*(R-L-80)/4;
 let s=`<text x="40" y="48" font-size="24" font-weight="500">${esc(trunc((D.meta.title||'House of Quality')+': existing products',24,W-80))}</text><text x="40" y="76" font-size="15" fill="${MUTE}">How well each product meets each customer requirement. 1 does not meet it, 5 meets it fully.</text>`;
 if(!P.length||!C.length)return wrapSVG({body:s+`<text x="40" y="150" font-size="17" fill="${MUTE}">Add existing products on the right side of the HoQ to build this figure.</text>`,w:W,h:220});
 const mark=(i,x,y)=>i===0?`<circle cx="${x}" cy="${y}" r="7" fill="${INK}"/>`:i===1?`<rect x="${x-6.5}" y="${y-6.5}" width="13" height="13" fill="#fff" stroke="${INK}" stroke-width="2"/>`:i===2?`<polygon points="${x},${y-8} ${x+8},${y+6} ${x-8},${y+6}" fill="${INK}"/>`:i===3?`<polygon points="${x},${y-8} ${x+8},${y} ${x},${y+8} ${x-8},${y}" fill="#fff" stroke="${INK}" stroke-width="2"/>`:`<path d="M${x-6},${y-6}L${x+6},${y+6}M${x+6},${y-6}L${x-6},${y+6}" stroke="${INK}" stroke-width="3"/>`,dash=['','7 4','2 4','10 3 2 3','4 4'];
 let lx=40;P.forEach((p,i)=>{const n=trunc(p.name.trim()||'Unnamed product',14,(W-80)/P.length-46);s+=`<line x1="${lx}" x2="${lx+28}" y1="104" y2="104" stroke="${INK}" stroke-width="1.5" stroke-dasharray="${dash[i]}"/>${mark(i,lx+14,104)}<text x="${lx+36}" y="109" font-size="14">${esc(n)}</text>`;lx+=(W-80)/P.length});
 s+=`<text x="${L-10}" y="${top-8}" text-anchor="end" font-size="12" fill="${MUTE}">Weight</text>`;for(let v=0;v<5;v++)s+=`<text x="${X(v)}" y="${top-8}" text-anchor="middle" font-size="13" font-weight="500">${v+1}</text><line x1="${X(v)}" x2="${X(v)}" y1="${top}" y2="${top+C.length*rh}" stroke="${LIGHT}"/>`;
 C.forEach((c,r)=>{const y=top+r*rh;s+=`<line x1="40" x2="${R}" y1="${y}" y2="${y}" stroke="${LIGHT}"/><text x="40" y="${y+25}" font-size="15">${esc(trunc(c.text||'Untitled',15,L-110))}</text><text x="${L-10}" y="${y+25}" text-anchor="end" font-size="15" font-weight="500">${c.weight||''}</text>`});
 /* products that share a rating sit side by side so no marker hides another */
 const at=(c,i)=>{const v=evRate(D,c.id,P[i].id);if(v===null)return null;const G=P.map((p,k)=>k).filter(k=>evRate(D,c.id,P[k].id)===v);return X(v)+(G.indexOf(i)-(G.length-1)/2)*18};
 P.forEach((p,i)=>{let d='',pen=false;C.forEach((c,r)=>{const x=at(c,i);if(x===null){pen=false;return}d+=`${pen?'L':'M'}${x},${top+r*rh+20}`;pen=true});if(d)s+=`<path d="${d}" fill="none" stroke="${INK}" stroke-width="1.3" stroke-dasharray="${dash[i]}"/>`});
 P.forEach((p,i)=>C.forEach((c,r)=>{const x=at(c,i);if(x!==null)s+=mark(i,x,top+r*rh+20)}));
 return wrapSVG({body:s,w:W,h:H})}
function benchAlt(D){const P=D.cmp.products,E=benchEvidence(D);return P.length?`Benchmarking profile for ${D.meta.title||'the project'}. ${P.map(p=>`${p.name.trim()||'Unnamed product'}: ${D.crs.map(c=>({c,v:evRate(D,c.id,p.id)})).filter(x=>x.v!==null).map(x=>`${x.c.text} ${x.v+1}`).join(', ')||'not rated'}`).join('. ')}. ${E.map(x=>x.join(': ')).join(' ')}`:'Benchmarking profile. No existing products yet.'}

/* ---------- evaluation matrices ---------- */
V.ev={level:1,row:null,pane:'rate',guide:{on:false,i:0}};
const EV_LEVELS=[['1','1 Compare'],['2','2 Rate'],['3','3 Weigh']];
const evDatum=()=>{const d=S.cmp.matrix.datum;return evProd(d)||evConc(d)||null};
const evShown=id=>!S.cmp.matrix.hidden.includes(id);
const evCons=()=>S.mc.concepts.filter(c=>evShown(c.id)&&c.id!==S.cmp.matrix.datum);
const evCrs=()=>S.crs.filter(c=>c.text.trim()&&evShown(c.id));
const evRows=()=>V.ev.level===1?[...evCrs(),...S.cmp.matrix.extra]:evCrs();
const evTop=()=>topCRs(S).map(c=>c.id).filter(evShown);
const evSign=(r,c)=>S.cmp.sign[S.cmp.matrix.datum+'|'+r+'|'+c]||'';
/* the rating a concept carries into levels 2 and 3. Same as the datum means the datum's rating, not a new entry */
const evVal=(r,c)=>c!==S.cmp.matrix.datum&&evSign(r,c)==='S'?evRate(S,r,S.cmp.matrix.datum):evRate(S,r,c);
function evTotals(w){const R=evCrs().filter(c=>!w||c.weight),D=evDatum();return [...(D?[D]:[]),...evCons()].map(x=>{const V2=R.map(r=>({r,v:evVal(r.id,x.id)})),miss=V2.filter(y=>y.v===null).length;return{x,miss,tot:V2.reduce((a,y)=>a+(y.v||0)*(w?y.r.weight:1),0)}})}
/* concept order at level 3, best first, or null until every rating is in */
function evOrder(){const T=evTotals(true),R=evCrs();if(!T.length||!R.length||R.some(c=>!c.weight)||T.some(t=>t.miss))return null;return T.sort((a,b)=>b.tot-a.tot)}
function evOrderText(){const O=evOrder();if(!O)return '';let out='';O.forEach((t,i)=>out+=(i?(O[i-1].tot===t.tot?', tied with ':', then '):'')+evNm(t.x));return out}
function evDemands(){return [...S.ers.filter(e=>e.dw==='D').map(e=>({id:e.id,text:specText(e)||'Untitled requirement'})),...S.spec.rows.filter(r=>r.dw==='D'&&r.text.trim()).map(r=>({id:r.id,text:r.text.trim()}))]}
/* functions that deliver a customer requirement, from the function tree tags */
function evFns(cr){const has=n=>n.tags.includes(cr)||fnKids(n.id).some(has),R=mcRows(),A=R.filter(r=>has(r.n));return A.length?A:R.filter(r=>r.sub.tags.includes(cr))}
const evStale=c=>{const p=S.cmp.rated[c.id];return !!p&&mcRows().some(r=>(p[r.n.id]||'')!==(c.pick[r.n.id]||''))};
function evDecisionFlags(){const t=S.cmp.matrix.decision,O=evOrder()||[],L=[];if(!t.trim())return L;const N=(t.match(/\d+(\.\d+)?/g)||[]).map(Number);
 if(/\b(scored?|scores|scoring|points?|totals?)\b/i.test(t)||O.some(x=>x.tot>10&&N.includes(x.tot)))L.push({sev:'warn',msg:'Uses the matrix total as the reason. A total shows that the team used a tool. It does not measure the design. Explain which needs the concept meets better, and why.'});
 return L}
function evChecks(){const out=[],D=evDatum(),C=evCons(),R=evCrs(),X=S.cmp.matrix.extra,add=(sev,grp,msg,o)=>out.push({sev,grp,msg,...o});
 if(!S.crs.length){add('warn','Setup','No customer requirements yet. They become the criteria. Add them in the House of Quality.');return out}
 if(!S.mc.concepts.length){add('warn','Setup','No concepts yet. Build them in the morph chart.');return out}
 if(!D){add('warn','Setup','No datum chosen. Every comparison needs one reference.');return out}
 if(C.length<2)add('note','Setup','Fewer than two concepts to compare with the datum.');
 X.filter(x=>!x.text.trim()).forEach(x=>add('warn','Setup','A criterion has no text. Name it or delete it.',{row:x.id,lv:1}));
 C.filter(evStale).forEach(c=>add('warn','Ratings',`${evNm(c)} changed in the morph chart after it was rated. Review its ratings.`,{stale:c.id}));
 const top=evTop();
 [...R,...X].forEach(r=>{const cr=!X.includes(r),sg=C.map(c=>evSign(r.id,c.id)),nm=q(r.text||'Untitled'),dv=evRate(S,r.id,D.id);
  if(C.length>1&&sg.every(s=>s&&s===sg[0])){const vals=C.map(c=>evVal(r.id,c.id));if(!cr||vals.some(v=>v===null)||new Set(vals).size===1)add('note','Criteria',`${nm} rates every concept the same, so it does not help choose between them.`,{row:r.id})}
  C.forEach((c,i)=>{const s=sg[i],v=evRate(S,r.id,c.id);
   if(cr&&dv!==null&&v!==null&&(s==='+'&&v<=dv||s==='-'&&v>=dv))add('warn','Ratings',`${evNm(c)} on ${nm} is marked ${EV_SG[s]}, but its rating is ${v} and the datum is ${dv}. Change one of them.`,{row:r.id,lv:2});
   if(cr&&s&&top.includes(r.id)&&!evWhy(r.id,c.id).trim())add('warn','Reasons',`${evNm(c)} on ${nm} has no reason. This is one of the three highest weights, so the report needs one.`,{row:r.id})})});
 if(C.length>1&&R.length>2){const best=C.find(c=>R.every(r=>{const a=evVal(r.id,c.id);return a!==null&&C.every(o=>o===c||evVal(r.id,o.id)!==null&&evVal(r.id,o.id)<=a)})&&C.every(o=>o===c||R.some(r=>evVal(r.id,o.id)<evVal(r.id,c.id))));if(best)add('warn','Decision',`${evNm(best)} is best or tied on every criterion. Real concepts involve trade-offs. Look for what this one gives up.`)}
 const O=evOrder();if(O){const K=O.filter(t=>t.x!==D);if(K.length>1){const gap=K[0].tot-K[1].tot,swing=[...R].sort((a,b)=>b.weight-a.weight).find(r=>r.weight>=gap&&(evVal(r.id,K[0].x.id)>0||evVal(r.id,K[1].x.id)<4));if(swing)add('warn','Decision',gap===0?`${evNm(K[0].x)} and ${evNm(K[1].x)} are tied. Test the difference that matters most before choosing.`:`${evNm(K[0].x)} and ${evNm(K[1].x)} are close. Changing one rating on ${q(swing.text)} by one step would tie or reverse them. Test that difference before relying on the order.`,{row:swing.id,lv:2})}}
 C.forEach(c=>{const no=evDemands().filter(d=>S.cmp.gate[d.id+'|'+c.id]==='no');if(no.length)add('warn','Feasibility',`${evNm(c)} does not meet ${no.length===1?`a Demand: ${no[0].text}`:plu(no.length,'Demand')}. Change the concept or drop it.`)});
 evDecisionFlags().forEach(f=>add(f.sev,'Decision',f.msg));
 return out}

/* ---------- main view ---------- */
const evBadge=c=>evConc(c.id)?`<span class="mc-cb" style="--cc:${FT_SLIDE[S.mc.concepts.indexOf(c)%FT_SLIDE.length]}" aria-hidden="true">${MC_L[S.mc.concepts.indexOf(c)]}</span> `:'';
function evSetupH(){const M=S.cmp.matrix,P=S.cmp.products,opt=x=>`<option value="${x.id}" ${x.id===M.datum?'selected':''}>${esc(evNm(x))}</option>`;
 const box=(x,t)=>`<label class="evck"><input type="checkbox" data-k="hd:${x.id}:x" ${evShown(x.id)?'checked':''}> ${esc(t)}</label>`;
 return `<section class="ev-set" aria-label="Setup"><div class="evsr"><label class="ftf" for="evDatum"><span>Datum, the reference for every comparison</span><select id="evDatum" data-k="dm:x:x"><option value="">Choose a datum</option>${P.length?`<optgroup label="Existing products from the HoQ">${P.map(opt).join('')}</optgroup>`:''}<optgroup label="Concepts from the morph chart">${S.mc.concepts.map(opt).join('')}</optgroup></select></label>
<p class="small">${evProd(M.datum)?'Its ratings come from the benchmarking in the HoQ. Changing one here changes it there.':evConc(M.datum)?'This concept is the reference. Rate it once at level 2.':P.length?'Use the strongest existing product, or one strong concept.':'Use one strong concept, or add an existing product in the HoQ first and use it here.'}</p></div>
<details class="evpick" ${V.ev.pick?'open':''} data-evpick="1"><summary>Concepts and criteria (${evCons().length} and ${evRows().length})</summary><div class="evcols"><fieldset><legend>Concepts to compare</legend>${S.mc.concepts.filter(c=>c.id!==M.datum).map(c=>box(c,evNm(c))).join('')}</fieldset><fieldset><legend>Criteria from the HoQ</legend>${S.crs.filter(c=>c.text.trim()).map(c=>box(c,c.text)).join('')}</fieldset></div></details></section>`}
function evTableH(){const L=V.ev.level,D=evDatum(),C=evCons(),R=evRows(),X=S.cmp.matrix.extra,top=evTop(),kind=L===1?'sg':'rt',cur=evCur();
 let h=`<div class="evw" tabindex="0" role="region" aria-label="Evaluation matrix, scrollable"><table class="evt"><caption class="sr">Level ${L} evaluation matrix</caption><thead><tr><th scope="col">Criterion</th>${L===3?'<th scope="col" class="n">Weight</th>':''}<th scope="col" class="evd">${evBadge(D)}${esc(evNm(D))}<span class="small">Datum</span></th>${C.map(c=>`<th scope="col">${evBadge(c)}${esc(evNm(c))}${evStale(c)?'<span class="flag w" title="Changed after it was rated" aria-hidden="true">⚠</span><span class="sr">, changed after it was rated</span>':''}</th>`).join('')}</tr></thead><tbody>`;
 R.forEach((r,i)=>{const cr=!X.includes(r),dv=cr?evRate(S,r.id,D.id):null;
  h+=`<tr class="${cur&&cur.id===r.id?'cur':''}"><th scope="row"><button class="evrb" data-act="evRow" data-id="${r.id}" ${cur&&cur.id===r.id?'aria-current="true"':''}>${cr?`<span class="sw sm" style="background:${crColor(r)}" aria-hidden="true"></span>`:''}${esc(r.text||'Unnamed criterion')}</button>${top.includes(r.id)?'<span class="evtop">Top weight</span>':cr?'':'<span class="evtop">Level 1 only</span>'}</th>`;
  if(L===3){const cell=v=>v===null||!r.weight?'<td class="gap">Missing</td>':`<td><b>${v*r.weight}</b> <span class="small">${v} × ${r.weight}</span></td>`;h+=`<td class="n">${r.weight||'<span class="gap">Not set</span>'}</td>`+cell(dv).replace('<td','<td data-dt')+C.map(c=>cell(evVal(r.id,c.id))).join('')}
  else if(L===2)h+=`<td class="evd">${gcH('rt',r.id+'|'+D.id,i,0,dv,`${r.text}, ${evNm(D)}, datum`)}</td>`+C.map((c,j)=>{const nm=`${r.text}, ${evNm(c)}`;return evSign(r.id,c.id)==='S'?`<td class="same">${dv===null?'<span class="small">Same as datum</span>':`${dv} <span class="small">same</span>`}</td>`:`<td>${gcH('rt',r.id+'|'+c.id,i,j+1,evRate(S,r.id,c.id),nm)}</td>`}).join('');
  else h+=`<td class="evd">S</td>`+C.map((c,j)=>`<td>${gcH('sg',r.id+'|'+c.id,i,j,evSign(r.id,c.id),`${r.text||'Unnamed criterion'}, ${evNm(c)}`,{cls:'sg'})}</td>`).join('');
  h+='</tr>'});
 h+='</tbody><tfoot>';
 if(L===1)h+=[['+','Σ+, better'],['S','ΣS, same'],['-','Σ−, worse']].map(([s,t])=>`<tr><th scope="row">${t}</th><td class="evd">${s==='S'?R.length:0}</td>${C.map(c=>`<td>${R.filter(r=>evSign(r.id,c.id)===s).length}</td>`).join('')}</tr>`).join('');
 else{const T=evTotals(L===3);h+=`<tr><th scope="row"${L===3?' colspan="2"':''}>${L===3?'Weighted total':'Total'}</th>${T.map(t=>`<td>${t.miss?`<span class="small">${t.miss} missing</span>`:`<b>${t.tot}</b>`}</td>`).join('')}</tr>`}
 return h+'</tfoot></table></div>'}
function evStatusH(){const L=V.ev.level,R=evRows(),C=evCons(),D=evDatum();
 if(L===1){const n=R.length*C.length,k=R.reduce((a,r)=>a+C.filter(c=>evSign(r.id,c.id)).length,0);return k<n?`${k} of ${n} comparisons made. Work across one criterion at a time.`:'Every comparison is made. Continue to level 2.'}
 const u=evCrs().filter(c=>!c.weight).length;if(L===3&&u)return `${u} ${u===1?'criterion':'criteria'} without a weight. Set weights in the HoQ.`;
 const miss=evCrs().reduce((a,r)=>a+[D,...C].filter(x=>evVal(r.id,x.id)===null).length,0),S1=evCrs().reduce((a,r)=>a+C.filter(c=>evSign(r.id,c.id)==='S').length,0);
 if(L===2)return `${miss?`${plu(miss,'rating')} missing.`:'Every rating is in. Level 3 needs no new entries.'} ${S1?`${plu(S1,'cell')} marked S ${S1===1?'takes':'take'} the datum's rating.`:''}`;
 return miss?`${plu(miss,'rating')} missing. Finish them at level 2.`:`Order: ${evOrderText()}. The order starts the discussion. The reasons decide it.`}
function evGateH(){const G=evDemands(),C=evCons();if(!C.length)return '';
 return `<section class="ev-gate" aria-labelledby="evGh"><h2 id="evGh">Feasibility against the specification sheet</h2><p class="small">Demands from the specification sheet. These are not scored. A concept that cannot meet a Demand needs a change, whatever its rating.</p>${G.length?`<div class="evw" tabindex="0" role="region" aria-label="Feasibility table, scrollable"><table class="evt gate"><thead><tr><th scope="col">Demand</th>${C.map(c=>`<th scope="col">${evBadge(c)}${esc(evNm(c))}</th>`).join('')}</tr></thead><tbody>${G.map((d,i)=>`<tr><th scope="row">${esc(d.text)}</th>${C.map((c,j)=>`<td>${gcH('gt',d.id+'|'+c.id,i,j,S.cmp.gate[d.id+'|'+c.id]||'',`${d.text}, ${evNm(c)}`,{cls:'gt '+(S.cmp.gate[d.id+'|'+c.id]||'')})}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'<p class="mut">No Demands yet. Mark requirements D in the specification sheet.</p>'}</section>`}
function evDecH(){return `<section class="ev-dec" aria-labelledby="evDh"><h2 id="evDh">Decision</h2><label class="small" for="evDec">State which concept the team will develop, which needs it meets better, and what the team gives up by choosing it.</label><textarea id="evDec" rows="5" data-k="dc:x:x" aria-describedby="evDl" placeholder="The team will develop … because it … better than … . The team accepts … in exchange for … . The first test will be … .">${esc(S.cmp.matrix.decision)}</textarea><div id="evDl">${lintH(evDecisionFlags())}</div></section>`}
function evMainH(){
 if(!S.crs.some(c=>c.text.trim()))return '<div class="ft-empty"><p>The criteria are the customer requirements from the House of Quality. Add them there first.</p><button class="pri" data-act="tool" data-v="hoq">Open the House of Quality</button></div>';
 if(!S.mc.concepts.length)return '<div class="ft-empty"><p>The concepts come from the morph chart. Combine options into concepts there first.</p><button class="pri" data-act="tool" data-v="mc">Open the Morph Chart</button></div>';
 const D=evDatum();
 return `${evSetupH()}${D?`<div class="evlv"><div class="seg" role="group" aria-label="Matrix level">${EV_LEVELS.map(([v,t])=>`<button class="sm" data-act="evLevel" data-v="${v}" aria-pressed="${V.ev.level===+v}">${t}</button>`).join('')}</div><p class="small" id="evStat">${esc(evStatusH())}</p></div>${evTableH()}${V.ev.level===1?'<button class="ghost sm" data-act="evXadd">+ Add a criterion that is not in the HoQ</button>':''}${evGateH()}${evDecH()}`:'<div class="ft-empty"><p>Choose a datum to start. Every concept is compared with it.</p></div>'}`}

/* ---------- side panes ---------- */
const evCur=()=>{const R=evRows();return R.find(r=>r.id===V.ev.row)||R[0]||null};
function evWeakH(r,c){const F=evFns(r.id),me=evVal(r.id,c.id),low=evSign(r.id,c.id)==='-'||me!==null&&me<=1;if(!low||!F.length)return '';
 const rank={'-':0,S:1,'+':2},better=evCons().filter(o=>o!==c&&(me!==null&&evVal(r.id,o.id)!==null?evVal(r.id,o.id)>me:(rank[evSign(r.id,o.id)]??-1)>(rank[evSign(r.id,c.id)]??-1)));
 const L=F.map(f=>{const mine=mcOpt(f.n.id,c.pick[f.n.id]),alt=better.map(o=>({o,x:mcOpt(f.n.id,o.pick[f.n.id])})).filter(y=>y.x&&(!mine||y.x.id!==mine.id));return alt.length?`<li><b>${esc(fnCap(fnText(f.n)))}</b>: ${[...new Set(alt.map(y=>y.x.label))].map(l=>`${esc(l)} (${alt.filter(y=>y.x.label===l).map(y=>esc(evNm(y.o))).join(', ')})`).join('. ')}. <button class="linkb" data-act="evToMc" data-id="${f.n.id}">Open this row<span class="sr"> in the morph chart, ${esc(fnText(f.n))}</span></button></li>`:''}).join('');
 return L?`<div class="evimp"><b>What stronger concepts use</b><ul>${L}</ul></div>`:''}
function evRatePane(){const D=evDatum(),r=evCur();if(!D||!r)return '<div class="ft-pane"><h2 class="ih" tabindex="-1">Criterion</h2><p class="mut">Choose a datum to start.</p></div>';
 const L=V.ev.level,R=evRows(),i=R.indexOf(r),cr=!S.cmp.matrix.extra.includes(r),top=evTop().includes(r.id),C=evCons();
 const E=cr?S.ers.map(e=>({e,v:relv(S,r,e)})).filter(x=>x.v===9):[],P=S.cmp.products,F=cr?evFns(r.id):[];
 const seg4=(c,v)=>seg('evRt',r.id+'|'+c.id,[0,1,2,3,4].map(n=>[n,String(n),`${n}, ${EV_LV[n].toLowerCase()}`]),v===null?'x':v);
 const picks=c=>F.map(f=>{const o=mcOpt(f.n.id,c.pick[f.n.id]);return o?`${fnCap(fnText(f.n))}: ${o.label}`:''}).filter(Boolean).slice(0,4);
 let h=`<div class="ft-pane"><div class="ihd"><h2 class="ih" tabindex="-1">${cr?esc(r.text):'Added criterion'}</h2></div><div class="irow evnav"><button class="ghost sm" data-act="evStep" data-v="-1" ${i?'':'disabled'}>Previous</button><span class="small">${i+1} of ${R.length}${cr?` · weight ${r.weight||'not set'}`:''}</span><button class="ghost sm" data-act="evStep" data-v="1" ${i<R.length-1?'':'disabled'}>Next criterion</button></div>`;
 if(!cr)h+=`<label class="ftf wide"><span>Criterion</span><input data-k="xt:${r.id}:x" value="${esc(r.text)}" placeholder="Easy to fabricate with the tools available"></label><p class="small">This criterion stays at level 1. If it deserves a weight, add it to the HoQ as a customer requirement.</p><button class="linkb" data-act="evXdel" data-id="${r.id}">Delete this criterion</button>`;
 if(E.length)h+=`<h3 class="ish">Evidence to use</h3><p class="small">Engineering requirements with a strong relationship to this need, from the HoQ.</p><ul class="evev">${E.map(({e})=>{const M=P.map(p=>({p,m:measText(S,e.id,p.id)})).filter(x=>x.m);return `<li><b>${esc(e.name)}</b>, target ${esc(tgt(e)||'not set')}${M.length?`<br><span class="small">${M.map(x=>`${esc(evNm(x.p))} ${esc(x.m)}`).join(', ')}</span>`:''}</li>`}).join('')}</ul>`;
 if(cr){const v=evRate(S,r.id,D.id);h+=`<div class="evc"><div class="evch">${evBadge(D)}<b>${esc(evNm(D))}</b> <span class="small">datum</span></div>${L===1?`<p class="small">${v===null?'Not rated yet. Rate it at level 2.':`Rated ${v}: ${EV_LV[v].toLowerCase()}.`}</p>`:seg4(D,v)}</div>`}
 h+=C.map(c=>{const s=evSign(r.id,c.id),v=evRate(S,r.id,c.id),K=picks(c);
  return `<div class="evc"><div class="evch">${evBadge(c)}<b>${esc(evNm(c))}</b>${L>1&&s?` <span class="small">${EV_SG[s]}</span>`:''}</div>${K.length?`<p class="small">${K.map(esc).join('. ')}.</p>`:''}
${L===1?seg('evSg',r.id+'|'+c.id,[['+','+ Better'],['S','S Same'],['-','− Worse']],s||'x'):s==='S'?`<p class="small">Same as the datum${evRate(S,r.id,D.id)===null?'':`, so ${evRate(S,r.id,D.id)}`}.</p>`:seg4(c,v)}
<label class="ftf wide"><span>Reason${top?', needed for the report':''}</span><textarea rows="2" data-k="wy:${r.id}|${c.id}:x" placeholder="What about this concept makes it better or worse">${esc(evWhy(r.id,c.id))}</textarea></label>${evWeakH(r,c)}</div>`}).join('');
 return h+(L>1?`<p class="small">${EV_LV.map((t,k)=>`${k} ${t.toLowerCase()}`).join('. ')}.</p>`:'')+'</div>'}
function evChecksPane(){const A=evChecks();return `<div class="ft-pane"><div class="ihd"><h2 class="ih" tabindex="-1">Evaluation checks</h2></div>${A.length?[...new Set(A.map(x=>x.grp))].map(g=>`<h3 class="ish">${g}</h3>${A.filter(x=>x.grp===g).map(x=>`<div class="t gi">${tagH(x.sev)}<span>${esc(x.msg)}${x.row?` <button class="linkb" data-act="evShow" data-id="${x.row}" data-v="${x.lv||V.ev.level}">Show</button>`:''}${x.stale?` <button class="linkb" data-act="evKeep" data-id="${x.stale}">Ratings still hold</button>`:''}</span></div>`).join('')}`).join(''):'<p class="ok">No issues flagged.</p>'}</div>`}
function evText(){const D=evDatum(),C=evCons(),R=evRows(),L=[`Concept evaluation: ${S.meta.title||'project'}`,''];if(!D)return L.join('\n')+'No datum chosen yet.';
 L.push(`Datum: ${evNm(D)}.`);C.forEach(c=>{const by=s=>[...evCrs(),...S.cmp.matrix.extra].filter(r=>evSign(r.id,c.id)===s).map(r=>r.text);L.push('',`${evNm(c)}`,`  Better than the datum: ${by('+').join('; ')||'none'}.`,`  Worse than the datum: ${by('-').join('; ')||'none'}.`);evTop().forEach(id=>{const w=evWhy(id,c.id).trim();if(w)L.push(`  ${S.crs.find(x=>x.id===id).text}: ${w}`)});const no=evDemands().filter(d=>S.cmp.gate[d.id+'|'+c.id]==='no');if(no.length)L.push(`  Does not meet: ${no.map(d=>d.text).join('; ')}.`)});
 const o=evOrderText();if(o)L.push('',`Order after weighting: ${o}.`);L.push('',`Decision: ${S.cmp.matrix.decision.trim()||'not written yet.'}`);return L.join('\n')}
function evGrid(L){const D=evDatum(),C=evCons(),R=[...evCrs(),...(L===1?S.cmp.matrix.extra:[])],rows=[];if(!D)return{head:[],rows};
 const head=['Criterion',...(L===3?['Weight']:[]),`${evNm(D)} (datum)`,...C.map(evNm)],num=v=>v===null?'':String(v);
 R.forEach(r=>rows.push(L===1?[r.text,'S',...C.map(c=>EV_SY[evSign(r.id,c.id)]||'')]:L===2?[r.text,...[D,...C].map(x=>num(evVal(r.id,x.id)))]:[r.text,num(r.weight),...[D,...C].map(x=>{const v=evVal(r.id,x.id);return v===null||!r.weight?'':`${v} × ${r.weight} = ${v*r.weight}`})]));
 if(L===1)[['Σ+','+'],['ΣS','S'],['Σ−','-']].forEach(([t,s])=>rows.push([t,s==='S'?String(R.length):'0',...C.map(c=>String(R.filter(r=>evSign(r.id,c.id)===s).length))]));
 else rows.push([L===3?'Weighted total':'Total',...(L===3?['']:[]),...evTotals(L===3).map(t=>t.miss?'Incomplete':String(t.tot))]);
 return{head,rows,foot:L===1?3:1}}
function evTableHTML(L){const G=evGrid(L),td='border:1px solid #1a1a1a;padding:5px 8px;vertical-align:top;font-size:10.5pt;',n=G.rows.length;
 return `<table style="border-collapse:collapse;width:100%;font-family:Roboto,Arial,sans-serif;color:#0E2236"><thead><tr>${G.head.map((h,i)=>`<th scope="col" style="${td}text-align:${i?'center':'left'};background:#F5F6F8">${esc(h)}</th>`).join('')}</tr></thead><tbody>${G.rows.map((r,k)=>`<tr>${r.map((x,i)=>i?`<td style="${td}text-align:center${k>=n-G.foot?';font-weight:600':''}">${esc(x)}</td>`:`<th scope="row" style="${td}text-align:left;font-weight:${k>=n-G.foot?600:400}">${esc(x)}</th>`).join('')}</tr>`).join('')}</tbody></table>`}
const EV_CAP={1:'Level 1. Each concept is better than (+), the same as (S), or worse than (−) the datum.',2:'Level 2. Ratings from 0 (does not meet the need) to 4 (meets it fully).',3:'Level 3. Rating × customer requirement weight from the House of Quality.'};
function evExportPane(){const L=V.ev.level;return `<div class="ft-pane"><div class="ihd"><h2 class="ih" tabindex="-1">Export</h2></div><p class="small">Exports use the level on screen, level ${L}. The matrix prints in black and white on letter paper.</p>${evDatum()?`<div class="irow"><button class="ghost sm" data-act="evPrint">Print-ready matrix</button><button class="ghost sm" data-act="evCopyT">Copy as table</button><button class="ghost sm" data-act="evCsv">CSV</button><button class="ghost sm" data-act="evCopy">Copy text version</button></div>`:''}<h3 class="ish">Text version</h3><p class="small">Order and reasons, without totals. Use it to start the report section.</p><pre class="ft-out" tabindex="0" aria-label="Text version of the evaluation">${esc(evText())}</pre></div>`}

/* ---------- guide ---------- */
const EGUIDE=[
 {sel:'.ev-set',title:'Choose a datum',body:`<p>The datum is the one reference every concept is compared against. Use the strongest existing product, or one strong concept from the team.</p><p>A product rated in the House of Quality brings its ratings with it. Criteria come from the HoQ and concepts come from the morph chart, so there is nothing to retype.</p><p class="hint">Report hint: state why this datum was chosen. "Better" has no meaning until the reader knows the reference.</p>`,stat:()=>evDatum()?`Datum: ${evNm(evDatum())}.`:'No datum yet.'},
 {level:1,sel:'.evt .gc.sg',title:'Level 1: compare',body:`<p>Work across one criterion at a time. For each concept, choose <b>+</b> better, <b>S</b> same, or <b>−</b> worse than the datum. Finishing a whole criterion before moving on limits bias toward a favorite concept.</p><p>The panel shows what each concept uses for that need and the targets that measure it. Base each choice on that evidence.</p><p class="small">Keyboard: arrow keys move, and +, S, or - enters a value.</p>`,stat:evStatusH},
 {level:1,sel:'.ev-gate',title:'Check feasibility',body:`<p>Mark whether each concept can meet the Demands in the specification sheet. <b>Not yet known</b> is a useful answer. It identifies what to test next.</p>`,stat:()=>{const n=evDemands().length*evCons().length,k=evDemands().reduce((a,d)=>a+evCons().filter(c=>S.cmp.gate[d.id+'|'+c.id]).length,0);return `${k} of ${n} answered.`}},
 {level:2,sel:'.evt .gc',title:'Level 2: rate',body:`<p>Turn each + and − into a rating from 0 to 4. This separates a small advantage from a large one. Every S takes the datum's rating automatically.</p><p>Write a reason for each concept on the three highest weights. The report needs those reasons more than it needs the numbers.</p>`,stat:evStatusH},
 {level:3,sel:'.evt',title:'Level 3: weigh',body:`<p>Nothing new to enter. Each rating is multiplied by the customer requirement's weight from the HoQ, then added.</p><p>Look for the pattern. Which needs separate the concepts? Where does the leading concept fall behind? A total shows that the team used a tool. It does not measure the design.</p>`,stat:evStatusH},
 {sel:'.ev-dec',title:'Improve, then decide',body:`<p>The matrix does not pick a winner. For a weak rating, the panel lists what a stronger concept uses for the same function. Combining options often gives a better concept than any of the originals. Build it in the morph chart and compare it here.</p><p>Then write the decision: which concept, which needs it meets better, and what the team gives up.</p>`,stat:()=>S.cmp.matrix.decision.trim()?'Decision written.':'No decision yet.'}];
function evGuideH(){const G=V.ev.guide;if(!G.on)return '';const g=EGUIDE[G.i];return `<div class="ft-guide" id="evGuide"><div class="gh"><span class="gk">Guided walkthrough · ${G.i+1} of ${EGUIDE.length}</span><button class="ghost sm" data-act="guideClose" aria-label="Close guide">Close</button></div><h2 id="gT" tabindex="-1">${g.title}</h2>${g.body}<p class="gstat">${esc(g.stat())}</p><div class="gn"><button class="ghost sm" data-act="guidePrev" ${G.i?'':'disabled'}>Back</button><button class="pri sm" data-act="guideNext" ${G.i<EGUIDE.length-1?'':'disabled'}>Next</button></div></div>`}
function evGuideGo(i){V.ev.guide.i=clamp(i,0,EGUIDE.length-1);const g=EGUIDE[V.ev.guide.i];if(g.level)V.ev.level=g.level}
function evSpot(){const G=V.ev.guide;if(!G.on)return;[...document.querySelectorAll(EGUIDE[G.i].sel.split(',').map(x=>'#pEv '+x).join(','))].slice(0,40).forEach(e=>e.classList.add('gspot'))}

/* ---------- render ---------- */
const evPaneH=()=>V.ev.pane==='checks'?evChecksPane():V.ev.pane==='export'?evExportPane():evRatePane();
const evCnt=()=>{const n=evChecks().filter(x=>x.sev!=='note').length;return n?` <span class="cnt">${n}</span>`:''};
function renderEv(){const el=$('#pEv');if(!el)return;const P=V.ev.pane,sc=el.querySelector('.ft-side'),y=sc?sc.scrollTop:0,xs=[...el.querySelectorAll('.evw')].map(w=>w.scrollLeft);
 const tab=(v,l)=>`<button role="tab" class="ftab" data-act="evPane" data-v="${v}" aria-selected="${P===v}" tabindex="${P===v?0:-1}" id="evt-${v}" aria-controls="evPaneB">${l}</button>`;
 el.innerHTML=`<div class="ft"><div class="ft-main"><div class="sp-top"><div><div class="kicker">Evaluation matrices</div><h1>${esc(S.meta.title||'Untitled project')}</h1><p class="lead">An evaluation matrix compares every concept against one reference, one need at a time. It shows where each concept is strong and weak so the team can improve the concepts and explain its choice.</p></div></div>${evMainH()}</div>
<aside class="ft-side" aria-label="Evaluation tools">${evGuideH()}<div class="ftabs" role="tablist" aria-label="Evaluation panels">${tab('rate','Criterion')}${tab('checks',`Checks${evCnt()}`)}${tab('export','Export')}</div><div id="evPaneB" role="tabpanel" aria-labelledby="evt-${P}">${evPaneH()}</div></aside></div>`;
 gcFix(el);evSpot();const s2=el.querySelector('.ft-side');if(s2)s2.scrollTop=y;[...el.querySelectorAll('.evw')].forEach((w,i)=>{if(xs[i])w.scrollLeft=xs[i]})}
function evFocus(sel){const e=document.querySelector('#pEv '+sel);if(e)e.focus({preventScroll:false});return e}
/* typed fields: keep the field in place and refresh only what depends on it */
function evLight(){const c=document.getElementById('evt-checks');if(c)c.innerHTML='Checks'+evCnt();const d=document.getElementById('evDl');if(d)d.innerHTML=lintH(evDecisionFlags())}
/* returns true when the field belongs to this module */
function evInput(t,k){const [kind,id,f]=k.split(':');
 if(kind==='pr'){const p=evProd(id);if(p){p[f]=t.value;persist();renderHouse();const c=$('#inspChecks');if(c)c.innerHTML=lintH(prFlags(S,p))||'<p class="ok">No issues flagged.</p>'}}
 else if(kind==='ms'){if(t.value.trim())S.cmp.meas[id]={source:'',...S.cmp.meas[id],v:t.value};else delete S.cmp.meas[id];persist();if(V.sel&&V.sel.type==='er')renderInsp()}
 else if(kind==='ct'){if(t.value)S.cmp.cite[id]=t.value;else delete S.cmp.cite[id];persist();renderInsp();const e=$('#i-cite');if(e)e.focus()}
 else if(kind==='wy'){const [r,c]=id.split('|');evPut(r,c,{why:t.value});persist();evLight()}
 else if(kind==='xt'){const x=S.cmp.matrix.extra.find(y=>y.id===id);if(x){x.text=t.value;persist();const b=document.querySelector(`#pEv .evrb[data-id="${id}"]`);if(b)b.textContent=x.text||'Unnamed criterion';evLight()}}
 else if(kind==='dc'){S.cmp.matrix.decision=t.value;persist();evLight()}
 else if(kind==='dm'){S.cmp.matrix.datum=t.value;V.gcur=null;persist();render()}
 else if(kind==='hd'){const H=S.cmp.matrix.hidden;S.cmp.matrix.hidden=t.checked?H.filter(x=>x!==id):[...H,id];V.ev.pick=true;persist();render()}
 else return false;
 return true}

/* ---------- events ---------- */
document.addEventListener('toggle',ev=>{const d=ev.target;if(d&&d.dataset&&d.dataset.evpick)V.ev.pick=d.open},true);
document.addEventListener('keydown',ev=>{const t=ev.target;if(!t.classList||ev.ctrlKey||ev.metaKey||ev.altKey)return;
 if(ev.key==='Escape'&&V.tool==='ev'&&V.ev.guide.on&&t.closest('#evGuide')){act.guideClose();return}
 if(t.classList.contains('ftab')&&t.closest('#pEv')){const T=[...document.querySelectorAll('#pEv .ftab')],i=T.indexOf(t),j=ev.key==='ArrowRight'?(i+1)%T.length:ev.key==='ArrowLeft'?(i-1+T.length)%T.length:ev.key==='Home'?0:ev.key==='End'?T.length-1:-1;if(j<0)return;ev.preventDefault();ev.stopImmediatePropagation();V.ev.pane=T[j].dataset.v;renderEv();evFocus('#evt-'+V.ev.pane);return}
 if(!t.classList.contains('gc'))return;
 const {kind,id}=t.dataset,r=+t.dataset.r,c=+t.dataset.c,mv={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]}[ev.key];
 if(mv){ev.preventDefault();const root=t.closest('#hq,#pEv');let a=r,b=c,n=null;for(let s=0;s<40&&!n;s++){a+=mv[0];b+=mv[1];if(a<0||b<0)break;n=root.querySelector(`.gc[data-kind="${kind}"][data-r="${a}"][data-c="${b}"]`)}
  if(n){root.querySelectorAll(`.gc[data-kind="${kind}"][tabindex="0"]`).forEach(x=>x.tabIndex=-1);n.tabIndex=0;V.gcur={...V.gcur,[kind]:n.dataset.id};n.focus()}return}
 const v=gcKey(kind,ev.key);if(v===undefined)return;ev.preventDefault();gcSet(kind,id,v);persist();render()});
/* the value a key enters in a grid or its menu: '' clears, undefined is not a value key */
function gcKey(kind,key){if(key==='Delete'||key==='Backspace')return '';const k=key.toLowerCase();
 if(kind==='bm')return k==='0'?'':/^[1-5]$/.test(k)?+k-1:undefined;
 if(kind==='rt')return /^[0-4]$/.test(k)?+k:undefined;
 if(kind==='sg')return{'+':'+','=':'+',s:'S','-':'-'}[k];
 return{y:'yes',n:'no',u:'unknown'}[k]}
Object.assign(act,{
 benchTog(){V.bench=!benchOpen();if(!V.bench&&V.sel&&V.sel.type==='pr')V.sel=null;if(V.bench&&!S.cmp.products.length){act.prAdd();return}V.focusTo='[data-act="benchTog"]';render()},
 selPr(b){V.sel={type:'pr',id:b.dataset.id};V.pendingDel=null;render()},
 prAdd(){if(S.cmp.products.length>=5)return;const p={id:uid('pr'),name:'',source:'',note:''};S.cmp.products.push(p);V.bench=true;V.sel={type:'pr',id:p.id};V.focusTo='#i-prn';persist();render()},
 prDel(b){const id=b.dataset.id,M=S.cmp;if(V.pendingDel!==id){V.pendingDel=id;render();return}
  M.products=M.products.filter(p=>p.id!==id);[M.rate,M.meas].forEach(o=>Object.keys(o).forEach(k=>{if(k.endsWith('|'+id))delete o[k]}));Object.keys(M.sign).forEach(k=>{if(k.startsWith(id+'|'))delete M.sign[k]});Object.keys(M.cite).forEach(k=>{if(M.cite[k]===id)delete M.cite[k]});if(M.matrix.datum===id)M.matrix.datum='';
  V.pendingDel=null;V.sel=null;V.focusTo='#hq .c-adder [data-act="prAdd"]';persist();render();toast('Product deleted')},
 citeUse(b){const e=S.ers.find(x=>x.id===b.dataset.id),m=e&&S.cmp.meas[e.id+'|'+S.cmp.cite[e.id]];if(!m)return;tgtRelink(e,()=>{e.target=m.v});stampSpec('er',e);V.focusTo='#i-target';persist();render()},
 gcell(b){const {kind,id}=b.dataset;V.gcur={...V.gcur,[kind]:id};if(kind==='sg'||kind==='rt'){V.ev.row=id.split('|')[0];V.ev.pane='rate';renderEv()}openMenu(kind,id)},
 evLevel(b){V.ev.level=+b.dataset.v;render()},
 evRow(b){V.ev.row=b.dataset.id;V.ev.pane='rate';renderEv();evFocus('.ft-pane .ih')},
 evStep(b){const R=evRows(),i=R.indexOf(evCur())+(+b.dataset.v);if(!R[i])return;V.ev.row=R[i].id;renderEv();$('#pEv .ft-side').scrollTop=0;evFocus('.ft-pane .ih')},
 evShow(b){V.ev.row=b.dataset.id;V.ev.level=S.cmp.matrix.extra.some(x=>x.id===b.dataset.id)?1:+b.dataset.v;V.ev.pane='rate';renderEv();evFocus('.ft-pane .ih')},
 evSg(b){const {id,v}=b.dataset;gcSet('sg',id,gcVal('sg',id)===v?'':v);persist();render()},
 evRt(b){const {id,v}=b.dataset;gcSet('rt',id,String(gcVal('rt',id))===v?'':v);persist();render()},
 evPane(b){V.ev.pane=b.dataset.v;renderEv();evFocus('.ft-pane .ih')},
 evKeep(b){const c=evConc(b.dataset.id);if(!c)return;S.cmp.rated[c.id]={...c.pick};persist();renderEv();evFocus('.ft-pane .ih');toast('Ratings confirmed for the current concept')},
 evXadd(){const x={id:uid('xc'),text:''};S.cmp.matrix.extra.push(x);V.ev.row=x.id;V.ev.pane='rate';persist();renderEv();evFocus(`[data-k="xt:${x.id}:x"]`)},
 evXdel(b){const id=b.dataset.id,M=S.cmp;M.matrix.extra=M.matrix.extra.filter(x=>x.id!==id);Object.keys(M.sign).forEach(k=>{if(k.split('|')[1]===id)delete M.sign[k]});Object.keys(M.rate).forEach(k=>{if(k.startsWith(id+'|'))delete M.rate[k]});V.ev.row=null;persist();renderEv();evFocus('[data-act="evXadd"]');toast('Criterion deleted')},
 evToMc(b){V.tool='mc';V.mc.row=b.dataset.id;V.mc.opt=null;V.mc.pane='ideas';V.focusTo=`#pMc .mc-fnb[data-r="${b.dataset.id}"]`;render()},
 evPrint(b){const L=V.ev.level;V.ovFrom=b;$('#ovT').textContent='Evaluation matrix';$('#ovB').innerHTML='<button class="pri sm" data-act="evPrintDl">Download print file</button><button class="ghost sm" data-act="evCopyT">Copy as table</button>';$('#ovS').innerHTML=`<div class="prpage">${evPrintBody(L)}</div>`;$('#ov').hidden=false;document.body.style.overflow='hidden';$('#ov [data-act="closeOv"]').focus()},
 evPrintDl(){saveFile(slug()+'_evaluation_matrix.html',`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${esc(S.meta.title||'Evaluation matrix')}</title><style>@page{size:letter landscape;margin:0.5in}body{margin:0}</style></head><body>${evPrintBody(V.ev.level)}</body></html>`)},
 evCopyT(){copyHTML(evTableHTML(V.ev.level),(G=>[G.head,...G.rows].map(r=>r.join('\t')).join('\n'))(evGrid(V.ev.level)))},
 evCsv(){const G=evGrid(V.ev.level);saveFile(slug()+'_evaluation_level_'+V.ev.level+'.csv',[G.head,...G.rows].map(r=>r.map(csvq).join(',')).join('\n'))},
 evCopy(){copyText(evText())}
});
const evPrintBody=L=>`<div style="font-family:Roboto,Arial,sans-serif;color:#0E2236"><h1 style="font-size:16pt;margin:0 0 4pt">Evaluation matrix, level ${L}</h1><p style="font-size:10pt;margin:0 0 10pt">${esc(S.meta.title||'')}${S.meta.team?' · Team '+esc(S.meta.team):''}. ${EV_CAP[L]} Datum: ${esc(evNm(evDatum()))}.</p>${evTableHTML(L)}</div>`;
async function copyHTML(html,text){
 try{await navigator.clipboard.write([new ClipboardItem({'text/html':new Blob([html],{type:'text/html'}),'text/plain':new Blob([text],{type:'text/plain'})})]);toast('Copied as a formatted table. Paste into Word or Google Docs.');return}catch(e){}
 try{const d=document.createElement('div');d.innerHTML=html;d.style.cssText='position:fixed;left:-9999px';document.body.appendChild(d);const g=document.createRange();g.selectNodeContents(d);const s=getSelection();s.removeAllRanges();s.addRange(g);const ok=document.execCommand('copy');s.removeAllRanges();d.remove();if(ok){toast('Copied as a formatted table. Paste into Word or Google Docs.');return}}catch(e){}
 toast('Copy blocked. Use the CSV or print-ready file instead.')}

/* ---------- sample ---------- */
(()=>{const P=[['Courier delivery','Student interviews and app reviews'],['Sidewalk delivery robot','Published reviews and one observed delivery'],['Walk to the restaurant','Student interviews']],K=[1,2,3,4,5,6,7,8,9].map(n=>'cr-c'+n),C=['c-s0','c-s1','c-s2'];
 const M={products:P.map(([name,source],i)=>({id:'pr-s'+i,name,source,note:''})),rate:{},sign:{},meas:{},cite:{'er-e1':'pr-s2'},gate:{},rated:Object.fromEntries(SAMPLE.mc.concepts.map(c=>[c.id,{...c.pick}])),matrix:{datum:'pr-s0',hidden:[],extra:[{id:'xc-s0',text:'Easy to build with shop tools'}],decision:'The team will develop Tethered lower because it keeps food hot and lands closer to the marked spot than the other concepts. The team accepts more noise and a higher cost per delivery than a courier in exchange for a faster delivery. The first test will lower a full box on the tether and measure descent speed.'}};
 [[3,1,1,2,3,3,2,3,3],[3,2,1,2,3,4,3,3,3],[4,3,0,4,3,4,4,4,2]].forEach((R,i)=>R.forEach((v,k)=>M.rate[K[k]+'|pr-s'+i]={v,why:''}));
 const why={'cr-c1|c-s0':'The box stays attached until it is on the ground.','cr-c1|c-s1':'A drifting box can land on a person.','cr-c1|c-s2':'No obstacle sensing, so safety depends on the operator.','cr-c2|c-s0':'Foam insulation and a 10 min flight.','cr-c2|c-s1':'A chemical heat pack adds heat during the flight.','cr-c2|c-s2':'Reflective foil slows heat loss less than a courier bag.','cr-c3|c-s0':'Direct flight with no traffic or parking.','cr-c3|c-s1':'Drops the box without hovering to lower it.','cr-c3|c-s2':'An operator must fly each trip by hand.'};
 [['S','-','-'],['+','+','S'],['+','+','+'],['+','-','S'],['S','-','S'],['-','-','-'],['-','-','S'],['S','S','-'],['S','-','-']].forEach((R,k)=>R.forEach((s,i)=>M.sign[`pr-s0|${K[k]}|${C[i]}`]=s));
 [[null,1,2],[3,3,null],[3,4,2],[3,1,null],[null,1,null],[1,2,1],[1,1,null],[null,null,2],[null,2,1]].forEach((R,k)=>R.forEach((v,i)=>{const id=K[k]+'|'+C[i];if(v!==null||why[id])M.rate[id]={v,why:why[id]||''}}));
 ['-','S','+'].forEach((s,i)=>M.sign[`pr-s0|xc-s0|${C[i]}`]=s);
 [['er-e1',['48','52','60']],['er-e2',['35','30','25']],['er-e4',['200','100','']],['er-e6',['70','55','']],['er-e9',['6.00','2.00','0']]].forEach(([e,L])=>L.forEach((v,i)=>{if(v)M.meas[e+'|pr-s'+i]={v,source:''}}));
 [['er-e1',['yes','yes','unknown']],['er-e2',['yes','yes','unknown']],['er-e7',['unknown','yes','yes']],['er-e8',['yes','unknown','yes']],['sx1',['yes','yes','yes']],['sx2',['yes','yes','yes']],['sx3',['yes','yes','yes']]].forEach(([e,L])=>L.forEach((v,i)=>M.gate[e+'|'+C[i]]=v));
 SAMPLE.cmp=M})();
