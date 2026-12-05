from _paths import APP, AXE, OUT, LAUNCH, THREE
import asyncio
from playwright.async_api import async_playwright
AXEQ="async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa']})).violations.filter(v=>!v.nodes.every(n=>n.target.join(' ').includes('toast'))).map(v=>[v.id,v.nodes.length,v.nodes[0].target.join(' ')])"
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(**LAUNCH,args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);pg=await b.new_page(viewport={'width':1440,'height':1000})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.route('**/three.min.js',lambda r:r.fulfill(path=THREE,content_type='text/javascript'))
    await pg.goto(APP);await pg.evaluate("()=>localStorage.clear()");await pg.reload()
    await pg.click('#bSample');await pg.wait_for_timeout(3100)
    if await pg.is_visible('#guide [data-act=guideClose]'): await pg.click('#guide [data-act=guideClose]')
    await pg.click('#tl-ft');await pg.wait_for_timeout(300)
    await pg.add_script_tag(path=AXE)
    await pg.click('#ftt-plan');await pg.wait_for_timeout(300);print(await pg.inner_text('#ftPaneB'));print('axe plan',await pg.evaluate(AXEQ))
    await pg.click('[data-act="ftPlanCopy"]')
    await pg.click('.ftn[data-id="fn-d1"]');await pg.wait_for_timeout(300)
    await pg.select_option('[data-ftdep="fn-d1"]','fn-a1');await pg.wait_for_timeout(200)
    await pg.check('[data-ftcots="fn-d1"]');await pg.wait_for_timeout(200)
    print('deps',await pg.evaluate("()=>JSON.parse(localStorage.getItem('me2110-hoq-v1')).ft.nodes.find(n=>n.id==='fn-d1')"))
    print('axe node',await pg.evaluate(AXEQ))
    await pg.click('#ftt-checks');print('checks:',(await pg.inner_text('#ftPaneB')).replace('\n',' | ')[:400])
    await pg.click('#ftt-plan');await pg.click('[data-act="ftPlanPrint"]');await pg.wait_for_timeout(300);await pg.screenshot(path=OUT+'/plan.png');print('axe print',await pg.evaluate(AXEQ))
    print('ERR',errs);await b.close()
asyncio.run(main())
