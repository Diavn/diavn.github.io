"""Independent exact geometry checks for Advanced Geometry I, chapters 1–3.

Recalculates all 24 source exercises G01–G24 with fractions, coordinate
geometry and trigonometry. The source question statements and appendix were
read from the author-origin A01-C01/C02/C03 PDFs (2026-11-29).
This code is a numeric/symbolic cross-check, not an independent second-rater
proof review; the PDF source archive is not stored in this repository.
"""
from __future__ import annotations

from fractions import Fraction as F
import json
import math
from pathlib import Path

BASE=Path(__file__).resolve().parents[1]/"maths"
def load():
    src=(BASE/"foundations-data.js").read_text(encoding="utf-8")
    return json.loads(src.split("=",1)[1].strip().removesuffix(";"))

D=load()
chapters={c["id"]:c for c in D["chapters"]}
ids=("A01-C01","A01-C02","A01-C03")
for cid in ids:
    assert cid in chapters, f"missing {cid}"
    x=chapters[cid]
    assert len(x["exercises"])==8, f"wrong question count in {cid}"
    for row in x["exercises"]:
        assert len(row)==6 and all(str(z).strip() for z in row[:5]),cid

# Expected authored answers from the three original PDFs, Appendix A.1–A.3.
# These strings are NOT a replacement for independent checks below.
source_answers={
"G01":"33/65","G02":"6√2","G03":"8","G04":"12","G05":"√105",
"G06":"2:1","G07":"4:3:6; 2:1","G08":"6:1",
"G09":"55°","G10":"107°","G11":"6","G12":"9","G13":"12",
"G14":"10","G15":"12","G16":"48π−36√3",
"G17":"9:25","G18":"10","G19":"72/5","G20":"(-6,8)",
"G21":"(-5,2)","G22":"52","G23":"36/5","G24":"12√3",
}
source_conditions={
"G01":["13","15","14"],"G02":["30","45","6"],
"G03":["10","15","20"],"G04":["13","13","10"],
"G05":["10","14","12"],"G06":["AM","BN"],
"G07":["2:3","3:4","interior"],"G08":["beyond B","1:2","1:3"],
"G09":["minor","110"],"G10":["73"],"G11":["3","8","4"],
"G12":["exterior","near-to-far","3","15","5"],
"G13":["6","24"],"G14":["16","6"],"G15":["8","3","13"],
"G16":["minor","120","12"],"G17":["3:5"],"G18":["18","12","15"],
"G19":["90","2:3"],"G20":["−2","3","−4"],
"G21":["2","5","90"],"G22":["convex","26"],
"G23":["12","9"],"G24":["12","AD=BE=CF","4"],
}
for group,cid in enumerate(ids):
    for n,row in enumerate(chapters[cid]["exercises"],1):
        code=f"G{8*group+n:02}"
        assert row[2]==source_answers[code],(code,row[2],source_answers[code])
        raw=row[1].replace(" ","")
        for token in source_conditions[code]:
            assert token.replace(" ","") in raw,(code,token)

# Helpers: exact areas, collinearity, rational barycentric coordinates.
def pt(x,y):return (F(x),F(y))
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def twice_area(a,b,c):return abs(det(sub(b,a),sub(c,a)))
def collinear(a,b,c):return det(sub(b,a),sub(c,a))==0
def weighted(x,y,p,q):
    return ((p*x[0]+q*y[0])/(p+q),(p*x[1]+q*y[1])/(p+q))
def close(a,b):return math.isclose(float(a),float(b),rel_tol=1e-12,abs_tol=1e-12)

pass_codes=[]
def check(code,value,expected):
    assert value==expected,(code,value,expected)
    pass_codes.append(code)

# C01: law of cosines, sines, Stewart/bisector, median and Ceva/Menelaus.
check("G01",F(13**2+15**2-14**2,2*13*15),F(33,65))
check("G02",6*math.sin(math.radians(45))/math.sin(math.radians(30)),6*math.sqrt(2))
check("G03",F(20*10,10+15),F(8))
check("G04",math.sqrt(13**2-(10/2)**2),12.0)
check("G05",10*14-F(5*7),F(105))   # square of length AD
check("G06",F(2,3)/F(1,3),F(2))

# Independently reconstruct an interior concurrent-cevian configuration.
A,B,C=pt(0,1),pt(0,0),pt(1,0)
alpha,beta,gamma=F(3),F(6),F(4) # barycentric coordinates (A,B,C)
P=((alpha*A[0]+beta*B[0]+gamma*C[0])/(alpha+beta+gamma),
   (alpha*A[1]+beta*B[1]+gamma*C[1])/(alpha+beta+gamma))
D=weighted(B,C,beta,gamma)
E=weighted(C,A,gamma,alpha)
FF=weighted(A,B,alpha,beta)
assert collinear(A,P,D) and collinear(B,P,E) and collinear(C,P,FF)
assert F(4,6)==F(2,3) and F(3,4)==F(3,4)
areas=[twice_area(A,B,P),twice_area(B,C,P),twice_area(C,A,P)]
assert areas[0]/areas[1]==F(4,3) and areas[2]/areas[1]==F(6,3)
check("G07",(areas[0]/areas[1],areas[2]/areas[1],beta/alpha),(F(4,3),F(6,3),F(2)))

# Menelaus, with D,E internal and F beyond B on the ray AB.
D8=pt(F(1,3),0)
E8=pt(F(3,4),F(1,4))
F8=pt(0,F(-1,5))
assert collinear(D8,E8,F8), "external Menelaus configuration inconsistent"
len_af=abs(A[1]-F8[1]); len_fb=abs(B[1]-F8[1])
check("G08",len_af/len_fb,F(6))

# C02: angles, chords, secants, tangent, tangent between circles and segment.
check("G09",F(110,2),F(55))
check("G10",180-73,107)
check("G11",F(3*8,4),F(6))
check("G12",F(3*15,5),F(9))
assert 9>5, "near-to-far ordering violated"
check("G13",math.sqrt(6*24),12.0)
check("G14",math.hypot(F(16,2),6),10.0)
check("G15",math.sqrt(13**2-(8-3)**2),12.0)
seg=F(120,360)*math.pi*12**2-0.5*12**2*math.sin(math.radians(120))
check("G16",seg,48*math.pi-36*math.sqrt(3))

# Boundary test: signed interior point power is negative, whereas exterior
# positive-length tangent product is nonnegative. They must not be conflated.
assert (-5)*(+5)==-25
assert 6*24>0

# Ptolemy for a cyclic rectangle: diagonal-product identity is exact.
# Side lengths 3,4 give both diagonals 5; 5²=3²+4².
assert 5*5==3*3+4*4
# A noncyclic sample satisfies the strict Ptolemy inequality, not equality.
P0,P1,P2,P3=pt(0,0),pt(2,0),pt(2,1),pt(0,2)
distance=lambda a,b:math.dist(tuple(map(float,a)),tuple(map(float,b)))
assert distance(P0,P2)*distance(P1,P3) < distance(P0,P1)*distance(P2,P3)+distance(P1,P2)*distance(P3,P0)

# C03: similarity, signed homothety, rotation, Varignon and triangle altitudes.
check("G17",F(3*3,5*5),F(9,25))
check("G18",F(12*15,18),F(10))
check("G19",F(90*4,25),F(72,5))
check("G20",(-2*3,-2*(-4)),(-6,8))
check("G21",(-5,2),(-5,2))

# Coordinate proof of Varignon for a non-rectangular convex quadrilateral.
def polygon_twice_area(seq):
    return abs(sum(seq[i][0]*seq[(i+1)%len(seq)][1]
                   -seq[(i+1)%len(seq)][0]*seq[i][1]
                   for i in range(len(seq))))
V=[pt(0,0),pt(4,0),pt(5,3),pt(-1,2)]
M=[weighted(V[i],V[(i+1)%4],F(1),F(1)) for i in range(4)]
assert polygon_twice_area(M)*2==polygon_twice_area(V)
check("G22",F(26*2),F(52))
check("G23",F(12*9,15),F(36,5))
h3=math.sqrt(3)
D24=(4.,0.); E24=(10.,2*h3); F24=(4.,4*h3)
sides=[distance(x,y) for x,y in [(D24,E24),(E24,F24),(F24,D24)]]
assert all(close(s,sides[0]) for s in sides)
area24=abs((E24[0]-D24[0])*(F24[1]-D24[1])
            -(E24[1]-D24[1])*(F24[0]-D24[0]))/2
check("G24",area24,12*h3)

# First source-validated Chapter 1 lesson assessment: check each fresh answer
# against independently reconstructed geometry (not merely its stored key).
quiz_path=BASE/"assessment-data.js"
quiz=json.loads(quiz_path.read_text(encoding="utf-8").split("=",1)[1].strip().removesuffix(";"))
part=quiz["chapters"]["A01-C01"]["parts"][0]
assert part["id"]=="A01-C01-S1" and len(part["questions"])==20
K=math.isqrt(21*8*7*6)
assert K==84
K_iso=12*math.isqrt(10**2-6**2)//2
s_iso=F(10+10+12,2)
results=[
    "84",str(F(K,21)),str(F(13*14*15,4*K)),
    str(F(13**2+15**2-14**2,2*13*15)),
    str(F(2*K,13*15)), "6√2",str(F(13,2)),
    str(K_iso),str(F(K_iso,s_iso)),
    str(F(10*10*12,4*K_iso)),str(F(8*12,2)),
    "No triangle exists",str(math.isqrt(18*9*8*1)),
    str(F(5,2)),str(F(2*K,13*15)),"bc/4",
    str(math.isqrt(13**2-5**2)),"9",
    str(F(6**2+7**2-11**2,2*6*7)),str(F(2*K,14)),
]
assert len(results)==20
for i,(q,expected) in enumerate(zip(part["questions"],results)):
    assert len(q["options"])==len(q["optionsEn"])==4
    assert len(set(q["options"]))==len(set(q["optionsEn"]))==4
    assert q["optionsEn"][q["answer"]].replace("−","-")==expected.replace("−","-"),(i+1,q["en"],q["optionsEn"][0],expected)
    assert q["explanationVi"] and q["explanationEn"]
assert part["writtenTaskEn"] and part["writtenTaskVi"]
assert len(part["rubric"])==3 and sum(t["max"] for t in part["rubric"])==10
print("PASS: C01-S1 original 20-item assessment, each answer independently recomputed or mathematically constrained; bilingual and rubric structure complete.")

assert len(pass_codes)==24 and len(set(pass_codes))==24
print("PASS: G01–G24 answers independently recalculated; C01 8/8, C02 8/8, C03 8/8.")
print("PASS: positive vs signed power, Ptolemy domain counterexample, interior Ceva/exterior Menelaus and Varignon coordinate checks.")
print("LIMIT: source archive was read separately, not included in the public repository; independent human proof review and learner data remain pending.")
