/* A01-C03-S2 authored EN/VI open proof workbook; TeX versions remain author-only. */
window.VTALENT_TRANSFORMATION_WORKBOOK={
  "edition": "2026-12-01",
  "authorEn": "Dr. Dang Minh Tuan",
  "authorVi": "TS. Đặng Minh Tuấn",
  "parts": [
    {
      "id": "A01-C03-S2",
      "titleEn": "Homothety, Rotation and Transformation Strategy",
      "titleVi": "Phép vị tự, phép quay và chiến lược biến hình",
      "prereq": [
        "GEO-SIM-01",
        "GEO-TRANS-ROT-01"
      ],
      "questions": [
        {
          "id": "C03-S2-E01",
          "concept": "GEO-TRF-HOM-01",
          "level": 2,
          "en": "Let O=(0,0), A=(2,−3). Find the image under H(O,3).",
          "vi": "Cho O=(0,0), A=(2,−3). Tìm ảnh qua H(O,3).",
          "solutionEn": "Multiply the vector OA by 3. The image is (6,−9).",
          "solutionVi": "Nhân vectơ OA với 3, được ảnh (6,−9)."
        },
        {
          "id": "C03-S2-E02",
          "concept": "GEO-TRF-HOM-01",
          "level": 2,
          "en": "The centre is C=(1,2), k=2, and A=(3,5). Find the image.",
          "vi": "Tâm C=(1,2), k=2, A=(3,5). Tìm ảnh.",
          "solutionEn": "Use C+2(A−C)=(1,2)+2(2,3)=(5,8).",
          "solutionVi": "Dùng C+2(A−C)=(1,2)+2(2,3)=(5,8)."
        },
        {
          "id": "C03-S2-E03",
          "concept": "GEO-TRF-SCALE-01",
          "level": 2,
          "en": "A triangle has side lengths 6,8,10. Under k=−3/2 find the new perimeter and area factor.",
          "vi": "Tam giác có cạnh 6,8,10. Qua k=−3/2, tìm chu vi mới và hệ số diện tích.",
          "solutionEn": "The original perimeter is 24; multiplying by |k|=3/2 gives 36. The area factor is k²=9/4.",
          "solutionVi": "Chu vi gốc là 24, nhân |k|=3/2 được 36. Diện tích nhân k²=9/4."
        },
        {
          "id": "C03-S2-E04",
          "concept": "GEO-TRF-MID-01",
          "level": 2,
          "en": "Prove the midpoint theorem MN∥BC and MN=BC/2 in triangle ABC.",
          "vi": "Chứng minh định lý đường trung bình MN∥BC và MN=BC/2 trong tam giác ABC.",
          "solutionEn": "The homothety with centre A and factor 1/2 maps B to M and C to N, preserving parallel directions and scaling lengths by 1/2.",
          "solutionVi": "Phép vị tự tâm A tỉ số 1/2 biến B thành M và C thành N, giữ phương song song và nhân độ dài 1/2."
        },
        {
          "id": "C03-S2-E05",
          "concept": "GEO-TRF-ROT-01",
          "level": 2,
          "en": "Rotate P=(5,−2) through +90° about the origin.",
          "vi": "Quay P=(5,−2) góc +90° quanh gốc.",
          "solutionEn": "The quarter-turn rule (x,y)→(−y,x) yields P′=(2,5). Both squared distances to the origin are 29.",
          "solutionVi": "Quy tắc (x,y)→(−y,x) cho P′=(2,5). Hai bình phương khoảng cách tới gốc đều là 29."
        },
        {
          "id": "C03-S2-E06",
          "concept": "GEO-TRF-HOM-01",
          "level": 3,
          "en": "A=(3,0), A′=(7,2), C=(1,−1). Find the signed homothety factor.",
          "vi": "Biết A=(3,0), A′=(7,2), C=(1,−1). Tìm tỉ số vị tự có dấu.",
          "solutionEn": "A−C=(2,1) and A′−C=(6,3)=3(A−C); hence k=3.",
          "solutionVi": "A−C=(2,1), A′−C=(6,3)=3(A−C); vậy k=3."
        },
        {
          "id": "C03-S2-E07",
          "concept": "GEO-TRF-SCALE-01",
          "level": 3,
          "en": "Under H(O,−2) with O=(0,0), map the circle of centre (2,−4), radius 5.",
          "vi": "Dưới H(O,−2) tâm gốc, tìm ảnh đường tròn tâm (2,−4), bán kính 5.",
          "solutionEn": "The centre maps to (−4,8) and the radius becomes |−2|·5=10; equation (x+4)²+(y−8)²=100.",
          "solutionVi": "Tâm biến thành (−4,8), bán kính |−2|·5=10; phương trình (x+4)²+(y−8)²=100."
        },
        {
          "id": "C03-S2-E08",
          "concept": "GEO-TRF-ROT-01",
          "level": 3,
          "en": "Rotate X=(4,2) by +90° around C=(1,2), explaining each step.",
          "vi": "Quay X=(4,2) góc +90° quanh C=(1,2), trình bày từng bước.",
          "solutionEn": "Subtract C to obtain (3,0), rotate to (0,3), add C, giving X′=(1,5).",
          "solutionVi": "Trừ tâm được (3,0), quay thành (0,3), cộng lại C được X′=(1,5)."
        },
        {
          "id": "C03-S2-E09",
          "concept": "GEO-TRF-INV-01",
          "level": 3,
          "en": "Prove signed homothety with k=−2 preserves planar orientation.",
          "vi": "Chứng minh vị tự k=−2 bảo toàn định hướng mặt phẳng.",
          "solutionEn": "An oriented triangle has determinant det(B−A,C−A). Its image has determinant k² det(B−A,C−A)=4 det(B−A,C−A), so the sign is preserved.",
          "solutionVi": "Định thức tam giác có hướng là det(B−A,C−A). Ảnh có định thức k² det(B−A,C−A)=4 det(B−A,C−A), nên dấu không đổi."
        },
        {
          "id": "C03-S2-E10",
          "concept": "GEO-TRF-COMP-01",
          "level": 3,
          "en": "Apply a +90° origin rotation, then H(O,−2), to P=(1,3).",
          "vi": "Quay P=(1,3) góc +90° quanh gốc rồi vị tự H(O,−2).",
          "solutionEn": "Rotation gives (−3,1), then multiplication by −2 gives (6,−2). The two operations commute about the common origin.",
          "solutionVi": "Quay được (−3,1), tiếp tục nhân −2 được (6,−2). Hai phép giao hoán khi cùng tâm gốc."
        },
        {
          "id": "C03-S2-E11",
          "concept": "GEO-TRF-SCALE-01",
          "level": 3,
          "en": "The image area under k=2/3 is 20. Find the original area.",
          "vi": "Diện tích ảnh qua k=2/3 là 20. Tìm diện tích ban đầu.",
          "solutionEn": "For original S, 20=(2/3)² S=4S/9. Hence S=45.",
          "solutionVi": "Đặt diện tích gốc S, ta có 20=(2/3)²S=4S/9, nên S=45."
        },
        {
          "id": "C03-S2-E12",
          "concept": "GEO-TRF-STEM-01",
          "level": 3,
          "en": "An ideal robot applies X′=R90 X+(3,−2). Find the image of (2,1) and prove distances remain unchanged.",
          "vi": "Robot lý tưởng biến X′=R90 X+(3,−2). Tìm ảnh (2,1) và chứng minh bảo toàn khoảng cách.",
          "solutionEn": "R90(2,1)=(−1,2), then add (3,−2), giving (2,0). Between any two points, the translation cancels and the orthogonal rotation preserves vector norms.",
          "solutionVi": "R90(2,1)=(−1,2), cộng (3,−2) được (2,0). Hiệu hai ảnh không chứa tịnh tiến, còn phép quay trực giao giữ chuẩn vectơ."
        },
        {
          "id": "C03-S2-E13",
          "concept": "GEO-TRF-COMP-01",
          "level": 4,
          "en": "Prove that half-turns about distinct U and V, in this order, compose to a translation.",
          "vi": "Chứng minh hai đối xứng tâm U rồi V khác nhau hợp thành tịnh tiến.",
          "solutionEn": "T_U(X)=2U−X, T_V(X)=2V−X, so T_V(T_U(X))=2V−(2U−X)=X+2(V−U). The vector does not depend on X.",
          "solutionVi": "T_U(X)=2U−X, T_V(X)=2V−X, nên T_V(T_U(X))=2V−(2U−X)=X+2(V−U), không phụ thuộc X."
        },
        {
          "id": "C03-S2-E14",
          "concept": "GEO-TRF-OLY-01",
          "level": 4,
          "en": "A=(0,0), B=(2,0), C=(1,√3). Prove ABC is equilateral using rotation.",
          "vi": "A=(0,0), B=(2,0), C=(1,√3). Chứng minh ABC đều bằng phép quay.",
          "solutionEn": "The +60° rotation about A maps B to C. It preserves AB=AC=2; the cosine rule for their 60° included angle gives BC²=4, hence BC=2.",
          "solutionVi": "Quay +60° quanh A biến B thành C và bảo toàn AB=AC=2; theo cosin với góc 60°, BC²=4 nên BC=2."
        },
        {
          "id": "C03-S2-E15",
          "concept": "GEO-TRF-HOM-01",
          "level": 4,
          "en": "A=(1,2)→A′=(4,8) and B=(3,1)→B′=(10,5) under one homothety. Find k and its centre.",
          "vi": "Một vị tự biến A=(1,2)→A′=(4,8), B=(3,1)→B′=(10,5). Tìm k và tâm.",
          "solutionEn": "From B′−A′=3(B−A), obtain k=3. Since A′=3A−2O, O=(3A−A′)/2=(−1/2,−1). Substituting B verifies this centre.",
          "solutionVi": "Từ B′−A′=3(B−A) suy ra k=3. Vì A′=3A−2O, O=(3A−A′)/2=(−1/2,−1). Thế B để kiểm tra."
        },
        {
          "id": "C03-S2-E16",
          "concept": "GEO-TRF-INV-01",
          "level": 4,
          "en": "Prove the rotation matrix Rθ is an isometry using RθᵀRθ=I.",
          "vi": "Chứng minh ma trận quay Rθ là đẳng cự bằng RθᵀRθ=I.",
          "solutionEn": "With c=cosθ,s=sinθ, Rθ has rows (c,−s),(s,c). Matrix multiplication gives RθᵀRθ=(c²+s²)I=I; therefore ||Rθ(X−Y)||=||X−Y||.",
          "solutionVi": "Đặt c=cosθ,s=sinθ, hai hàng Rθ là (c,−s),(s,c). Nhân được RθᵀRθ=(c²+s²)I=I; suy ra ||Rθ(X−Y)||=||X−Y||."
        },
        {
          "id": "C03-S2-E17",
          "concept": "GEO-TRF-COMP-01",
          "level": 4,
          "en": "Rewrite H(O,−2)∘R90 as a positive scaling followed by one rotation about O.",
          "vi": "Viết H(O,−2)∘R90 thành vị tự dương và một phép quay quanh O.",
          "solutionEn": "For vector v, −2R90v=2R180R90v=2R270v. Thus it is scaling by 2 and rotating +270° (equivalently −90°).",
          "solutionVi": "Với v, −2R90v=2R180R90v=2R270v. Do đó là vị tự tỉ số dương 2 và quay +270° (hoặc −90°)."
        },
        {
          "id": "C03-S2-E18",
          "concept": "GEO-TRF-STEM-01",
          "level": 4,
          "en": "A CAD drawing of area 80 cm² is enlarged by k=1.5. Find the new area and give a calibration limitation.",
          "vi": "Bản vẽ CAD diện tích 80 cm² phóng theo k=1.5. Tìm diện tích mới và nêu hạn chế hiệu chuẩn.",
          "solutionEn": "Area becomes 80(1.5)²=180 cm². Real robotics also requires matched coordinate frames, units, and accounting for measurement distortion.",
          "solutionVi": "Diện tích mới 80(1.5)²=180 cm². Robot thực còn cần thống nhất hệ tọa độ, đơn vị và kiểm soát méo đo đạc."
        },
        {
          "id": "C03-S2-E19",
          "concept": "GEO-TRF-OLY-01",
          "level": 4,
          "en": "A point P is rotated +60° about A to Q. Prove AP=AQ and, for P≠A, PQ=AP.",
          "vi": "Điểm P quay +60° quanh A thành Q. Chứng minh AP=AQ và khi P≠A thì PQ=AP.",
          "solutionEn": "Rotation preserves distance, so AP=AQ. For P≠A the included angle PAQ is 60°. The cosine rule gives PQ²=AP²+AQ²−2AP·AQ cos60°=AP². When P=A the angle is undefined.",
          "solutionVi": "Quay bảo toàn khoảng cách nên AP=AQ. Khi P≠A, góc PAQ bằng 60°. Theo cosin PQ²=AP²+AQ²−2AP·AQ cos60°=AP². Khi P=A góc không xác định."
        },
        {
          "id": "C03-S2-E20",
          "concept": "GEO-TRF-INV-01",
          "level": 4,
          "en": "For f(X)=Rθ X+t, prove the oriented area of a nondegenerate ordered triangle ABC remains unchanged.",
          "vi": "Với f(X)=Rθ X+t, chứng minh diện tích có hướng của tam giác ABC có thứ tự, không suy biến, không đổi.",
          "solutionEn": "Translation cancels from edge differences; the oriented double area becomes det(Rθ(B−A),Rθ(C−A))=det(Rθ)det(B−A,C−A)=det(B−A,C−A).",
          "solutionVi": "Tịnh tiến triệt tiêu trong các hiệu cạnh; hai lần diện tích có hướng biến thành det(Rθ(B−A),Rθ(C−A))=det(Rθ)det(B−A,C−A)=det(B−A,C−A)."
        }
      ]
    }
  ]
};
