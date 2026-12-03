from _paths import APP, AXE, OUT, LAUNCH
import asyncio
from playwright.async_api import async_playwright
AXE=open(AXE).read()
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(**LAUNCH)
    pg=await b.new_page(viewport={'width':1440,'height':950})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto(APP)
    await pg.evaluate("()=>localStorage.clear()"); await pg.reload(); await pg.wait_for_timeout(200)
    await pg.click('#bSample'); await pg.click('[data-act=guideClose]'); await pg.wait_for_timeout(200)
    k='cr-c4|er-e7'
    await pg.click(f'.mc[data-id="{k}"]'); await pg.wait_for_timeout(200)
    print('menu open:', not await pg.evaluate("()=>document.getElementById('mm').hidden"), 'focus:', await pg.evaluate("()=>document.activeElement.getAttribute('aria-label')"))
    await pg.screenshot(path=OUT+'/mm_rel.png')
    await pg.add_script_tag(content=AXE)
    print('axe menu',await pg.evaluate("async()=>(await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>v.id+':'+v.nodes.length+' '+v.nodes[0].target)"))
    await pg.click('#mm button[data-v="1"]'); await pg.wait_for_timeout(150)
    print('after pick: hidden', await pg.evaluate("()=>document.getElementById('mm').hidden"), 'cell text', await pg.evaluate(f"()=>document.querySelector('.mc[data-id=\"{k}\"]').textContent"), 'focus', await pg.evaluate("()=>document.activeElement.dataset.id"))
    # keyboard: Enter opens, ArrowRight, Enter picks
    await pg.keyboard.press('Enter'); await pg.wait_for_timeout(100)
    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(100)
    print('esc closes, focus back:', await pg.evaluate("()=>document.getElementById('mm').hidden"), await pg.evaluate("()=>document.activeElement.dataset.id"))
    await pg.keyboard.press('Enter'); await pg.keyboard.press('3'); await pg.wait_for_timeout(100)
    print('typed 3 in menu:', await pg.evaluate(f"()=>document.querySelector('.mc[data-id=\"{k}\"]').textContent"))
    # roof
    await pg.click('.rc >> nth=3'); await pg.wait_for_timeout(200)
    await pg.screenshot(path=OUT+'/mm_roof.png')
    await pg.click('#mm button[data-v="-"]'); await pg.wait_for_timeout(150)
    print('roof insp:', await pg.inner_text('#insp .ih'))
    # dir
    await pg.click('[data-act=dirCyc] >> nth=0'); await pg.wait_for_timeout(150)
    await pg.click('#mm button[data-v="max"]'); await pg.wait_for_timeout(150)
    # outside click closes
    await pg.click('.mc >> nth=5'); await pg.wait_for_timeout(100); await pg.mouse.click(1300,140); await pg.wait_for_timeout(100)
    print('outside closes:', await pg.evaluate("()=>document.getElementById('mm').hidden"))
    # ER click highlight
    await pg.click('[data-act=selEr][data-id="er-e7"] >> nth=0'); await pg.wait_for_timeout(150)
    await pg.screenshot(path=OUT+'/mm_er.png')
    print('ERR',errs); await b.close()
asyncio.run(main())
