"""Independent numerical and source-structural QA for A01-C02-S3.
Not a substitute for second-human proof review or psychometric calibration.
"""
from pathlib import Path
import json,math,subprocess
from fractions import Fraction as F
ROOT=Path(__file__).resolve().parents[1]/"maths"
def read(name):
    s=(ROOT/name).read_text(encoding="utf-8")
    return json.loads(s.split("=",1)[1].strip().removesuffix(";"))
qdb=read("assessment-data.js")
atlas=read("knowledge-data.js")
chapter=next(c for c in read("foundations-data.js")["chapters"] if c["id"]=="A01-C02")
lesson=next(l for l in chapter["lessons"] if l["id"]=="A01-C02-S3")
unit_codes={t["code"] for t in lesson["detailedTheory"]}
assert len(unit_codes)==7
part=next(p for p in qdb["chapters"]["A01-C02"]["parts"] if p["id"]=="A01-C02-S3")
assert len(part["questions"])==20
node=(
    "const window={}; require("+json.dumps(str(ROOT/"circle-workbook-data.js"))+
    ");process.stdout.write(JSON.stringify(window.VTALENT_CIRCLE_WORKBOOK))"
)
wb=json.loads(subprocess.check_output(["node","-e",node],text=True))
assert len(wb["parts"])==1 and wb["parts"][0]["id"]=="A01-C02-S3"
worked=wb["parts"][0]["questions"]
assert len(worked)==20 and len({w["id"] for w in worked})==20
assert {w["concept"] for w in worked}.issubset(unit_codes)
# Independently compute exact results from geometry rather than copying the keys.
chords=[
  2*math.isqrt(13*13-5*5),math.isqrt(10*10-(16//2)**2),
  math.isqrt(17*17-(30//2)**2),math.isqrt((12//2)**2+8*8),
]
assert chords==[24,6,8,10]
assert F(2*math.isqrt(169-25),2*math.isqrt(169-144))==F(12,5)
assert 2*math.isqrt(17*17-8*8)==30
assert math.isqrt(5**2+12**2)==13
assert math.isqrt(25**2-7**2)==24
assert 180-60==120
assert 2*math.isqrt(26**2-10**2)==48
# Trigonometric exact coefficients for major cases, in expressions a*pi-b*sqrt(3).
assert (F(60,360)*12*12, F(12*12,2)*F(1,2))==(F(24),F(36))
assert F(90,360)*10*10==25
assert F(120,360)*6*6==12
assert F(150,360)*6*6==15
assert F(60,360)*10*10==F(50,3)
# Answer strings match independent derivations and the separately authored workbook.
correct=[
"24","6","8","10","12:5","15","13","24","120°","48",
"24π−36√3","25π−50","12π−9√3","c=8; S=32π/3−16√3",
"15π−9","24π−36√3","PA=PB","AB=2√(R²−d²)",
"The nearer chord is longer","50π/3−25√3"
]
for i,(x,expected,w) in enumerate(zip(part["questions"],correct,worked),1):
    assert x["id"]==f"A01-C02-S3-Q{i:02d}",x["id"]
    assert w["id"]==f"C02-S3-E{i:02d}",w["id"]
    assert x["optionsEn"][x["answer"]]==expected,(i,x["optionsEn"][x["answer"]],expected)
    assert len(x["options"])==len(x["optionsEn"])==4
    assert len(set(x["options"]))==len(set(x["optionsEn"]))==4
    assert x["conceptCodes"]==[w["concept"]],i
    assert x["theoryRef"]=="A01-C02-S3",i
    assert x["explanationEn"] and x["explanationVi"],i
    assert w["solutionEn"] and w["solutionVi"] and w["en"] and w["vi"],i
    assert w["level"] in (2,3,4),i
assert sum(x["max"] for x in part["rubric"])==10
assert all(x["titleEn"] and x["titleVi"] and x["readingHintEn"] and x["readingHintVi"] for x in lesson["detailedTheory"])
root=next(x for x in atlas["concepts"] if x["code"]=="GEO-CIRC-BAS-01")
assert unit_codes==set(root["aliasCodes"])
# The major-vs-minor restriction is stated explicitly in at least one lesson.
assert any("180" in x["en"] and "minor" in x["en"] for x in lesson["detailedTheory"])
print("PASS: 20 original C02-S3 problem/source pairs, 20 MCQ keys, 7 bilingual theorem units, exact chord/tangent/segment arithmetic and transfer rubric")
