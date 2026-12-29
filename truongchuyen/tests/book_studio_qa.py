from pathlib import Path
import json, subprocess, threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright
ROOT=Path.cwd()
OUT=ROOT/'book-studio-qa'; OUT.mkdir(exist_ok=True)
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}/truongchuyen/'
results=[]
def check(name,ok):
    results.append({'check':name,'pass':bool(ok)})
    assert ok,name
try:
    with sync_playwright() as pw:
        browser=pw.chromium.launch()
        page=browser.new_page(viewport={'width':1365,'height':900})
        errors=[]
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.goto(base+'books/',wait_until='domcontentloaded')
        page.wait_for_function("document.querySelector('#bs-count').textContent.length>0")
        check('20 initial entries',page.locator('.bs-card:visible').count()==20)
        page.locator('[data-bs-filter="amc"]').click()
        check('AMC filter',page.locator('.bs-card:visible').count()==3)
        page.locator('[data-bs-lang="en"]').click()
        check('English title','Mathematics & Physics Library' in page.locator('h1').inner_text())
        page.locator('#bs-search').fill('AMC 10')
        check('Search AMC 10',page.locator('.bs-card:visible').count()==1)
        page.locator('#bs-search').fill('')
        page.locator('[data-bs-filter="all"]').click()
        page.locator('[data-bs-lang="vi"]').click()
        page.locator('#bs-search').fill('dong hoc')
        check('Accent-insensitive search',page.locator('.bs-card:visible').count()>=1)
        page.locator('#bs-search').fill('')
        for w,h,label in [(1365,900,'desktop'),(768,1024,'tablet'),(390,844,'mobile')]:
            page.set_viewport_size({'width':w,'height':h})
            check('catalog no horizontal overflow '+label,page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'))
            page.screenshot(path=str(OUT/f'catalog-{label}.png'),full_page=True)
        check('catalog no JS errors',not errors)
        for name,path in [('amc8','maths/America/AMC8/chapter.html'),('amc10','maths/America/AMC10/chapter.html'),('amc12','maths/America/AMC12/chapter.html'),('physics','physics-volume02-v62.html'),('ib','quocte/ibdp-calculus.html')]:
            errors.clear()
            page.set_viewport_size({'width':1365,'height':900})
            page.goto(base+path,wait_until='domcontentloaded')
            page.wait_for_selector('.bs-reader')
            check(name+' TOC',page.locator('.bs-reader ol li').count()>0)
            control=page.locator('.bs-reader button')
            check(name+' solution control',control.is_visible())
            control.click()
            check(name+' open solutions','Ẩn lời giải' in control.inner_text() or 'Hide solutions' in control.inner_text())
            control.click()
            check(name+' close solutions','Mở lời giải' in control.inner_text() or 'Show solutions' in control.inner_text())
            page.locator('.bs-reader details>summary').click()
            page.screenshot(path=str(OUT/f'{name}-desktop.png'))
            page.set_viewport_size({'width':390,'height':844})
            check(name+' reader fits mobile',page.locator('.bs-reader').evaluate('e=>e.getBoundingClientRect().right<=innerWidth+1 && e.getBoundingClientRect().left>=0'))
            page.screenshot(path=str(OUT/f'{name}-mobile.png'))
        browser.close()
finally:
    server.shutdown()
    (OUT/'report.json').write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding='utf-8')
