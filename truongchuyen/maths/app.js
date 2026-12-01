"use strict";
const LEVELS=[
 {name:"Math Explorers",grades:"4–5",vi:"Nhà khám phá Toán",en:"Math Explorers",descriptionVi:"Quy luật, số học, hình học trực quan và suy luận.",descriptionEn:"Patterns, arithmetic, visual geometry and reasoning."},
 {name:"Math Builders",grades:"6–7",vi:"Kiến tạo Toán học",en:"Math Builders",descriptionVi:"Số học, biến số, hình học và nguyên lý đếm.",descriptionEn:"Number theory, variables, geometry and elementary counting."},
 {name:"Math Challengers",grades:"8–9",vi:"Thử thách Toán học",en:"Math Challengers",descriptionVi:"Chứng minh, đa thức, hình học và tổ hợp.",descriptionEn:"Proof, polynomials, geometry and combinatorics."},
 {name:"Math Olympiad Scholars",grades:"10–12",vi:"Học giả Toán Olympic",en:"Olympiad Scholars",descriptionVi:"Chuyên đề Olympic, phương pháp giải và chuyển giao.",descriptionEn:"Advanced Olympiad strategies, proofs and transfer."}
];
const BOOKS=[
[["Patterns and Number Sense","Quy luật và tư duy số",["Place value and parity","Divisibility through patterns","Arithmetic puzzles","Multi-step reasoning"]],["Visual Geometry","Hình học trực quan",["Perimeter and area","Tiling and symmetry","Geometric decomposition","Spatial imagination"]],["Counting Adventures","Khám phá tổ hợp",["Systematic enumeration","Tables and trees","Elementary permutations","Pigeonhole intuition"]],["Logic and Mathematical Games","Logic và trò chơi toán",["Truth and falsehood","Balanced search","Game states","Young learners' invariants"]]],
[["Foundations of Number Theory","Cơ sở số học",["Primes and factorisation","GCD and LCM","Modular arithmetic","Integer equations"]],["Prealgebra and Patterns","Đại số nhập môn",["Expressions and variables","Equations and inequalities","Sequences and recurrences","Algebraic models"]],["Geometry and Proof","Hình học và chứng minh",["Angles and parallel lines","Triangle geometry","Similarity and area","Visual proof"]],["Discrete Thinking","Tư duy toán rời rạc",["Pigeonhole","Chessboard colouring","Parity and invariants","Counting strategies"]]],
[["Algebra and Inequalities","Đại số và bất đẳng thức",["Quadratics and factoring","Symmetric expressions","Inequalities and equality","Functional relationships"]],["Euclidean Geometry","Hình học Euclid",["Cyclic quadrilaterals","Similarity and homothety","Power of a point","Advanced configurations"]],["Competition Number Theory","Số học thi đấu",["Modular methods","Prime powers","Diophantine equations","Digit patterns"]],["Counting and Probability","Tổ hợp và xác suất",["Inclusion–exclusion","Lattice paths","Probability spaces","Extremal arguments"]]],
[["Elite Algebra and Functions","Đại số Olympic nâng cao",["Polynomial structure","Sharp inequalities","Functional equations","Sequences and sums"]],["Olympiad Geometry","Hình học Olympic",["Ceva and Menelaus","Transformations","Coordinates and vectors","Spatial geometry"]],["Olympiad Number Theory","Số học Olympic",["Congruences and CRT","Valuations","Integer equations","Orders and residues"]],["Discrete Mathematics and Transfer","Toán rời rạc và chuyển giao",["Bijections and generating functions","Graph theory","Random walks and expectation","Integrated proof challenges"]]]
];
let language = new URLSearchParams(location.search).get("lang")==="en" ? "en" : "vi";
let activeBook=0,activeTest=0,phase=0, current=[];
const t=(vi,en)=>language==="vi"?vi:en;
function setLanguage(lang){
 language=lang;document.documentElement.lang=lang;
 document.querySelectorAll("[data-vi][data-en]").forEach(el=>{el.textContent=el.getAttribute("data-"+lang)});
 document.querySelectorAll("[data-vi]:not([data-en]),[data-en]:not([data-vi])").forEach(el=>el.hidden=!el.hasAttribute("data-"+lang));
 // restore multilingual spans after text setting: spans with paired data-vi/data-en used only as separate elements in markup
 document.querySelectorAll("[data-vi]").forEach(el=>{if(!el.hasAttribute("data-en"))el.hidden=(lang!=="vi")});
 document.querySelectorAll("[data-en]").forEach(el=>{if(!el.hasAttribute("data-vi"))el.hidden=(lang!=="en")});
 ["vi","en"].forEach(k=>{const b=document.getElementById(k);b.setAttribute("aria-pressed",String(k===lang))});
 renderLevels();renderBooks();renderQuiz();
}
function localize(){document.querySelectorAll("[data-vi],[data-en]").forEach(el=>{if(el.hasAttribute("data-vi")&&!el.hasAttribute("data-en"))el.hidden=language!=="vi";if(el.hasAttribute("data-en")&&!el.hasAttribute("data-vi"))el.hidden=language!=="en"});["vi","en"].forEach(k=>document.getElementById(k).setAttribute("aria-pressed",String(k===language)));}
function renderLevels(){const root=document.getElementById("levelCards");root.innerHTML=LEVELS.map((x,i)=>'<article class="card"><div class="num">LEVEL '+(i+1)+'</div><h3>'+x[language]+'</h3><div class="tag">Grades '+x.grades+'</div><p>'+x["description"+(language==="vi"?"Vi":"En")]+'</p><a href="#books" data-book="'+i+'">'+t("Xem giáo trình →","View syllabus →")+'</a></article>').join("");root.querySelectorAll("[data-book]").forEach(a=>a.addEventListener("click",()=>{activeBook=Number(a.dataset.book);renderBooks()}));}
function renderBooks(){const a=document.getElementById("bookControls");a.innerHTML=LEVELS.map((l,i)=>'<button class="'+(i===activeBook?"active":"")+'" type="button" data-b="'+i+'">Level '+(i+1)+'</button>').join("");a.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{activeBook=Number(b.dataset.b);renderBooks()}));document.getElementById("bookGrid").innerHTML=BOOKS[activeBook].map((b,i)=>'<article class="book"><small>LEVEL '+(activeBook+1)+' · BOOK '+(i+1)+' · '+t("ĐANG BIÊN SOẠN","IN DEVELOPMENT")+'</small><h3>'+ (language==="vi"?b[1]:b[0]) +'</h3><ul>'+b[2].map((c,k)=>'<li>Chapter '+(k+1)+': '+c+'</li>').join("")+'</ul></article>').join("");}
function generate(level,ph){
 const v=ph===0?0:1,items=[];const add=(vi,en,answer,exvi,exen,topic)=>items.push({vi,en,answer:Number(answer),exvi,exen,topic});
 const a=3+v,b=4+2*v,c=5+v;
 if(level===0){
 add("Tính "+(27+v*5)+" + "+(38+v*4)+".","Compute "+(27+v*5)+" + "+(38+v*4)+".",65+9*v,"Cộng hai số.","Add the integers.","Arithmetic");
  add("Đếm tất cả hình vuông trong lưới "+(3+v)+"×"+(3+v)+".","Count every axis-aligned square in a "+(3+v)+"×"+(3+v)+" grid.",v===0?14:30,"Cộng 1²+2²+...+n².","Sum squares of every possible side length.","Visual counting");
 add("Tính "+(12+v*2)+" × "+(5+v)+".","Calculate "+(12+v*2)+" × "+(5+v)+".",(12+2*v)*(5+v),"Nhân hai số.","Multiply the two numbers.","Arithmetic");
 add("Một hình chữ nhật dài "+(8+v*2)+" cm và rộng "+(5+v)+" cm. Chu vi là bao nhiêu cm?","A rectangle has length "+(8+v*2)+" cm and width "+(5+v)+" cm. Find the perimeter in cm.",2*(13+3*v),"Chu vi bằng hai lần tổng hai cạnh.","Twice the sum of length and width.","Geometry");
 add("Một hình vuông cạnh "+(6+v)+" cm có diện tích bao nhiêu cm²?","A square has side "+(6+v)+" cm. Find its area in cm².",(6+v)**2,"Bình phương cạnh.","Square the side length.","Geometry");
 add("Có "+(25+v*7)+" viên bi, chia đều vào "+(5+v)+" hộp. Mỗi hộp có bao nhiêu viên?","There are "+(25+v*11)+" marbles shared equally into "+(5+v)+" boxes. How many per box?",v===0?5:6,"Chia đều số viên bi cho số hộp.","Divide marbles by boxes.","Counting");
 // replace malformed Vietnamese count for phase 1
 items[5].vi="Có "+(25+v*11)+" viên bi, chia đều vào "+(5+v)+" hộp. Mỗi hộp có bao nhiêu viên?";
 add("Một số chia 4 dư "+(1+v)+". Trong 10, 11, 12, 13, số nào thỏa mãn?","Which of 10, 11, 12, 13 leaves remainder "+(1+v)+" when divided by 4?",v===0?13:10,"Xét số dư khi chia cho 4.","Check each remainder modulo 4.","Number sense");
 add("Dãy 1, 4, 9, 16, ... có số tiếp theo là?","The next square number after 1, 4, 9, 16 is?",25,"Số chính phương tiếp theo 5².","The next square is 5².","Patterns");
 add("Có bao nhiêu số chẵn từ 1 đến "+(20+v*10)+"?","How many even integers lie between 1 and "+(20+v*10)+" inclusive?",10+5*v,"Cứ hai số có một số chẵn.","Half of the integers are even.","Number sense");
 add("Trong một tam giác, tổng ba góc bằng bao nhiêu độ?","What is the angle sum, in degrees, of a triangle?",180,"Tổng góc tam giác bằng 180°.","Angles sum to 180°.","Geometry");
  add("Tổng của năm số nguyên liên tiếp là "+(135+30*v)+". Số ở giữa là?","Five consecutive integers have total "+(135+30*v)+". Find their middle number.",27+6*v,"Số ở giữa bằng tổng chia 5.","The middle integer equals the mean.","Patterns");
  add("Có "+(4+v)+" bạn, mỗi cặp bắt tay một lần. Bao nhiêu cái bắt tay?","With "+(4+v)+" friends shaking hands once per pair, how many handshakes?",v===0?6:10,"Chọn 2 người: n(n−1)/2.","Choose two among n friends.","Counting");
  add("Có bao nhiêu cách lát bảng 2×"+(3+v)+" bằng domino 1×2?","In how many ways can a 2×"+(3+v)+" board be tiled using 1×2 dominoes?",v===0?3:5,"Chia trường hợp cột đầu: domino dọc hoặc hai domino ngang; truy hồi F(n)=F(n−1)+F(n−2).","Split by the first column: one vertical or two horizontal; Fibonacci recurrence.","Tiling");
 add("Nếu hôm nay là thứ Hai, sau "+(8+v*7)+" ngày là thứ mấy? (Thứ Hai = 1, Chủ nhật = 7)","If today is Monday, what weekday is it "+(8+v*7)+" days later? (Monday=1, Sunday=7)",2,"Ngày chuyển theo chu kỳ 7.","Weekdays cycle modulo 7.","Patterns");
 add("Tính số nhỏ nhất chia hết cho cả 6 và 8.","Find the least positive multiple shared by 6 and 8.",24,"BCNN(6,8)=24.","LCM(6,8)=24.","Number sense");
  add("Lập số có "+(3+v)+" chữ số bằng các chữ số 1 đến "+(3+v)+", mỗi chữ số dùng đúng một lần. Có bao nhiêu số?","How many "+(3+v)+"-digit numbers use each digit 1 through "+(3+v)+" exactly once?",v===0?6:24,"Số hoán vị n!","Permute n distinct digits.","Counting");
 add("Tính tổng 1 + 2 + 3 + ... + "+(10+v*2)+".","Evaluate 1 + 2 + ... + "+(10+v*2)+".",v===0?55:78,"Dùng n(n+1)/2.","Use n(n+1)/2.","Patterns");
 add("Một hình chữ nhật dài 9 cm rộng 4 cm: diện tích cm² là?","A 9 cm by 4 cm rectangle: area in cm²?",36,"9×4=36.","Multiply sides.","Geometry");
  add(v===0?"Dãy 2,3,5,8,13,... có số tiếp theo?":"Dãy 3,4,7,11,18,... có số tiếp theo?",v===0?"Find the next term 2,3,5,8,13,...":"Find the next term 3,4,7,11,18,...",v===0?21:29,"Số sau bằng tổng hai số trước.","Each term equals the sum of the previous two.","Sequences");
 add("Số lẻ cộng số lẻ luôn có tính chẵn lẻ nào? (Nhập 0 nếu chẵn, 1 nếu lẻ)","Odd + odd: enter 0 for even or 1 for odd.",0,"Hai số lẻ cộng thành chẵn.","Odd plus odd is even.","Logic");
 } else if(level===1){
 const n=6+v*2;
 add("Tính ƯCLN("+ (42+v*14)+", "+(30+v*10)+").","Find gcd("+(42+v*14)+", "+(30+v*10)+").",v===0?6:8,"Dùng thuật toán Euclid.","Use Euclid's algorithm.","Number theory");
 add("Giải x + "+(7+v*3)+" = "+(19+v*5)+".","Solve x + "+(7+v*3)+" = "+(19+v*5)+".",12+2*v,"Chuyển hạng tử.","Subtract the constant.","Algebra");
  add("Có bao nhiêu cặp số nguyên dương có thứ tự (x,y) với x+y="+(8+2*v)+"?","How many ordered positive-integer pairs (x,y) satisfy x+y="+(8+2*v)+"?",7+2*v,"Chọn x từ 1 đến n−1; y được xác định.","Choose x from 1 to n−1.","Counting");
 add("Trong dãy số học 4, 7, 10,... số hạng thứ "+(8+v)+" là?","In 4, 7, 10,... find term "+(8+v)+".",25+3*v,"aₙ=4+3(n−1).","Use arithmetic-sequence formula.","Sequences");
 add("Một tam giác có hai góc 45° và "+(65+v*5)+"°. Góc thứ ba bằng?","Triangle angles are 45° and "+(65+v*5)+"°. Find the third.",70-5*v,"180 trừ hai góc đã biết.","Subtract known angles from 180.","Geometry");
 add("Có bao nhiêu số nguyên dương chia hết cho 3 từ 1 tới "+(30+v*12)+"?","How many multiples of 3 are at most "+(30+v*12)+"?",10+4*v,"Lấy phần nguyên của n/3.","Use floor(n/3).","Number theory");
  add("Cho x+y="+(9+2*v)+" và x−y=3. Tìm x.","Given x+y="+(9+2*v)+" and x−y=3, find x.",6+v,"Cộng hai phương trình.","Add the two equations.","Algebra");
 add("Một đa giác đều có "+(5+v)+" cạnh. Tổng góc trong là bao nhiêu độ?","Interior angle sum of a "+(5+v)+"-gon, in degrees?",(3+v)*180,"(n−2)×180.","Use (n−2)×180.","Geometry");
 add("Tính 2 + 4 + ... + "+(20+v*4)+".","Sum 2 + 4 + ... + "+(20+v*4)+".",v===0?110:156,"Tổng số chẵn đầu tiên là n(n+1).","First n even numbers sum to n(n+1).","Sequences");
 add("Có bao nhiêu cách chọn hai bạn từ "+(6+v)+" bạn?","Choose two students from "+(6+v)+". How many choices?",v===0?15:21,"n(n−1)/2.","Use combinations.","Counting");
 add("Số dư của "+(47+v*17)+" chia 5 là?","Find remainder when "+(47+v*17)+" is divided by 5.",v===0?2:4,"Chia lấy dư.","Use modular reduction.","Number theory");
 add("Một tỉ số 2:3 có tổng phần bằng "+(25+v*10)+". Phần thứ nhất là?","Two parts are in ratio 2:3 and sum to "+(25+v*10)+". Find the first part.",10+4*v,"2/5 tổng.","Take two fifths.","Ratio");
  add("Tam giác cân có góc đỉnh "+(40+10*v)+"°. Tính một góc đáy.","An isosceles triangle has apex angle "+(40+10*v)+"°. Find a base angle.",70-5*v,"Hai góc đáy bằng nhau, tổng 180°.","Equal base angles sum with apex to 180°.","Geometry");
 add("Có bao nhiêu tập con của tập gồm "+(4+v)+" phần tử?","How many subsets of a set of "+(4+v)+" elements?",2**(4+v),"2ⁿ.","Each element is selected or not.","Counting");
 add("Giải 2(x+3)="+(18+v*4)+".","Solve 2(x+3)="+(18+v*4)+".",6+2*v,"Chia 2 rồi trừ 3.","Divide and subtract.","Algebra");
 add("Tổng bậc của một đồ thị vô hướng có "+(7+v*2)+" cạnh bằng?","A finite undirected graph has "+(7+v*2)+" edges. Sum of degrees?",14+4*v,"Định lý bắt tay.","Handshaking lemma.","Graph");
 add("Một bàn cờ 8×8 bỏ hai góc đối diện. Có thể lát domino? (0=không, 1=có)","8×8 chessboard, two opposite corners removed. Domino tileable? 0=no,1=yes",0,"Hai góc cùng màu; mất cân bằng màu.","Both corners share a colour.","Invariants");
 add("Số nguyên tố nhỏ nhất lớn hơn "+(20+v*6)+" là?","Smallest prime greater than "+(20+v*6)+"?",v===0?23:29,"Thử chia cho các số nguyên tố nhỏ.","Test primality.","Number theory");
  add("Từ (0,0), chỉ đi lên hoặc sang phải tới (2,"+(2+v)+"). Có bao nhiêu đường ngắn nhất?","From (0,0), only right and up steps to (2,"+(2+v)+"). Count shortest routes.",v===0?6:10,"Chọn vị trí cho hai bước sang phải trong 4 hoặc 5 bước.","Choose positions of two right steps.","Lattice paths");
 add("Một góc ngoài tam giác bằng 110°, một góc trong không kề bằng 40°. Góc còn lại không kề bằng?","Exterior angle 110°, one remote interior angle 40°. Find the other.",70,"Góc ngoài bằng tổng hai góc trong không kề.","Exterior-angle theorem.","Geometry");
 } else if(level===2){
 add("Giải x²−"+(5+v)+"x+"+(6+v*2)+"=0. Tổng hai nghiệm là?","For x²−"+(5+v)+"x+"+(6+v*2)+"=0, find sum of roots.",5+v,"Hệ thức Viète.","Viète's formulas.","Algebra");
 add("Số dư của 2^"+(6+v*2)+" khi chia 5 là?","Remainder of 2^"+(6+v*2)+" modulo 5?",v===0?4:1,"Chu kỳ 2,4,3,1.","Powers cycle modulo 5.","Number theory");
  add("Có bao nhiêu cặp số nguyên dương x>y thỏa x²−y²="+(15+30*v)+"?","Count positive integer pairs x>y with x²−y²="+(15+30*v)+".",2+v,"Phân tích (x−y)(x+y)=N, xét các cặp ước cùng tính chẵn lẻ.","Factor (x−y)(x+y) and count factor pairs.","Diophantine");
 add("Một tam giác vuông có hai cạnh góc vuông "+(6+v*3)+" và "+(8+v*4)+". Tính cạnh huyền.","A right triangle has legs "+(6+v*3)+" and "+(8+v*4)+". Find hypotenuse.",10+v*5,"Định lý Pythagoras.","Pythagoras.","Geometry");
 add("Có bao nhiêu nghiệm nguyên không âm của x+y="+(8+v*2)+"?","Nonnegative integer solutions to x+y="+(8+v*2)+"?",9+2*v,"Có n+1 nghiệm.","There are n+1 possibilities.","Counting");
 add("Tổng 1+3+...+"+(19+v*4)+" bằng?","Evaluate 1+3+...+"+(19+v*4)+".",v===0?100:144,"Tổng n số lẻ đầu là n².","Sum of first n odds is n².","Sequences");
  add("Cho a+b="+(6+2*v)+", ab="+(5+7*v)+". Tính a³+b³.","Given a+b="+(6+2*v)+" and ab="+(5+7*v)+", find a³+b³.",v===0?126:224,"(a+b)³−3ab(a+b).","Use the sum-of-cubes identity.","Algebraic identities");
 add("Tổng góc trong lục giác là bao nhiêu độ?","Sum of interior angles of a hexagon, in degrees?",720,"(6−2)×180.","Polygon angle sum.","Geometry");
 add("Có bao nhiêu số nguyên từ 1 đến 100 chia hết cho 3 hoặc 5?","Count integers 1–100 divisible by 3 or 5.",47,"33+20−6.","Inclusion–exclusion.","Counting");
 add("Tính gcd(252,198).","Find gcd(252,198).",18,"Thuật toán Euclid.","Euclid algorithm.","Number theory");
 add("Một hình tròn bán kính 5 có diện tích bằng kπ. Tìm k.","Circle radius 5 area = kπ; find k.",25,"S=πr².","Area formula.","Geometry");
  add("Tính biệt thức Δ của x²−"+(5+v)+"x+"+(6+2*v)+"=0.","Find the discriminant of x²−"+(5+v)+"x+"+(6+2*v)+"=0.",v===0?1:4,"Δ=b²−4ac.","Compute b²−4ac.","Quadratics");
 add("Đa giác đều có mỗi góc ngoài 30°. Có bao nhiêu cạnh?","Regular polygon exterior angle 30°. How many sides?",12,"360/30.","Exterior angles sum 360°.","Geometry");
 add("Trong 5 lần tung đồng xu, có bao nhiêu kết quả đúng 2 lần ngửa?","Five tosses: exactly 2 heads. Number of outcomes?",10,"C(5,2).","Binomial coefficient.","Counting");
 add("Định lý Fermat nhỏ: 2^6 chia 7 dư bao nhiêu?","Find 2^6 mod 7.",1,"2^6=64≡1.","64 modulo 7.","Number theory");
 add("Một cấp số cộng có u₁=3, công sai 4. Tìm u₁₀.","Arithmetic sequence u1=3, common difference 4. Find u10.",39,"3+9×4.","Use nth term.","Sequences");
 add("Có bao nhiêu giao điểm tối đa của 4 đường thẳng đôi một khác nhau?","Maximum number of intersection points of 4 distinct lines?",6,"Mỗi cặp một giao điểm, không ba đường đồng quy.","Choose 2 lines, no triple concurrence.","Geometry");
  add("Đường cao xuống cạnh huyền của tam giác vuông chia cạnh huyền thành "+(4+5*v)+" và "+(9+7*v)+". Đường cao bằng?","An altitude to the hypotenuse divides it into lengths "+(4+5*v)+" and "+(9+7*v)+". Find the altitude.",6+6*v,"Định lý hình học h²=pq.","Use h²=pq.","Geometry");
 add("Một đồ thị có 7 đỉnh và mỗi đỉnh bậc 3. Có tồn tại? (0=không,1=có)","7 vertices all degree 3: possible? 0=no,1=yes",0,"Tổng bậc 21 lẻ.","Odd degree sum impossible.","Graph");
 add("Cho a+b=10, ab=21. Tính a²+b².","Given a+b=10 and ab=21, find a²+b².",58,"(a+b)²−2ab.","Square-sum identity.","Algebra");
 } else {
 add("Đa thức bậc ba có các nghiệm 1,2,3. Tổng bình phương nghiệm bằng?","A cubic has roots 1,2,3. Find sum of squared roots.",14,"1²+2²+3².","Sum squares.","Algebra");
 add("Giải x²−5x+6=0. Tổng các nghiệm dương bằng?","Find the sum of positive solutions of x²−5x+6=0.",5,"Hai nghiệm 2 và 3.","Roots 2 and 3.","Algebra");
 add("Số dư của 3^"+(8+v*2)+" chia 10 là?","Find 3^"+(8+v*2)+" mod 10.",v===0?1:9,"Chu kỳ 3,9,7,1.","Cycle length 4.","Number theory");
 add("Có bao nhiêu hàm từ tập 3 phần tử vào tập 2 phần tử?","How many functions from a 3-element set to a 2-element set?",8,"2³.","Two choices for each element.","Counting");
  add("Có bao nhiêu toàn ánh từ tập "+(4+v)+" phần tử lên tập 2 phần tử?","Count surjections from a "+(4+v)+"-element set onto a 2-element set.",v===0?14:30,"2^n−2, loại hai hàm hằng.","All binary functions except two constant maps.","Inclusion–exclusion");
 add("Tính diện tích tam giác cạnh 13,14,15.","Area of triangle with sides 13,14,15.",84,"Heron: s=21.","Heron's formula.","Geometry");
 add("Số nghiệm nguyên không âm của x+y+z=5 là?","Nonnegative solutions to x+y+z=5?",21,"C(7,2).","Stars and bars.","Counting");
 add("Tính tổng hệ số của đa thức (x+2)^4.","Sum of coefficients of (x+2)^4.",81,"Thế x=1.","Evaluate at x=1.","Algebra");
 add("Một đa thức P có P(2)=7. Số dư khi chia P(x) cho x−2 bằng?","Given P(2)=7, remainder on division by x−2?",7,"Định lý số dư.","Remainder theorem.","Algebra");
  add("Có bao nhiêu hoán vị không điểm cố định của "+(4+v)+" phần tử?","Count derangements of "+(4+v)+" objects.",v===0?9:44,"Dùng nguyên lý bù trừ hoặc truy hồi Dₙ=(n−1)(Dₙ₋₁+Dₙ₋₂).","Use inclusion–exclusion or derangement recurrence.","Combinatorics");
  add("Đồ thị đầy đủ K"+(4+v)+" có bao nhiêu cây bao trùm?","How many spanning trees does complete graph K"+(4+v)+" have?",v===0?16:125,"Công thức Cayley: n^(n−2).","Cayley's formula n^(n−2).","Graph theory");
  add(v===0?"Tam giác có cạnh 13,14,15. Bán kính nội tiếp bằng?":"Tam giác có cạnh 5,12,13. Bán kính nội tiếp bằng?",v===0?"Triangle sides 13,14,15: find inradius.":"Triangle sides 5,12,13: find inradius.",v===0?4:2,"Diện tích S=rs; dùng Heron hoặc tam giác vuông.","Use area = inradius × semiperimeter.","Geometry");
  add("Tính tổng k(k+1) khi k chạy từ 1 đến "+(10+2*v)+".","Evaluate the sum of k(k+1) for k=1 to "+(10+2*v)+".",v===0?440:728,"Tách tổng k² và tổng k.","Sum squares and natural numbers.","Sequences");
 add("Trong 4 lần tung đồng xu, có bao nhiêu kết quả có số lần ngửa chẵn?","Four coin tosses: outcomes with even number of heads?",8,"Một nửa 2⁴.","Half of all outcomes.","Probability");
 add("Số bội của 7 trong khoảng 1 đến 2026 bằng?","Number of multiples of 7 from 1 to 2026?",289,"⌊2026/7⌋.","Floor division.","Number theory");
  add("Có bao nhiêu chuỗi nhị phân độ dài "+(6+v)+" không chứa hai số 1 kề nhau?","Count binary strings of length "+(6+v)+" with no adjacent 1s.",v===0?21:34,"Truy hồi Fₙ=Fₙ₋₁+Fₙ₋₂ với F₁=2, F₂=3.","Fibonacci recurrence.","Recurrence");
  add("Cho a+b+c="+(6+v)+", ab+bc+ca="+(11+v)+". Tính a²+b²+c².","Given a+b+c="+(6+v)+", ab+bc+ca="+(11+v)+", find a²+b²+c².",v===0?14:25,"(a+b+c)²−2(ab+bc+ca).","Use symmetric sums.","Algebraic identities");
  add("Tính khoảng cách giữa A(1,2,3) và B("+(4+v)+","+(6+2*v)+",15).","Find the distance between A(1,2,3) and B("+(4+v)+","+(6+2*v)+",15).",13+v,"Căn bậc hai của tổng bình phương hiệu tọa độ.","Three-dimensional distance formula.","Coordinate geometry");
 add("Số ước dương của 360 bằng?","Number of positive divisors of 360?",24,"360=2³3²5.","Prime factor exponents.","Number theory");
  add("Đếm đường đi lưới từ (0,0) đến ("+(4+v)+","+(4+v)+") chỉ đi phải/lên và không vượt lên trên đường y=x.","Count up/right lattice paths from (0,0) to ("+(4+v)+","+(4+v)+") staying at or below y=x.",v===0?14:42,"Số Catalan Cₙ=binom(2n,n)/(n+1).","Catalan paths via reflection principle.","Catalan");
 }
 if(items.length!==20)throw Error("Expected 20; got "+items.length+" for level "+level);
 return items.map((q,i)=>({...q,id:"L"+(level+1)+"-"+(ph?"E":"S")+"-"+String(i+1).padStart(2,"0")}));
}
function renderQuiz(){
 document.getElementById("testLevels").innerHTML=LEVELS.map((l,i)=>'<button type="button" data-test="'+i+'" class="'+(i===activeTest?"active":"")+'">Level '+(i+1)+'</button>').join("");
 document.querySelectorAll("[data-test]").forEach(b=>b.addEventListener("click",()=>{activeTest=+b.dataset.test;renderQuiz()}));
 document.getElementById("startBtn").classList.toggle("active",phase===0);document.getElementById("endBtn").classList.toggle("active",phase===1);
 current=generate(activeTest,phase);
 document.getElementById("questions").innerHTML="<h3>"+t("Bài kiểm tra","Assessment")+": Level "+(activeTest+1)+" · "+t(phase?"Cuối năm":"Đầu năm",phase?"End of year":"Start of year")+"</h3>"+current.map((q,i)=>'<div class="question"><div class="qid">'+String(i+1).padStart(2,"0")+'</div><div><label for="a'+i+'">'+q[language]+'</label><input id="a'+i+'" type="number" step="any" autocomplete="off" aria-label="'+t("Đáp án số","Numeric answer")+'"></div></div>').join("");
 document.getElementById("feedback").replaceChildren();
}
function grade(e){
 e.preventDefault();let score=0;
 const out=current.map((q,i)=>{const el=document.getElementById("a"+i),raw=el.value.trim(),val=Number(raw),ok=raw!==""&&Number.isFinite(val)&&Math.abs(val-q.answer)<1e-9;if(ok)score++;return '<li><strong>'+q.id+': '+(ok?t("Đúng","Correct"):t("Cần xem lại","Review"))+'</strong> — '+t("Đáp án","Answer")+': '+q.answer+'. '+q["ex"+(language==="vi"?"vi":"en")]+'</li>';});
 document.getElementById("feedback").innerHTML='<div class="result"><h3>'+t("Kết quả","Result")+': '+score+'/20</h3><p>'+t("Kết quả chỉ dùng để định hướng luyện tập; đáp án được kiểm tra trên thiết bị.","Results are formative; answers are graded locally.")+'</p><ol>'+out.join("")+'</ol><p><a href="/truongchuyen/lienhe/?service=MATH-SPECIAL&topic=L'+(activeTest+1)+'&lang='+language+'#inquiry">'+t("Hỏi giáo viên về bài khó","Ask a teacher about a difficult question")+'</a></p></div>';
 document.getElementById("feedback").scrollIntoView({behavior:"smooth"});
}
document.getElementById("vi").addEventListener("click",()=>{language="vi";localize();renderLevels();renderBooks();renderQuiz();});
document.getElementById("en").addEventListener("click",()=>{language="en";localize();renderLevels();renderBooks();renderQuiz();});
document.getElementById("startBtn").addEventListener("click",()=>{phase=0;renderQuiz()});
document.getElementById("endBtn").addEventListener("click",()=>{phase=1;renderQuiz()});
document.getElementById("resetBtn").addEventListener("click",renderQuiz);
document.getElementById("testForm").addEventListener("submit",grade);
localize();renderLevels();renderBooks();renderQuiz();
