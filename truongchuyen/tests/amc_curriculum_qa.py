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
# Pilot 02 structure, binary integrity, and independent arithmetic.
from fractions import Fraction
from itertools import product
import hashlib
P2_HASHES={
 'AMC10_Proof_Algorithms_P2_EN.pdf':'bc7be20baef93b28fd6a818919751f6eb0bf6846',
 'AMC10_Proof_Algorithms_P2_VI.pdf':'4401228eb3461e27e383a11f72ee90cef0c5fe3d',
 'AMC12_Proof_Algorithms_P2_EN.pdf':'560618cd21c13dd9f6934119a3bffe51a820030a',
 'AMC12_Proof_Algorithms_P2_VI.pdf':'7bfdf703f2557811e9d84b9c1866d9cc31fa0b9b',
 'AMC8_Proof_Algorithms_P2_EN.pdf':'a732e005601c4adf6ba6492b13a022a07a2cb7aa',
 'AMC8_Proof_Algorithms_P2_VI.pdf':'09d88eff29db7141245f416e78ea2524ef59b1d3'}
for level in (8,10,12):
    p=AMC/f'AMC{level}/logic/proof-algorithms.html';x=scan(p)
    check(f'P2 AMC{level} two units and six tasks',x.classes.get('vt-unit')==2 and x.classes.get('vt-task')==6)
    check(f'P2 AMC{level} semantic boxes',all(x.classes.get(c,0)>=n for c,n in [('vt-theory',2),('vt-key',2),('vt-pitfall',2),('vt-question',6),('vt-solution',6)]))
    check(f'P2 AMC{level} bilingual markup',x.lang['vi']==x.lang['en'] and x.lang['vi']>0)
    check(f'P2 AMC{level} unique ids and links',len(x.ids)==len(set(x.ids)) and all(link_ok(p,u) for u in x.links))
    for lang in ('VI','EN'):
        pdf=p.parent/f'AMC{level}_Proof_Algorithms_P2_{lang}.pdf';data=pdf.read_bytes()
        digest=hashlib.sha1(f'blob {len(data)}'.encode()+bytes([0])+data).hexdigest()
        check(f'P2 AMC{level} {lang} reviewed binary',data.startswith(b'%PDF-') and digest==P2_HASHES[pdf.name])
for level in ('',8,10,12):
    p=AMC/(f'AMC{level}/index.html' if level else 'index.html')
    check(f'P2 hub {level or "all"} links',all(v in p.read_text(encoding='utf-8') for v in ['logic/proof-algorithms.html','reachability-lab.html']))
p=AMC/'reachability-lab.html';x=scan(p)
check('P2 lab controls and links',{'target','run','seed','cost','even','result','grid','trace','bound','err'}.issubset(x.ids) and all(link_ok(p,u) for u in x.links))
def reachable_p2(sizes,N):
    a=[True]+[False]*N
    for t in range(1,N+1):a[t]=any(t>=s and a[t-s] for s in sizes)
    return a
for sizes,f in [([3,5],7),([4,7],17),([7,11],59),([4,7,9],10)]:
    a=reachable_p2(sizes,180)
    check(f'P2 bounded reachability {sizes}',not a[f] and all(a[f+1:]))
check('P2 telescoping',sum(Fraction(1,k*(k+1)) for k in range(4,20))==Fraction(1,5))
s58=[(x,y) for x in range(15) for y in range(15) if 4*x+6*y==58]
check('P2 cost sensitivity',min((7*x+10*y,x,y) for x,y in s58)==(97,1,9) and min((7*x+11*y,x,y) for x,y in s58)==(102,13,1))
for t,c in [(18,15),(20,15),(21,17),(22,18)]:
    check(f'P2 brute force cost {t}',min(3*x+6*y+8*z for x,y,z in product(range(7),repeat=3) if 4*x+7*y+9*z==t)==c)
# C1 curriculum: structure, links, finite checks and reviewed PDF binaries.
C1_HASHES={
  "AMC10_Quantitative_Scaling_C1_EN.pdf": "c280e182473825384d5c6e523f4e10df07e9f644",
  "AMC10_Quantitative_Scaling_C1_VI.pdf": "39785d53628f119b09853d5b7e69a3a36ab6478a",
  "AMC12_Quantitative_Scaling_C1_EN.pdf": "60c332479fbdef1553c4c04417cf66198d15f891",
  "AMC12_Quantitative_Scaling_C1_VI.pdf": "5af5e89c623ead1b4382f2e2ae144c3e8eba43d1",
  "AMC8_Quantitative_Scaling_C1_EN.pdf": "c16fa6444e5ea5bcdc1d18786ac545676a2a8080",
  "AMC8_Quantitative_Scaling_C1_VI.pdf": "53514169ef14021528ddadca6ee3c1a83e101f76"
}
for level in (8,10,12):
    p=AMC/f'AMC{level}/quantitative/chapter.html';x=scan(p)
    check(f'C1 AMC{level} units and tasks',x.classes.get('vt-unit')==2 and x.classes.get('vt-task')==6)
    check(f'C1 AMC{level} semantic boxes',all(x.classes.get(c,0)>=n for c,n in [('vt-theory',2),('vt-key',2),('vt-pitfall',2),('vt-question',6),('vt-solution',6)]))
    check(f'C1 AMC{level} markup and links',x.lang['vi']==x.lang['en'] and x.lang['vi']>0 and len(x.ids)==len(set(x.ids)) and all(link_ok(p,u) for u in x.links))
    for lang in ('VI','EN'):
        pdf=p.parent/f'AMC{level}_Quantitative_Scaling_C1_{lang}.pdf';data=pdf.read_bytes()
        digest=hashlib.sha1(f'blob {len(data)}'.encode()+bytes([0])+data).hexdigest()
        check(f'C1 AMC{level} {lang} reviewed PDF',data.startswith(b'%PDF-') and digest==C1_HASHES[pdf.name])
p=AMC/'scaling-lab.html';x=scan(p)
check('C1 lab controls and links',{'k','p','r','length','area','volume','sv','lumped','diffusion','exact','approx','error','reset'}.issubset(x.ids) and all(link_ok(p,u) for u in x.links))
check('C1 finite sensitivity',Fraction(108,100)**3-1==Fraction(259712,1000000))
check('C1 combined percentage',250*Fraction(112,100)*Fraction(90,100)==252)
check('C1 design constraints',Fraction(3,2)**2*Fraction(3,10)==Fraction(675,1000) and 2*Fraction(3,2)**3==Fraction(675,100))
check('C1 dimensional exponents',[(a,b) for a in range(-5,6) for b in range(-5,6) if a+2*b==0 and -b==1]==[(2,-1)])
# C2 curriculum: weighted models; internal checks, not learner validation.
C2_HASHES={
  "AMC10_Weighted_Models_C2_EN.pdf": "e749c257e7f534493197825506d8aea603248882",
  "AMC10_Weighted_Models_C2_VI.pdf": "643e6b0ab22ab8e4d93d16e22ab62f81c0a5cf7d",
  "AMC12_Weighted_Models_C2_EN.pdf": "5e34640f5eeffc7b7abe2c52a7cbd21b87118314",
  "AMC12_Weighted_Models_C2_VI.pdf": "94295bebfdaa1cb40f5930ec37323b6b4bb25d11",
  "AMC8_Weighted_Models_C2_EN.pdf": "96eebfd2dfcf75829c986bc09eb121c97fcbff18",
  "AMC8_Weighted_Models_C2_VI.pdf": "9460b2b63c0b5eb36fff4093ccdc27ef7a0a8bb6"
}
for level in (8,10,12):
    p=AMC/f'AMC{level}/quantitative/weighted-models.html';x=scan(p)
    check(f'C2 AMC{level} units and tasks',x.classes.get('vt-unit')==2 and x.classes.get('vt-task')==6)
    check(f'C2 AMC{level} semantic boxes',all(x.classes.get(c,0)>=n for c,n in [('vt-theory',2),('vt-key',2),('vt-pitfall',2),('vt-question',6),('vt-solution',6)]))
    check(f'C2 AMC{level} markup and links',x.lang['vi']==x.lang['en'] and x.lang['vi']>0 and len(x.ids)==len(set(x.ids)) and all(link_ok(p,u) for u in x.links))
    for lang in ('VI','EN'):
        pdf=p.parent/f'AMC{level}_Weighted_Models_C2_{lang}.pdf';data=pdf.read_bytes()
        digest=hashlib.sha1(f'blob {len(data)}'.encode()+bytes([0])+data).hexdigest()
        check(f'C2 AMC{level} {lang} reviewed PDF',data.startswith(b'%PDF-') and digest==C2_HASHES[pdf.name])
for level in ('',8,10,12):
    p=AMC/(f'AMC{level}/index.html' if level else 'index.html')
    check(f'C2 hub {level or "all"} links',all(v in p.read_text(encoding='utf-8') for v in ['quantitative/weighted-models.html','weighted-models-lab.html']))
p=AMC/'weighted-models-lab.html';x=scan(p)
check('C2 lab controls and links',{'ma','mb','ca','cb','mean','initial','refill','f','steps','finalc','r1','r2','prediction','verdict','reset'}.issubset(x.ids) and all(link_ok(p,u) for u in x.links))
check('C2 mixture balance',(300*Fraction(8,100)+200*Fraction(18,100))/500==Fraction(12,100))
check('C2 repeated replacement',Fraction(1,10)+(Fraction(3,10)-Fraction(1,10))*Fraction(1,2)**2==Fraction(15,100))
check('C2 discrete model warning',(204*Fraction(9,10)).denominator==5)
check('C2 bounded optimization',min((4*a+5*b+8*c,a,b,c) for a in range(101) for b in range(51) for c in [100-a-b] if c>=0 and a+2*b+3*c==180)==(510,35,50,15))
check('C2 deterministic bounds',500*Fraction(104,100)*Fraction(96,100)==Fraction(4992,10) and 500*Fraction(106,100)*Fraction(98,100)==Fraction(5194,10))
# C3 curriculum: constrained optimization and deterministic uncertainty.
C3_HASHES={
  "AMC10_Optimization_Uncertainty_C3_EN.pdf": "2dde3c01119e357bd118ff64ff6154b35500dc65",
  "AMC10_Optimization_Uncertainty_C3_VI.pdf": "470f66870f47a20c8b463feaa884b25772acee5a",
  "AMC12_Optimization_Uncertainty_C3_EN.pdf": "ba78d8b28f7e4536bf5557a29ce9d638107a6b17",
  "AMC12_Optimization_Uncertainty_C3_VI.pdf": "91b1b87cbbc97db24db414efee4ba9e8c0265dfe",
  "AMC8_Optimization_Uncertainty_C3_EN.pdf": "05bf368b41b92ee705c6c9f747894500695dfab3",
  "AMC8_Optimization_Uncertainty_C3_VI.pdf": "dc59ff1f353eb026e79b72af480235118536069b"
}
for level in (8,10,12):
    p=AMC/f'AMC{level}/quantitative/optimization-uncertainty.html';x=scan(p)
    check(f'C3 AMC{level} units and tasks',x.classes.get('vt-unit')==2 and x.classes.get('vt-task')==6)
    check(f'C3 AMC{level} semantic boxes',all(x.classes.get(c,0)>=n for c,n in [('vt-theory',2),('vt-key',2),('vt-pitfall',2),('vt-question',6),('vt-solution',6)]))
    check(f'C3 AMC{level} markup and links',x.lang['vi']==x.lang['en'] and x.lang['vi']>0 and len(x.ids)==len(set(x.ids)) and all(link_ok(p,u) for u in x.links))
    for lang in ('VI','EN'):
        pdf=p.parent/f'AMC{level}_Optimization_Uncertainty_C3_{lang}.pdf';data=pdf.read_bytes()
        digest=hashlib.sha1(f'blob {len(data)}'.encode()+bytes([0])+data).hexdigest()
        check(f'C3 AMC{level} {lang} reviewed PDF',data.startswith(b'%PDF-') and digest==C3_HASHES[pdf.name])
for level in ('',8,10,12):
    p=AMC/(f'AMC{level}/index.html' if level else 'index.html')
    check(f'C3 hub {level or "all"} links',all(v in p.read_text(encoding='utf-8') for v in ['quantitative/optimization-uncertainty.html','decision-lab.html']))
p=AMC/'decision-lab.html';x=scan(p)
check('C3 lab controls and links',{'a','b','realopt','intopt','intplan','gap','dl','dw','limit','lower','upper','decision','h','x','worst','robustx','robustv','choose','reset'}.issubset(x.ids) and all(link_ok(p,u) for u in x.links))
check('C3 finite integer optimum',max(5*x+4*y for x in range(8) for y in range(8) if 2*x+y<=7 and x+2*y<=7)==19)
check('C3 area interval',Fraction(198,10)*Fraction(99,10)==Fraction(19602,100) and Fraction(202,10)*Fraction(101,10)==Fraction(20402,100))
check('C3 robust certificate',max(min(20+3*Fraction(k,10),50-2*Fraction(k,10)) for k in range(101))==38)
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
            for level in (8,10,12):
                page.goto(base+f'AMC{level}/logic/proof-algorithms.html',wait_until='domcontentloaded')
                page.locator('#en').click()
                check(f'P2 AMC{level} {width} EN',page.locator('html').get_attribute('lang')=='en')
                page.locator('.vt-solution summary').first.click()
                check(f'P2 AMC{level} {width} solution',page.locator('.vt-solution').first.get_attribute('open') is not None)
                page.locator('#focus').click()
                check(f'P2 AMC{level} {width} focus',page.locator('.vt-wrap').evaluate("(e)=>e.classList.contains('vt-focus')"))
                check(f'P2 AMC{level} {width} overflow',page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'))
                page.screenshot(path=str(OUT/f'p2-amc{level}-{width}.png'),full_page=False)
            page.goto(base+'reachability-lab.html',wait_until='domcontentloaded')
            page.locator('#en').click();page.locator('#cost').click()
            check(f'P2 lab {width} cost21','Minimum cost: 17' in page.locator('#result').inner_text())
            page.locator('#grid').get_by_role('button', name='18 reachable', exact=True).click()
            check(f'P2 lab {width} witness18','Cost: 15' in page.locator('#trace').inner_text())
            page.locator('#seed').click()
            check(f'P2 lab {width} Frobenius','7' in page.locator('#bound').inner_text())
            page.locator('#even').click()
            check(f'P2 lab {width} GCD restriction','No threshold exists' in page.locator('#bound').inner_text())
            page.locator('#target').fill('181');page.locator('#run').click()
            check(f'P2 lab {width} invalid target',bool(page.locator('#err').inner_text()))
            page.locator('#target').fill('180');page.locator('#run').click()
            check(f'P2 lab {width} 181 states',page.locator('#grid button').count()==181)
            check(f'P2 lab {width} overflow',page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'))
            page.screenshot(path=str(OUT/f'p2-lab-{width}.png'),full_page=False)
            for level in (8,10,12):
                page.goto(base+f'AMC{level}/quantitative/chapter.html',wait_until='domcontentloaded')
                page.locator('#en').click()
                check(f'C1 AMC{level} {width} EN',page.locator('html').get_attribute('lang')=='en')
                page.locator('.vt-solution summary').first.click()
                check(f'C1 AMC{level} {width} solution',page.locator('.vt-solution').first.get_attribute('open') is not None)
                page.locator('#focus').click()
                check(f'C1 AMC{level} {width} focus',page.locator('.vt-wrap').evaluate("(e)=>e.classList.contains('vt-focus')"))
                check(f'C1 AMC{level} {width} overflow',page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'))
                page.screenshot(path=str(OUT/f'c1-amc{level}-{width}.png'),full_page=False)
            page.goto(base+'scaling-lab.html',wait_until='domcontentloaded')
            page.locator('#en').click()
            check(f'C1 lab {width} initial volume',page.locator('#volume').inner_text()=='8.0000×')
            check(f'C1 lab {width} exact sensitivity',page.locator('#exact').inner_text()=='25.9712%')
            page.locator('#k').fill('0.5')
            check(f'C1 lab {width} lower k',page.locator('#volume').inner_text()=='0.1250×' and page.locator('#sv').inner_text()=='2.0000×')
            page.locator('#k').fill('3')
            check(f'C1 lab {width} upper k',page.locator('#volume').inner_text()=='27.0000×')
            page.locator('#r').fill('0')
            check(f'C1 lab {width} zero change',page.locator('#error').inner_text()=='0.0000')
            page.locator('#reset').click()
            check(f'C1 lab {width} reset',page.locator('#volume').inner_text()=='8.0000×')
            check(f'C1 lab {width} overflow',page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'))
            page.screenshot(path=str(OUT/f'c1-lab-{width}.png'),full_page=False)
            for level in (8,10,12):
                page.goto(base+f'AMC{level}/quantitative/weighted-models.html',wait_until='domcontentloaded')
                page.locator('#en').click()
                check(f'C2 AMC{level} {width} EN',page.locator('html').get_attribute('lang')=='en')
                page.locator('.vt-solution summary').first.click()
                check(f'C2 AMC{level} {width} solution',page.locator('.vt-solution').first.get_attribute('open') is not None)
                page.locator('#focus').click()
                check(f'C2 AMC{level} {width} focus',page.locator('.vt-wrap').evaluate("(e)=>e.classList.contains('vt-focus')"))
                check(f'C2 AMC{level} {width} overflow',page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'))
                page.screenshot(path=str(OUT/f'c2-amc{level}-{width}.png'),full_page=False)
            page.goto(base+'weighted-models-lab.html',wait_until='domcontentloaded')
            page.locator('#en').click()
            check(f'C2 lab {width} initial mean',page.locator('#mean').inner_text()=='12.0000')
            check(f'C2 lab {width} repeated replacement',page.locator('#finalc').inner_text()=='15.0000')
            check(f'C2 lab {width} prediction',page.locator('#prediction').inner_text()=='90.0000')
            check(f'C2 lab {width} tolerance',page.locator('#verdict').inner_text()=='Within tolerance')
            page.locator('#ma').fill('0');page.locator('#mb').fill('0')
            check(f'C2 lab {width} undefined mean',page.locator('#mean').inner_text()=='—')
            page.locator('#f').fill('100')
            check(f'C2 lab {width} full replacement',page.locator('#finalc').inner_text()=='10.0000')
            page.locator('#steps').fill('0')
            check(f'C2 lab {width} zero steps',page.locator('#finalc').inner_text()=='30.0000')
            page.locator('#r1').fill('-100')
            check(f'C2 lab {width} zero factor',page.locator('#prediction').inner_text()=='0.0000')
            page.locator('#reset').click()
            check(f'C2 lab {width} reset',page.locator('#mean').inner_text()=='12.0000')
            page.locator('#vi').click()
            check(f'C2 lab {width} VI dynamic text',page.locator('#verdict').inner_text()=='Trong ngưỡng')
            check(f'C2 lab {width} overflow',page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'))
            page.screenshot(path=str(OUT/f'c2-lab-{width}.png'),full_page=False)
            for level in (8,10,12):
                page.goto(base+f'AMC{level}/quantitative/optimization-uncertainty.html',wait_until='domcontentloaded')
                page.locator('#en').click()
                check(f'C3 AMC{level} {width} EN',page.locator('html').get_attribute('lang')=='en')
                page.locator('.vt-solution summary').first.click()
                check(f'C3 AMC{level} {width} solution',page.locator('.vt-solution').first.get_attribute('open') is not None)
                page.locator('#focus').click()
                check(f'C3 AMC{level} {width} focus',page.locator('.vt-wrap').evaluate("(e)=>e.classList.contains('vt-focus')"))
                check(f'C3 AMC{level} {width} overflow',page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'))
                page.screenshot(path=str(OUT/f'c3-amc{level}-{width}.png'),full_page=False)
            page.goto(base+'decision-lab.html',wait_until='domcontentloaded')
            page.locator('#en').click()
            check(f'C3 lab {width} initial LP',page.locator('#realopt').inner_text()=='36.0000' and page.locator('#intopt').inner_text()=='36.0000')
            page.locator('#a').fill('7');page.locator('#b').fill('7')
            check(f'C3 lab {width} integer gap',page.locator('#realopt').inner_text()=='21.0000' and page.locator('#intopt').inner_text()=='19.0000')
            page.locator('#a').fill('0')
            check(f'C3 lab {width} zero resources',page.locator('#intopt').inner_text()=='0.0000')
            check(f'C3 lab {width} initial interval',page.locator('#lower').inner_text()=='196.0200' and page.locator('#upper').inner_text()=='204.0200')
            check(f'C3 lab {width} uncertain decision',page.locator('#decision').inner_text()=='Not guaranteed')
            page.locator('#limit').fill('196')
            check(f'C3 lab {width} guaranteed decision',page.locator('#decision').inner_text()=='Guaranteed')
            page.locator('#limit').fill('205')
            check(f'C3 lab {width} impossible decision',page.locator('#decision').inner_text()=='Impossible')
            check(f'C3 lab {width} robust optimum',page.locator('#robustx').inner_text()=='6.0000' and page.locator('#robustv').inner_text()=='38.0000')
            page.locator('#h').fill('10');page.locator('#choose').click()
            check(f'C3 lab {width} boundary optimum',page.locator('#robustx').inner_text()=='0.0000' and page.locator('#worst').inner_text()=='10.0000')
            page.locator('#reset').click()
            check(f'C3 lab {width} reset',page.locator('#realopt').inner_text()=='36.0000')
            page.locator('#vi').click()
            check(f'C3 lab {width} VI',page.locator('#decision').inner_text()=='Chưa bảo đảm')
            check(f'C3 lab {width} overflow',page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'))
            page.screenshot(path=str(OUT/f'c3-lab-{width}.png'),full_page=False)
            page.close()
        browser.close()
    server.shutdown()
(OUT/'report.json').write_text(json.dumps(checks,indent=2))
print(f'{sum(c["passed"] for c in checks)}/{len(checks)} checks passed; scope: pilot, not full curriculum')
sys.exit(0 if all(c['passed'] for c in checks) else 1)
