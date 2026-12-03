from _paths import APP, AXE, OUT, LAUNCH
import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(**LAUNCH);pg=await b.new_page(viewport={'width':1440,'height':1000})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto(APP);await pg.evaluate("()=>localStorage.clear()");await pg.reload()
    await pg.click('#bSample');await pg.wait_for_timeout(3100)
    await pg.click('.hb[data-act="selEr"] >> nth=0');await pg.wait_for_timeout(300)
    print('panel:',await pg.inner_text('#insp .ih'),'| relrows',await pg.locator('#insp .relrow').count(),'| checks',await pg.locator('#insp #inspChecks').count(),'| last h3s',await pg.evaluate("()=>[...document.querySelectorAll('#insp h3')].map(h=>h.textContent)"))
    print('side height',await pg.evaluate("()=>document.querySelector('#side').getBoundingClientRect().height"))
    await pg.click('[data-act="desel"]');await pg.wait_for_timeout(200)
    await pg.screenshot(path=OUT+'/erp.png')
    
    if not await pg.is_visible('#guide'): await pg.click('#gBtn')
    await pg.wait_for_timeout(300)
    for _ in range(12):
      t=await pg.inner_text('#gT')
      if t=='Review each column':break
      await pg.click('#guide [data-act="guideNext"]');await pg.wait_for_timeout(200)
    print('step',t,await pg.inner_text('#guide .gk'))
    print(await pg.inner_text('#guide .gs'))
    for _ in range(3):
      await pg.click('#guide [data-act="nextCol"]');await pg.wait_for_timeout(400);print(' sel',await pg.inner_text('#insp .ih'),await pg.input_value('#i-name'),'| guide still open',await pg.evaluate("()=>!document.querySelector('#guide').hidden"))
    await pg.screenshot(path=OUT+'/col.png')
    await pg.add_script_tag(path=AXE)
    print('axe',await pg.evaluate("async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa']})).violations.filter(v=>!v.nodes.every(n=>n.target.join(' ').includes('toast'))).map(v=>[v.id,v.nodes.length])"))
    print('ERR',errs);await b.close()
asyncio.run(main())
