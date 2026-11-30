(function(){
const root=document.querySelector("[data-number-lab]");if(!root)return;const id=root.dataset.numberLab,vi=document.documentElement.lang==="vi",tr=(a,b)=>vi?a:b;
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const mod=(a,m)=>((a%m)+m)%m;
const config={
"num-01":[["n",8,1,40],["m",2,1,6]],
"num-02":[["N",45,0,99999],["b",2,2,16]],
"num-03":[["a",252,1,99999],["b",198,1,99999]],
"num-04":[["a",7,-100,100],["m",10,2,50],["k",26,0,100]],
"num-05":[["a",5,0,100],["m",13,2,50]],
"num-06":[["a",9,1,30],["b",15,1,30],["c",48,0,200]],
"num-07":[["a",3,0,50],["m",8,2,40],["b",5,0,50],["n",9,2,40]],
"nt-advanced-01":[["a",4,0,100],["m",19,2,50]],
"nt-advanced-02":[["a",5,0,50],["m",12,2,40],["b",11,0,50],["n",18,2,40]],
"nt-advanced-03":[["k",4,0,12]],
"nt-advanced-04":[["r",7,2,30],["s",4,1,29]],
"nt-advanced-05":[["D",3,2,5],["k",3,0,12]],
"nt-advanced-06":[["p",17,3,47],["a",3,0,100]]
}[id];if(!config)return;
const msg=document.createElement("p"),controls=document.createElement("div"),out=document.createElement("div");controls.className="lab-controls";out.setAttribute("aria-live","polite");root.replaceChildren(msg,controls,out);
msg.textContent=tr("Thay đổi tham số, dự đoán kết quả rồi giải thích bằng định lý. Thử hữu hạn không thay thế chứng minh.","Change parameters, predict the result, then explain it by a theorem. Finite experiments do not replace proof.");
const inputs=config.map(([name,def,min,max])=>{let l=document.createElement("label"),i=document.createElement("input");l.textContent=name+" ";i.type="number";i.min=min;i.max=max;i.step="1";i.value=def;i.style.width="90px";l.append(i);controls.append(l);i.addEventListener("input",render);return i});
const isPrime=p=>p>=2&&Array.from({length:Math.max(0,Math.floor(Math.sqrt(p))-1)},(_,i)=>i+2).every(d=>p%d);
const cycle=(a,m)=>{let p=1,arr=[],seen=new Map();while(!seen.has(p)){seen.set(p,arr.length);arr.push(p);p=mod(p*a,m)}return {arr,start:seen.get(p),length:arr.length-seen.get(p)}};
function render(){let v=inputs.map(i=>i.valueAsNumber);if(v.some((x,i)=>!Number.isInteger(x)||x<config[i][2]||x>config[i][3])){out.textContent=tr("Nhập số nguyên trong giới hạn.","Enter integers within the limits.");return}let [a,b,c,d]=v,lines=[],bars=null;switch(id){
case "num-01":{let sum=0;for(let j=1;j<=a;j++)sum+=1/(j*(j+b));let boundary=0;for(let j=1;j<=b;j++)boundary+=(1/j-1/(a+j))/b;lines=[`Σ = ${sum.toFixed(10)}`,tr("Biểu thức biên","Boundary expression")+`: ${boundary.toFixed(10)}`,tr("Sai khác làm tròn","Rounding difference")+`: ${Math.abs(sum-boundary).toExponential(2)}`];break}
case "num-02":{let s=a.toString(b).toUpperCase();lines=[`${a} = (${s}) base ${b}`,s.split("").map((x,i)=>`${x}×${b}^${s.length-1-i}`).join(" + ")];break}
case "num-03":{let x=a,y=b;while(y){let q=Math.floor(x/y),r=x%y;lines.push(`${x} = ${q}×${y} + ${r}`);[x,y]=[y,r]}lines.push(`gcd=${x}; lcm=${a*b/x}`);break}
case "num-04":{let z=cycle(a,b);lines=[tr("Dư theo số mũ từ 0","Residues by exponent from 0")+": "+z.arr.join(", "),tr("Đoạn đầu / Chu kỳ","Preperiod / Period")+`: ${z.start} / ${z.length}`,`${a}^${c} mod ${b} = ${z.arr[c<z.arr.length?c:z.start+mod(c-z.start,z.length)]}`];bars=z.arr;break}
case "num-05":case "nt-advanced-01":{let units=Array.from({length:b-1},(_,i)=>i+1).filter(x=>gcd(x,b)===1),z=cycle(a,b);lines=[`φ(${b})=${units.length}`,tr("Lớp khả nghịch","Units")+": "+units.join(", "),tr("Dãy lũy thừa từ 0","Power residues from exponent 0")+": "+z.arr.join(", "),gcd(a,b)===1?`ord=${z.length}; φ mod ord=${units.length%z.length}`:tr("Không có cấp nhân: gcd khác 1.","No multiplicative order: gcd is not 1.")];bars=z.arr;break}
case "num-06":{let solutions=[];for(let x=0;x<=Math.floor(c/a);x++){let r=c-a*x;if(r%b===0)solutions.push(`(${x},${r/b})`)}lines=[`gcd=${gcd(a,b)}`,tr("Nghiệm nguyên tồn tại","Integer solution exists")+`: ${c%gcd(a,b)===0?tr("Có","Yes"):tr("Không","No")}`,tr("Nghiệm không âm","Nonnegative solutions")+": "+(solutions.join(", ")||"∅")];break}
case "num-07":case "nt-advanced-02":{let g=gcd(b,d),L=b*d/g,r=-1;for(let x=0;x<L;x++)if(x%b===mod(a,b)&&x%d===mod(c,d)){r=x;break}lines=[`gcd=${g}; lcm=${L}`,`(b−a) mod gcd = ${mod(c-a,g)}`,r<0?tr("Hệ vô nghiệm","Incompatible system"):`x ≡ ${r} (mod ${L})`];break}
case "nt-advanced-03":{let x=1n,y=1n;lines=["(1, 1)"];for(let j=0;j<a;j++){[x,y]=[y,3n*y-x];lines.push(`(${x}, ${y}) · x²+y²+1−3xy=${x*x+y*y+1n-3n*x*y}`)}break}
case "nt-advanced-04":{if(a<=b){lines=[tr("Yêu cầu r>s.","Require r>s.")];break}let x=a*a-b*b,y=2*a*b,z=a*a+b*b;lines=[`(${x}, ${y}, ${z})`,`${x*x}+${y*y}=${z*z}`,tr("Nguyên thủy","Primitive")+`: ${gcd(gcd(x,y),z)===1?tr("Có","Yes"):tr("Không","No")}`,tr("Diện tích","Area")+` = ${x*y/2}`];break}
case "nt-advanced-05":{let seed={2:[3n,2n],3:[2n,1n],5:[9n,4n]}[a];if(!seed){lines=[tr("D phải không chính phương; chọn 2,3 hoặc 5.","D must be nonsquare; choose 2, 3 or 5.")];break}let x=1n,y=0n,D=BigInt(a),[u,w]=seed;for(let j=0;j<=b;j++){lines.push(`k=${j}: (${x},${y}) · N=${x*x-D*y*y}`);[x,y]=[u*x+D*w*y,w*x+u*y]}break}
case "nt-advanced-06":{if(!isPrime(a)||a===2){lines=[tr("Chọn số nguyên tố lẻ.","Choose an odd prime.")];break}let sq=[...new Set(Array.from({length:a},(_,i)=>i*i%a))].sort((x,y)=>x-y),r=mod(b,a),roots=Array.from({length:a},(_,i)=>i).filter(x=>x*x%a===r);lines=[tr("Bình phương modulo p","Squares modulo p")+": "+sq.join(", "),`(${b}/${a}) = ${r===0?0:sq.includes(r)?1:-1}`,tr("Nghiệm","Roots")+": "+(roots.join(", ")||"∅")];bars=sq;break}
}out.replaceChildren();lines.forEach(s=>{let p=document.createElement("p");p.textContent=s;out.append(p)});if(bars&&bars.length){let w=320/bars.length,max=Math.max(1,...bars);let svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 340 120");svg.setAttribute("role","img");svg.setAttribute("aria-label",tr("Biểu đồ số dư","Residue plot"));bars.forEach((x,i)=>{let r=document.createElementNS("http://www.w3.org/2000/svg","rect");r.setAttribute("x",10+i*w);r.setAttribute("y",100-85*x/max);r.setAttribute("width",Math.max(1,w-2));r.setAttribute("height",Math.max(1,85*x/max));r.setAttribute("fill","#285f56");svg.append(r)});out.append(svg)}}
let reset=document.createElement("button");reset.textContent=tr("Khôi phục","Reset");reset.addEventListener("click",()=>{inputs.forEach((x,i)=>x.value=config[i][1]);render()});controls.append(reset);render();
})();
