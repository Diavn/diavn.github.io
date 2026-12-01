(function(){
 const root=document.querySelector("[data-algebra-lab]");if(!root)return;
 const id=root.dataset.algebraLab,vi=document.documentElement.lang==="vi",tr=(a,b)=>vi?a:b;
 const cfg={
 "alg-01":[["a",4,1,12,1],["b",2,1,12,1]],
 "alg-02":[["t",2,-5,5,.25]],
 "alg-03":[["x",-1,-1,8,.25]],
 "alg-04":[["k",4,-6,6,.25]],
 "alg-05":[["a",2,.25,4,.25],["x",2,-3,3,.25]],
 "alg-06":[["x",4,.25,11.75,.25]],
 "alg-07":[["x",-2,-5,5,.25],["y",4,-5,5,.25],["t",.5,0,1,.05]],
 "adv-alg-01":[["a",1,-5,5,1],["b",2,-5,5,1],["c",3,-5,5,1]],
 "adv-alg-02":[["r",1,0,5,.1]],
 "adv-alg-03":[["a",1,0,8,1],["b",2,0,8,1],["c",3,0,8,1]],
 "adv-alg-04":[["x",4,.25,9.75,.25]],
 "adv-alg-05":[["x",2,.5,8,.25],["y",4,.5,8,.25],["z",6,.5,8,.25]],
 "adv-alg-06":[["c",2,-5,5,1],["x",1,-5,5,1],["y",3,-5,5,1]]
 }[id];if(!cfg)return;
 const info=document.createElement("p"),controls=document.createElement("div"),out=document.createElement("div"),pic=document.createElement("div");controls.className="lab-controls";out.setAttribute("aria-live","polite");root.replaceChildren(info,controls,out,pic);
 const descriptions={
 "alg-01":["Phân chia hình vuông cạnh a+b. Dự đoán diện tích các phần.","Partition a square of side a+b. Predict each area."],
 "alg-02":["Thay t để phân loại giao điểm của hai đường thẳng.","Vary t to classify the intersection of two lines."],
 "alg-03":["Kiểm tra phương trình căn và phương trình sau bình phương tại cùng x.","Compare radical and squared equations at the same x."],
 "alg-04":["Thay k trong x²−2kx+9=0 và quan sát biệt thức.","Vary k in x²−2kx+9=0 and inspect the discriminant."],
 "alg-05":["Thay cơ số a và x; quan sát hàm mũ và logarit nghịch đảo.","Change base a and x; observe exponential and inverse logarithm."],
 "alg-06":["Hình chữ nhật có tổng hai cạnh bằng 12. Tìm diện tích lớn nhất.","Rectangle with side sum 12. Maximize area."],
 "alg-07":["Dùng f(x)=x², kiểm tra khoảng cách giữa dây cung và đồ thị.","Use f(x)=x² to inspect the gap between chord and graph."],
 "adv-alg-01":["Đối chiếu tổng lũy thừa trực tiếp với truy hồi Newton.","Compare direct power sums with Newton recurrence."],
 "adv-alg-02":["Cố định p=6,q=9; thay r và kiểm tra giao của đường ngang với t(t−3)².","Fix p=6,q=9; vary r and inspect intersections with t(t−3)²."],
 "adv-alg-03":["Thử Schur bậc ba và chuẩn hóa theo tổng.","Explore cubic Schur and normalization by the sum."],
 "adv-alg-04":["Chia tổng tài nguyên 10, tối thiểu hóa 4/x+9/y.","Allocate total resource 10; minimize 4/x+9/y."],
 "adv-alg-05":["So sánh trung bình nghịch đảo với nghịch đảo trung bình.","Compare the mean reciprocal and reciprocal mean."],
 "adv-alg-06":["Thử ứng viên f(t)=3t²+ct. Kiểm tra hiệu hai vế; thí nghiệm không chứng minh đầy đủ.","Test candidate f(t)=3t²+ct. Check residual; experiment does not establish completeness."]
 };info.textContent=descriptions[id][vi?0:1];
 const inputs=cfg.map(([name,d,min,max,step])=>{const l=document.createElement("label"),i=document.createElement("input");l.textContent=name+" ";i.type="number";i.min=min;i.max=max;i.step=step;i.value=d;i.style.width="85px";i.addEventListener("input",render);l.append(i);controls.append(l);return i});
 const fmt=x=>Number.isFinite(x)?String(Math.round(x*1e8)/1e8):"undefined";
 function graph(curves,xmin,xmax,ymin,ymax,markers=[]){const X=x=>34+(x-xmin)*292/(xmax-xmin),Y=y=>190-(y-ymin)*164/(ymax-ymin);let axes=`<rect x="34" y="26" width="292" height="164" fill="none" stroke="#b9cbc4"/>`;if(xmin<=0&&xmax>=0)axes+=`<line x1="${X(0)}" y1="26" x2="${X(0)}" y2="190" stroke="#819a91"/>`;if(ymin<=0&&ymax>=0)axes+=`<line x1="34" y1="${Y(0)}" x2="326" y2="${Y(0)}" stroke="#819a91"/>`;let paths=curves.map(([f,color,label],i)=>{let pts=[],prev=false;for(let j=0;j<=160;j++){let x=xmin+(xmax-xmin)*j/160,y=f(x);let ok=Number.isFinite(y)&&y>=ymin&&y<=ymax; if(ok)pts.push(`${prev?"L":"M"}${X(x)} ${Y(y)}`);prev=ok;}return `<path d="${pts.join(" ")}" fill="none" stroke="${color}" stroke-width="2.4"/><text x="${38+i*145}" y="16" font-size="11" fill="${color}">${label}</text>`}).join("");return `<svg viewBox="0 0 340 215" role="img" aria-label="${tr("Đồ thị minh họa","Mathematical plot")}">${axes}${paths}${markers.filter(([x,y])=>x>=xmin&&x<=xmax&&y>=ymin&&y<=ymax).map(([x,y])=>`<circle cx="${X(x)}" cy="${Y(y)}" r="4" fill="#a7814d"/>`).join("")}<text x="34" y="207" font-size="10" fill="#285f56">${xmin}</text><text x="325" y="207" text-anchor="end" font-size="10" fill="#285f56">${xmax}</text><text x="28" y="30" text-anchor="end" font-size="10" fill="#285f56">${ymax}</text><text x="28" y="190" text-anchor="end" font-size="10" fill="#285f56">${ymin}</text></svg>`}
 function render(){let v=inputs.map(i=>i.valueAsNumber);if(v.some((x,j)=>!Number.isFinite(x)||x<cfg[j][2]||x>cfg[j][3]||Math.abs((x-cfg[j][2])/cfg[j][4]-Math.round((x-cfg[j][2])/cfg[j][4]))>1e-7)){out.textContent=tr("Nhập giá trị đúng khoảng và bước.","Enter values within the specified range and step.");pic.innerHTML="";return}let [a,b,c]=v,lines=[],svg="";switch(id){
 case "alg-01":{let u=180*a/(a+b),w=180-u;lines=[`(a+b)²=${(a+b)**2}`,`a²+2ab+b²=${a*a}+${2*a*b}+${b*b}=${(a+b)**2}`];svg=`<svg viewBox="0 0 260 220" role="img" aria-label="Area identity"><rect x="40" y="18" width="${u}" height="${u}" fill="#397c94"/><rect x="${40+u}" y="18" width="${w}" height="${u}" fill="#b98d52"/><rect x="40" y="${18+u}" width="${u}" height="${w}" fill="#b98d52"/><rect x="${40+u}" y="${18+u}" width="${w}" height="${w}" fill="#285f56"/><g fill="white" font-size="12" text-anchor="middle"><text x="${40+u/2}" y="${22+u/2}">a²</text><text x="${40+u+w/2}" y="${22+u/2}">ab</text><text x="${40+u/2}" y="${22+u+w/2}">ab</text><text x="${40+u+w/2}" y="${22+u+w/2}">b²</text></g></svg>`;break}
 case "alg-02":{lines=[`det=${a*a-1}`,a===1?tr("Vô số nghiệm: x+y=2","Infinitely many solutions: x+y=2"):a===-1?tr("Vô nghiệm","No solution"):`x=y=${fmt(2/(a+1))}`];svg=graph([[x=>2-a*x,"#285f56","tx+y=2"],[x=>a===0?NaN:(2-x)/a,"#397c94","x+ty=2"]],-5,5,-5,5,a!==1&&a!==-1?[[2/(a+1),2/(a+1)]]:[]);if(a===0)lines.push(tr("Đường thứ hai là đường đứng x=2, không vẽ trong biểu đồ hàm.","Second line x=2 is vertical, omitted from function plot."));break}
 case "alg-03":{let L=Math.sqrt(2*a+3),R=a;lines=[`√(2x+3)=${fmt(L)}; x=${a}`,`2x+3−x²=${fmt(2*a+3-a*a)}`,Math.abs(L-R)<1e-8?tr("Nghiệm hợp lệ","Valid root"):Math.abs(2*a+3-a*a)<1e-8?tr("Nghiệm ngoại lai sau bình phương","Extraneous squared root"):tr("Không phải nghiệm","Not a root")];svg=graph([[x=>Math.sqrt(2*x+3),"#285f56","√(2x+3)"],[x=>x,"#397c94","y=x"]],-1.5,5,-1.5,5,[[a,L]]);break}
 case "alg-04":{let D=4*a*a-36;lines=[`Δ=${fmt(D)}`,D<0?tr("Không có nghiệm thực","No real roots"):D===0?tr("Nghiệm kép","Double root")+` x=${a}`:`x₁=${fmt(a-Math.sqrt(D)/2)}, x₂=${fmt(a+Math.sqrt(D)/2)}`];svg=graph([[x=>x*x-2*a*x+9,"#285f56","x²−2kx+9"]],-10,10,-30,40,D>=0?[[a-Math.sqrt(D)/2,0],[a+Math.sqrt(D)/2,0]]:[]);break}
 case "alg-05":{if(a===1){lines=[tr("Cơ số 1 không có logarit nghịch đảo.","Base 1 has no inverse logarithm.")];break}let y=a**b;lines=[`${a}^${b}=${fmt(y)}`,`log base ${a} of ${fmt(y)} = ${fmt(Math.log(y)/Math.log(a))}`,a>1?tr("Đồng biến","Increasing"):tr("Nghịch biến","Decreasing")];svg=graph([[x=>a**x,"#285f56","a^x"],[x=>x>0?Math.log(x)/Math.log(a):NaN,"#397c94","log_a(x)"]],-3,5,-3,5,[[b,y],[y,b]]);break}
 case "alg-06":{let y=12-a;lines=[`x=${a}; y=${fmt(y)}`,`xy=${fmt(a*y)} ≤ 36`,tr("Khoảng cách tới cận","Gap to bound")+`=${fmt((a-y)**2/4)}`];svg=graph([[x=>x*(12-x),"#285f56","x(12−x)"]],0,12,0,40,[[a,a*y],[6,36]]);break}
 case "alg-07":{let m=c*a+(1-c)*b,J=c*a*a+(1-c)*b*b;lines=[`f(mean)=${fmt(m*m)}`,`mean(f)=${fmt(J)}`,`gap=${fmt(c*(1-c)*(a-b)**2)}`];svg=graph([[x=>x*x,"#285f56","f(x)=x²"],[x=>a===b?NaN:(x-a)*(a+b)+a*a,"#397c94","chord"]],-5,5,0,26,[[a,a*a],[b,b*b],[m,m*m],[m,J]]);break}
 case "adv-alg-01":{let p=a+b+c,q=a*b+b*c+c*a,r=a*b*c,s2=p*p-2*q,s3=p**3-3*p*q+3*r,s4=p*s3-q*s2+r*p;lines=[`p=${p}, q=${q}, r=${r}`,`s₂=${s2}, s₃=${s3}, s₄=${s4}`,tr("Tổng trực tiếp","Direct sum")+`=${a**4+b**4+c**4}`];break}
 case "adv-alg-02":{lines=[`p=6, q=9, r=${a}`,a<=4?tr("Ba nghiệm thực không âm (kể bội).","Three nonnegative real roots (counting multiplicity)."):tr("Không khả thi.","Infeasible."),`s₃=${fmt(54+3*a)} · (r−1)²=${fmt((a-1)**2)}`];svg=graph([[x=>x*(x-3)**2,"#285f56","t(t−3)²"],[x=>a,"#397c94","r"]],0,4.3,0,6,[[1,4],[3,0]]);break}
 case "adv-alg-03":{let p=a+b+c,q=a*b+b*c+c*a,r=a*b*c,gap=p**3+9*r-4*p*q;lines=[`p³+9r−4pq=${gap}`,p?tr("Độ chênh sau chuẩn hóa","Normalized gap")+`=${fmt(gap/p**3)}`:tr("Bộ 0: không chuẩn hóa.","Zero triple: no normalization."),gap===0?tr("Dấu bằng","Equality"):tr("Bất đẳng thức nghiêm","Strict inequality")];break}
 case "adv-alg-04":{let y=10-a,f=4/a+9/y;lines=[`x=${a}, y=${fmt(y)}`,`4/x+9/y=${fmt(f)} ≥ 2.5`,tr("Dấu bằng khi x=4, y=6.","Equality at x=4, y=6.")];svg=graph([[x=>4/x+9/(10-x),"#285f56","4/x+9/(10−x)"]],.25,9.75,0,22,[[a,f],[4,2.5]]);break}
 case "adv-alg-05":{let J=(1/a+1/b+1/c)/3,rec=3/(a+b+c);lines=[tr("Trung bình nghịch đảo","Mean reciprocal")+`=${fmt(J)}`,tr("Nghịch đảo trung bình","Reciprocal mean")+`=${fmt(rec)}`,`gap=${fmt(J-rec)}`];svg=graph([[x=>1/x,"#285f56","f(x)=1/x"]],.5,8,0,2,[[a,1/a],[b,1/b],[c,1/c],[(a+b+c)/3,rec]]);break}
 case "adv-alg-06":{let f=t=>3*t*t+a*t;lines=[`f(t)=3t²+${a}t`,`f(x+y)=${f(b+c)}`,`f(x)+f(y)+6xy=${f(b)+f(c)+6*b*c}`,`residual=${f(b+c)-f(b)-f(c)-6*b*c}`];svg=graph([[f,"#285f56","f(t)"]],-5,5,-10,100,[[b,f(b)],[c,f(c)]]);break}
 }out.replaceChildren();for(let x of lines){let p=document.createElement("p");p.textContent=x;out.append(p)}pic.innerHTML=svg;}
 const reset=document.createElement("button");reset.textContent=tr("Khôi phục","Reset");reset.addEventListener("click",()=>{inputs.forEach((x,j)=>x.value=cfg[j][1]);render()});controls.append(reset);render();
})();
