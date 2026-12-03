from _paths import APP, AXE, OUT, LAUNCH
import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(**LAUNCH);pg=await b.new_page(viewport={'width':1440,'height':1000})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto(APP);await pg.evaluate("()=>localStorage.clear()");await pg.reload()
    await pg.click('#bSample');await pg.wait_for_timeout(3100);await pg.click('#tl-spec');await pg.wait_for_timeout(300)
    print('sample mismatches',await pg.evaluate("()=>{const D=normalize(JSON.parse(localStorage.getItem('me2110-hoq-v1')));return D.ers.map(e=>[e.name,specMismatch(e)]).filter(x=>x[1])}"))
    print('red count',await pg.locator('textarea.sp-bad').count())
    ta=pg.locator('[data-k$=":specText"]').first;await ta.click();await pg.keyboard.press('Control+A');await pg.keyboard.type('Deliver food at 55 °C or higher at handoff',delay=5);await pg.wait_for_timeout(600)
    k=(await ta.get_attribute('data-k')).split(':')[1]
    print('red now',await ta.evaluate("e=>e.classList.contains('sp-bad')"),'| color',await ta.evaluate("e=>getComputedStyle(e).color"));print((await pg.inner_text('#spfl-'+k))[:200])
    await pg.keyboard.press('Control+A');await pg.keyboard.type('Deliver food at 60 °F at handoff',delay=5);await pg.wait_for_timeout(600);print('unit:',(await pg.inner_text('#spfl-'+k))[:160])
    await pg.keyboard.press('Control+A');await pg.keyboard.type('Deliver food at 60 °C or higher at handoff',delay=5);await pg.wait_for_timeout(600);print('fixed red',await ta.evaluate("e=>e.classList.contains('sp-bad')"))
    await pg.evaluate("()=>scrollTo(0,0)");await pg.screenshot(path=OUT+'/sp9.png',clip={'x':0,'y':420,'width':1440,'height':560})
    await pg.click('.sp-open >> nth=0');await pg.wait_for_timeout(300);print('opened in HoQ:',await pg.inner_text('#insp .ih'),'| tab label',await pg.inner_text('#t-house'))
    await pg.add_script_tag(path=AXE)
    print('axe',await pg.evaluate("async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa']})).violations.filter(v=>!v.nodes.every(n=>n.target.join(' ').includes('toast'))).map(v=>[v.id,v.nodes.length])"))
    print('ERR',errs);await b.close()
asyncio.run(main())
