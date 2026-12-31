"""Independent arithmetic checks for Cambridge 0580 Topic 05 Plotting/Sketching.
Source table values are retained; one original rounding discrepancy has an explicit reader erratum.
"""
import math
from fractions import Fraction as F
from pathlib import Path
import json

functions={
30:[lambda x:x**3+4*x*x-4],32:[lambda x:2**x,lambda x:14-x*x],
33:[lambda x:5*x*x-x**3-4],34:[lambda x:x*x-1/(3*x)],
35:[lambda x:1/(2*x)-x/4],36:[lambda x:1/(2*x)-x/4],
38:[lambda x:x*x-3/(2*x)],39:[lambda x:2**x-3],
40:[lambda x:3*x*x-2*x-1],41:[lambda x:2*x**3+6*x*x-2.5],
42:[lambda x:2*.5**x-1],43:[lambda x:x**3+3*x*x+2],
44:[lambda x:x**3-3*x*x+3],45:[lambda x:x**3+x*x-5*x],
46:[lambda x:x*x+1/x],47:[lambda x:x*x/2+1/x**2-2/x],
48:[lambda x:x*x/2+1/x**2-2/x]}
tables=[[30,0,[-4.5,-4,-3,-2,-1,0,1,1.5],["-14.1","","5","4","","-4","1","8.4"]],[32,0,[0,1,2,3,4],["","2","4","8",""]],[32,1,[0,1,2,3,4],["","13","10","5",""]],[33,0,[-2,-1,0,1,2,3,4,5],["24","","-4","","8","14","","-4"]],[34,0,[-2,-1.5,-1,-0.75,-0.5,-0.25,-0.1],["4.2","2.5","1.3","","","1.4","3.3"]],[35,0,[0.15,0.2,0.5,1,1.5,2,2.5,3,3.5],["3.30","","0.88","","-0.04","","-0.43","-0.58","-0.73"]],[36,0,[0.15,0.2,0.5,1,1.5,2,2.5,3,3.5],["3.30","2.45","0.88","0.25","-0.04","-0.25","-0.43","-0.58","-0.73"]],[38,0,[-3,-2,-1,-0.5,-0.2,0.2,0.5,1,2,3],["","","2.5","3.3","7.5","-7.5","-2.8","-0.5","3.3",""]],[39,0,[-2,-1,0,0.5,1,1.5,2,2.5],["-2.75","","","-1.58","","-0.17","1","2.66"]],[40,0,[-1,-0.5,0,0.5,1,1.5],["4","","-1","","0","2.75"]],[41,0,[-3,-2.5,-2,-1.5,-1,-0.5,0,0.5,1],["","3.75","5.5","4.25","1.5","","-2.5","-0.75",""]],[42,0,[-1,-0.5,0,0.5,1,1.5,2],["3","1.83","","0.41","0","-0.29",""]],[43,0,[-3.5,-3,-2.5,-2,-1.5,-1,-0.5,0,0.5,1,1.5],["-4.1","","5.1","6","5.4","4","2.6","","2.9","","12.1"]],[44,0,[-1,-0.5,0,0.5,1,1.5,2,2.5,3],["","2.125","3","2.375","1","","-1","-0.125",""]],[45,0,[-3,-2,-1.5,-1,0,1,1.5,2,2.5,3],["-3","6","6.4","","0","","-1.9","2","9.4",""]],[46,0,[0.2,0.3,0.5,1,1.5,2,2.5],["5.0","3.4","2.3","","2.9","","6.7"]],[47,0,[-3,-2,-1,-0.5,-0.3,0.2,0.3,0.5,1,2,3],["5.3","3.3","","8.1","17.8","","4.5","0.1","-0.5","1.3",""]],[48,0,[-3,-2,-1,-0.5,-0.3,0.2,0.3,0.5,1,2,3],["5.3","3.3","3.5","8.1","17.8","15.0","4.5","0.1","-0.5","1.3","3.9"]]]
answers={30:[-4,-1],32:[1,16,14,-2],33:[2,0,12],34:[1,.9],
35:[2.45,.25,-.25],38:[9.5,4.8,8.5],39:[-2.5,-2,-1],
40:[.75,-1.25],41:[-2.5,-1.25,5.5],42:[1,-.5],
43:[2,2,6],44:[-1,-.375,3],45:[5,-3,21],46:[2,4.5],47:[3.5,15,3.9]}
answer_tol={34:.05,38:.05,47:.05}
printed=0; gaps=0; discrepancies=[]; used={}
for page,row,xs,vs in tables:
    f=functions[page][row]
    for x,v in zip(xs,vs):
        actual=f(x)
        if v:
            printed+=1
            places=len(v.split('.')[1]) if '.' in v else 0
            if abs(actual-float(v)) > .5*10**(-places)+1e-9:
                discrepancies.append((page,x,v,actual))
        else:
            k=used.get(page,0); expected=answers[page][k]; used[page]=k+1
            assert abs(actual-expected)<=answer_tol.get(page,1e-9)+1e-9,(page,x,expected,actual)
            gaps+=1
assert printed==109 and gaps==41
assert len(discrepancies)==1 and discrepancies[0][:3]==(39,.5,'-1.58'),discrepancies
assert round(discrepancies[0][3],2)==-1.59
# Scan each continuous interval, never interpolate across a pole.
def roots(f,intervals):
    found=[]
    for lo,hi in intervals:
        n=6000;x0=lo;y0=f(lo)
        if abs(y0)<1e-10:found.append(lo)
        for i in range(1,n+1):
            x=lo+(hi-lo)*i/n;y=f(x)
            if abs(y)<1e-10:found.append(x)
            elif y0*y<0:
                a,b=x0,x; fa=y0
                for _ in range(48):
                    m=(a+b)/2;fm=f(m)
                    if fa*fm<=0:b=m
                    else:a=m;fa=fm
                found.append((a+b)/2)
            x0,y0=x,y
    return sorted({round(x,7) for x in found})
cases=[
(29,lambda x:x**3+4*x*x-2-2*x,[(-3,1.5)],[-.52,.88]),
(32,lambda x:2**x-12,[(0,4)],[3.58]),
(32,lambda x:2**x+x*x-14,[(0,4)],[2.72]),
(33,lambda x:x**3-5*x*x-x+14,[(-2,5)],[-1.54,2,4.54]),
(34,lambda x:x*x-1/(3*x)+1,[(-2,-.1),(.1,2)],[.305]),
(37,lambda x:1/(2*x)-x/4-.5,[(.15,3.5)],[.73]),
(37,lambda x:1/(2*x)-x/4-2+x,[(.15,3.5)],[.28,2.39]),
(38,lambda x:x*x-3/(2*x)-4.8+2*x,[(-3,-.2),(.2,3)],[-.28,1.60]),
(39,lambda x:2**x-5,[(-2,2.5)],[2.32]),
(39,lambda x:2**x-x-1.5,[(-2,2.5)],[-1,1.66]),
(40,lambda x:3*x*x-4*x-2,[(-1,1.5)],[-.39]),
(41,lambda x:2*x**3+6*x*x-4.5,[(-3,1)],[-2.69,-1.08,.77]),
(42,lambda x:2*.5**x+2*x-3.5,[(-1,2)],[1.36]),
(43,lambda x:x**3+3*x*x+2,[(-3.5,1.5)],[-3.2]),
(43,lambda x:x**3+3*x*x+2+2*x,[(-3.5,1.5)],[-2.52]),
(44,lambda x:x**3-3*x*x+x+1,[(-1,3)],[-.414,1,2.414]),
(45,lambda x:x**3+x*x-5*x,[(-3,3)],[-2.79,0,1.79]),
(47,lambda x:x*x+1/x+2,[(-2.5,-.2),(.2,2.5)],[-.45]),
(47,lambda x:x*x+1/x+x-1,[(-2.5,-.2),(.2,2.5)],[-1.84]),
(49,lambda x:x*x/2+1/x**2-2/x-3*x-1,[(-3,-.3),(.2,3)],[.365])]
root_count=0
for page,f,intervals,expected in cases:
    actual=roots(f,intervals)
    assert len(actual)==len(expected) and all(abs(a-b)<.015 for a,b in zip(actual,expected)),(page,actual,expected)
    root_count+=len(actual)
# Intercepts, vertices, levels and symmetry: independent substitutions.
checks={
28: 2+5==7 and 2*2+1==5,
31: all(2/x-1==x for x in [-2,1]) and 2/2-1==0,
36: abs(1/(2*math.sqrt(2))-math.sqrt(2)/4)<1e-12,
41: all(2*x**3+6*x*x-2.5==-2.5 for x in [-3,0]) and all(2*x**3+6*x*x-2.5==5.5 for x in [-2,1]),
43:len(roots(lambda x:x**3+3*x*x-2,[(-3.5,1.5)]))==3,
45: F(175,27)==F(-5,3)**3+F(-5,3)**2-5*F(-5,3) and len(roots(lambda x:x**3+x*x-5*x-6,[(-3,3)]))==3 and len(roots(lambda x:x**3+x*x-5*x-7,[(-3,3)]))==1,
47:len(roots(lambda x:x*x+1/x-3,[(-2.5,-.2),(.2,2.5)]))==3,
49:len(roots(lambda x:x*x/2+1/x**2-2/x-1,[(-3,-.3),(.2,3)]))==2,
51: 3-3==0 and 4-3*F(4,3)==0,
52: [-x*x for x in [-2,-1,0,1,2]]==[-4,-1,0,-1,-4],
53:4-3==1 and abs(4-3*(2/math.sqrt(3))**2)<1e-12,
54: all(x*x+3*x-4==0 for x in [-4,1]) and F(-4+1,2)==F(-3,2),
55:all((x-1)**2==x/2+1 for x in [0,F(5,2)]) and (1-1)**2==0,
56:all(18+5*x-2*x*x==0 for x in [-2,F(9,2)]) and F(-2+F(9,2),2)==F(5,4),
57:all(x**3-4*x==0 for x in [-2,0,2]) and all(x*(1/x)==1 for x in [-1,1]),
58:4*2==8 and (-4)*(-2)==8 and 2*4==8,
59:[4**x for x in [-1,0,1]]==[.25,1,4],
60:all(x*x-3*x-4==0 for x in [-1,4]) and 3*4==12 and -4*(-3)==12 and 6**0==1,
61: [2**(-x) for x in [-1,0,1]]==[2,1,.5] and 1*2==2 and 2*1==2}
assert all(checks.values()),[k for k,v in checks.items() if not v]
result={"printed_table_values":printed,"missing_values":gaps,"root_equations":len(cases),"roots":root_count,"additional_graph_checks":len(checks),"known_rounding_erratum":str(discrepancies[0])}
print(json.dumps(result,ensure_ascii=False))
