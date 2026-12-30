"""Benchmarking, evaluation matrices, linked targets, and old project files."""
from _paths import APP, AXE, OUT, LAUNCH
import asyncio, json, pathlib
from playwright.async_api import async_playwright
AX = "async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa']})).violations.filter(v=>!v.nodes.every(n=>n.target.join(' ').includes('toast'))).map(v=>[v.id,v.nodes.length,v.nodes[0].target.join(' ')])"
SAVED = "()=>JSON.parse(localStorage.getItem('me2110-hoq-v1'))"
CHECKS = "()=>[...document.querySelectorAll('#evPaneB .gi')].map(x=>x.innerText)"
ROOT = pathlib.Path(__file__).resolve().parent.parent


async def main():
  async with async_playwright() as p:
    b = await p.chromium.launch(**LAUNCH)
    pg = await b.new_page(viewport={'width': 1440, 'height': 1000})
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    saved = lambda: pg.evaluate(SAVED)
    settle = lambda: pg.wait_for_timeout(700)
    async def fresh(data=None):
        await pg.evaluate("d=>{localStorage.clear();if(d)localStorage.setItem('me2110-hoq-v1',JSON.stringify(d))}", data); await pg.reload()
    await pg.add_init_script(path=AXE)
    async def axe(label):
        await pg.wait_for_timeout(150); print('axe ' + label, await pg.evaluate(AX))
    await pg.goto(APP); await fresh()

    # an empty project explains what is missing and offers the way there
    await pg.click('#tl-ev'); assert 'customer requirements' in await pg.inner_text('#pEv .ft-empty')

    # a file saved before this version opens with nothing lost, and future keys survive
    old = json.loads((ROOT / 'samples' / 'finals_pizza_drone.json').read_text())
    for k in ('cmp', 'ft', 'mc'): old.pop(k, None)
    old['later_tool'] = {'x': 1}
    await fresh(old)
    await pg.fill('[data-k="meta.team"]', 'T2'); await settle(); d = await saved()
    assert d['later_tool'] == {'x': 1} and d['cmp']['products'] == [] and len(d['crs']) == len(old['crs']) and d['rel'] == old['rel']
    # damaged and orphaned entries are dropped, not fatal
    old['cmp'] = {'products': [{'id': 'p1', 'name': 'A'}, None], 'rate': {'cr-c1|p1': {'v': 9}, 'cr-c2|p1': {'v': 0}, 'gone|p1': {'v': 2}}, 'sign': [], 'matrix': {'datum': 'gone', 'hidden': 3}, 'future': 7}
    await fresh(old); c = await pg.evaluate("d=>normalize(d).cmp", old)
    assert c['rate'] == {'cr-c2|p1': {'v': 0, 'why': ''}} and c['matrix']['datum'] == '' and c['future'] == 7, c

    # build the right side from nothing: product, ratings by keyboard, source check
    old.pop('cmp'); await fresh(old)
    await pg.click('[data-act=benchTog]'); await pg.keyboard.type('Bike courier'); await settle()
    pid = (await saved())['cmp']['products'][0]['id']
    before = await pg.eval_on_selector_all('.c-prio', 'e=>e.map(x=>x.innerText)')
    cell = pg.locator(f'.gc[data-id="cr-c1|{pid}"]'); await cell.focus()
    await pg.keyboard.press('5'); await pg.keyboard.press('ArrowDown'); await pg.keyboard.press('1'); await settle()
    r = (await saved())['cmp']['rate']; assert r[f'cr-c1|{pid}']['v'] == 4 and r[f'cr-c2|{pid}']['v'] == 0, r
    assert await pg.locator('.gc[data-kind=bm][tabindex="0"]').count() == 1
    assert before == await pg.eval_on_selector_all('.c-prio', 'e=>e.map(x=>x.innerText)'), 'ratings changed the weighted priority'
    assert 'no source' in await pg.inner_text('#inspChecks')
    await pg.fill('#i-prs', '12 reviews'); assert 'No issues' in await pg.inner_text('#inspChecks')
    # menu entry and clearing
    await cell.click(); assert await pg.locator('#mm button').count() == 6
    await pg.keyboard.press('Delete'); await settle(); assert f'cr-c1|{pid}' not in (await saved())['cmp']['rate']

    # measured value, benchmark citation, and a target that carries into an edited statement
    await pg.fill(f'[data-k="ms:er-e2|{pid}:v"]', '35'); await pg.click('[data-act=selEr][data-id="er-e2"] >> nth=0')
    await pg.select_option('#i-basis', 'Benchmark'); await pg.select_option('#i-cite', pid); await pg.click('[data-act=citeUse]'); await settle()
    e = [x for x in (await saved())['ers'] if x['id'] == 'er-e2'][0]
    assert e['target'] == '35' and 'within 35 min' in e['specText'], e
    await pg.click('#i-target'); await pg.keyboard.press('Control+A'); await pg.keyboard.press('Backspace'); await pg.keyboard.type('12.5'); await settle()
    e = [x for x in (await saved())['ers'] if x['id'] == 'er-e2'][0]; assert 'within 12.5 min' in e['specText'], e
    await pg.click('#tl-spec'); row = await pg.inner_text('#spr-er-e2')
    assert 'Bike courier, measured 35 min, 12 reviews' in row and 'Serves 1 more' in row and 'follows the target' in row, row

    # sample: all three levels
    await fresh(); await pg.click('#bSample'); await pg.wait_for_timeout(3100)
    await axe('house'); await pg.click('[data-act=selPr] >> nth=0'); await axe('product')
    await pg.click('#t-ins'); t = await pg.inner_text('#pOther'); assert 'Needs existing products serve poorly' in t and 'Deliver quickly' in t
    await pg.click('#tl-ev'); await axe('level 1')
    foot = await pg.eval_on_selector_all('.evt tfoot tr', 'r=>r.map(x=>[...x.cells].map(c=>c.innerText))')
    assert [f[1:] for f in foot] == [['0', '3', '2', '2'], ['10', '4', '2', '4'], ['0', '3', '6', '4']], foot
    # S takes the datum rating, and level 3 multiplies by the HoQ weight
    await pg.click('[data-act=evLevel][data-v="2"]'); await axe('level 2')
    assert await pg.locator('.gc[data-id="cr-c1|c-s0"]').count() == 0
    await pg.click('[data-act=evLevel][data-v="3"]'); await axe('level 3')
    tot = await pg.eval_on_selector('.evt tfoot tr', 'r=>[...r.cells].map(c=>c.innerText)'); assert tot == ['Weighted total', '117', '144', '109', '98'], tot
    assert 'Easy to build' not in await pg.inner_text('.evt >> nth=0')
    # changing the datum rating here changes the house
    await pg.locator('.evc').first.locator('button', has_text='4').click(); await settle()
    assert (await saved())['cmp']['rate']['cr-c1|pr-s0']['v'] == 4
    assert await pg.eval_on_selector('.evt tfoot tr', 'r=>r.cells[2].innerText') == '154'
    # keyboard signs, focus stays on the cell
    await pg.click('[data-act=evLevel][data-v="1"]'); k = pg.locator('.gc[data-id="cr-c2|c-s0"]'); await k.focus(); await pg.keyboard.press('-')
    assert await pg.evaluate("document.activeElement.dataset.id") == 'cr-c2|c-s0' and 'worse' in await k.get_attribute('aria-label')
    await pg.click('#evt-checks'); A = ' '.join(await pg.evaluate(CHECKS)); assert 'marked worse than the datum, but its rating is 3' in A, A
    await axe('checks')
    # decision that leans on a total
    await pg.fill('#evDec', 'We chose Tethered lower because it scored 144.'); assert 'matrix total' in await pg.inner_text('#evDl')
    # text version gives order and reasons, never a total
    await pg.fill('#evDec', ''); await k.focus(); await pg.keyboard.press('+'); await pg.click('#evt-export'); x = await pg.inner_text('.ft-out')
    assert 'Order after weighting: Tethered lower' in x and '154' not in x, x
    await pg.click('[data-act=evPrint]'); await axe('print'); await pg.keyboard.press('Escape')
    # a concept changed in the morph chart is flagged, then confirmed
    await pg.click('#tl-mc'); await pg.click('.mcp[data-r="fn-c1"][data-c="c-s0"][aria-pressed=false] >> nth=0')
    await pg.click('#tl-ev'); await pg.click('#evt-checks'); assert 'changed in the morph chart' in ' '.join(await pg.evaluate(CHECKS))
    await pg.click('[data-act=evKeep]'); assert 'changed in the morph chart' not in ' '.join(await pg.evaluate(CHECKS))
    # own concept as datum leaves the comparison columns, and earlier comparisons come back with the old datum
    await pg.select_option('#evDatum', 'c-s1'); assert await pg.locator('.gc[data-kind=sg]').count() == 20
    await pg.select_option('#evDatum', 'pr-s0'); assert 'better' in await k.get_attribute('aria-label')
    # added criterion
    await pg.click('[data-act=evXadd]'); await pg.keyboard.type('Few parts'); assert 'Few parts' in await pg.inner_text('.evt >> nth=0')
    await pg.click('[data-act=evXdel]'); assert 'Few parts' not in await pg.inner_text('.evt >> nth=0')
    # hiding a criterion removes it from every level
    await pg.click('.evpick summary'); await pg.uncheck('[data-k="hd:cr-c9:x"]'); assert 'light rain' not in await pg.inner_text('.evt >> nth=0'); await pg.check('[data-k="hd:cr-c9:x"]')
    # feasibility
    g = pg.locator('.gc[data-kind=gt][data-id="sx1|c-s0"]'); await g.focus(); await pg.keyboard.press('n'); assert await g.inner_text() == 'Does not meet'
    # weak rating points to what a stronger concept chose
    await pg.click('.evrb[data-id="cr-c4"]'); assert 'What stronger concepts use' in await pg.inner_text('#evPaneB')
    # walkthrough
    await pg.click('#gBtn')
    for _ in range(5): await pg.click('[data-act=guideNext]')
    await axe('guide'); await pg.click('[data-act=guideClose]')
    # snapshot from before this version keeps the current ratings
    await pg.click('#tl-hoq'); await settle(); d = await saved(); snap = {k: v for k, v in d.items() if k not in ('cmp', 'ft', 'mc', 'snapshots')}
    d['snapshots'] = [{'id': 's1', 'label': 'old', 'time': '2026-12-01T00:00:00Z', 'data': snap}]; await fresh(d)
    await pg.click('#t-exp'); await pg.click('[data-act=askRestore]'); await pg.click('[data-act=restore]'); await settle(); d = await saved()
    assert len(d['cmp']['products']) == 3 and len(d['mc']['concepts']) == 3
    # deleting a product clears its ratings and the datum
    await pg.click('#t-house'); await pg.click('[data-act=selPr][data-id="pr-s0"]'); await pg.click('[data-act=prDel]'); await pg.click('[data-act=prDel]'); await settle(); c = (await saved())['cmp']
    assert c['matrix']['datum'] == '' and not any('pr-s0' in k for m in ('rate', 'sign', 'meas') for k in c[m])
    # function tree suggestions are offered, never applied
    await fresh(); await pg.click("#bSample"); await pg.click("#tl-ft"); await pg.click('.ftn[data-id="fn-b2"], [data-act=ftSel][data-id="fn-b2"]'); sug = pg.locator(".tchip.sug"); assert await sug.count() > 0; i = await sug.first.get_attribute("data-t"); await sug.first.click(); assert await pg.locator(f'.tchip:not(.sug)[data-t="{i}"]').get_attribute("aria-pressed") == "true"
    # dark and narrow
    for w, scheme in ((1440, 'dark'), (390, 'light')):
        await pg.set_viewport_size({'width': w, 'height': 900}); await pg.evaluate("s=>document.documentElement.setAttribute('data-theme',s)", scheme)
        for tool in ('hoq', 'spec', 'ev'): await pg.click('#tl-' + tool); await axe(f'{scheme}{w} {tool}')
        assert await pg.evaluate("document.documentElement.scrollWidth<=innerWidth+1"), 'page scrolls sideways'
        await pg.screenshot(path=f'{OUT}/ev_{scheme}{w}.png')
    print('ERR', errs); await b.close()
asyncio.run(main())
