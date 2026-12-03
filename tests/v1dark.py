from _paths import APP, AXE, OUT, LAUNCH
import asyncio,sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(**LAUNCH);pg=await b.new_page(viewport={'width':1440,'height':1000})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto(APP);await pg.evaluate("()=>{localStorage.clear();localStorage.setItem('me2110-theme','dark')}");await pg.reload()
    await pg.click('#bSample');await pg.wait_for_timeout(3100)
    if await pg.is_visible('#guide [data-act=guideClose]'): await pg.click('#guide [data-act=guideClose]')
    await pg.wait_for_timeout(300);await pg.screenshot(path=OUT+'/dk1.png',full_page=True)
    await pg.add_script_tag(path=AXE)
    print('axe hoq',await pg.evaluate("async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa']})).violations.filter(v=>!v.nodes.every(n=>n.target.join(' ').includes('toast'))).map(v=>[v.id,v.nodes.length,v.nodes[0].target.join(' ')])"))
    await pg.click('.shpick >> nth=0');await pg.wait_for_timeout(300);await pg.screenshot(path=OUT+'/dk1c.png',clip={'x':40,'y':340,'width':960,'height':420})
    print('axe shed',await pg.evaluate("async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa']})).violations.map(v=>[v.id,v.nodes.length,v.nodes[0].target.join(' ')])"))
    await pg.keyboard.press('Escape')
    await pg.click('.hb[data-act="selEr"] >> nth=2');await pg.wait_for_timeout(300);await pg.screenshot(path=OUT+'/dk1b.png')
    await pg.click('[data-act="desel"]')
    await pg.click('#tl-spec');await pg.wait_for_timeout(400);await pg.screenshot(path=OUT+'/dk2.png')
    await pg.add_script_tag(path=AXE)
    print('axe spec',await pg.evaluate("async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa']})).violations.filter(v=>!v.nodes.every(n=>n.target.join(' ').includes('toast'))).map(v=>[v.id,v.nodes.length,v.nodes[0].target.join(' ')])"))
    await pg.click('#tl-hoq') if await pg.is_visible('#tl-hoq') else None
    print('ERR',errs);await b.close()
asyncio.run(main())
