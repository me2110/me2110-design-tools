from _paths import APP, AXE, OUT, LAUNCH, THREE
import asyncio,sys
from playwright.async_api import async_playwright
AXEQ="async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa']})).violations.filter(v=>!v.nodes.every(n=>n.target.join(' ').includes('toast'))).map(v=>[v.id,v.nodes.length,v.nodes[0].target.join(' '),v.nodes[0].failureSummary.slice(0,150)])"
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(**LAUNCH,args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=await b.new_page(viewport={'width':1440,'height':1000})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.route('**/three.min.js',lambda r:r.fulfill(path=THREE,content_type='text/javascript'))
    await pg.goto(APP);await pg.evaluate("()=>localStorage.clear()");await pg.reload()
    await pg.click('#bSample');await pg.wait_for_timeout(3100)
    if await pg.is_visible('#guide [data-act=guideClose]'): await pg.click('#guide [data-act=guideClose]')
    await pg.click('#tl-ft');await pg.wait_for_timeout(400)
    await pg.add_script_tag(path=AXE)
    print('axe tree',await pg.evaluate(AXEQ))
    # add a task under Generate lift and type a bad function
    await pg.click('.ftt-add[data-id="fn-a"]');await pg.wait_for_timeout(300)
    await pg.keyboard.type('Rotating');await pg.wait_for_timeout(400)
    await pg.fill('[data-f="noun"]','propeller smoothly using a motor');await pg.wait_for_timeout(700)
    print('flags:',await pg.inner_text('#ftFlags'))
    await pg.click('#ftFlags [data-act="ftQual"]');await pg.wait_for_timeout(400)
    print('after qual noun:',await pg.input_value('[data-f="noun"]'),'| quals',await pg.inner_text('.ft-pane .chips >> nth=0'))
    await pg.fill('[data-f="verb"]','Rotate');await pg.fill('[data-f="noun"]','rotor');await pg.wait_for_timeout(800)
    print('flags2:',await pg.inner_text('#ftFlags'))
    print('motion tiles',await pg.locator('.dof6 .dt.free').count(),await pg.inner_text('.ft-dofsum'))
    await pg.wait_for_timeout(1500);await pg.screenshot(path=OUT+'/ft4.png')
    await pg.click('[data-act="ftDof"][data-k="rx"]');await pg.wait_for_timeout(300);print('after fix rx:',await pg.inner_text('#ftFlags'))
    print('axe node',await pg.evaluate(AXEQ))
    await pg.click('#ftt-lib');await pg.wait_for_timeout(800);await pg.click('.ft-lc >> nth=19');await pg.wait_for_timeout(1500);await pg.screenshot(path=OUT+'/ft5.png')
    print('axe lib',await pg.evaluate(AXEQ))
    await pg.click('#ftt-checks');await pg.wait_for_timeout(300);print((await pg.inner_text('#ftPaneB'))[:600])
    await pg.click('#ftt-export');await pg.wait_for_timeout(300);await pg.click('[data-act="ftPrint"]');await pg.wait_for_timeout(500);await pg.screenshot(path=OUT+'/ft6.png');await pg.click('#ov [data-act="closeOv"]')
    # guide
    await pg.click('#gBtn');await pg.wait_for_timeout(300)
    for i in range(7):
      print('guide',i,await pg.inner_text('#gT'),'|',await pg.inner_text('.ft-guide .gstat'),'| spots',await pg.locator('#pFt .gspot').count())
      if i<6: await pg.click('.ft-guide [data-act="guideNext"]');await pg.wait_for_timeout(200)
    print('axe guide',await pg.evaluate(AXEQ))
    await pg.click('#bTheme');await pg.wait_for_timeout(300);await pg.click('.ftn[data-id="fn-e1"]');await pg.wait_for_timeout(1500);await pg.screenshot(path=OUT+'/ft7.png')
    print('axe dark',await pg.evaluate(AXEQ))
    # delete with confirm
    await pg.click('.ftn[data-id="fn-e"]');await pg.click('[data-act="ftDel"]');await pg.wait_for_timeout(200);print('del btn',await pg.inner_text('[data-act="ftDel"]'));await pg.click('[data-act="ftDel"]');await pg.wait_for_timeout(200)
    print('nodes',await pg.evaluate("()=>JSON.parse(localStorage.getItem('me2110-hoq-v1')).ft.nodes.length"))
    print('ERR',errs[:6]);await b.close()
asyncio.run(main())
