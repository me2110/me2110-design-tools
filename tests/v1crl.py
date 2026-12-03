from _paths import APP, AXE, OUT, LAUNCH
import asyncio
from playwright.async_api import async_playwright
T=["Heats efficiently","Heats food effectively","Has high torque","Must deliver quickly","Doesn't tip over","Always arrives on time","Safety","Deliver quickly","Fast delivery","Operates safely over people","Low cost per delivery","Inexpensive to operate","Keep pizza intact","Works well in rain"]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(**LAUNCH);pg=await b.new_page()
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto(APP);await pg.evaluate("()=>localStorage.clear()");await pg.reload();await pg.click('#bSample');await pg.wait_for_timeout(800)
    r=await pg.evaluate("(T)=>{const D=normalize(JSON.parse(localStorage.getItem('me2110-hoq-v1')));const out={};out.sample=D.crs.map(c=>[c.text,lintCR(c,D).map(l=>l.msg.slice(0,40))]).filter(x=>x[1].length);D.crs=T.map((t,i)=>({id:'t'+i,text:t,weight:5,rationale:'',stakeholders:[],source:''}));out.test=D.crs.map(c=>[c.text,lintCR(c,D).map(l=>l.sev+': '+l.msg.slice(0,60))]);return out}",T)
    print('SAMPLE flags:',r['sample'])
    for t,l in r['test']:print(t,'->',l)
    print('ERR',errs);await b.close()
asyncio.run(main())
