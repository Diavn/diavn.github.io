(function(){
const root=document.querySelector("[data-comb-lab]");if(!root)return;
const id=root.dataset.combLab,vi=document.documentElement.lang==="vi",tr=(a,b)=>vi?a:b;
const C=(n,k)=>{if(k<0||k>n)return 0;let v=1;for(let i=1;i<=Math.min(k,n-k);i++)v=v*(n-i+1)/i;return Math.round(v)};
const fact=n=>{let v=1;for(let i=2;i<=n;i++)v*=i;return v};
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a*b/gcd(a,b);
const cfg={
"comb-01a":[["n",8,0,12],["k",3,0,12]],
"comb-01b":[["N",26,0,60],["k",6,1,12]],
"comb-02":[["N",150,1,500],["n",5,0,10]],
"comb-03":[["n",12,1,12],["k",5,1,12]],
"adv-comb-01":[["n",7,0,20],["r",3,2,5]],
"adv-comb-02":[["N",12,0,24],["k",4,1,6],["m",4,0,6]],
"adv-comb-03":[["a",7,0,12],["b",4,0,12]],
"adv-comb-04":[["n",5,0,12],["k",3,0,12]],
"adv-comb-05":[["n",10,1,20],["d",3,0,20],["k",4,0,20]]
};
const info=document.createElement("p"),controls=document.createElement("div"),out=document.createElement("div"),pic=document.createElement("div");controls.className="lab-controls";out.setAttribute("aria-live","polite");root.replaceChildren(info,controls,out,pic);
const descriptions={
"comb-01a":["So sánh cách chọn không thứ tự và có thứ tự.","Compare unordered selections with ordered selections."],
"comb-01b":["Phân đều N vật vào k hộp. Chứng minh cận cho mọi phân bố, không chỉ cấu hình này.","Balance N objects among k boxes. Prove the bound for all distributions, not just this configuration."],
"comb-02":["Đếm hợp các bội của 4,6,10 và số hoán vị không điểm cố định.","Count the union of multiples of 4,6,10 and derangements."],
"comb-03":["Đếm ban k người có trưởng ban từ n người bằng hai thứ tự lựa chọn.","Count k-person committees with a chair in two orders."],
"comb-04a":["Chọn một cặp kề nghịch thế. Mỗi bước phải giảm đúng một nghịch thế.","Choose an adjacent inversion. Each step must remove exactly one inversion."],
"comb-04b":["Phân bổ 23 đơn vị cho 5 bộ xử lý, chuyển 1 đơn vị từ phần lớn sang phần nhỏ khi chênh ít nhất 2.","Allocate 23 units to five processors; transfer one unit from larger to smaller if their gap is at least 2."],
"adv-comb-01":["Đếm xâu nhị phân dài n tránh r số 1 liên tiếp, bằng truy hồi trạng thái.","Count length-n binary strings avoiding r consecutive ones by state recurrence."],
"adv-comb-02":["Tính hệ số của (1+z+…+zᵐ)ᵏ bằng phép nhân đa thức (tổng chập).","Compute coefficients of (1+z+…+zᵐ)ᵏ by polynomial convolution."],
"adv-comb-03":["Đếm đường a bước lên, b bước xuống không âm; đối chiếu phản xạ với quy hoạch động.","Count nonnegative paths with a up and b down steps; compare reflection with dynamic programming."],
"adv-comb-04":["So sánh hai loại số Stirling: phân hoạch khối và chu trình hoán vị.","Compare both kinds of Stirling numbers: block partitions and permutation cycles."],
"adv-comb-05":["Chọn k thiết bị từ n, có d thiết bị lỗi; phân bố xác suất chính xác, không mô phỏng ngẫu nhiên.","Select k devices from n with d defective; exact probability distribution, not random simulation."],
"adv-comb-06":["Chuyển đỉnh cải thiện lát cắt. So sánh cực trị cục bộ và tối ưu toàn cục bằng vét cạn đồ thị nhỏ.","Move improving vertices; compare local and global optima by exhaustive search on a small graph."]
};
info.textContent=descriptions[id][vi?0:1];
const button=(label,fn)=>{let b=document.createElement("button");b.type="button";b.textContent=label;b.addEventListener("click",fn);controls.append(b);return b};
const fmt=x=>String(Math.round(x*1e8)/1e8);
const bars=(arr,labels=arr.map((_,i)=>String(i)))=>{let max=Math.max(1,...arr),w=290/arr.length;return `<svg viewBox="0 0 340 190" role="img" aria-label="${tr("Biểu đồ giá trị","Value chart")}"><path d="M28 10V157H326" stroke="#819a91" fill="none"/>${arr.map((x,i)=>`<rect x="${30+i*w}" y="${157-130*x/max}" width="${Math.max(1,w-4)}" height="${Math.max(x?1:0,130*x/max)}" fill="#285f56"/><text x="${30+(i+.5)*w-2}" y="${Math.max(12,151-130*x/max)}" text-anchor="middle" font-size="${arr.length>15?6:10}" fill="#203941">${arr.length<=16?fmt(x):""}</text><text x="${30+(i+.5)*w-2}" y="173" text-anchor="middle" font-size="9" fill="#203941">${arr.length<=16||i%2===0?labels[i]:""}</text>`).join("")}</svg>`};
let list=[5,1,4,2,3],load=[10,6,3,2,2],side=[0,0,0,0,0,0];
const E=[[0,1],[0,2],[0,3],[1,2],[1,4],[2,3],[2,5],[3,4],[4,5]];
const cut=s=>E.filter(([a,b])=>s[a]!==s[b]).length;
const inv=x=>x.reduce((s,a,i)=>s+x.slice(i+1).filter(b=>a>b).length,0);
const inputs=(cfg[id]||[]).map(([name,d,min,max])=>{let l=document.createElement("label"),i=document.createElement("input");l.textContent=name+" ";i.type="number";i.min=min;i.max=max;i.step=1;i.value=d;i.style.width="85px";l.append(i);controls.append(l);i.addEventListener("input",render);return i});
function show(lines,svg=""){out.replaceChildren();lines.forEach(s=>{let p=document.createElement("p");p.textContent=s;out.append(p)});pic.innerHTML=svg}
function render(){
 if(!cfg[id]){
  controls.replaceChildren();let lines=[],svg="";
  if(id==="comb-04a"){let moves=list.map((x,i)=>i<list.length-1&&x>list[i+1]?i:-1).filter(i=>i>=0);moves.forEach(i=>button(`${list[i]} ↔ ${list[i+1]}`,()=>{[list[i],list[i+1]]=[list[i+1],list[i]];render()}));lines=[list.join(", "),`inversions=${inv(list)}`,moves.length?tr("Chọn phép đổi hợp lệ.","Choose a legal swap."):tr("Đã sắp tăng.","Sorted.")];svg=bars(list);}
  if(id==="comb-04b"){let hi=load.indexOf(Math.max(...load)),lo=load.indexOf(Math.min(...load)),gap=load[hi]-load[lo];let b=button(tr("Cân bằng một bước","Balance one step"),()=>{load[hi]--;load[lo]++;render()});b.disabled=gap<2;lines=[load.join(", "),`sum=${load.reduce((s,x)=>s+x,0)}`,`sum of squares=${load.reduce((s,x)=>s+x*x,0)}`,gap<2?tr("Tối ưu toàn cục theo lập luận đổi chỗ.","Global optimum by exchange argument."):tr("Còn phép cải thiện.","Improvement available.")];svg=bars(load);}
  if(id==="adv-comb-06"){let now=cut(side),improvements=side.map((_,i)=>{let copy=side.slice();copy[i]^=1;return cut(copy)-now});let best=0;for(let b=0;b<64;b++)best=Math.max(best,cut(side.map((_,i)=>(b>>i)&1)));improvements.forEach((d,i)=>{if(d>0)button(`${i+1} (+${d})`,()=>{side[i]^=1;render()})});lines=[`cut=${now} / ${E.length}`,`global optimum=${best}`,improvements.some(d=>d>0)?tr("Còn phép cải thiện.","Improvement available."):tr("Cực trị cục bộ; so sánh giá trị tối ưu.","Local optimum; compare global value.")];let P=side.map((_,i)=>[170+115*Math.sin(i*Math.PI/3),105-83*Math.cos(i*Math.PI/3)]);svg=`<svg viewBox="0 0 340 210" role="img" aria-label="Graph cut">${E.map(([a,b])=>`<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}" stroke="${side[a]!==side[b]?"#285f56":"#aeb9bd"}" stroke-width="${side[a]!==side[b]?4:2}"/>`).join("")}${P.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="15" fill="${side[i]?"#397c94":"#a7814d"}"/><text x="${x}" y="${y+4}" font-size="12" text-anchor="middle" fill="white">${i+1}</text>`).join("")}</svg>`;}
  button(tr("Khôi phục","Reset"),()=>{list=[5,1,4,2,3];load=[10,6,3,2,2];side=[0,0,0,0,0,0];render()});show(lines,svg);return;
 }
 let v=inputs.map(i=>i.valueAsNumber);if(v.some((x,i)=>!Number.isInteger(x)||x<cfg[id][i][2]||x>cfg[id][i][3])){show([tr("Nhập số nguyên trong giới hạn.","Enter integers within the limits.")]);return}let [a,b,c]=v,lines=[],svg="";
 switch(id){
 case "comb-01a":if(b>a){lines=[tr("Yêu cầu k≤n.","Require k≤n.")];break}lines=[`C(${a},${b})=${C(a,b)}`,`P(${a},${b})=${C(a,b)*fact(b)}`,`k!=${fact(b)}`];break;
 case "comb-01b":{let q=Math.floor(a/b),r=a%b,arr=Array.from({length:b},(_,i)=>q+(i<r?1:0));lines=[`ceil(N/k)=${Math.ceil(a/b)}`,tr("Phân bố cân bằng","Balanced distribution")+": "+arr.join(", "),`max=${Math.max(...arr)}`];svg=bars(arr,arr.map((_,i)=>i+1));break}
 case "comb-02":{let ds=[4,6,10],single=ds.map(d=>Math.floor(a/d)),pair=[[4,6],[4,10],[6,10]].map(([x,y])=>Math.floor(a/lcm(x,y))),triple=Math.floor(a/60),total=single.reduce((s,x)=>s+x,0)-pair.reduce((s,x)=>s+x,0)+triple,brute=Array.from({length:a},(_,i)=>i+1).filter(x=>ds.some(d=>x%d===0)).length;let D=[1,0];for(let i=2;i<=b;i++)D[i]=(i-1)*(D[i-1]+D[i-2]);lines=[`union=${single.join("+")}−(${pair.join("+")})+${triple}=${total}`,`enumeration=${brute}`,`D(${b})=${D[b]}`];break}
 case "comb-03":if(b>a){lines=[tr("Yêu cầu k≤n.","Require k≤n.")];break}lines=[`k·C(n,k)=${b*C(a,b)}`,`n·C(n−1,k−1)=${a*C(a-1,b-1)}`];break;
 case "adv-comb-01":{let state=Array(b).fill(0);state[0]=1;let totals=[1];for(let i=1;i<=a;i++){state=[state.reduce((s,x)=>s+x,0),...state.slice(0,-1)];totals.push(state.reduce((s,x)=>s+x,0))}lines=[`A(${a})=${totals[a]}`,tr("Trạng thái theo số 1 ở đuôi","States by trailing ones")+": "+state.join(", "),`A₀,…,Aₙ: ${totals.join(", ")}`];svg=bars(totals);break}
 case "adv-comb-02":{let coef=[1];for(let i=0;i<b;i++){let next=Array(coef.length+c).fill(0);coef.forEach((v,j)=>{for(let d=0;d<=c;d++)next[j+d]+=v});coef=next}lines=[`[z^${a}]=${coef[a]||0}`,tr("Hệ số từ bậc 0","Coefficients from degree 0")+": "+coef.join(", ")];svg=bars(coef);break}
 case "adv-comb-03":{if(b>a){lines=[tr("Không thể không âm vì độ cao cuối âm.","Nonnegative path impossible: negative final height.")];break}let dp=Array.from({length:a+1},()=>Array(b+1).fill(0));dp[0][0]=1;for(let i=0;i<=a;i++)for(let j=0;j<=b;j++){if(i===0&&j===0||j>i)continue;dp[i][j]=(i?dp[i-1][j]:0)+(j?dp[i][j-1]:0)}let all=C(a+b,b),bad=C(a+b,b-1);lines=[`all=${all}, bad=${bad}`,`valid=${all-bad}`,`DP=${dp[a][b]}`];let P=[0],height=0;for(let i=0;i<a;i++){height++;P.push(height)}for(let j=0;j<b;j++){height--;P.push(height)}let reflected=[];if(b>0){let h=-1;reflected=[0,h];for(let i=0;i<a;i++){h++;reflected.push(h)}for(let i=1;i<b;i++){h--;reflected.push(h)}}let X=i=>30+i*290/Math.max(1,a+b),Y=h=>145-h*112/Math.max(1,a);svg=`<svg viewBox="0 0 340 180" role="img" aria-label="Example valid and invalid paths"><path d="M30 145H320" stroke="#819a91"/>${[P,reflected].filter(z=>z.length).map((z,i)=>`<polyline points="${z.map((h,j)=>`${X(j)},${Y(h)}`).join(" ")}" fill="none" stroke="${i?"#a7814d":"#285f56"}" stroke-width="2.5" ${i?'stroke-dasharray="5 3"':""}/>`).join("")}<text x="30" y="14" font-size="10" fill="#285f56">${tr("Ví dụ hợp lệ","Valid example")}</text><text x="180" y="14" font-size="10" fill="#a7814d">${b?tr("Ví dụ sai","Bad example"):""}</text></svg>`;break}
 case "adv-comb-04":{let S=Array.from({length:a+1},()=>Array(a+1).fill(0)),F=Array.from({length:a+1},()=>Array(a+1).fill(0));S[0][0]=F[0][0]=1;for(let i=1;i<=a;i++)for(let j=1;j<=i;j++){S[i][j]=j*S[i-1][j]+S[i-1][j-1];F[i][j]=(i-1)*F[i-1][j]+F[i-1][j-1]}lines=[`S(${a},${b})=${S[a][b]||0}`,`c(${a},${b})=${F[a][b]||0}`,`surjections=${(S[a][b]||0)*fact(b)}`];svg=bars(S[a]);break}
 case "adv-comb-05":{if(b>a||c>a){lines=[tr("Yêu cầu d≤n và k≤n.","Require d≤n and k≤n.")];break}let den=C(a,c),arr=Array.from({length:Math.min(b,c)+1},(_,j)=>C(b,j)*C(a-b,c-j)/den),mean=arr.reduce((s,p,j)=>s+j*p,0);lines=[`E[X]=${fmt(b*c/a)}`,`sum P=${fmt(arr.reduce((s,p)=>s+p,0))}`,`distribution mean=${fmt(mean)}`,arr.map((p,j)=>`P(${j})=${fmt(p)}`).join("; ")];svg=bars(arr);break}
 }show(lines,svg);
}
if(cfg[id])button(tr("Khôi phục","Reset"),()=>{inputs.forEach((x,i)=>x.value=cfg[id][i][1]);render()});render();
})();
