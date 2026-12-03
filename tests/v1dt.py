from _paths import APP, AXE, OUT, LAUNCH
import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(**LAUNCH);pg=await b.new_page(viewport={'width':1440,'height':1000})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto(APP);await pg.evaluate("()=>localStorage.clear()");await pg.reload()
    await pg.click('#bSample');await pg.wait_for_timeout(3100);await pg.click('#tl-spec');await pg.wait_for_timeout(300)
    rows=pg.locator('[data-k^="er:"][data-k$=":updated"]')
    print('start',await rows.nth(0).input_value(),await rows.nth(1).input_value(),await rows.nth(2).input_value())
    # edit responsibility of row 1
    r=pg.locator('[data-k^="er:"][data-k$=":responsible"]').nth(0);await r.click();await pg.keyboard.type(' lead');await pg.wait_for_timeout(500)
    print('after text edit row1',await rows.nth(0).input_value())
    # change date only on row 2
    await rows.nth(1).fill('2026-11-01');await pg.wait_for_timeout(300);print('after date-only row2',await rows.nth(1).input_value())
    # select change row 3 (dw)
    await pg.locator('[data-k^="er:"][data-k$=":dw"]').nth(2).select_option('D');await pg.wait_for_timeout(300);print('after dw row3',await rows.nth(2).input_value())
    # HoQ edit: change target of ER 4 in HoQ panel then check spec
    k=(await pg.locator('[data-k^="er:"][data-k$=":updated"]').nth(3).get_attribute('data-k')).split(':')[1]
    print('row4 before',await rows.nth(3).input_value())
    await pg.click('#tl-hoq');await pg.wait_for_timeout(300);await pg.click(f'.hb[data-act="selEr"][data-id="{k}"]');await pg.wait_for_timeout(300)
    await pg.fill('#i-target','55');await pg.wait_for_timeout(300);await pg.click('#tl-spec');await pg.wait_for_timeout(300)
    print('row4 after HoQ target edit',await pg.input_value(f'[data-k="er:{k}:updated"]'))
    await pg.locator('[data-act="spFmt"][data-v="capstone"]').click();await pg.wait_for_timeout(200);print('note in capstone',await pg.locator('.sp-optnote').count())
    await pg.locator('[data-act="spFmt"][data-v="me2110"]').click();await pg.wait_for_timeout(200);print('note in me2110',await pg.locator('.sp-optnote').count())
    print('ERR',errs);await b.close()
asyncio.run(main())
