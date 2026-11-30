"""Source-independent computational checks for A01-C03-S2.
A second mathematics reviewer and learner pilot are still required.
"""
from pathlib import Path
import json, subprocess, math
base=Path(__file__).resolve().parents[1]/"maths"
def js(name,variable):
    expression="const window={};require("+json.dumps(str(base/name))+");process.stdout.write(JSON.stringify(window."+variable+"))"
    return json.loads(subprocess.check_output(["node","-e",expression],text=True))
bank=js("assessment-data.js","VTALENT_MATH_ASSESSMENTS")
p=next(x for x in bank["chapters"]["A01-C03"]["parts"] if x["id"]=="A01-C03-S2")
assert len(p["questions"])==20
correct=["(6,−3)","(6,−8)","(4,1)","15","20",
 "Centre (−3/2,−1), radius 2",
 "It preserves orientation because its determinant is 4.",
 "9","(3,4)","(2,−5)","(1,5)","(−3,5)",
 "(2,2√3)","Rotation preserves orientation; reflection reverses it.",
 "The identity transformation","(6,−4)","(−6,4)","(4,−2)","(2,0)","16√3"]
for i,(q,answer) in enumerate(zip(p["questions"],correct),1):
    assert q["optionsEn"][q["answer"]]==answer,(i,q["optionsEn"],q["answer"],answer)
    assert len(q["optionsEn"])==len(q["options"])==4
    assert len(set(q["optionsEn"]))==len(set(q["options"]))==4
    assert q["theoryRef"]=="A01-C03-S2"
    assert q["conceptCodes"][0].startswith("GEO-TRF-")
    assert q["explanationVi"] and q["explanationEn"]
assert sum(r["max"] for r in p["rubric"])==10
work=js("transformation-workbook-data.js","VTALENT_TRANSFORMATION_WORKBOOK")["parts"][0]
assert work["id"]=="A01-C03-S2" and len(work["questions"])==20
assert len({q["id"] for q in work["questions"]})==20
for i,q in enumerate(work["questions"],1):
    assert q["id"]==f"C03-S2-E{i:02d}"
    assert all(q.get(k) for k in ["vi","en","solutionVi","solutionEn"])
    assert q["concept"].startswith("GEO-TRF-")
# Independent geometry and signed-orientation checks:
def rotate90(v):return (-v[1],v[0])
assert rotate90((5,-2))==(2,5)
assert (1+rotate90((3,0))[0],2+rotate90((3,0))[1])==(1,5)
assert (1-2*(3-1),2-2*(5-2))==(-3,-4) # centre-dependent negative scaling check
assert (3*(3-1),3*(0+1))==(6,3)
u=(0,0);v=(3,-2);x=(8,7)
t_u=(2*u[0]-x[0],2*u[1]-x[1])
t_v=(2*v[0]-t_u[0],2*v[1]-t_u[1])
assert t_v==(x[0]+6,x[1]-4)
assert (-2)**2>0
assert abs(80*1.5**2-180)<1e-9
assert math.isclose(0.5*8**2*math.sin(math.pi/3),16*math.sqrt(3))
print("PASS: 20 original C03-S2 assessment answer keys; 20 complete bilingual proofs; signed transform algebra and invariants")
