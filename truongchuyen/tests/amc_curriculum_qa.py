#!/usr/bin/env python3
"""AMC pilot quality bot: deterministic structural, link, finite-math and browser checks.
Not independent expert review; finite tests do not certify all mathematical proofs."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
from math import gcd,lcm,isqrt
from itertools import combinations
import json, sys
ROOT=Path(__file__).resolve().parents[1]
AMC=ROOT/'maths/America'
OUT=Path('amc-qa-artifacts'); OUT.mkdir(exist_ok=True)
checks=[]
def check(name,condition):
    checks.append({'check':name,'passed':bool(condition)})
    if not condition: print('FAIL:',name)
class Scan(HTMLParser):
    def __init__(self):
        super().__init__();self.ids=[];self.links=[];self.classes={};self.lang={'vi':0,'en':0}
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if 'id' in a:self.ids.append(a['id'])
        for c in a.get('class','').split():self.classes[c]=self.classes.get(c,0)+1
        for k in ('vi','en'):
            if 'data-'+k in a:self.lang[k]+=1
        for key in ('href','src'):
            if key in a:self.links.append(a[key])
def scan(p):
    x=Scan();x.feed(p.read_text(encoding='utf-8'));return x
def link_ok(p,url):
    u=urlsplit(url)
    if u.scheme or u.netloc:return True
    path=unquote(u.path)
    if path.startswith('/truongchuyen/'): q=ROOT/path[len('/truongchuyen/'):]
    elif path.startswith('/'):return True
    else:q=p.parent/path if path else p
    if q.is_dir():q=q/'index.html'
    if not q.exists():return False
    if u.fragment and q.suffix=='.html':return unquote(u.fragment) in scan(q).ids
    return True
for level in (8,10,12):
    p=AMC/f'AMC{level}/logic/mastery.html';x=scan(p)
    check(f'AMC{level} 4 units and 8 tasks',x.classes.get('vt-unit')==4 and x.classes.get('vt-task')==8)
    check(f'AMC{level} semantic boxes',all(x.classes.get(c,0)>=n for c,n in [('vt-theory',4),('vt-key',4),('vt-pitfall',4),('vt-question',8),('vt-solution',8)]))
    check(f'AMC{level} bilingual markup',x.lang['vi']==x.lang['en'] and x.lang['vi']>0)
    check(f'AMC{level} unique ids',len(x.ids)==len(set(x.ids)))
    check(f'AMC{level} local links',all(link_ok(p,u) for u in x.links))
    q=AMC/f'AMC{level}/number-theory/deep.html';d=scan(q)
    check(f'AMC{level} prior deep reader preserved',d.classes.get('vt-unit')==6 and d.classes.get('vt-task')==18)
    for lang in ('VI','EN'):
        pdf=q.parent/f'AMC{level}_NT_V21A1_{lang}.pdf'
        check(f'AMC{level} {lang} PDF header',pdf.read_bytes().startswith(b'%PDF-'))
for level in ('',8,10,12):
    p=AMC/(f'AMC{level}/index.html' if level else 'index.html')
    s=p.read_text(encoding='utf-8')
    check(f'hub {level or "all"} new reader link','logic/mastery.html' in s and 'proof-lab.html' in s)
p=AMC/'proof-lab.html';x=scan(p)
check('proof lab local links',all(link_ok(p,u) for u in x.links))
check('proof lab input controls',{'initial','load','lamps','edges','solve','reset','trace'}.issubset(x.ids))
# Independent finite recomputation for selected numerical claims.
check('least square multiple 12',next(n*n for n in range(1,100) if n*n%12==0)==36)
check('least square multiple 8,18',next(n*n for n in range(1,100) if n*n%8==n*n%18==0)==144)
pairs=lambda g,L:[(a,b) for a in range(1,L+1) for b in range(a,L+1) if gcd(a,b)==g and lcm(a,b)==L]
check('GCD LCM pairs 6,180',pairs(6,180)==[(6,180),(12,90),(18,60),(30,36)])
check('GCD LCM pairs 4,144',pairs(4,144)==[(4,144),(16,36)])
check('bounded CRT',[t for t in range(100,201) if t%6==2 and t%9==5 and t%5==0]==[140])
check('three congruences',[t for t in range(60) if t%4==1 and t%6==3 and t%5==4]==[9])
check('linear congruence',[x for x in range(30) if (18*x-12)%30==0]==[4,9,14,19,24,29])
check('parity-square equivalence',all((n*n)%2==n%2 for n in range(-500,501)))
check('square divisibility equivalence',all((n*n%12==0)==(n%6==0) for n in range(-500,501)))
# Exhaustive bounded verification of path algorithm, all bitstrings length 2..12.
ok=True
for n in range(2,13):
    for mask in range(1<<n):
        a=[(mask>>i)&1 for i in range(n)];parity=sum(a)%2
        for i in range(n-1):
            if a[i]: a[i]^=1;a[i+1]^=1
        ok &= a==[0]*(n-1)+[parity]
check('path constructive algorithm: all 8188 bounded states',ok)
# Ramsey guarantee all colorings of K6; sharpness on 5-cycle.
edges=list(combinations(range(6),2));idx={e:i for i,e in enumerate(edges)}
tri=[sum(1<<idx[e] for e in combinations(v,2)) for v in combinations(range(6),3)]
check('K6 Ramsey all 32768 colorings',all(any(mask&m in (0,m) for m in tri) for mask in range(1<<len(edges))))
cycle={tuple(sorted((i,(i+1)%5))) for i in range(5)}
check('K5 sharpness',all(0<sum(e in cycle for e in combinations(v,2))<3 for v in combinations(range(5),3)))
if '--browser' in sys.argv:
    from playwright.sync_api import sync_playwright
    from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
    from functools import partial
    import threading
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(ROOT.parent)))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    base=f'http://127.0.0.1:{server.server_port}/truongchuyen/maths/America/'
    with sync_playwright() as pw:
        browser=pw.chromium.launch()
        for width,height in [(390,844),(1280,900)]:
            page=browser.new_page(viewport={'width':width,'height':height})
            # Test local behavior even if external MathJax CDN unavailable; CDN rendering is a separate check.
            page.route('https://cdn.jsdelivr.net/**',lambda route:route.abort())
            for level in (8,10,12):
                page.goto(base+f'AMC{level}/logic/mastery.html',wait_until='domcontentloaded')
                page.locator('#en').click()
                check(f'AMC{level} {width} EN switch',page.locator('html').get_attribute('lang')=='en')
                page.locator('.vt-solution summary').first.click()
                check(f'AMC{level} {width} solution toggle',page.locator('.vt-solution').first.get_attribute('open') is not None)
                page.locator('#focus').click()
                check(f'AMC{level} {width} focus',page.locator('.vt-wrap').evaluate("(e)=>e.classList.contains('vt-focus')"))
                check(f'AMC{level} {width} overflow',page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'))
                page.screenshot(path=str(OUT/f'amc{level}-{width}.png'),full_page=False)
            page.goto(base+'proof-lab.html',wait_until='domcontentloaded')
            page.locator('#en').click();page.locator('#even').click();page.locator('#solve').click()
            check(f'lab {width} even solve','Lit lamps: 0' in page.locator('#result').inner_text())
            page.locator('#odd').click();page.locator('#solve').click()
            check(f'lab {width} odd residual','Lit lamps: 1' in page.locator('#result').inner_text())
            page.locator('#initial').fill('abc');page.locator('#load').click()
            check(f'lab {width} invalid input',bool(page.locator('#error').inner_text()))
            page.locator('#initial').fill('101010101010');page.locator('#load').click()
            check(f'lab {width} 12-bit overflow',page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'))
            page.screenshot(path=str(OUT/f'proof-lab-{width}.png'),full_page=False)
            page.close()
        browser.close()
    server.shutdown()
(OUT/'report.json').write_text(json.dumps(checks,indent=2))
print(f'{sum(c["passed"] for c in checks)}/{len(checks)} checks passed; scope: pilot, not full curriculum')
sys.exit(0 if all(c['passed'] for c in checks) else 1)
