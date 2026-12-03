from _paths import APP, AXE, OUT, LAUNCH
import asyncio
from playwright.async_api import async_playwright
AXE=open(AXE).read()
async def run(pg,label):
    await pg.add_script_tag(content=AXE)
    r=await pg.evaluate("async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});return r.violations.map(v=>({id:v.id,n:v.nodes.length,t:v.nodes.slice(0,3).map(x=>x.target.join(' ')+' :: '+(x.failureSummary||'').split('\\n').slice(1,2).join(''))}))}")
    for v in r: print(label,v['id'],v['n']);[print('    ',t[:230]) for t in v['t']]
    if not r: print(label,'clean')
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(**LAUNCH)
    for scheme,w in [('light',1440),('dark',1440),('light',390)]:
      pg=await b.new_page(viewport={'width':w,'height':900},color_scheme=scheme)
      errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
      await pg.goto(APP)
      await pg.evaluate("()=>localStorage.clear()"); await pg.reload(); await pg.wait_for_timeout(200)
      await run(pg,f'{scheme}{w} empty+guide')
      await pg.click('#bSample'); await pg.wait_for_timeout(200)
      await run(pg,f'{scheme}{w} sample')
      await pg.click('[data-act=selEr][data-id="er-e7"] >> nth=0'); await pg.wait_for_timeout(200); await run(pg,f'{scheme}{w} er')
      await pg.click('.crin[data-k="cr:cr-c1:text"]'); await pg.wait_for_timeout(200); await run(pg,f'{scheme}{w} cr')
      await pg.click('#auditBtn'); await pg.wait_for_timeout(200); await run(pg,f'{scheme}{w} audit')
      await pg.click('#t-ins'); await pg.wait_for_timeout(200); await run(pg,f'{scheme}{w} insights')
      await pg.click('#t-exp'); await pg.wait_for_timeout(200); await run(pg,f'{scheme}{w} export')
      print('ERR',errs); await pg.close()
    await b.close()
asyncio.run(main())
