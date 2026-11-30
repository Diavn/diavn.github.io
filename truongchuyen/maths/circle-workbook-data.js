/* A01-C02-S3: author-created bilingual open-response workbook, 20 exercises.
 * Mathematically aligned to the separately compiled original LaTeX book.
 * No third-party scanned problems or diagrams are reproduced. */
(function(){
"use strict";
const M=x=>"\\("+x+"\\)";
const Q=(i,L,code,en,vi,solutionEn,solutionVi)=>({
 id:"C02-S3-E"+String(i).padStart(2,"0"),level:L,concept:code,en,vi,solutionEn,solutionVi
});
const c="GEO-CIRC-CHORD-01",t="GEO-CIRC-TANGENT-01",a="GEO-CIRC-SEGMENT-01",q="GEO-CIRC-CHORD-ANGLE-01";
const items=[
Q(1,2,c,"A radius-"+M("13")+" circle has a chord at distance "+M("5")+" from its centre. Find the chord length.",
"Đường tròn bán kính "+M("13")+" có một dây cách tâm "+M("5")+". Tính độ dài dây.",
"The perpendicular bisects the chord. Half-length "+M("\\ell=\\sqrt{13^2-5^2}=12")+", so "+M("AB=2\\ell=24")+".",
"Đường vuông góc từ tâm chia đôi dây. Nửa dây "+M("\\ell=\\sqrt{13^2-5^2}=12")+", do đó "+M("AB=24")+"."),

Q(2,2,c,"A chord is "+M("16")+" units long in a radius-"+M("10")+" circle. Find its distance from the centre.",
"Trong đường tròn bán kính "+M("10")+", dây dài "+M("16")+". Tìm khoảng cách từ tâm đến dây.",
"The half-chord is "+M("8")+"; thus "+M("d=\\sqrt{10^2-8^2}=6")+".",
"Nửa dây bằng "+M("8")+", nên "+M("d=\\sqrt{10^2-8^2}=6")+"."),

Q(3,2,c,"A chord has length "+M("30")+" in a radius-"+M("17")+" circle. Find the centre-to-chord distance.",
"Dây dài "+M("30")+" trong đường tròn bán kính "+M("17")+". Tính khoảng cách đến tâm.",
"By the right triangle at the chord midpoint, "+M("d=\\sqrt{17^2-15^2}=8")+".",
"Áp dụng Pythagore tại trung điểm dây: "+M("d=\\sqrt{17^2-15^2}=8")+"."),

Q(4,2,c,"A chord has length "+M("12")+" and lies "+M("8")+" units from the centre. Find the radius.",
"Dây dài "+M("12")+" và cách tâm "+M("8")+". Tính bán kính.",
"Half-chord "+M("6")+" and distance "+M("8")+" form perpendicular legs: "+M("R=\\sqrt{6^2+8^2}=10")+".",
"Nửa dây "+M("6")+" và khoảng cách "+M("8")+" là hai cạnh góc vuông: "+M("R=\\sqrt{6^2+8^2}=10")+"."),

Q(5,3,c,"In the same radius-"+M("13")+" circle, two chords lie at distances "+M("5")+" and "+M("12")+". Find the ratio of their lengths.",
"Trong cùng đường tròn bán kính "+M("13")+", hai dây lần lượt cách tâm "+M("5")+" và "+M("12")+". Tính tỉ số độ dài.",
"The chords have lengths "+M("2\\sqrt{169-25}=24")+" and "+M("2\\sqrt{169-144}=10")+". Their ratio is "+M("12:5")+".",
"Hai dây dài "+M("2\\sqrt{169-25}=24")+" và "+M("2\\sqrt{169-144}=10")+". Tỉ số bằng "+M("12:5")+"."),

Q(6,2,t,"Two tangents from the same external point "+M("P")+" touch at "+M("A,B")+". If "+M("PA=15")+", find "+M("PB")+".",
"Tiếp tuyến từ cùng điểm ngoài "+M("P")+" chạm tại "+M("A,B")+". Biết "+M("PA=15")+", tìm "+M("PB")+".",
"Right-triangle congruence gives equal tangent segments, so "+M("PB=PA=15")+".",
"Hai tam giác vuông tương ứng bằng nhau, nên "+M("PB=PA=15")+"."),

Q(7,2,t,"A circle has radius "+M("5")+" and tangent "+M("PT=12")+". Determine "+M("OP")+".",
"Đường tròn bán kính "+M("5")+" có tiếp tuyến "+M("PT=12")+". Tính "+M("OP")+".",
"Because "+M("OT\\perp PT")+", "+M("OP=\\sqrt{5^2+12^2}=13")+".",
"Vì "+M("OT\\perp PT")+", suy ra "+M("OP=\\sqrt{5^2+12^2}=13")+"."),

Q(8,2,t,"An external point satisfies "+M("OP=25")+" for a circle of radius "+M("7")+". Find its tangent length.",
"Điểm ngoài có "+M("OP=25")+" đối với đường tròn bán kính "+M("7")+". Tính độ dài tiếp tuyến.",
"The right triangle gives "+M("PT=\\sqrt{25^2-7^2}=24")+".",
"Tam giác vuông cho "+M("PT=\\sqrt{25^2-7^2}=24")+"."),

Q(9,3,t,"Two tangents form angle "+M("\\angle APB=60^\\circ")+" at an external point. Find the smaller central angle "+M("\\angle AOB")+".",
"Hai tiếp tuyến tạo góc ngoài "+M("\\angle APB=60^\\circ")+". Tính góc ở tâm nhỏ "+M("\\angle AOB")+".",
"In quadrilateral "+M("OAPB")+" the angles at the tangent points are right; therefore "+M("\\angle AOB=180^\\circ-60^\\circ=120^\\circ")+".",
"Trong tứ giác "+M("OAPB")+" hai góc tại tiếp điểm vuông; suy ra "+M("\\angle AOB=180^\\circ-60^\\circ=120^\\circ")+"."),

Q(10,3,t,"A circle has radius "+M("10")+" and "+M("OP=26")+" for an external point. Find the sum of its two tangent segments.",
"Đường tròn bán kính "+M("10")+" có điểm ngoài thỏa "+M("OP=26")+". Tính tổng hai đoạn tiếp tuyến.",
"Each tangent is "+M("\\sqrt{26^2-10^2}=24")+". The two equal lengths sum to "+M("48")+".",
"Mỗi đoạn tiếp tuyến dài "+M("\\sqrt{26^2-10^2}=24")+". Hai đoạn có tổng "+M("48")+"."),

Q(11,3,a,"A radius-"+M("12")+" circle has a minor central angle "+M("60^\\circ")+". Determine the minor circular-segment area.",
"Viên phân nhỏ của đường tròn bán kính "+M("12")+" có góc ở tâm "+M("60^\\circ")+". Tính diện tích.",
"Sector: "+M("24\\pi")+"; central triangle: "+M("36\\sqrt3")+". Difference: "+M("S=24\\pi-36\\sqrt3")+".",
"Quạt tròn: "+M("24\\pi")+"; tam giác ở tâm: "+M("36\\sqrt3")+". Hiệu: "+M("S=24\\pi-36\\sqrt3")+"."),

Q(12,3,a,"Find the minor segment area for "+M("R=10")+" and "+M("\\theta=90^\\circ")+".",
"Tìm diện tích viên phân nhỏ khi "+M("R=10")+" và "+M("\\theta=90^\\circ")+".",
"The quarter-sector has area "+M("25\\pi")+"; the triangle has area "+M("50")+". Hence "+M("S=25\\pi-50")+".",
"Diện tích quạt một phần tư là "+M("25\\pi")+", tam giác bằng "+M("50")+". Vậy "+M("S=25\\pi-50")+"."),

Q(13,3,a,"Compute the minor segment area of a radius-"+M("6")+" circle for central angle "+M("120^\\circ")+".",
"Tính diện tích viên phân nhỏ bán kính "+M("6")+" với góc ở tâm "+M("120^\\circ")+".",
"Subtract triangle from sector: "+M("S=12\\pi-\\frac12(36)\\sin120^\\circ=12\\pi-9\\sqrt3")+".",
"Lấy quạt tròn trừ tam giác: "+M("S=12\\pi-\\frac12(36)\\sin120^\\circ=12\\pi-9\\sqrt3")+"."),

Q(14,3,q,"With "+M("R=8")+" and minor central angle "+M("60^\\circ")+", find the chord length and segment area.",
"Với "+M("R=8")+" và góc ở tâm nhỏ "+M("60^\\circ")+", tính độ dài dây và diện tích viên phân.",
"The chord is "+M("2R\\sin30^\\circ=8")+". The segment area is "+M("S=\\frac{32\\pi}{3}-16\\sqrt3")+".",
"Dây dài "+M("2R\\sin30^\\circ=8")+". Diện tích viên phân là "+M("S=\\frac{32\\pi}{3}-16\\sqrt3")+"."),

Q(15,3,a,"Find the minor segment area for "+M("R=6")+" and "+M("\\theta=150^\\circ")+".",
"Tính diện tích viên phân nhỏ khi "+M("R=6")+" và "+M("\\theta=150^\\circ")+".",
"Sector area "+M("15\\pi")+", triangle area "+M("9")+". Thus "+M("S=15\\pi-9")+".",
"Quạt tròn có diện tích "+M("15\\pi")+", tam giác bằng "+M("9")+". Vậy "+M("S=15\\pi-9")+"."),

Q(16,4,a,"A radius-"+M("6")+" minor segment subtends "+M("60^\\circ")+". If the radius doubles, determine the new segment area.",
"Viên phân nhỏ bán kính "+M("6")+" chắn "+M("60^\\circ")+". Khi gấp đôi bán kính, diện tích mới bằng bao nhiêu?",
"Initially "+M("S_1=6\\pi-9\\sqrt3")+". Areas scale by the square of the radius ratio; hence "+M("S_2=4S_1=24\\pi-36\\sqrt3")+".",
"Ban đầu "+M("S_1=6\\pi-9\\sqrt3")+". Diện tích tỉ lệ với bình phương tỉ lệ bán kính: "+M("S_2=4S_1=24\\pi-36\\sqrt3")+"."),

Q(17,4,t,"Prove synthetically that the two tangent segments from one point outside a circle are equal.",
"Chứng minh hình học thuần túy rằng hai đoạn tiếp tuyến từ một điểm ngoài đến đường tròn bằng nhau.",
"The radii to the tangent points are perpendicular to both tangents. Right triangles "+M("OAP,OBP")+" have common hypotenuse "+M("OP")+" and legs "+M("OA=OB")+". Hypotenuse–leg congruence yields "+M("PA=PB")+".",
"Hai bán kính tại tiếp điểm vuông góc hai tiếp tuyến. Hai tam giác vuông "+M("OAP,OBP")+" có cạnh huyền chung "+M("OP")+" và "+M("OA=OB")+". Theo cạnh huyền–cạnh góc vuông, "+M("PA=PB")+"."),

Q(18,4,c,"Prove that the centre-perpendicular to a chord bisects that chord, and derive a length formula.",
"Chứng minh đường vuông góc từ tâm chia đôi dây và thiết lập công thức độ dài.",
"Let "+M("M")+" be the foot from "+M("O")+" onto chord "+M("AB")+". Congruent right triangles "+M("OMA,OMB")+" give "+M("AM=MB")+". Then "+M("AM^2=R^2-d^2")+", so "+M("AB=2\\sqrt{R^2-d^2}")+".",
"Gọi "+M("M")+" là chân đường vuông góc từ "+M("O")+" đến dây "+M("AB")+". Hai tam giác vuông "+M("OMA,OMB")+" bằng nhau nên "+M("AM=MB")+". Do đó "+M("AM^2=R^2-d^2")+", suy ra "+M("AB=2\\sqrt{R^2-d^2}")+"."),

Q(19,4,c,"Without calculus, prove that a nondegenerate chord closer to the centre is longer than one farther away.",
"Không dùng đạo hàm, chứng minh dây không suy biến gần tâm hơn thì dài hơn dây xa tâm.",
"For "+M("0\\le d_1<d_2<R")+", "+M("L(d)^2=4(R^2-d^2)")+" gives "+M("L(d_1)^2>L(d_2)^2")+". As both lengths are positive, "+M("L(d_1)>L(d_2)")+".",
"Với "+M("0\\le d_1<d_2<R")+", công thức "+M("L(d)^2=4(R^2-d^2)")+" cho "+M("L(d_1)^2>L(d_2)^2")+". Vì hai độ dài dương, "+M("L(d_1)>L(d_2)")+"."),

Q(20,4,a,"An ideal circular optical aperture has radius "+M("10\\,\\mathrm{cm}")+" and a chord subtending "+M("60^\\circ")+". Determine the circular cap area; explain why sector-only counting overestimates.",
"Khẩu độ quang học lý tưởng hình tròn bán kính "+M("10\\,\\mathrm{cm}")+" bị chắn bởi dây tạo góc ở tâm "+M("60^\\circ")+". Tính diện tích viên phân và giải thích việc lấy quạt tròn sẽ tính thừa.",
"The sector is "+M("\\frac{50\\pi}{3}\\,\\mathrm{cm}^2")+" and the central triangle is "+M("25\\sqrt3\\,\\mathrm{cm}^2")+". The circular cap is "+M("\\frac{50\\pi}{3}-25\\sqrt3\\,\\mathrm{cm}^2")+". Sector-only counting overestimates by that triangular area.",
"Quạt tròn có diện tích "+M("\\frac{50\\pi}{3}\\,\\mathrm{cm}^2")+" còn tam giác ở tâm bằng "+M("25\\sqrt3\\,\\mathrm{cm}^2")+". Diện tích viên phân là "+M("\\frac{50\\pi}{3}-25\\sqrt3\\,\\mathrm{cm}^2")+". Chỉ dùng diện tích quạt sẽ tính thừa phần tam giác.")
];
if(items.length!==20||new Set(items.map(x=>x.id)).size!==20)throw Error("Wrong exercises");
window.VTALENT_CIRCLE_WORKBOOK={edition:"2026-11-30",authorEn:"Dr. Dang Minh Tuan",authorVi:"TS. Đặng Minh Tuấn",parts:[{
id:"A01-C02-S3",titleEn:"Tangency, Chord Distance and Circular Segments",titleVi:"Tiếp tuyến, khoảng cách đến dây và viên phân tròn",
prereq:[c,t,a,q],questions:items
}]};
})();