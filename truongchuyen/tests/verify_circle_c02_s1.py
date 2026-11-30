"""Independent check for C02-S1 original bilingual circle-angle and Ptolemy assessment."""
from __future__ import annotations
import json,math
from pathlib import Path
root=Path(__file__).resolve().parents[1]/"maths"
def read(name):
 s=(root/name).read_text(encoding="utf-8")
 return json.loads(s.split("=",1)[1].strip().removesuffix(";"))
data=read("assessment-data.js")
p=data["chapters"]["A01-C02"]["parts"][0]
assert p["id"]=="A01-C02-S1" and len(p["questions"])==20
n=20
# Exact answer constraints independently derived from inscribed-angle theorem,
# opposite angle sum, the converse criterion, right-triangle lengths and Ptolemy.
answers=[
str(110/2).removesuffix(".0")+"°",
str(140/2).removesuffix(".0")+"°",
str(2*37)+"°",
str(2*48)+"°",
str(180//2)+"°",
str(180-73)+"°",
str(180-120)+"°",
"No, their sum is 170°",
str(3**2+4**2),
str(5)+"√2",
str(math.isqrt(5**2+12**2)),
str(math.isqrt(6*4+5*5)),
str(180-74)+"°",
str(180-48)+"°",
"They are equal",
str(180//2)+"°",
"A pair of opposite interior angles sum to 180°",
str(math.isqrt(8**2+15**2)),
str(240//2)+"°",
"AC·BD ≤ AB·CD+BC·DA",
]
for i,(q,answer) in enumerate(zip(p["questions"],answers),1):
 assert len(q["options"])==len(q["optionsEn"])==4
 assert len(set(q["options"]))==len(set(q["optionsEn"]))==4
 assert q["optionsEn"][q["answer"]]==answer,(i,answer,q["optionsEn"][q["answer"]])
 assert q.get("theoryRef")=="A01-C02-S1" and q.get("origin")=="original_teaching"
 assert q["explanationVi"] and q["explanationEn"] and q["conceptCodes"],i
assert sum(x["max"] for x in p["rubric"])==10
chap=next(x for x in read("foundations-data.js")["chapters"] if x["id"]=="A01-C02")
assert len(chap["lessons"][0]["detailedTheory"])==4
assert chap["exercises"][0][2]=="55°" and chap["exercises"][1][2]=="107°"
assert math.hypot(3,4)**2==3**2+4**2
# Correct geometric feasibility check for an isosceles trapezoid:
# half-base difference=1, leg 5, rise √24, diagonal √((1+4)^2+24)=7.
assert math.isclose(math.hypot(5,math.sqrt(24)),7)
print("PASS: C02-S1 20 original answer keys verified independently; cyclicity, arcs and Ptolemy conditions.")
# New original C02-S2 power-of-a-point lesson and 20 formative items.
p2=next(p for p in data["chapters"]["A01-C02"]["parts"] if p["id"]=="A01-C02-S2")
assert len(p2["questions"])==20
expected2=[
 str(4*9//6),str(3*12//4),str(2*18//3),str(4*25//5),
 str(12**2//8),str(15**2//25),str(math.isqrt(13**2-5**2)),
 str(math.isqrt(10**2-6**2)),str(3**2-5**2).replace("-","−"),
 str((5**2-3**2)//2),str(math.isqrt(10**2-4*9)),str(7*7),
 str(math.isqrt(7*7+24*24)),str(5*20//4),"√30",
 str(8**2-5**2),"x=29/5","No point","Every point in the plane","Both are 0"
]
for i,(q,expected) in enumerate(zip(p2["questions"],expected2),1):
 assert q["optionsEn"][q["answer"]]==expected,(i,expected,q["optionsEn"][q["answer"]])
 assert len(q["optionsEn"])==len(q["options"])==4
 assert len(set(q["optionsEn"]))==len(set(q["options"]))==4
 assert q["theoryRef"]=="A01-C02-S2" and q["conceptCodes"][0].startswith("GEO-CIRC-POW-")
 assert q["en"] and q["vi"] and q["explanationEn"] and q["explanationVi"]
assert sum(x["max"] for x in p2["rubric"])==10
assert math.isclose((29/5)**2-25,((29/5)-10)**2-9)
assert (3**2-5**2)==-16 and (5**2-3**2)==16
assert len(chap["lessons"][1]["detailedTheory"])==6
print("PASS: C02-S2 20 original circle-power answers, signed domains, radical-axis solution and transfer rubric.")

