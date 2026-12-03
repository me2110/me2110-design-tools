from _paths import APP, AXE, OUT, LAUNCH
import asyncio
from playwright.async_api import async_playwright
AX="async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa']})).violations.filter(v=>!v.nodes.every(n=>n.target.join(' ').includes('toast'))).map(v=>[v.id,v.nodes.length,v.nodes[0].target.join(' ')])"
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(**LAUNCH)
    for theme in ['light','dark']:
      pg=await b.new_page(viewport={'width':1440,'height':1000})
      errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
      await pg.goto(APP);await pg.evaluate(f"()=>{{localStorage.clear();localStorage.setItem('me2110-theme','{theme}')}}");await pg.reload()
      await pg.click('#bSample');await pg.wait_for_timeout(3100);await pg.click('[data-act=guideClose]') if await pg.locator('#guide:not([hidden])').count() else None
      await pg.click('#tl-spec');await pg.wait_for_timeout(300)
      await pg.add_script_tag(path=AXE)
      print(theme,'axe me2110',await pg.evaluate(AX))
      await pg.click('[data-act=spFmt][data-v=capstone]');await pg.wait_for_timeout(200)
      print(' cols',await pg.evaluate("()=>[...document.querySelectorAll('.spt thead th')].map(t=>t.textContent)"),'checks',(await pg.inner_text('#auditBtn')).split('\n')[0])
      print(' axe capstone',await pg.evaluate(AX))
      # edit spec text of an ER and verify it updates house field + date
      ta=pg.locator('[data-k^="er:"][data-k$=":specText"]').nth(3);k=await ta.get_attribute('data-k')
      await ta.fill('Fly 25 min per charge with full payload');await pg.wait_for_timeout(200)
      print(' focus kept',await pg.evaluate("()=>document.activeElement.dataset.k"),'==',k)
      # validation shared with HoQ
      v=pg.locator('[data-k$=":validation"]').nth(3);vk=await v.get_attribute('data-k');await v.fill('Stopwatch, 3 flights, pass at 25 min or more');await pg.wait_for_timeout(200)
      # add row to first group, rename group
      await pg.locator('[data-act=spAddRow]').first.click();await pg.wait_for_timeout(200);await pg.keyboard.type('Fit within a 60 cm x 60 cm landing pad');await pg.wait_for_timeout(200)
      print(' added row focus',await pg.evaluate("()=>document.activeElement.dataset.k"))
      g=pg.locator('.sp-gname[data-g="Thermal"]');await g.fill('Keep food hot');await g.press('Tab');await pg.wait_for_timeout(200)
      print(' groups',await pg.evaluate("()=>[...document.querySelectorAll('.sp-gname')].map(x=>x.value||x.textContent)"))
      await pg.click('#auditBtn');await pg.wait_for_timeout(300);print(' checks panel',(await pg.inner_text('#insp'))[:160].replace('\n',' | '))
      await pg.click('[data-act=spCloseInsp]');await pg.wait_for_timeout(200)
      await pg.click('#gBtn');await pg.wait_for_timeout(300)
      for i in range(9):
        t=await pg.inner_text('#guide h2');n=await pg.locator('#pSpec .gspot').count();st=await pg.inner_text('#guide .gs')
        print('  guide',i+1,t,'| spots',n,'|',st[:70])
        if i<8: await pg.click('#guide [data-act=guideNext]');await pg.wait_for_timeout(150)
      print(' axe guide',await pg.evaluate(AX))
      # back to house: validation visible in ER panel
      await pg.click('[data-act=guideClose]');await pg.click('#tl-hoq');await pg.wait_for_timeout(300)
      eid=vk.split(':')[1];await pg.click(f'.c-erh button[data-id="{eid}"]');await pg.wait_for_timeout(300)
      print(' house ER validation:',await pg.input_value('#i-mit'),'| subsystem renamed:',await pg.evaluate("()=>[...document.querySelectorAll('#insp input')].map(i=>i.value).find(v=>v==='Keep food hot')||'n/a'"))
      if theme=='light':
        await pg.click('#tl-spec');await pg.wait_for_timeout(300);await pg.screenshot(path=OUT+'/sp3.png')
      print(' ERR',errs);await pg.close()
    await b.close()
asyncio.run(main())
