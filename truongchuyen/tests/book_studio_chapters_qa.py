from pathlib import Path
import json, threading
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
s=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=s.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{s.server_port}/'
report=json.loads(Path('truongchuyen/books/chapter-manifest.json').read_text())
assert report['source_pages']>250 and report['all_source_bytes_reversible']
out=Path('book-studio-qa');out.mkdir(exist_ok=True)
try:
    with sync_playwright() as pw:
        b=pw.chromium.launch()
        page=b.new_page(viewport={'width':1365,'height':900})
        page.goto(base+'truongchuyen/books/chapters.html',wait_until='domcontentloaded')
        page.wait_for_function("document.querySelector('#bs-count').textContent.length>0")
        assert page.locator('.bs-card:visible').count()==report['catalog_entries']
        page.locator('[data-bs-filter="physics"]').click()
        assert page.locator('.bs-card:visible').count()>40
        page.locator('[data-bs-filter="all"]').click()
        page.locator('[data-bs-lang="en"]').click()
        assert page.locator('h1').inner_text()=='Chapter library'
        page.set_viewport_size({'width':390,'height':844})
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
        page.screenshot(path=str(out/'chapter-index-mobile.png'))
        samples=['truongchuyen/maths/series-v727/learn/alg-01-en.html','truongchuyen/maths/vtalent-junior/c01-VIE.html','truongchuyen/maths/America/AMC10/algebra/AMC10_A01a.html','truongchuyen/physics/topic-phy101-a.html','truongchuyen/quocte/assets/ib-ai/CH04_Reader_V2_21.html','truongchuyen/quocte/myp-m01.html','truongchuyen/Singapore/Scholarship/library/S1-C01.html']
        for i,path in enumerate(samples):
            page.goto(base+path,wait_until='domcontentloaded')
            page.wait_for_selector('.bs-reader')
            assert page.locator('.bs-reader ol li').count()>0,path
            assert page.locator('.bs-reader').evaluate('e=>e.getBoundingClientRect().right<=innerWidth+1 && e.getBoundingClientRect().left>=0'),path
            if i<2:
                peer=page.locator('.bs-reader a[hreflang]')
                assert peer.is_visible(),path
                href=peer.get_attribute('href')
                assert page.request.get(base+href.lstrip('/')).ok
            page.screenshot(path=str(out/f'chapter-{i+1}-mobile.png'))
        b.close()
finally:
    s.shutdown()
print('Chapter index, seven reader samples, paired links and mobile layout PASS')
