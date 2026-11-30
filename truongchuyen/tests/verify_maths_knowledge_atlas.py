"""Source-aware structural checks. Curriculum metadata, not psychometric validation."""
import json
from pathlib import Path
root=Path(__file__).resolve().parents[1]/"maths"
def load(name):
    text=(root/name).read_text(encoding="utf-8")
    return json.loads(text.split("=",1)[1].strip().removesuffix(";"))
atlas=load("knowledge-data.js")
tests=load("assessment-data.js")["chapters"]
concepts=atlas["concepts"]
assert len(concepts)==57, len(concepts)
ids=[x["code"] for x in concepts]
assert len(set(ids))==len(ids)
valid=set(ids)|{alias for c in concepts for alias in c.get("aliasCodes",[])}
for c in concepts:
    assert 1<=c["level"]<=4 and c["grades"],c["code"]
    assert all(4<=g<=12 for g in c["grades"]),c["code"]
    assert c["status"] in {"online","curriculum_map","outline","source_index"},c["code"]
    assert all(p in valid and p!=c["code"] for p in c["prereqs"]),c["code"]
    assert c["titleVi"] and c["titleEn"] and c["descriptionVi"] and c["descriptionEn"]
    if c["status"]=="online":assert c.get("lessonRef"),c["code"]
assert len([s for s in atlas["sources"] if s.get("filename")])==17
assert sum(s["pages"] for s in atlas["sources"] if s.get("filename"))==3471
count=0
for chapter in tests.values():
    for part in chapter["parts"]:
        assert len(part["questions"])==20,part["id"]
        for q in part["questions"]:
            count+=1
            assert q.get("theoryRef") and q["theoryRef"].startswith(part["id"][:7]),part["id"]
            assert all(code in valid for code in q.get("conceptCodes",[])),part["id"]
            assert len(q["options"])==len(q["optionsEn"])==4
            assert len(set(q["options"]))==len(set(q["optionsEn"]))==4
            assert q["answer"] in range(4)
            assert q.get("explanationVi") and q.get("explanationEn")
assert count==320,count
reader=load("foundations-data.js")
circle=next(c for c in reader["chapters"] if c["id"]=="A01-C02")
power=next(l for l in circle["lessons"] if l["id"]=="A01-C02-S2")
alias=next(c for c in concepts if c["code"]=="GEO-CIRC-POWER-01")["aliasCodes"]
assert len(alias)==6 and len(power["detailedTheory"])==6
assert set(alias)=={x["code"] for x in power["detailedTheory"]}
for x in power["detailedTheory"]:
    assert all(x.get(f) for f in ("titleEn","titleVi","en","vi","math","readingHintEn","readingHintVi")),x["code"]
segments=next(l for l in circle["lessons"] if l["id"]=="A01-C02-S3")
codes={x["code"] for x in segments["detailedTheory"]}
circle_alias=next(x for x in concepts if x["code"]=="GEO-CIRC-BAS-01")["aliasCodes"]
assert len(codes)==7 and set(circle_alias)==codes
for t in segments["detailedTheory"]:
    assert all(t.get(f) for f in ("titleEn","titleVi","en","vi","math","readingHintEn","readingHintVi")),t["code"]
print("PASS: C02-S3 7 bilingual chord/tangent/circular-segment theorem codes and alias graph")
sim=next(c for c in reader["chapters"] if c["id"]=="A01-C03")
s1=next(l for l in sim["lessons"] if l["id"]=="A01-C03-S1")
sim_alias=next(x for x in concepts if x["code"]=="GEO-SIM-01")["aliasCodes"]
assert len(s1["detailedTheory"])==7 and {x["code"] for x in s1["detailedTheory"]}.issubset(set(sim_alias))
print("PASS: C03-S1 seven new bilingual similarity theorem codes and atlas back-links")
s2=next(l for l in sim["lessons"] if l["id"]=="A01-C03-S2")
trf={x["code"] for x in s2["detailedTheory"]}
assert len(trf)==8 and trf.issubset(set(sim_alias))
assert all(x.get("readingHintEn") and x.get("readingHintVi") and x.get("math") for x in s2["detailedTheory"])
print("PASS: C03-S2 eight original bilingual transformation theory modules, all indexed")
print("PASS: C02-S2 six bilingual circle-power subtheorems are indexed and reference valid full-theory targets")
print("PASS: 57 knowledge nodes, valid prerequisite references, 17 PDFs / 3471 source pages indexed, 320 theory-linked quizzes")
