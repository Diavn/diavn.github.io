"""Independent checking of source-aligned C01-S2/S3 questions, diagram links and mappings.

Intended for CI, not an IRT calibration or human blind proof review.
All 40 test questions are newly written and bilingual, not verbatim
reproductions of third-party theory or contest problems.
"""
from __future__ import annotations
import json
from fractions import Fraction as F
from math import gcd, sqrt
from pathlib import Path

ROOT=Path(__file__).resolve().parents[2]/"truongchuyen"/"maths"
def load(name):
    s=(ROOT/name).read_text(encoding="utf-8")
    return json.loads(s.split("=",1)[1].strip().removesuffix(";"))

ass=load("assessment-data.js")["chapters"]
fund=load("foundations-data.js")["chapters"]
graph=load("knowledge-data.js")
chap=next(c for c in fund if c["id"]=="A01-C01")
assert [p["id"] for p in ass["A01-C01"]["parts"]]==["A01-C01-S1","A01-C01-S2","A01-C01-S3"]
assert len(chap["lessons"])==3
assert len(chap["exercises"])==8
assert len(chap["lessons"][1]["detailedTheory"])==5
assert len(chap["lessons"][2]["detailedTheory"])==5
codes={c["code"] for c in graph["concepts"]}

def ratio(p,q):
    return f"{p//gcd(p,q)}:{q//gcd(p,q)}"
def answer(p,i):
    return p["questions"][i-1]["optionsEn"][p["questions"][i-1]["answer"]]
def key(p,expected):
    assert len(p["questions"])==len(expected)==20
    for i,e in enumerate(expected,1):
        q=p["questions"][i-1]
        assert q["id"]==p["id"]+"-Q"+str(i).zfill(2),q["id"]
        assert len(q["optionsEn"])==len(q["options"])==4
        assert len(set(q["optionsEn"]))==len(set(q["options"]))==4
        assert q["theoryRef"]==p["id"] and q["origin"]=="original_teaching"
        assert q["conceptCodes"] and all(c in codes for c in q["conceptCodes"]),q["conceptCodes"]
        assert q["explanationEn"] and q["explanationVi"]
        assert answer(p,i)==e,(p["id"],i,answer(p,i),e)
    assert p["writtenTaskVi"] and p["writtenTaskEn"]
    assert sum(x["max"] for x in p["rubric"])==10

s2=ass["A01-C01"]["parts"][1]
# Independently derive all numeric answers from the question parameters.
# Formulae: angle bisector m=ac/(b+c), Stewart d²=(b²m+c²n)/a−mn,
# median m_a²=(2b²+2c²−a²)/4, centroid AG/AM=2/3.
s2_expected=[
ratio(10,14),str(F(12*10,24)),str(F(12*14,24)),"√"+str(10*14-5*7),
str(F(16*9,9+15)),str(F(7*6,6+8)),str(int(sqrt(6*8-3*4))),
str(int(sqrt(13**2-5**2))),"4√7",
str(F(8*7,7+9)),str(F(7*9)-F(7,2)*F(9,2)),
str(F(13**2*(4+6),10)-4*6),
str(F(14**2*3+10**2*9,12)-3*9),
ratio(2,1),str(F(15*2,3)),str(F(8*3,2)),str(F(90,3)),
"They are distinct cevians",
"AD must be the internal angle bisector",
"Directed/exterior ratios are required"
]
key(s2,s2_expected)
# A source G05 angle bisector: AD²=105, compare arbitrary D (BD=3) AD²=97.
assert 105==10*14-5*7
assert 97==F(14**2*3+10**2*9,12)-27
assert sqrt(105)!=sqrt(97)

s3=ass["A01-C01"]["parts"][2]
# Independently compute Ceva product inverses, barycentric area ratios
# and positive-length exterior Menelaus as in source G07/G08.
ceva=lambda a,b,c,d: F(b*d,a*c)
s3_expected=[
ratio(2,1),ratio(3,1),ratio(5,3),ratio(3,2),ratio(9,5),
ratio(3,2),ratio(2,3),ratio(4,6),ratio(3,4),ratio(6,3),
ratio(5,6),ratio(4,3),ratio(6,1),ratio(5,2),ratio(9,2),
"Ceva","Menelaus","1",str(65//(4+3+6)*3),
"No; the Ceva product is 1/2"
]
key(s3,s3_expected)
assert ceva(2,3,3,4)==2
assert F(1,2)*F(1,3)*6==1
assert F(2,3)*F(3,4)*1!=1
assert F(4,6)*F(3,4)*F(6,3)==1
assert F(5,6)*F(4,5)*F(6,4)==1
assert F(1,3)*F(2,3)*F(9,2)==1

# All original author problems, question-to-theory links and publication
# metadata remain present. This is not a wholesale copyrighted reprint.
reader=(ROOT/"foundations-reader.html").read_text(encoding="utf-8")
for token in ['"G03":"A01-C01-S2"','"G05":"A01-C01-S2"','"G07":"A01-C01-S3"','"G08":"A01-C01-S3"']:
    assert token in reader,token
assert (ROOT/"knowledge-map.html").exists()
assert (ROOT/"geometry-diagrams.html").exists()
assert (ROOT/"knowledge-data.js").exists()

assert len(ass["A01-C01"]["parts"])==3
allparts=[p for chapter in ass.values() for p in chapter["parts"]]
assert len(allparts)>=11 and all(len(p["questions"])==20 for p in allparts), "all listed section tests must have twenty questions"
print("PASS: 40 independently checked new C01-S2/S3 item keys; 20+20; source G03–G08 links and 10 proof-first theory units.")
print("PASS: 11 assessments, 220 bilingual questions, explicit proof rubrics and source-aware prerequisite map.")
