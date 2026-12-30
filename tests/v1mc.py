"""Morph chart: rows from the function tree, options, concepts, checks, and accessibility."""
from _paths import APP, AXE, LAUNCH
import asyncio
from playwright.async_api import async_playwright
AX = "async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa']})).violations.filter(v=>!v.nodes.every(n=>n.target.join(' ').includes('toast'))).map(v=>[v.id,v.nodes.length,v.nodes[0].target.join(' ')])"
SAVED = "()=>JSON.parse(localStorage.getItem('me2110-hoq-v1')).mc"


async def main():
  async with async_playwright() as p:
    b = await p.chromium.launch(**LAUNCH); pg = await b.new_page(viewport={'width': 1440, 'height': 1000})
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e))); await pg.add_init_script(path=AXE)
    await pg.goto(APP); await pg.click('#tl-mc'); assert 'function tree' in await pg.inner_text('#pMc .ft-empty')
    await pg.click('#bSample'); await pg.click('#tl-mc'); await pg.wait_for_timeout(300); print('axe chart', await pg.evaluate(AX))
    assert await pg.locator('.mc-row').count() == 15
    await pg.click('.mc-fnb[data-r="fn-d2"]'); await pg.fill('#mcNew', 'Magnetic pin'); await pg.keyboard.press('Enter')
    assert 'Magnetic pin' in await pg.inner_text('.mc-row[data-row="fn-d2"]'); print('axe ideas', await pg.evaluate(AX))
    await pg.click('[data-act=mcCadd]'); await pg.keyboard.type('Magnet drop')
    await pg.locator('.mc-row[data-row="fn-d2"] .mco', has_text='Magnetic pin').locator('.mcp').last.click(); await pg.wait_for_timeout(700)
    m = await pg.evaluate(SAVED); assert m['concepts'][-1]['name'] == 'Magnet drop' and list(m['concepts'][-1]['pick']) == ['fn-d2']
    await pg.click('#mct-checks'); assert '14 rows have no option chosen' in await pg.inner_text('#mcPaneB')
    # rolling a sub-function up replaces its tasks with one row
    await pg.click('[data-act=mcRoll][data-id="fn-e"]'); assert await pg.locator('.mc-row').count() == 14
    print('axe checks', await pg.evaluate(AX)); print('ERR', errs); await b.close()
asyncio.run(main())
