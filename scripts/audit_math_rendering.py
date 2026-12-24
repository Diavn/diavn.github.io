#!/usr/bin/env python3
"""Static HTML/LaTeX audit. Read-only; does not certify browser rendering."""
from pathlib import Path
from html.parser import HTMLParser
import re, json
class Audit(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parts=[]; self.attrs=[]; self.skip=0
    def handle_starttag(self, tag, attrs):
        if tag in ('script','style','pre','code','svg','textarea'): self.skip+=1
        if not self.skip:
            self.attrs.extend(v for k,v in attrs if k in ('data-en','data-vi') and v)
    def handle_endtag(self,tag):
        if tag in ('script','style','pre','code','svg','textarea'): self.skip=max(0,self.skip-1)
    def handle_data(self,data):
        if not self.skip: self.parts.append(data)
def check(s):
    issues=[]
    # Ignore TeX row breaks (\\) before parentheses, brackets or braces.
    tokens=list(re.finditer(r'(?<!\\)(?:\\\\)*\\([()[\]])',s))
    opened=None
    for token in tokens:
        c=token.group(1)
        if c in '([':
            if opened is not None: issues.append('nested math delimiter')
            opened=c
        elif opened is None or (opened,c) not in [('(',')'),('[',']')]:
            issues.append('unexpected math closing delimiter')
        else: opened=None
    if opened is not None: issues.append('unclosed math delimiter')
    for m in re.finditer(r'(?<!\\)\\\((.*?) (?<!\\)\\\)|(?<!\\)\\\[(.*?)(?<!\\)\\\]',s,re.S|re.X):
        t=m.group(1) if m.group(1) is not None else m.group(2)
        t=re.sub(r'(?<!\\)\\[{}]','',t)
        depth=0
        for c in t:
            depth+=(c=='{')-(c=='}')
            if depth<0: break
        if depth: issues.append('unbalanced braces: '+t[:100])
    return issues
def main():
    root=Path(__file__).resolve().parents[1]
    report=[]
    for p in sorted(root.rglob('*.html')):
        if any(x in p.parts for x in ('.git','node_modules','_site')): continue
        s=p.read_text(encoding='utf-8',errors='replace')
        a=Audit(); a.feed(s)
        issues=check(''.join(a.parts))
        for t in a.attrs: issues.extend(check(t))
        for m in re.finditer(r'\\(?:\(|\[)(?:(?!\\(?:\)|\])).)*?<(?=[A-Za-z])',s,re.S):
            issues.append('possible raw HTML inside math: '+m.group()[-100:])
        if any(r'\(' in t or r'\[' in t for t in a.parts+a.attrs) and not re.search(r'mathjax|katex',s,re.I):
            issues.append('no local renderer reference; inspect shared scripts')
        report.append(dict(path=str(p.relative_to(root)),issues=list(dict.fromkeys(issues))))
    print(json.dumps(dict(scanned=len(report),flagged=sum(bool(x['issues']) for x in report),files=[x for x in report if x['issues']]),ensure_ascii=False,indent=2))
if __name__=='__main__': main()
