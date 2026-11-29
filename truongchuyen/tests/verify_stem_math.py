"""Independent arithmetic/source-key checks for A01-C06 (not a peer review).

Checks bibliographic source coding, four author exercises, section-to-test
alignment, bilingual completeness, answer-choice uniqueness, and core numeric
STEM identities. Uses no external data and creates no student records.
"""
from __future__ import annotations
import json
import math
from pathlib import Path

ROOT=Path(__file__).resolve().parents[2]/"truongchuyen"/"maths"

def read_assignment(path: str):
    text=(ROOT/path).read_text(encoding="utf-8")
    return json.loads(text.split("=",1)[1].strip().removesuffix(";"))

chapters=read_assignment("foundations-data.js")["chapters"]
tests=read_assignment("assessment-data.js")["chapters"]
stem=next(c for c in chapters if c["id"]=="A01-C06")
assert [x["id"] for x in stem["lessons"]]==[f"A01-C06-S{i}" for i in range(1,6)]
assert len(stem["exercises"])==4 and len(stem["examples"])==5
assert "Appendix A.6" in stem["source"]
assert "S01" in stem["source"] and "S04" in stem["source"]
assert len(tests["A01-C06"]["parts"])==5
assert len(tests["A01-C05"]["parts"])==3

for code,pkg in tests.items():
    for p in pkg["parts"]:
        assert len(p["questions"])==20, (code,p["id"],"wrong count")
        assert p.get("writtenTaskVi") and p.get("writtenTaskEn")
        rubric=p.get("rubric",[])
        assert len(rubric)==3 and sum(v["max"] for v in rubric)==10
        for i,q in enumerate(p["questions"]):
            assert all(q.get(k) for k in ("vi","en","explanationVi","explanationEn"))
            assert len(q["options"])==len(q["optionsEn"])==4
            assert len(set(q["options"]))==len(set(q["optionsEn"]))==4,(p["id"],i,"duplicates")
            assert 0<=q["answer"]<4

r2=math.sqrt(2)
r3=math.sqrt(3)
survey=50*(3-r3)
assert math.isclose(survey,100*r3/(1+r3),rel_tol=1e-12)
assert math.isclose(survey,63.39745962155614,abs_tol=1e-10)
def r90(P,C):
    u,v=P[0]-C[0],P[1]-C[1]
    return C[0]-v,C[1]+u
assert r90((5,3),(2,1))==(0,4)
assert math.isclose(math.dist((5,3),(2,1)),math.dist((0,4),(2,1)))
assert math.isclose(10/r3,5.773502691896258)
assert math.isclose(math.hypot(10,7.5),12.5)

source_answers=(
    "50(3−√3)","(0,4)","10/√3","12.5"
)
for idx,anchor in enumerate(source_answers):
    assert anchor in stem["exercises"][idx][2],(idx,"source answer changed")
    assert stem["exercises"][idx][3] and stem["exercises"][idx][4]

for p in tests["A01-C06"]["parts"]:
    assert p["id"] in [x["id"] for x in stem["lessons"]]
print("PASS: source-grounded S01–S04 maths; 5 C06 sections; 100 C06 + 60 C05 bilingual items; eight open transfer rubrics.")
