"""Topic 06: independent exact arithmetic and polygon existence checks."""
from fractions import Fraction as F
from math import isclose
def ext(n):
    assert isinstance(n,int) and n>=3
    return F(360,n)
def interior(n):return 180-ext(n)
def interior_sum(n):return 180*(n-2)
def sides(e):return F(360,e)
def feasible(i):
    if not 0<i<180:return False
    n=sides(180-i)
    return n.denominator==1 and n>=3
checks={
"theory exterior sums":all(n*ext(n)==360 for n in range(3,301)),
"theory interior sums":all(n*interior(n)==interior_sum(n) for n in range(3,301)),
"example 1":ext(15)==24,
"example 1 supplement":interior(15)==156,
"example 2":ext(24)==15 and interior(24)==165,
"example 2 sum":interior_sum(24)==3960,
"ratio 11 to 1":F(180,12)==15 and sides(15)==24 and interior(24)/ext(24)==11,
"three polygons ratio":tuple(interior(n) for n in [4,6,12])==(90,120,150),
"three polygons shared point":sum(interior(n) for n in [4,6,12])==360,
"twice number of sides":sides(30)==2*sides(60),
"decagon":interior(10)==144,
"155 not possible":not feasible(155) and sides(25)==F(72,5),
"pentagon missing angle":interior_sum(5)-sum([100,110,95,125])==110,
"quadrilateral unequal angles":sum([80,100,80,100])==interior_sum(4),
"157 not possible":not feasible(157) and sides(23).denominator!=1,
"shared vertex formula":F(1,4)+F(1,6)+F(1,12)==F(1,2),
"regular polygon boundary":not feasible(0) and not feasible(180) and feasible(60),
"case 1 forward":ext(15)==24 and interior(24)==165,
"case 1 reverse":sides(40)==9 and sides(24)==15,
"case 2 exterior":ext(30)==12,
"case 2 interior":interior(20)==162,
"case 2 inverse":sides(6)==60 and ext(60)==ext(20)/3,
"case 3 150":sides(180-150)==12,
"case 3 162":sides(180-162)==20,
"case 3 40-gon":ext(40)==9 and interior(40)==171,
"case 4 178.5":sides(180-F(357,2))==240,
"case 4 12-gon":interior_sum(12)==1800 and interior(12)==150,
"case 4 inverse identity":all(sides(180-interior(n))==n for n in range(3,301)),
"case 5 ratio":F(180,12)==15 and sides(15)==24,
"case 5 common vertex":360-interior(6)-interior(4)==150 and sides(30)==12,
"case 6 pentagon ratio":sum([4,5,5,7,9])==30 and [F(540,30)*a for a in [4,5,5,7,9]]==[72,90,90,126,162],
"case 6 gap":360-120-84==156 and sides(24)==15,
"case 7 reduced ratio":ext(5)/interior(6)==F(3,5),
"case 8 algebra":F(180-52,8)==16 and 7*16+44==156 and 16+8==24 and sides(24)==15,
"case 9 ratio proof":F(360,12)==30 and sides(180-5*30)==2*sides(180-4*30),
}
assert all(checks.values()), [k for k,v in checks.items() if not v]
print(f"Topic 06: {len(checks)} exact independent checks passed; polygon identities checked for n=3..300.")
