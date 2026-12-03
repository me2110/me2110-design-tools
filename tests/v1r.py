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
    await pg.click('#bSample'); await pg.wait_for_timeout(200)
    await pg.click('#t-ins'); await pg.wait_for_timeout(300)
    t=await pg.inner_text('#pOther')
    import re
    print('percent hits:', re.findall(r'[^\n]{0,40}\d+%[^\n]{0,20}',t)[:8])
    print('strategy lint:', await pg.inner_text('#lint-strategy'))
    await pg.fill('textarea[data-k="strategy.statement"]','The design strategy prioritizes Delivery time (153, 17% of total priority) because it matters.')
    await pg.wait_for_timeout(150); print('lint2:', await pg.inner_text('#lint-strategy'))
    await pg.screenshot(path=OUT+'/ins_rank.png',full_page=True)
    await pg.click('#t-exp'); await pg.wait_for_timeout(200)
    for f in ['tug','targets','flow']:
      await pg.click(f'button[data-fig={f}]'); await pg.wait_for_timeout(250)
      el=await pg.query_selector('#ovS svg'); await el.screenshot(path=OUT+f'/r_{f}.png')
      print(f,'alt:', (await pg.inner_text('#altTxt'))[:160]); await pg.keyboard.press('Escape')
    d=await pg.inner_text('#docPrev'); print('report % hits:', re.findall(r'[^\n]{0,40}\d+%[^\n]{0,10}',d)[:5])
    print('ERR',errs); await b.close()
asyncio.run(main())
