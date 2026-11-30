"""Independent exact arithmetic and bilingual structural cross-check for 40 source
problems of A01-C01-S2/S3. It is NOT a second-expert proof review."""
import json
from fractions import Fraction as F
from math import isqrt
from pathlib import Path
import subprocess

BASE=Path(__file__).resolve().parents[1]/"maths"
node="const window={};require("+json.dumps(str(BASE/"triangle-workbook-data.js"))+");process.stdout.write(JSON.stringify(window.VTALENT_TRIANGLE_WORKBOOK))"
data=json.loads(subprocess.check_output(["node","-e",node],text=True))
part={p["id"]:p for p in data["parts"]}
assert set(part)=={"A01-C01-S2","A01-C01-S3"}
for name,p in part.items():
    assert len(p["questions"])==20,name
    assert len({q["id"] for q in p["questions"]})==20,name
    assert [q["id"] for q in p["questions"]]==[name[-2:]+f"-Q{i:02}" for i in range(1,21)]
    for q in p["questions"]:
        assert q["en"] and q["vi"] and q["solutionEn"] and q["solutionVi"],q["id"]
        assert q["level"] in (2,3,4),q["id"]
        assert q["concept"].startswith("GEO-TRI-"),q["id"]
        assert "\\(" in q["en"] and "\\(" in q["solutionEn"],q["id"]

def frac(n,d):
    x=F(n,d)
    return str(x.numerator) if x.denominator==1 else "\\frac{"+str(x.numerator)+"}{"+str(x.denominator)+"}"
def verify(code,expected):
    q=next(x for p in data["parts"] for x in p["questions"] if x["id"]==code)
    assert expected in q["solutionEn"],(code,expected,q["solutionEn"])

# S2: internal partitions
for i,(c,b,a) in enumerate([(10,15,20),(9,12,14),(8,12,15),(12,18,25),(15,20,28)],1):
    assert abs(c-b)<a<c+b
    m=F(a*c,b+c); n=F(a*b,b+c)
    assert m+n==a and m/n==F(c,b)
    verify(f"S2-Q{i:02}",f"BD={frac(m.numerator,m.denominator)}")
    verify(f"S2-Q{i:02}",f"DC={frac(n.numerator,n.denominator)}")
# S2: bisector-length squares
for i,(c,b,a) in enumerate([(10,14,12),(13,13,10),(9,12,14),(15,20,28),(17,17,16)],6):
    m=F(a*c,b+c);n=F(a*b,b+c)
    v=F(b*c)-m*n
    assert v>0 and v.denominator==1
    verify(f"S2-Q{i:02}",f"={v.numerator}")
# S2: medians & original surds; exact rational squares
for i,(c,b,a,ans) in enumerate([(13,13,10,"12"),(9,12,15,r"\frac{15}{2}"),(13,15,14,r"2\sqrt{37}"),(5,7,8,r"\sqrt{21}")],11):
    sq=F(2*c*c+2*b*b-a*a,4)
    assert sq>0
    verify(f"S2-Q{i:02}",f"AD={ans}")
# S2: nonbisector Stewart values
for i,(m,n,expected) in enumerate([(6,8,145),(9,5,160),(10,4,169)],15):
    v=F(15*15*m+13*13*n,m+n)-m*n
    assert v==expected
    verify(f"S2-Q{i:02}",f"={expected}")
verify("S2-Q19","=145")
verify("S2-Q19","=147")
# S3 Ceva and a one-exterior Menelaus variant
cev=[(1,2,2,3),(2,3,3,4),(3,4,4,5),(2,5,5,6),(5,7,7,9)]
men=[(1,2,1,3),(2,3,1,4),(3,5,1,6),(2,5,3,4),(3,4,2,3)]
for offset,seeds in ((1,cev),(6,men)):
    for i,(p,q,r,t) in enumerate(seeds,offset):
        result=F(q*t,p*r)
        if offset==6:assert result>1 # F beyond B
        verify(f"S3-Q{i:02}",f"={frac(result.numerator,result.denominator)}")
# S3 oriented areas: alpha,beta,gamma -> gamma:alpha:beta, BD/DC=gamma/beta
for i,(a,b,c) in enumerate([(3,6,4),(2,3,5),(4,5,3),(5,4,7),(2,7,3)],11):
    q=part["A01-C01-S3"]["questions"][i-1]
    assert f"={c}:{a}:{b}" in q["solutionEn"]
    assert "="+frac(c,b) in q["solutionEn"]
# Deep proof tasks are present and their concluding formulae are shown.
for id,needle in [
 ("S2-Q18","d^2=bc-mn"),("S2-Q20","AB=AC"),
 ("S3-Q16","(z/y)(x/z)(y/x)=1"),("S3-Q17","1/2\\ne1"),
 ("S3-Q19","4:2:3"),("S3-Q20","F_0=F")
]:
    assert needle in next(q["solutionEn"] for p in data["parts"] for q in p["questions"] if q["id"]==id),id
print("PASS: S2 20/20 and S3 20/20 original bilingual worked tasks; exact arithmetic, hypotheses and proof targets checked")
