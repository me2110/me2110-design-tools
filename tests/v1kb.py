from _paths import APP, AXE, OUT, LAUNCH
import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(**LAUNCH)
    pg=await b.new_page(viewport={'width':1440,'height':950})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto(APP)
    await pg.evaluate("()=>localStorage.clear()"); await pg.reload(); await pg.wait_for_timeout(200)
    async def A(js):
      await pg.wait_for_timeout(350); return await pg.evaluate(js)
    # new project typing flow
    await pg.fill('[data-k="problem.statement"] >> nth=0','Students need hot food fast')
    await pg.click('[data-act=addCr]'); await pg.keyboard.type('Keep food hot'); 
    print('focus after typing:', await A("()=>document.activeElement.value"))
    await pg.keyboard.press('Shift+Tab'); await pg.keyboard.type('9')
    print('weight:', await A("()=>JSON.parse(localStorage.getItem('me2110-hoq-v1')||'{}').crs?.[0]?.weight"), 'focus', await A("()=>document.activeElement.getAttribute('data-k')"))
    await pg.click('[data-act=addEr]'); await pg.keyboard.type('Food temperature')
    print('er name focus:', await A("()=>document.activeElement.id+' '+document.activeElement.value"))
    await pg.fill('#i-target','60'); await pg.fill('#i-unit','°C')
    # matrix keyboard
    await pg.focus('.mc'); await pg.keyboard.press('9'); await pg.wait_for_timeout(100)
    print('rel:', await A("()=>Object.values(JSON.parse(localStorage.getItem('me2110-hoq-v1')).rel)"), 'focus mc:', await A("()=>document.activeElement.className"))
    # sample: arrows
    await pg.click('#bSample'); await pg.click('#bSample'); await pg.wait_for_timeout(200)
    await pg.focus('.mc[tabindex="0"]'); await pg.keyboard.press('ArrowRight'); await pg.keyboard.press('ArrowDown')
    print('moved to:', await A("()=>document.activeElement.dataset.id"))
    await pg.keyboard.press('3'); await pg.wait_for_timeout(100)
    print('focus kept after set:', await A("()=>document.activeElement.dataset.id+' '+document.activeElement.textContent"))
    # roof click + direction
    await pg.click('.rc >> nth=0'); await pg.wait_for_timeout(100)
    print('roof sel:', await A("()=>document.querySelector('#insp .ih').textContent"))
    await pg.click('[data-act=dirCyc] >> nth=0'); 
    # review step from insights
    await pg.click('#t-ins'); await pg.wait_for_timeout(150)
    rv=await pg.query_selector('#pOther [data-act=go]')
    if rv: await rv.click(); await pg.wait_for_timeout(150); print('guide after review:', await A("()=>document.getElementById('gT')?.textContent"))
    print('ERR',errs); await b.close()
asyncio.run(main())
