/* Source-aligned original VI/EN open-response workbook, A01-C01-S2/S3.
 * Author: Dr. Dang Minh Tuan, 30 November 2026.
 * Derived from author's PDF/TeX, not copied from third-party books.
 */
(function(){
"use strict";
const M=s=>"\\("+s+"\\)";
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const F=(a,b=1)=>{const g=gcd(a,b);a/=g;b/=g;return b===1?""+a:"\\frac{"+a+"}{"+b+"}";};
const R=n=>{let k=Math.floor(Math.sqrt(n));for(;k>=2;k--)if(n%(k*k)===0)return n===k*k?""+k:k+"\\sqrt{"+n/k/k+"}";return "\\sqrt{"+n+"}";};
const Q=(id,L,code,en,vi,es,vs)=>({id,level:L,concept:code,en,vi,solutionEn:es,solutionVi:vs});
const out2=[],out3=[];
const base=(a,b,c)=>M("AB="+c+",\\ AC="+b+",\\ BC="+a);
const code=(part,n)=>part+"-Q"+String(n).padStart(2,"0");
[[10,15,20],[9,12,14],[8,12,15],[12,18,25],[15,20,28]].forEach(([c,b,a],i)=>{
 const bd=a*c/(b+c),dc=a*b/(b+c);
 out2.push(Q(code("S2",i+1),i<2?2:3,"GEO-TRI-BIS-01",
 "In triangle "+M("ABC")+", "+base(a,b,c)+". The internal bisector "+M("AD")+" meets "+M("BC")+" at "+M("D")+". Find both "+M("BD")+" and "+M("DC")+".",
 "Trong tam giác "+M("ABC")+" có "+base(a,b,c)+". Phân giác trong "+M("AD")+" gặp "+M("BC")+" ở "+M("D")+". Tính "+M("BD")+" và "+M("DC")+".",
 "Use the internal bisector theorem: "+M("BD/DC=AB/AC="+F(c,b))+". With "+M("BD+DC="+a)+", obtain "+M("BD="+F(bd))+" and "+M("DC="+F(dc))+". The segments are positive and add to "+a+".",
 "Theo định lý phân giác trong, "+M("BD/DC=AB/AC="+F(c,b))+". Vì "+M("BD+DC="+a)+", suy ra "+M("BD="+F(bd))+", "+M("DC="+F(dc))+". Hai đoạn đều dương và có tổng bằng "+a+"."
 ));
});
[[10,14,12],[13,13,10],[9,12,14],[15,20,28],[17,17,16]].forEach(([c,b,a],i)=>{
 const m=a*c/(b+c),n=a*b/(b+c),d2=b*c-m*n;
 out2.push(Q(code("S2",i+6),3,"GEO-TRI-STEW-01",
 "If "+base(a,b,c)+" and "+M("AD")+" bisects "+M("\\angle A")+", find "+M("AD")+" exactly.",
 "Cho "+base(a,b,c)+" và "+M("AD")+" là phân giác trong của "+M("\\angle A")+". Tính chính xác "+M("AD")+".",
 "From "+M("BD/DC=c/b")+", find "+M("BD="+F(m))+" and "+M("DC="+F(n))+". Stewart's bisector corollary gives "+M("AD^2=bc-mn="+c+"\\cdot"+b+"-"+F(m*n)+"="+F(d2))+". Thus "+M("AD="+R(d2))+".",
 "Từ "+M("BD/DC=c/b")+", có "+M("BD="+F(m))+", "+M("DC="+F(n))+". Hệ quả Stewart: "+M("AD^2=bc-mn="+c+"\\cdot"+b+"-"+F(m*n)+"="+F(d2))+", nên "+M("AD="+R(d2))+"."
 ));
});
[[13,13,10,"12"],[9,12,15,"\\frac{15}{2}"],[13,15,14,"2\\sqrt{37}"],[5,7,8,"\\sqrt{21}"]].forEach(([c,b,a,ans],i)=>{
 const num=2*c*c+2*b*b-a*a;
 out2.push(Q(code("S2",i+11),3,"GEO-TRI-MED-01",
 "A triangle has "+base(a,b,c)+". Find the median from "+M("A")+" to "+M("BC")+".",
 "Tam giác có "+base(a,b,c)+". Tính trung tuyến từ "+M("A")+" đến "+M("BC")+".",
 "For the midpoint "+M("D")+" of "+M("BC")+", Stewart yields "+M("AD^2=\\frac{2c^2+2b^2-a^2}{4}=\\frac{"+num+"}{4}")+". Hence the positive length is "+M("AD="+ans)+".",
 "Với "+M("D")+" là trung điểm "+M("BC")+", Stewart cho "+M("AD^2=\\frac{2c^2+2b^2-a^2}{4}=\\frac{"+num+"}{4}")+". Suy ra độ dài dương "+M("AD="+ans)+"."
 ));
});
[[6,8,"\\sqrt{145}"],[9,5,"4\\sqrt{10}"],[10,4,"13"]].forEach(([m,n,ans],i)=>{
 const val=(225*m+169*n)/14-m*n;
 out2.push(Q(code("S2",i+15),4,"GEO-TRI-STEW-01",
 "In triangle "+M("ABC")+" with "+base(14,15,13)+", point "+M("D\\in BC")+" satisfies "+M("BD="+m+",\\ DC="+n)+". Without assuming a bisector, find "+M("AD")+".",
 "Cho tam giác "+M("ABC")+" với "+base(14,15,13)+", điểm "+M("D\\in BC")+" thỏa "+M("BD="+m+",\\ DC="+n)+". Không giả sử phân giác, tính "+M("AD")+".",
 "General Stewart gives "+M("AD^2=\\frac{15^2("+m+")+13^2("+n+")}{14}-("+m+")("+n+")="+val)+". Therefore "+M("AD="+ans)+". This is not the bisector-only identity.",
 "Stewart tổng quát cho "+M("AD^2=\\frac{15^2("+m+")+13^2("+n+")}{14}-("+m+")("+n+")="+val)+". Vậy "+M("AD="+ans)+". Không được dùng công thức riêng của phân giác."
 ));
});
out2.push(Q("S2-Q18",4,"GEO-TRI-STEW-01",
 "Prove for an internal bisector "+M("AD")+" that "+M("AD^2=AB\\cdot AC-BD\\cdot DC")+". Identify where the bisector assumption is used.",
 "Chứng minh với phân giác trong "+M("AD")+" rằng "+M("AD^2=AB\\cdot AC-BD\\cdot DC")+". Chỉ ra bước dùng giả thiết phân giác.",
 "Put "+M("a=BC,b=AC,c=AB")+"; "+M("m=BD,n=DC,d=AD")+". The internal bisector theorem gives "+M("m=ac/(b+c),\\ n=ab/(b+c)")+". Stewart states "+M("b^2m+c^2n=a(d^2+mn)")+". Substitution makes the left side "+M("abc")+", so division by "+M("a>0")+" gives "+M("d^2=bc-mn")+". The bisector assumption is used exactly in those two division formulae.",
 "Đặt "+M("a=BC,b=AC,c=AB")+"; "+M("m=BD,n=DC,d=AD")+". Định lý phân giác cho "+M("m=ac/(b+c),\\ n=ab/(b+c)")+". Stewart: "+M("b^2m+c^2n=a(d^2+mn)")+". Thay vào, vế trái bằng "+M("abc")+". Chia cho "+M("a>0")+" được "+M("d^2=bc-mn")+". Giả thiết phân giác chỉ dùng khi suy ra "+M("m,n")+"."
));
out2.push(Q("S2-Q19",4,"GEO-TRI-STEW-01",
 "In the "+M("13,14,15")+" triangle with "+M("AB=13,AC=15,BC=14")+"; "+M("BD=6,DC=8")+", compare "+M("AD^2")+" from general Stewart with an invalid bisector shortcut.",
 "Trong tam giác "+M("13,14,15")+" có "+M("AB=13,AC=15,BC=14")+"; "+M("BD=6,DC=8")+", so sánh "+M("AD^2")+" theo Stewart tổng quát và công thức phân giác áp dụng sai.",
 "The general formula gives "+M("AD^2=(225\\cdot6+169\\cdot8)/14-48=145")+". The bisector-only expression incorrectly gives "+M("13\\cdot15-48=147")+". Since "+M("BD/DC=3/4\\ne13/15=AB/AC")+", "+M("AD")+" is not a bisector.",
 "Stewart tổng quát: "+M("AD^2=(225\\cdot6+169\\cdot8)/14-48=145")+". Công thức phân giác dùng sai cho "+M("13\\cdot15-48=147")+". Vì "+M("BD/DC=3/4\\ne13/15=AB/AC")+", "+M("AD")+" không phải phân giác."
));
out2.push(Q("S2-Q20",4,"GEO-TRI-BIS-01",
 "Prove that the internal bisector from "+M("A")+" is a median if and only if "+M("AB=AC")+". Specify nondegeneracy conditions.",
 "Chứng minh phân giác trong từ "+M("A")+" là trung tuyến khi và chỉ khi "+M("AB=AC")+". Nêu điều kiện tam giác không suy biến.",
 "In a nondegenerate triangle with "+M("D")+" strictly inside "+M("BC")+", a median means "+M("BD/DC=1")+". By the angle-bisector theorem this holds precisely when "+M("AB/AC=1")+", equivalently "+M("AB=AC")+". Conversely equal adjacent sides force an equal division by the internal bisector.",
 "Giả sử tam giác không suy biến, "+M("D")+" nằm trong "+M("BC")+". Trung tuyến tương đương "+M("BD/DC=1")+". Định lý phân giác cho "+M("BD/DC=AB/AC")+", nên điều này tương đương "+M("AB=AC")+". Chiều ngược cũng suy ra từ định lý phân giác."
));
[[1,2,2,3],[2,3,3,4],[3,4,4,5],[2,5,5,6],[5,7,7,9]].forEach(([p,q,r,t],i)=>{
 const v=F(q*t,p*r);
 out3.push(Q(code("S3",i+1),3,"GEO-TRI-CEVA-01",
 "Three internal cevians "+M("AD,BE,CF")+" concur in "+M("ABC")+"; "+M("D\\in BC,E\\in CA,F\\in AB")+". Given "+M("BD/DC="+F(p,q)+",\\ CE/EA="+F(r,t))+", find "+M("AF/FB")+".",
 "Ba cevian chia trong "+M("AD,BE,CF")+" đồng quy trong "+M("ABC")+" với "+M("D\\in BC,E\\in CA,F\\in AB")+". Biết "+M("BD/DC="+F(p,q)+",\\ CE/EA="+F(r,t))+", tính "+M("AF/FB")+".",
 "Positive-ratio Ceva states "+M("(BD/DC)(CE/EA)(AF/FB)=1")+". Substitution yields "+M("AF/FB=1/(("+F(p,q)+")("+F(r,t)+"))="+v)+".",
 "Ceva với các tỉ số dương: "+M("(BD/DC)(CE/EA)(AF/FB)=1")+". Thế số: "+M("AF/FB=1/(("+F(p,q)+")("+F(r,t)+"))="+v)+"."
 ));
});
[[1,2,1,3],[2,3,1,4],[3,5,1,6],[2,5,3,4],[3,4,2,3]].forEach(([p,q,r,t],i)=>{
 const v=F(q*t,p*r);
 out3.push(Q(code("S3",i+6),i<2?3:4,"GEO-TRI-MEN-01",
 "Points "+M("D\\in BC,E\\in CA")+" are inside their sides, "+M("F")+" lies beyond "+M("B")+" on ray "+M("AB")+", and "+M("D,E,F")+" are collinear. Given "+M("BD/DC="+F(p,q)+",\\ CE/EA="+F(r,t))+", find "+M("AF/FB")+".",
 "Cho "+M("D\\in BC,E\\in CA")+" nằm trong các cạnh, "+M("F")+" nằm ngoài đoạn "+M("AB")+" về phía "+M("B")+", và "+M("D,E,F")+" thẳng hàng. Biết "+M("BD/DC="+F(p,q)+",\\ CE/EA="+F(r,t))+", tính "+M("AF/FB")+".",
 "For one exterior intersection, unsigned Menelaus gives "+M("(BD/DC)(CE/EA)(AF/FB)=1")+". Thus "+M("AF/FB="+v)+"; this is greater than "+M("1")+", matching "+M("AF=AB+BF>BF")+".",
 "Với một điểm chia ngoài, Menelaus cho "+M("(BD/DC)(CE/EA)(AF/FB)=1")+". Vậy "+M("AF/FB="+v)+">1, phù hợp "+M("AF=AB+BF>BF")+"."
 ));
});
[[3,6,4],[2,3,5],[4,5,3],[5,4,7],[2,7,3]].forEach(([x,y,z],i)=>{
 out3.push(Q(code("S3",i+11),4,"GEO-TRI-AREA-01",
 "Point "+M("P")+" has interior barycentric weights "+M("("+x+","+y+","+z+")")+" at "+M("(A,B,C)")+". Find "+M("[ABP]:[BCP]:[CAP]")+" and "+M("BD/DC")+" where "+M("D=AP\\cap BC")+".",
 "Điểm "+M("P")+" có trọng số barycentric trong tam giác "+M("("+x+","+y+","+z+")")+" tại "+M("(A,B,C)")+". Tìm "+M("[ABP]:[BCP]:[CAP]")+" và "+M("BD/DC")+" với "+M("D=AP\\cap BC")+".",
 "The area weights are "+M("[PBC]:[PCA]:[PAB]="+x+":"+y+":"+z)+". In the requested order, "+M("[ABP]:[BCP]:[CAP]="+z+":"+x+":"+y)+". With equal-altitude triangles, "+M("BD/DC=\\gamma/\\beta="+F(z,y))+".",
 "Diện tích đối diện các đỉnh là "+M("[PBC]:[PCA]:[PAB]="+x+":"+y+":"+z)+". Đổi đúng thứ tự câu hỏi: "+M("[ABP]:[BCP]:[CAP]="+z+":"+x+":"+y)+". Từ các tam giác chung đường cao, "+M("BD/DC=\\gamma/\\beta="+F(z,y))+"."
 ));
});
out3.push(Q("S3-Q16",4,"GEO-TRI-CEVA-01",
 "Prove Ceva from area ratios, without invoking the theorem, for an interior concurrence point "+M("P")+" of "+M("AD,BE,CF")+".",
 "Chứng minh Ceva bằng tỉ số diện tích mà không viện dẫn định lý, với "+M("P")+" là giao điểm trong của "+M("AD,BE,CF")+".",
 "Set "+M("x=[PBC],y=[PCA],z=[PAB]")+" (all positive). Equal-altitude subtriangles give "+M("BD/DC=z/y")+"; "+M("CE/EA=x/z")+"; "+M("AF/FB=y/x")+". Hence "+M("(BD/DC)(CE/EA)(AF/FB)")+"="+M("(z/y)(x/z)(y/x)=1")+". The interior hypothesis ensures positive ratios.",
 "Đặt "+M("x=[PBC],y=[PCA],z=[PAB]")+" đều dương. Các cặp tam giác có chung đường cao cho "+M("BD/DC=z/y")+"; "+M("CE/EA=x/z")+"; "+M("AF/FB=y/x")+". Nhân lại được "+M("(z/y)(x/z)(y/x)=1")+". Giả thiết điểm trong bảo đảm tỉ số dương."
));
out3.push(Q("S3-Q17",4,"GEO-TRI-CEVA-01",
 "Three purported concurrent internal cevians have "+M("BD/DC=2/3")+"; "+M("CE/EA=3/5")+"; "+M("AF/FB=5/4")+". Is this possible?",
 "Ba đường cevian chia trong được cho đồng quy với "+M("BD/DC=2/3")+"; "+M("CE/EA=3/5")+"; "+M("AF/FB=5/4")+". Có thể xảy ra không?",
 "Ceva's necessary product is "+M("(2/3)(3/5)(5/4)=1/2\\ne1")+". Therefore no such three concurrent internal cevians exist.",
 "Điều kiện cần Ceva là "+M("(2/3)(3/5)(5/4)=1/2\\ne1")+". Vậy ba đường cevian như mô tả không thể đồng quy."
));
out3.push(Q("S3-Q18",4,"GEO-TRI-MEN-01",
 "Explain why "+M("AF/FB=1")+" cannot occur in a Menelaus configuration with "+M("D,E")+" internal and "+M("F")+" beyond "+M("B")+". Construct a consistent numeric example.",
 "Giải thích tại sao "+M("AF/FB=1")+" là không thể khi "+M("D,E")+" nằm trong cạnh và "+M("F")+" ở ngoài về phía "+M("B")+". Cho ví dụ số nhất quán.",
 "For collinear "+M("A,B,F")+" with "+M("B")+" between the other two, "+M("AF=AB+BF>BF")+", so "+M("AF/FB>1")+". An admissible example is "+M("BD/DC=1/2,\\ CE/EA=1/3")+", which forces "+M("AF/FB=6")+" by Menelaus. Other exterior arrangements require directed ratios.",
 "Vì "+M("B")+" nằm giữa "+M("A,F")+", nên "+M("AF=AB+BF>BF")+" và "+M("AF/FB>1")+". Ví dụ "+M("BD/DC=1/2,\\ CE/EA=1/3")+" cho "+M("AF/FB=6")+" theo Menelaus. Vị trí điểm ngoài khác cần xét tỉ số có hướng."
));
out3.push(Q("S3-Q19",4,"GEO-TRI-AREA-01",
 "For concurrent interior cevians with "+M("BD/DC=3/2,\\ CE/EA=4/3")+", find "+M("[PBC]:[PCA]:[PAB]")+".",
 "Các cevian chia trong đồng quy với "+M("BD/DC=3/2,\\ CE/EA=4/3")+". Tìm "+M("[PBC]:[PCA]:[PAB]")+".",
 "For barycentric subareas "+M("(x,y,z)")+", side ratios are "+M("z/y=3/2")+" and "+M("x/z=4/3")+". Set "+M("y=2,z=3,x=4")+", so "+M("[PBC]:[PCA]:[PAB]=4:2:3")+". Check: "+M("AF/FB=y/x=1/2")+" and Ceva holds.",
 "Với trọng số diện tích "+M("(x,y,z)")+", ta có "+M("z/y=3/2")+" và "+M("x/z=4/3")+". Chọn "+M("y=2,z=3,x=4")+", nên "+M("[PBC]:[PCA]:[PAB]=4:2:3")+". Kiểm tra: "+M("AF/FB=y/x=1/2")+" thỏa Ceva."
));
out3.push(Q("S3-Q20",4,"GEO-TRI-CEVA-01",
 "Given internal points "+M("D,E,F")+" with "+M("(BD/DC)(CE/EA)(AF/FB)=1")+", prove the three cevians concur. Start from "+M("P=AD\\cap BE")+".",
 "Cho "+M("D,E,F")+" chia trong và "+M("(BD/DC)(CE/EA)(AF/FB)=1")+". Chứng minh ba cevian đồng quy, bắt đầu từ "+M("P=AD\\cap BE")+".",
 "Let "+M("P=AD\\cap BE")+" (interior). Let "+M("F_0=CP\\cap AB")+". Applying the necessary Ceva identity to "+M("AD,BE,CF_0")+" gives "+M("AF_0/F_0B")+"="+M("1/((BD/DC)(CE/EA))")+"="+M("AF/FB")+". The internal point on "+M("AB")+" with a specified positive division ratio is unique, hence "+M("F_0=F")+" and "+M("CF")+" passes through "+M("P")+".",
 "Đặt "+M("P=AD\\cap BE")+" nằm trong tam giác và "+M("F_0=CP\\cap AB")+". Chiều cần Ceva đối với "+M("AD,BE,CF_0")+" cho "+M("AF_0/F_0B")+"="+M("1/((BD/DC)(CE/EA))")+"="+M("AF/FB")+". Điểm chia trong có tỉ số dương xác định duy nhất, do đó "+M("F_0=F")+" và "+M("CF")+" đi qua "+M("P")+"."
));
if(out2.length!==20||out3.length!==20)throw Error("wrong question count");
const ids=[...out2,...out3].map(x=>x.id);if(new Set(ids).size!==40)throw Error("duplicate IDs");
window.VTALENT_TRIANGLE_WORKBOOK={edition:"2026-11-30",authorEn:"Dr. Dang Minh Tuan",authorVi:"TS. Đặng Minh Tuấn",parts:[
{id:"A01-C01-S2",titleEn:"Angle Bisectors, Medians and Stewart's Theorem",titleVi:"Đường phân giác, trung tuyến và định lý Stewart",prereq:["GEO-TRI-BIS-01","GEO-TRI-MED-01","GEO-TRI-STEW-01"],questions:out2},
{id:"A01-C01-S3",titleEn:"Ceva, Menelaus and Area-Ratio Reasoning",titleVi:"Ceva, Menelaus và phương pháp tỉ số diện tích",prereq:["GEO-TRI-CEVA-01","GEO-TRI-MEN-01","GEO-TRI-AREA-01"],questions:out3}
]};
})();
