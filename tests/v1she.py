from _paths import APP, AXE, OUT, LAUNCH
import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(**LAUNCH)
    for w,tag in [(1440,'d'),(390,'m')]:
      pg=await b.new_page(viewport={'width':w,'height':950});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
      await pg.goto(APP);await pg.evaluate("()=>localStorage.clear()");await pg.reload()
      await pg.click('#bSample');await pg.wait_for_timeout(300);await pg.click('[data-act=guideClose]');await pg.wait_for_timeout(200)
      await pg.locator('.tb .shpick').nth(2).click();await pg.wait_for_timeout(300)
      print(tag,'focus:',await pg.evaluate("()=>document.activeElement.id"),'editor:',await pg.locator('.shed').count())
      await pg.keyboard.press('End');await pg.keyboard.type(' (Domino)');await pg.wait_for_timeout(200)
      await pg.select_option('.shed select[data-k$=":importance"]','4');await pg.wait_for_timeout(200)
      print('  name in key:',await pg.inner_text('.tb .shpick >> nth=2'))
      print('  focus kept:',await pg.evaluate("()=>document.activeElement.tagName+' '+(document.activeElement.dataset.k||'')"))
      el=await pg.query_selector('.tb');await el.screenshot(path=OUT+f'/she_{tag}.png')
      await pg.add_script_tag(path=AXE)
      print('  axe',await pg.evaluate("async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa']})).violations.map(v=>[v.id,v.nodes.length])"))
      await pg.focus('#shName');await pg.keyboard.press('Escape');await pg.wait_for_timeout(200)
      print('  after esc editor:',await pg.locator('.shed').count(),'focus:',await pg.evaluate("()=>document.activeElement.className+' '+document.activeElement.dataset.id"))
      await pg.click('[data-act=addShHere]');await pg.wait_for_timeout(300);await pg.keyboard.type('Delivery pilot');await pg.wait_for_timeout(200)
      print('  added:',await pg.locator('.tb .shpick').count(),await pg.inner_text('.shed-h b'))
      await pg.click('.shed [data-act=delSh]');await pg.wait_for_timeout(300)
      print('  after delete:',await pg.locator('.tb .shpick').count(),await pg.locator('.shed').count())
      print('  ERR',errs);await pg.close()
    await b.close()
asyncio.run(main())
