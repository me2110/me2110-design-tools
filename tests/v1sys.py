"""Library > Working together: pin joint and slide examples, remove-to-fail, guess mode, axe light and dark."""
from _paths import APP, AXE, OUT, LAUNCH, THREE
import asyncio
from playwright.async_api import async_playwright
AXEQ="async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa']})).violations.filter(v=>!v.nodes.every(n=>n.target.join(' ').includes('toast'))).map(v=>[v.id,v.nodes.length,v.nodes[0].target.join(' '),v.nodes[0].failureSummary.slice(0,150)])"
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(**LAUNCH);pg=await b.new_page(viewport={'width':1440,'height':1000})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.route('**/three.min.js',lambda r:r.fulfill(path=THREE,content_type='text/javascript'))
    await pg.goto(APP);await pg.evaluate("()=>localStorage.clear()");await pg.reload()
    await pg.click('#bSample');await pg.wait_for_timeout(2500)
    if await pg.is_visible('#guide [data-act=guideClose]'): await pg.click('#guide [data-act=guideClose]')
    await pg.click('#tl-ft');await pg.wait_for_timeout(300)
    await pg.click('#ftt-lib');await pg.wait_for_timeout(300)
    await pg.click('[data-act="ftLibView"][data-v="sys"]');await pg.wait_for_timeout(500)
    print('leaves rotate',await pg.locator('.fs-leaf').count(),'| parts drawn',await pg.locator('#fsVp [data-part]').count())
    await pg.add_script_tag(path=AXE)
    print('axe sys',await pg.evaluate(AXEQ))
    await pg.hover('.fs-leaf[data-id="lever"]');await pg.wait_for_timeout(200);print('cap:',await pg.inner_text('.fs-cap'))
    await pg.click('.fs-leaf[data-id="clip"]');await pg.wait_for_timeout(1200)
    print('removed:',await pg.get_attribute('.fs-leaf[data-id="clip"]','aria-pressed'))
    await pg.mouse.move(5,5);await pg.screenshot(path=OUT+'/sys1.png')
    await pg.click('[data-fsex="slide"]');await pg.wait_for_timeout(300)
    print('leaves slide',await pg.locator('.fs-leaf').count(),'| clip cleared',await pg.locator('.fs-leaf[aria-pressed="true"]').count())
    await pg.click('[data-fsg]');await pg.wait_for_timeout(200)
    print('hidden in guess',await pg.locator('.fs-leaf.hid').count())
    await pg.click('[data-fsp]');await pg.wait_for_timeout(100)
    await pg.click('#fsVp [data-part="spring"]',force=True);await pg.wait_for_timeout(200)
    print('found:',await pg.inner_text('.fs-cap'))
    # survives a pane switch and back
    await pg.click('#ftt-checks');await pg.click('#ftt-lib');await pg.wait_for_timeout(300)
    print('kept ex',await pg.get_attribute('[data-fsex="slide"]','aria-pressed'),'| hidden',await pg.locator('.fs-leaf.hid').count())
    await pg.click('#bTheme');await pg.wait_for_timeout(300);await pg.screenshot(path=OUT+'/sys2.png')
    print('axe dark',await pg.evaluate(AXEQ))
    await pg.click('[data-act="ftLibView"][data-v="verbs"]');await pg.wait_for_timeout(300)
    print('verbs back',await pg.locator('.ft-lc').count()>0,'| loop stopped host gone',await pg.locator('#fsVp').count())
    print('ERR',errs)
    await b.close()
asyncio.run(main())
