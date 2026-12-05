"""Inject the Function Tree module into index.html. Idempotent: replaces the marked blocks on rerun."""
import re, sys, json, pathlib
SRC = pathlib.Path(__file__).parent
P = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else SRC.parent.parent / 'index.html'
s = P.read_text()

def R(a, b, count=1):
    global s
    if b in s:
        return
    assert a in s, 'missing: ' + a[:90]
    s = s.replace(a, b, count)

def block(tag, content, anchor, before=True):
    global s
    beg, end = f'/* {tag}:BEGIN */', f'/* {tag}:END */'
    blk = f'{beg}\n{content}\n{end}\n'
    if beg in s:
        i, j = s.index(beg), s.index(end) + len(end) + 1
        s = s[:i] + blk + s[j:]
    else:
        assert anchor in s, anchor
        i = s.index(anchor)
        s = s[:i] + blk + s[i:] if before else s[:i + len(anchor)] + blk + s[i + len(anchor):]

css = (SRC / 'ft.css').read_text()
js = (SRC / 'lib.js').read_text() + '\n' + (SRC / 'mech.js').read_text() + '\n' + (SRC / 'ft.js').read_text()
sample = (SRC / 'sample_ft.js').read_text()
block('FTCSS', css, '</style>')
block('FTJS', js + '\n' + sample, 'syncTheme();render();')

R('<button aria-disabled="true" title="Coming later">Function Tree<small>later</small></button>', '<button data-act="tool" data-v="ft" id="tl-ft">Function Tree</button>')
R('<div id="pSpec" hidden></div>', '<div id="pSpec" hidden></div>\n  <div id="pFt" hidden></div>')
R("spec:{format:'me2110',issued:'',forName:'',groups:[],rows:[],hide:{}}});", "spec:{format:'me2110',issued:'',forName:'',groups:[],rows:[],hide:{}},ft:{nodes:[]}});")
R(" o.stakeholders=o.stakeholders.map(s=>({id:s.id||uid('sh')",
  " {const f=(d.ft&&Array.isArray(d.ft.nodes))?d.ft.nodes:[];const ids=new Set(f.map(n=>n&&n.id));o.ft={nodes:f.filter(n=>n&&n.id).map(n=>({id:String(n.id),parent:n.parent&&ids.has(n.parent)?String(n.parent):null,verb:String(n.verb||''),noun:String(n.noun||''),ctx:String(n.ctx||''),lib:String(n.lib||''),dof:Array.isArray(n.dof)?n.dof.filter(k=>['tx','ty','tz','rx','ry','rz'].includes(k)):null,dofSet:!!n.dofSet,tags:Array.isArray(n.tags)?n.tags.map(String):[],q:Array.isArray(n.q)?n.q.map(String):[],risk:['low','high'].includes(n.risk)?n.risk:'',cots:!!n.cots,deps:Array.isArray(n.deps)?n.deps.map(String).filter(x=>ids.has(x)&&x!==String(n.id)):[],note:String(n.note||'')}))};const roots=o.ft.nodes.filter(n=>!n.parent);roots.slice(1).forEach(n=>n.parent=roots[0].id)}\n o.stakeholders=o.stakeholders.map(s=>({id:s.id||uid('sh')")
# tabs and panels
R("const sp=V.tool==='spec';\n ['hoq','spec'].forEach", "const sp=V.tool==='spec',ft=V.tool==='ft';\n ['hoq','spec','ft'].forEach")
R("if(tl)tl.hidden=sp;", "if(tl)tl.hidden=sp||ft;")
R("$('#pHouse').hidden=sp||V.tab!=='house';$('#pOther').hidden=sp||V.tab==='house';$('#pSpec').hidden=!sp;",
  "$('#pHouse').hidden=sp||ft||V.tab!=='house';$('#pOther').hidden=sp||ft||V.tab==='house';$('#pSpec').hidden=!sp;$('#pFt').hidden=!ft;")
R("const G=sp?V.sguide:V.guide;$('#gBtn').textContent=G.on?'Guide on':(sp?'Guided walkthrough':'Guided build');",
  "const G=ft?V.ft.guide:sp?V.sguide:V.guide;$('#gBtn').textContent=G.on?'Guide on':(sp||ft?'Guided walkthrough':'Guided build');$('#auditBtn').textContent=ft?'Checks':'Audit';")
R("document.title=V.tool==='spec'?'Specification Sheet: ME2110 Design Tools':", "document.title=V.tool==='ft'?'Function Tree: ME2110 Design Tools':V.tool==='spec'?'Specification Sheet: ME2110 Design Tools':")
R(" if(V.tool==='spec'){renderSpec();renderInsp();renderGuide()}", " if(V.tool==='ft'){renderFt();renderGuide()}\n else if(V.tool==='spec'){renderSpec();renderInsp();renderGuide()}")
R("function renderGuide(){\n const el=$('#guide');if(!el)return;\n", "function renderGuide(){\n const el=$('#guide');if(!el)return;\n if(V.tool==='ft'){el.hidden=true;return}\n")
R("function syncSide(){const sd=sideEl();if(!sd)return;const show=V.tool==='spec'?", "function syncSide(){const sd=sideEl();if(!sd)return;const show=V.tool==='ft'?false:V.tool==='spec'?")
R("tool(b){const v=b.dataset.v;if(!['hoq','spec'].includes(v))return;", "tool(b){const v=b.dataset.v;if(!['hoq','spec','ft'].includes(v))return;")
R("if(ev.key==='Escape'&&(V.tool==='spec'?V.sguide.on:V.guide.on)&&$('#guide').contains(t)){act.guideClose();return}",
  "if(ev.key==='Escape'&&V.tool==='ft'&&V.ft.guide.on&&t.closest&&t.closest('#ftGuide')){act.guideClose();return}\n if(ev.key==='Escape'&&(V.tool==='spec'?V.sguide.on:V.guide.on)&&$('#guide').contains(t)){act.guideClose();return}")
FTG = "const fg=V.ft.guide;"
R(" audit(){if(V.tool==='spec')", " audit(){if(V.tool==='ft'){V.ft.pane='checks';renderFt();const h=document.querySelector('#pFt .ft-pane .ih');if(h)h.focus();return}if(V.tool==='spec')")
R(" guideStart(){if(V.tool==='spec')", " guideStart(){if(V.tool==='ft'){V.ft.guide.on=true;V.ft.guide.seen=true;render();act.guideScroll();return}if(V.tool==='spec')")
R(" guideToggle(){(V.tool==='spec'?V.sguide.on:V.guide.on)", " guideToggle(){(V.tool==='ft'?V.ft.guide.on:V.tool==='spec'?V.sguide.on:V.guide.on)")
R(" guideNext(){if(V.tool==='spec')", " guideNext(){if(V.tool==='ft'){V.ft.guide.i=Math.min(FGUIDE.length-1,V.ft.guide.i+1);render();act.guideScroll();return}if(V.tool==='spec')")
R(" guidePrev(){if(V.tool==='spec')", " guidePrev(){if(V.tool==='ft'){V.ft.guide.i=Math.max(0,V.ft.guide.i-1);render();act.guideScroll();return}if(V.tool==='spec')")
R(" guideClose(){if(V.tool==='spec')", " guideClose(){if(V.tool==='ft'){V.ft.guide.on=false;render();const b=$('#gBtn');if(b)b.focus();return}if(V.tool==='spec')")
R(" guideScroll(){if(V.tool==='spec')", " guideScroll(){if(V.tool==='ft'){const t=document.querySelector('#pFt .gspot');if(t)t.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});const h=$('#gT');if(h)h.focus({preventScroll:true});return}if(V.tool==='spec')")
P.write_text(s)
print('ok', len(s))
