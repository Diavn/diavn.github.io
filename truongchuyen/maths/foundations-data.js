/* Bilingual original teaching adaptations; topic connections to source indicated without reproducing source statements. */
window.VTALENT_FOUNDATIONS={
  "edition": "1.1 · 2026-11-29",
  "status": "Four online bilingual original teaching adaptations: G01, G02, G03, G04. Internal mathematics review only; no reproduction of source problem text.",
  "chapters": [
    {
      "id": "G01",
      "primary": 2,
      "levels": [
        1,
        2
      ],
      "title": "Story Logic: Assignments and Constraints",
      "titleVi": "Logic kể chuyện: phép gán và điều kiện ràng buộc",
      "source": "Pedagogical manuscript G01, 7 pages; informed by the structure of N. V. Gorbachev's Olympiad collection, Vietnamese translation by Nguyễn Hữu Điển. The exercises below are newly authored.",
      "outcomes": {
        "vi": [
          "Dịch một câu chuyện thành các điều kiện rõ ràng.",
          "Loại trừ khả năng bằng bảng và tránh suy đoán chưa có căn cứ.",
          "Kiểm tra một nghiệm có thỏa tất cả điều kiện và có duy nhất không."
        ],
        "en": [
          "Translate a narrative into explicit constraints.",
          "Use an exclusion table without unsupported guesses.",
          "Check both feasibility and uniqueness of a proposed assignment."
        ]
      },
      "lessons": [
        {
          "id": "G01-S1",
          "levels": [
            1,
            2
          ],
          "titleVi": "Từ câu chuyện đến các lựa chọn",
          "titleEn": "From a story to possible choices",
          "vi": "Nếu ba bạn cùng chọn ba nhiệm vụ khác nhau, mỗi bạn phải nhận đúng một nhiệm vụ và không nhiệm vụ nào được dùng hai lần. Hãy viết các dữ kiện không được phép trước khi suy luận.",
          "en": "When three people receive three distinct tasks, every person receives exactly one task and no task is repeated. Record prohibitions before making deductions.",
          "math": "\\(f:P\\to R\\) là phép gán; nếu mỗi vai trò xuất hiện đúng một lần thì đây là một song ánh."
        },
        {
          "id": "G01-S2",
          "levels": [
            1,
            2
          ],
          "titleVi": "Bảng loại trừ ba trạng thái",
          "titleEn": "Three-state exclusion tables",
          "vi": "Dấu × nghĩa là đã chứng minh không thể; dấu ✓ nghĩa là đã chứng minh bắt buộc; ô trống nghĩa là còn có thể. Không được biến ô trống thành ✓ chỉ vì mong muốn có một đáp án.",
          "en": "A cross means proven impossible, a tick means proven forced, and a blank means still possible. A blank cell cannot be turned into a tick merely because a unique answer is expected.",
          "math": "\\(\\text{possible}\\neq\\text{proved}\\)."
        },
        {
          "id": "G01-S3",
          "levels": [
            2
          ],
          "titleVi": "Khả thi và tính duy nhất",
          "titleEn": "Feasibility and uniqueness",
          "vi": "Bài toán có thể không có nghiệm, có một nghiệm, hoặc nhiều nghiệm. Một lời giải hợp lệ cần kiểm tra tất cả ràng buộc. Muốn chứng minh duy nhất, phải chỉ ra mọi lựa chọn khác đều bị loại.",
          "en": "A puzzle may have zero, one or multiple solutions. Verify every constraint, then rule out all other assignments before claiming uniqueness.",
          "math": "\\(n!\\) là số song ánh của \\(n\\) người sang \\(n\\) vai trò khi chưa có điều kiện."
        }
      ],
      "theorem": {
        "nameVi": "Nguyên tắc ứng viên bắt buộc",
        "nameEn": "Forced-candidate principle",
        "vi": "Trong một phép gán một-một, nếu một người chỉ còn đúng một nhiệm vụ hợp lệ thì người đó buộc nhận nhiệm vụ ấy. Tương tự nếu một nhiệm vụ chỉ còn một người có thể nhận, việc gán ấy là bắt buộc.",
        "en": "In a one-to-one assignment, if a person has only one permitted remaining role, that role is forced. Likewise, if a required role has only one permissible person, that assignment is forced.",
        "proofVi": "Một lựa chọn khác sẽ vi phạm điều kiện cho phép hoặc khiến nhiệm vụ bắt buộc không được giao.",
        "proofEn": "Any alternative would violate an allowed-role constraint or leave a required role unassigned."
      },
      "examples": [
        {
          "levels": [
            1
          ],
          "nameVi": "Ba bạn, ba môn học",
          "nameEn": "Three students and three subjects",
          "qVi": "An, Bình và Chi chọn Toán, Vật lý, Hóa học, mỗi môn có một bạn. Bình chọn Vật lý; An không chọn Toán; Chi không chọn Hóa. Ai chọn Toán?",
          "qEn": "An, Binh and Chi choose Mathematics, Physics and Chemistry, one subject each. Binh chooses Physics; An does not choose Mathematics; Chi does not choose Chemistry. Who chooses Mathematics?",
          "solVi": "Bình nhận Vật lý. An không thể là Toán và Vật lý nên nhận Hóa. Do đó Chi nhận Toán. Mỗi điều kiện đều được thỏa mãn.",
          "solEn": "Binh has Physics. An cannot have Mathematics or Physics, hence has Chemistry. Chi therefore has Mathematics. All constraints are satisfied."
        },
        {
          "levels": [
            1,
            2
          ],
          "nameVi": "Trật tự trên một hàng",
          "nameEn": "A queue with a fixed order",
          "qVi": "Dũng đứng đầu hàng bốn bạn. An đứng trước Bình, Bình đứng trước Chi. Hãy xác định thứ tự.",
          "qEn": "Dung is first in a queue of four. An stands before Binh, and Binh before Chi. Determine the order.",
          "solVi": "Sau Dũng còn ba vị trí. Quan hệ An < Bình < Chi buộc thứ tự Dũng–An–Bình–Chi; không còn hoán vị nào khác.",
          "solEn": "Three positions remain after Dung. The constraints An < Binh < Chi force the order Dung–An–Binh–Chi."
        },
        {
          "levels": [
            2
          ],
          "nameVi": "Đếm các phép gán còn khả thi",
          "nameEn": "Counting feasible assignments",
          "qVi": "Ba bạn A,B,C nhận ba màu đỏ, xanh, vàng khác nhau. A không nhận đỏ. Không có điều kiện khác. Có bao nhiêu cách?",
          "qEn": "Three students A, B, C receive distinct red, blue, yellow badges. A cannot receive red. How many assignments remain?",
          "solVi": "A có 2 lựa chọn màu. Với mỗi lựa chọn của A, B có 2 và C có 1. Tổng cộng 2×2×1=4.",
          "solEn": "A has two choices; after A is assigned, B has two choices and C one. Therefore 2×2×1=4."
        },
        {
          "levels": [
            2
          ],
          "nameVi": "Điều kiện cần về số lựa chọn",
          "nameEn": "A necessary matching condition",
          "qVi": "Ba bạn đều chỉ được chọn một trong hai bộ dụng cụ X hoặc Y; mỗi dụng cụ chỉ cấp cho một bạn. Có thể cấp đủ cho ba bạn?",
          "qEn": "Three students may each choose only kit X or kit Y; each kit can be allocated to one student. Can all three receive a kit?",
          "solVi": "Không. Chỉ có 2 bộ dụng cụ cho 3 bạn. Theo nguyên lý Dirichlet, ít nhất hai bạn sẽ cần chung một bộ, trái yêu cầu.",
          "solEn": "No. There are only two permissible kits for three students; two students must need the same kit, contradicting one-to-one allocation."
        }
      ],
      "exercises": [
        [
          "Ba bạn A,B,C chọn ba số 1,2,3 khác nhau. A nhận 1, B không nhận 2. C nhận số nào?",
          "Three students A,B,C receive distinct numbers 1,2,3. A has 1; B does not have 2. Which number does C have?",
          "2",
          "A nhận 1 nên B và C nhận 2,3. B không nhận 2 nên B=3, C=2.",
          "Since A=1, B and C have 2,3. B cannot have 2, so B=3 and C=2.",
          1
        ],
        [
          "Bốn bạn xếp hàng: D đứng đầu, A trước B, B trước C. Ai đứng thứ ba?",
          "Four students queue: D is first, A before B, B before C. Who is third?",
          "B",
          "Chỉ có thứ tự D–A–B–C nên B đứng thứ ba.",
          "The unique order is D–A–B–C, so B is third.",
          1
        ],
        [
          "Có ba bạn và ba chiếc mũ đỏ, xanh, vàng phân biệt; mỗi người nhận một chiếc. Có bao nhiêu cách?",
          "Three people receive three distinct red, blue, yellow hats, one each. How many assignments?",
          "6",
          "Chọn mũ của bạn thứ nhất: 3 cách; thứ hai: 2; thứ ba: 1. Tổng 6.",
          "There are 3×2×1=6 assignments.",
          1
        ],
        [
          "A,B,C cùng chọn Toán, Lý, Hóa khác nhau. A không chọn Toán, B chọn Lý. C có thể chọn môn gì nếu A chọn Hóa?",
          "A,B,C choose distinct Maths, Physics, Chemistry. A avoids Maths, B takes Physics. Which subject does C take if A has Chemistry?",
          "Toán",
          "Môn còn lại duy nhất cho C là Toán.",
          "The remaining subject for C is Mathematics.",
          1
        ],
        [
          "Một bạn chỉ có thể chọn màu đỏ. Có thể tự ý gán bạn ấy màu xanh chỉ vì bảng còn trống? Trả lời Có/Không.",
          "A student is allowed only red. Can an empty table cell justify assigning blue? Answer Yes/No.",
          "Không",
          "Ô trống không chứng minh hợp lệ; phải tuân thủ điều kiện màu đỏ.",
          "A blank cell does not override the red-only rule.",
          1
        ],
        [
          "Có bốn nhiệm vụ riêng và bốn người, không điều kiện cấm. Có bao nhiêu cách giao một-một?",
          "Four distinct tasks are assigned one-to-one to four people, with no restrictions. How many assignments?",
          "24",
          "Số hoán vị 4!=24.",
          "There are 4!=24 bijections.",
          2
        ],
        [
          "Ba học sinh mỗi bạn có thể chọn chỉ A hoặc B, mỗi hoạt động nhận tối đa một bạn. Có thể xếp cả ba không?",
          "Three students can only choose activities A or B, each accepting at most one student. Can all be assigned?",
          "Không",
          "Ba người cần ba vị trí khác nhau nhưng chỉ có hai hoạt động hợp lệ.",
          "Three distinct assignments are needed, but only two slots exist.",
          2
        ],
        [
          "Ba vai trò R,S,T giao cho ba bạn A,B,C. A không nhận R; B không nhận T. Có bao nhiêu phép gán hợp lệ?",
          "Assign roles R,S,T to A,B,C. A cannot take R; B cannot take T. Count valid bijections.",
          "3",
          "Trong 6 hoán vị, A=R có 2; B=T có 2; cả hai điều kiện vi phạm cùng lúc có 1; hợp lệ 6−2−2+1=3.",
          "Among six bijections, two have A=R, two have B=T and one violates both; 6−2−2+1=3.",
          2
        ],
        [
          "Một bài có hai đáp án cùng thỏa mọi điều kiện. Có thể kết luận nghiệm duy nhất?",
          "Two different assignments both satisfy every clue. Is the solution unique?",
          "Không",
          "Có hai nghiệm khác nhau nên không thể duy nhất.",
          "Two distinct valid assignments disprove uniqueness.",
          2
        ],
        [
          "A và B được giao hai công việc riêng X,Y. A không được X. Giao nhiệm vụ cho B.",
          "A and B receive distinct tasks X,Y. A cannot receive X. Which task does B receive?",
          "X",
          "A nhận Y, nên B nhận X.",
          "A must receive Y, so B receives X.",
          1
        ],
        [
          "Trong 5 người và 5 vai trò riêng, người thứ nhất có đúng 2 vai trò cho phép. Nếu không hạn chế người khác, tối đa có bao nhiêu phép gán?",
          "Five people receive five distinct roles. The first person has only two allowed roles, with no constraints on the others. How many assignments?",
          "48",
          "2 lựa chọn cho người đầu; bốn vai trò còn lại phân cho bốn người theo 4!=24 cách, tổng 48.",
          "Two choices for the first person, then 4!=24 bijections for the rest: 48.",
          2
        ],
        [
          "Ba người A,B,C cần ba vai trò 1,2,3. A chỉ được 1; B chỉ được 1; C được 2 hoặc 3. Có tồn tại phép gán một-một?",
          "A,B,C need roles 1,2,3. A only permits 1; B only permits 1; C permits 2 or 3. Does a bijection exist?",
          "Không",
          "A và B cùng buộc nhận vai trò 1, trái điều kiện một-một.",
          "A and B both require role 1, violating one-to-one assignment.",
          2
        ]
      ]
    },
    {
      "id": "G03",
      "primary": 2,
      "levels": [
        1,
        2,
        3
      ],
      "title": "Pigeonhole Principle (Dirichlet)",
      "titleVi": "Nguyên lý Dirichlet: từ đếm đến chứng minh tồn tại",
      "source": "Pedagogical manuscript G03, 6 pages, related to the Gorbachev-inspired Dirichlet module; the new examples and graded exercises here are original.",
      "outcomes": {
        "vi": [
          "Nhận diện đúng đối tượng và các nhóm (ngăn kéo).",
          "Áp dụng nguyên lý Dirichlet cơ bản và dạng tổng quát.",
          "Giải thích tại sao một nhóm buộc phải chứa nhiều đối tượng.",
          "Tạo nhóm theo số dư và hình học."
        ],
        "en": [
          "Identify objects and genuine categories (boxes).",
          "Apply elementary and generalized pigeonhole principles.",
          "Justify the forced existence of a crowded category.",
          "Construct categories using remainders or geometry."
        ]
      },
      "lessons": [
        {
          "id": "G03-S1",
          "levels": [
            1
          ],
          "titleVi": "Đối tượng và ngăn kéo",
          "titleEn": "Objects and boxes",
          "vi": "13 học sinh và 12 tháng sinh là một ví dụ. Nếu mỗi tháng chứa nhiều nhất một người, tổng chỉ có thể là 12; mâu thuẫn. Vậy có một tháng ít nhất hai học sinh.",
          "en": "Thirteen people and twelve birth months form a typical example. If every month held at most one person, there would be at most twelve people, a contradiction.",
          "math": "\\(N>k\\Longrightarrow\\) một ngăn có ít nhất hai đối tượng."
        },
        {
          "id": "G03-S2",
          "levels": [
            2
          ],
          "titleVi": "Nguyên lý Dirichlet tổng quát",
          "titleEn": "Generalized pigeonhole principle",
          "vi": "Với N đối tượng chia vào k nhóm, nhóm đông nhất phải có ít nhất ⌈N/k⌉ đối tượng. Chứng minh bằng phản chứng: nếu mỗi nhóm ít hơn số ấy, tổng sẽ quá nhỏ.",
          "en": "Among N objects in k groups, some group contains at least ⌈N/k⌉ objects. Otherwise, counting the maximum allowed in every group gives a contradiction.",
          "math": "\\(\\max_j n_j\\ge\\left\\lceil\\frac Nk\\right\\rceil\\)."
        },
        {
          "id": "G03-S3",
          "levels": [
            2,
            3
          ],
          "titleVi": "Tạo ngăn kéo bằng số dư",
          "titleEn": "Residue-class pigeonholes",
          "vi": "Với n+1 số nguyên, có hai số cùng số dư khi chia n. Hiệu của chúng chia hết cho n. Đây là cách biến một phép đếm thành mệnh đề chia hết.",
          "en": "Among n+1 integers, two have the same remainder on division by n. Their difference is divisible by n; grouping by residues turns counting into divisibility.",
          "math": "\\(a\\equiv b\\pmod n\\Longrightarrow n\\mid(a-b)\\)."
        }
      ],
      "theorem": {
        "nameVi": "Nguyên lý phân bố tổng quát",
        "nameEn": "Generalized pigeonhole principle",
        "vi": "Với N đối tượng chia vào k nhóm không rỗng hoặc rỗng đều được, có một nhóm chứa ít nhất ⌈N/k⌉ đối tượng, với k≥1.",
        "en": "When N objects are assigned to k categories (empty categories allowed, k≥1), some category contains at least ⌈N/k⌉ objects.",
        "proofVi": "Giả sử mọi nhóm có nhiều nhất ⌈N/k⌉−1 đối tượng. Tổng khi đó không quá k(⌈N/k⌉−1)<N, mâu thuẫn.",
        "proofEn": "If each category had at most ⌈N/k⌉−1 objects, the total would be at most k(⌈N/k⌉−1)<N, a contradiction."
      },
      "examples": [
        {
          "levels": [
            1
          ],
          "nameVi": "Sinh nhật cùng tháng",
          "nameEn": "Shared birth month",
          "qVi": "Trong 13 học sinh, chứng minh có ít nhất hai em sinh cùng một tháng.",
          "qEn": "Prove that among 13 students, at least two were born in the same month.",
          "solVi": "12 tháng là 12 nhóm. Vì 13>12, theo Dirichlet có tháng chứa ít nhất hai học sinh.",
          "solEn": "The 12 months are the 12 categories. Since 13>12, at least one month contains two students."
        },
        {
          "levels": [
            1,
            2
          ],
          "nameVi": "Màu của viên bi",
          "nameEn": "Coloured marbles",
          "qVi": "Chọn 17 viên bi thuộc bốn màu. Chứng minh có ít nhất năm viên cùng màu.",
          "qEn": "Seventeen marbles come in four possible colours. Prove at least five share a colour.",
          "solVi": "Nếu mỗi màu có nhiều nhất 4 viên thì tổng không quá 16. Mâu thuẫn với 17.",
          "solEn": "If every colour had at most four marbles, there would be at most 16. Thus some colour appears at least five times."
        },
        {
          "levels": [
            2
          ],
          "nameVi": "Các lớp số dư",
          "nameEn": "Remainder classes",
          "qVi": "Chứng minh trong 11 số nguyên có hai số có hiệu chia hết cho 10.",
          "qEn": "Show that among any 11 integers, two have a difference divisible by 10.",
          "solVi": "Chỉ có 10 số dư khi chia 10. Hai trong 11 số có cùng số dư, nên hiệu chia hết cho 10.",
          "solEn": "There are ten remainder classes modulo 10. Two of eleven integers share a remainder, so their difference is a multiple of 10."
        },
        {
          "levels": [
            3
          ],
          "nameVi": "Khoảng cách trong hình vuông",
          "nameEn": "Distance in a square",
          "qVi": "Cho năm điểm trong hình vuông cạnh 2. Chứng minh có hai điểm cách nhau không quá √2.",
          "qEn": "Five points lie in a square of side length 2. Prove two are at distance at most √2.",
          "solVi": "Chia hình vuông thành bốn hình vuông con cạnh 1, quy ước điểm biên thuộc một ô. Hai trong năm điểm cùng ô. Đường chéo ô bằng √2.",
          "solEn": "Partition into four unit squares, assigning boundary points consistently. Two of the five points share a square, where the maximum distance is its diagonal √2."
        }
      ],
      "exercises": [
        [
          "Trong 8 viên kẹo có hai màu, ít nhất bao nhiêu viên cùng màu?",
          "Eight sweets have two possible colours. At least how many share a colour?",
          "4",
          "Theo Dirichlet, ⌈8/2⌉=4.",
          "At least ⌈8/2⌉=4.",
          1
        ],
        [
          "Trong 10 đôi tất thuộc 3 màu, nếu chỉ biết màu, ít nhất bao nhiêu chiếc cùng màu?",
          "Ten individual socks have one of three colours. At least how many share a colour?",
          "4",
          "⌈10/3⌉=4.",
          "At least ⌈10/3⌉=4.",
          1
        ],
        [
          "Có 13 học sinh và 12 tháng sinh. Có hai học sinh cùng tháng sinh không?",
          "There are 13 students and 12 birth months. Must two share a month?",
          "Có",
          "13>12 nên chắc chắn tồn tại một tháng trùng.",
          "Yes, because 13>12.",
          1
        ],
        [
          "Có 7 con chim trong 3 lồng. Có ít nhất bao nhiêu con chung một lồng?",
          "Seven birds are in three cages. At least how many share a cage?",
          "3",
          "⌈7/3⌉=3.",
          "At least ⌈7/3⌉=3.",
          1
        ],
        [
          "Để bảo đảm có ít nhất 3 viên cùng màu khi có hai màu, cần chọn ít nhất bao nhiêu viên?",
          "With two possible colours, how many marbles guarantee at least three of one colour?",
          "5",
          "Có thể chọn 2+2=4 mà chưa có 3 cùng màu, nên cần 5.",
          "Four could be split 2+2, so five are necessary and sufficient.",
          1
        ],
        [
          "Có 10 học sinh chọn 4 đội. Số học sinh nhiều nhất ở một đội ít nhất bằng?",
          "Ten students choose among four teams. What is the minimum possible size of the largest team?",
          "3",
          "⌈10/4⌉=3.",
          "The largest team must have at least ⌈10/4⌉=3.",
          1
        ],
        [
          "Cho 6 số nguyên bất kỳ. Có hai số có hiệu chia hết cho 5 không?",
          "Given six integers, must two have a difference divisible by five?",
          "Có",
          "Có năm lớp dư modulo 5; sáu số buộc có hai cùng lớp.",
          "Five residue classes and six integers imply a matching pair.",
          2
        ],
        [
          "Trong 20 người, số người cùng tháng sinh ít nhất có thể bảo đảm là bao nhiêu?",
          "Among twenty people, how many sharing a birth month can be guaranteed?",
          "2",
          "⌈20/12⌉=2.",
          "At least ⌈20/12⌉=2.",
          2
        ],
        [
          "Có 22 số nguyên, ít nhất bao nhiêu số có cùng số dư khi chia 5?",
          "Among 22 integers, at least how many have the same remainder modulo 5?",
          "5",
          "⌈22/5⌉=5.",
          "At least ⌈22/5⌉=5.",
          2
        ],
        [
          "Có 31 số nguyên dương, chia theo chữ số tận cùng. Ít nhất bao nhiêu số có chữ số tận cùng giống nhau?",
          "Thirty-one positive integers are grouped by final digit. How many must share one final digit?",
          "4",
          "Có 10 chữ số tận cùng; ⌈31/10⌉=4.",
          "There are 10 last-digit classes, giving ⌈31/10⌉=4.",
          2
        ],
        [
          "Chọn 11 số nguyên trong tập 1,2,...,20. Có hai số liên tiếp không?",
          "Choose 11 distinct integers from 1,...,20. Must two be consecutive?",
          "Có",
          "Ghép 10 cặp (1,2),(3,4),...,(19,20). Trong 11 số có cặp được chọn đủ, là hai số liên tiếp.",
          "Pair (1,2),(3,4),...,(19,20). Eleven selections force a complete pair, hence consecutive numbers.",
          2
        ],
        [
          "Cho 5 điểm trong hình vuông cạnh 2; chứng minh có hai điểm cách nhau không quá √2. Tìm số ô vuông con dùng để chứng minh.",
          "Five points in a square of side 2: prove a pair is at distance ≤√2. How many equal small squares suffice?",
          "4",
          "Chia thành bốn ô cạnh 1, hai điểm cùng ô; khoảng cách không lớn hơn đường chéo √2.",
          "Four unit squares suffice; two points share one, whose diagonal is √2.",
          3
        ]
      ]
    },
    {
      "id": "G02",
      "primary": 2,
      "levels": [
        1,
        2,
        3
      ],
      "title": "True and False Statements: Consistency and Proof",
      "titleVi": "Phát biểu đúng–sai: tính nhất quán và chứng minh",
      "source": "New bilingual pedagogical adaptation of the previously drafted Gorbachev-inspired Topic 2 (source items 2.1–2.63). Examples and coded exercises G02-P01–P12 are newly authored; not verbatim Gorbachev texts.",
      "outcomes": {
        "vi": [
          "Phân biệt phát biểu và câu hỏi; xác định đúng/sai trong một mô hình đã cho.",
          "Sử dụng phép phủ định, AND, OR và điều kiện nếu–thì đúng quy tắc.",
          "Mô hình hóa người luôn nói thật/người luôn nói dối khi đề bài thực sự cho phép giả thiết ấy.",
          "Kiểm tra tính nhất quán, nghiệm duy nhất và đưa phản ví dụ cho một suy luận sai."
        ],
        "en": [
          "Distinguish propositions from questions and evaluate truth within a specified model.",
          "Use negation, conjunction, inclusive disjunction and implication correctly.",
          "Model truth-tellers and liars only when the premise explicitly warrants these types.",
          "Test consistency and uniqueness, and produce counterexamples to invalid inferences."
        ]
      },
      "lessons": [
        {
          "id": "G02-S1",
          "levels": [
            1
          ],
          "titleVi": "Nhận diện phát biểu đúng và sai",
          "titleEn": "Recognising propositions and truth values",
          "vi": "Phát biểu là câu khẳng định có thể nhận một giá trị đúng hoặc sai trong mô hình đã nêu. Câu hỏi hoặc mệnh lệnh không tự động là phát biểu. Phủ định của một câu đúng là câu sai và ngược lại.",
          "en": "A proposition is a declarative sentence assigned a truth value in the stated model. A question or command is not automatically a proposition. Negation reverses its truth value.",
          "math": "\\(\\neg\\mathrm{T}=\\mathrm{F},\\quad \\neg\\mathrm{F}=\\mathrm{T}.\\)"
        },
        {
          "id": "G02-S2",
          "levels": [
            1,
            2
          ],
          "titleVi": "Và, hoặc, và mệnh đề nếu–thì",
          "titleEn": "And, inclusive or, and if–then",
          "vi": "P và Q đúng khi cả hai đúng. 'P hoặc Q' theo nghĩa toán học thường là hoặc bao hàm, đúng khi ít nhất một vế đúng. Phát biểu 'Nếu P thì Q' chỉ sai khi P đúng mà Q sai; không đồng nghĩa với quan hệ nguyên nhân.",
          "en": "P AND Q is true exactly when both hold. Mathematical OR is inclusive: at least one holds. 'If P then Q' is false only when P is true and Q false; implication is not causation.",
          "math": "\\(P\\Rightarrow Q\\ \\equiv\\ \\neg P\\lor Q.\\)"
        },
        {
          "id": "G02-S3",
          "levels": [
            2
          ],
          "titleVi": "Người nói thật và người nói dối",
          "titleEn": "Truth-tellers, liars and models",
          "vi": "Chỉ khi đề nêu mỗi người luôn nói thật hoặc luôn nói dối, ta mới gán t_A=1 cho người nói thật và t_A=0 cho người nói dối. Nếu A nói S thì tính nhất quán yêu cầu t_A tương đương với S.",
          "en": "Only if the puzzle assumes every speaker is always truthful or always lying may we use a binary type. If speaker A says S, model consistency requires A's type to agree with the truth value of S.",
          "math": "\\(t_A\\leftrightarrow S,\\qquad t_A\\in\\{0,1\\}.\\)"
        },
        {
          "id": "G02-S4",
          "levels": [
            3
          ],
          "titleVi": "Phản ví dụ, mâu thuẫn và tính duy nhất",
          "titleEn": "Countermodels, inconsistency and uniqueness",
          "vi": "Một ví dụ phản bác đủ để bác bỏ khẳng định cho mọi trường hợp. Kiểm tra toàn bộ nghiệm cho phép phân biệt không có nghiệm, đúng một nghiệm, hoặc nhiều nghiệm. Quan sát kết quả Q không cho phép suy ra điều kiện P từ P⇒Q.",
          "en": "One countermodel refutes a universal claim. Exhaustive checking distinguishes no solution, a unique solution and multiple solutions. Observing Q cannot establish P merely from P⇒Q.",
          "math": "\\(P\\Rightarrow Q\\not\\equiv Q\\Rightarrow P.\\)"
        }
      ],
      "theorem": {
        "nameVi": "Định lý phản đảo tương đương",
        "nameEn": "Contrapositive equivalence",
        "vi": "Với hai mệnh đề P và Q, mệnh đề 'Nếu P thì Q' có cùng giá trị chân trị với 'Nếu không Q thì không P'. Không được nhầm phản đảo với mệnh đề đảo.",
        "en": "For any propositions P and Q, 'If P then Q' has exactly the same truth value as 'If not Q then not P'. This is not the converse.",
        "proofVi": "P⇒Q tương đương ¬P∨Q; còn ¬Q⇒¬P tương đương Q∨¬P. Hai biểu thức bằng nhau theo tính giao hoán của OR.",
        "proofEn": "P⇒Q is equivalent to ¬P∨Q. The contrapositive ¬Q⇒¬P is equivalent to Q∨¬P, which is the same by commutativity of inclusive OR.",
        "levels": [
          2,
          3
        ]
      },
      "examples": [
        {
          "levels": [
            1
          ],
          "nameVi": "Đúng hay sai?",
          "nameEn": "True or false?",
          "qVi": "Xét phát biểu '12 là số chẵn và 12 chia hết cho 3'. Phát biểu đúng hay sai?",
          "qEn": "Evaluate the statement '12 is even AND 12 is divisible by 3.'",
          "solVi": "Cả hai mệnh đề đơn đều đúng nên phép AND đúng.",
          "solEn": "Both component claims are true, so their conjunction is true."
        },
        {
          "levels": [
            1,
            2
          ],
          "nameVi": "Hoặc theo nghĩa bao hàm",
          "nameEn": "Inclusive OR",
          "qVi": "Đánh giá '9 là số lẻ hoặc 9 chia hết cho 3'.",
          "qEn": "Evaluate '9 is odd OR 9 is divisible by 3.'",
          "solVi": "Hai vế đều đúng; phép OR bao hàm vẫn đúng khi cả hai vế cùng đúng.",
          "solEn": "Both statements hold. Inclusive OR remains true when both components are true."
        },
        {
          "levels": [
            2
          ],
          "nameVi": "Không được suy từ hậu quả về nguyên nhân",
          "nameEn": "Why the converse fails",
          "qVi": "Biết nếu một số chia hết cho 4 thì nó chẵn. Có thể suy ra mọi số chẵn chia hết cho 4 không?",
          "qEn": "If a number is divisible by 4, it is even. Does every even number have to be divisible by 4?",
          "solVi": "Không. Số 6 chẵn nhưng không chia hết cho 4. Đây là phản ví dụ cho mệnh đề đảo.",
          "solEn": "No. The number 6 is even but not divisible by 4. It is a counterexample to the converse."
        },
        {
          "levels": [
            3
          ],
          "nameVi": "Bài toán không nhất quán",
          "nameEn": "An inconsistent speaker puzzle",
          "qVi": "A và B mỗi người luôn nói thật hoặc luôn nói dối. A nói 'B nói thật'. B nói 'A nói dối'. Có thể gán loại cho A, B không?",
          "qEn": "A and B are each always truthful or always lying. A says 'B is truthful'; B says 'A is lying'. Is any consistent assignment possible?",
          "solVi": "Điều A nói cho t_A=t_B; điều B nói cho t_B=1−t_A. Hai phương trình mâu thuẫn nên không có nghiệm.",
          "solEn": "A's claim requires t_A=t_B, whereas B's claim requires t_B=1−t_A. These cannot hold simultaneously; the model is inconsistent."
        }
      ],
      "exercises": [
        [
          "10 là số chẵn: đúng hay sai?",
          "Is 10 even? True or false?",
          "Đúng / True",
          "10=2×5 nên là số chẵn.",
          "10=2×5, so the statement is true.",
          1
        ],
        [
          "7 là số nguyên tố và là số chẵn: đúng hay sai?",
          "Is '7 is prime AND 7 is even' true or false?",
          "Sai / False",
          "7 nguyên tố nhưng lẻ; một thành phần sai làm AND sai.",
          "7 is prime but odd, so the conjunction is false.",
          1
        ],
        [
          "5 lớn hơn 8: phủ định của mệnh đề đó là đúng hay sai?",
          "Is the negation of '5 is greater than 8' true or false?",
          "Đúng / True",
          "5>8 sai nên phủ định của nó đúng.",
          "5>8 is false, therefore its negation is true.",
          1
        ],
        [
          "9 là số lẻ hoặc 9 chia hết cho 3: đúng hay sai?",
          "Is '9 is odd OR 9 is divisible by 3' true or false?",
          "Đúng / True",
          "Hai vế đều đúng; OR là phép hoặc bao hàm.",
          "Both disjuncts hold, so inclusive OR is true.",
          1
        ],
        [
          "Nếu 12 chia hết cho 4 thì 12 chẵn: đúng hay sai?",
          "Is 'If 12 is divisible by 4, then 12 is even' true?",
          "Đúng / True",
          "Tiền đề đúng, kết luận cũng đúng, nên điều kiện đúng.",
          "Both antecedent and consequent are true.",
          1
        ],
        [
          "P sai, Q đúng. Mệnh đề P⇒Q đúng hay sai?",
          "If P is false and Q true, is P⇒Q true or false?",
          "Đúng / True",
          "Mệnh đề kéo theo chỉ sai khi tiền đề đúng, kết luận sai.",
          "Implication is false only when its antecedent is true and consequent false.",
          2
        ],
        [
          "P đúng, Q sai. Mệnh đề P⇒Q đúng hay sai?",
          "If P is true and Q false, is P⇒Q true or false?",
          "Sai / False",
          "Đây là trường hợp duy nhất làm mệnh đề kéo theo sai.",
          "This is the unique false row of material implication.",
          2
        ],
        [
          "Có 3 mệnh đề P,Q,R. Có bao nhiêu cách gán đúng/sai sao cho đúng một mệnh đề đúng?",
          "For three propositions P,Q,R, how many assignments make exactly one true?",
          "3",
          "Chọn một trong ba mệnh đề để đúng, hai mệnh đề còn lại sai.",
          "Choose which one of the three is true; the other two are false.",
          2
        ],
        [
          "Từ P hoặc Q đúng và P sai, có thể kết luận Q đúng không?",
          "Given P OR Q is true and P is false, must Q be true?",
          "Có / Yes",
          "Nếu Q sai nữa thì OR sai, trái giả thiết.",
          "If Q were also false, the disjunction would be false, contradicting the premise.",
          2
        ],
        [
          "A và B luôn nói thật hoặc nói dối. A nói 'B nói dối'; B nói 'A nói dối'. Có bao nhiêu cách gán loại nhất quán?",
          "A and B are truth-tellers or liars. A says 'B lies'; B says 'A lies'. How many consistent type assignments?",
          "2",
          "Hai phương trình t_A=¬t_B, t_B=¬t_A được thỏa bởi (1,0) và (0,1).",
          "The equations t_A=¬t_B and t_B=¬t_A admit exactly (1,0) and (0,1).",
          2
        ],
        [
          "A và B luôn nói thật hoặc nói dối. A nói 'Chúng tôi đều nói dối'; B nói 'A nói dối'. Ai nói thật?",
          "A and B are truth-tellers or liars. A says 'We are both liars'; B says 'A is a liar'. Who is truthful?",
          "B",
          "Nếu A thật thì lời A cho A dối, mâu thuẫn. Vậy A dối; phát biểu của B đúng và B nói thật. Phát biểu của A sai vì B thật.",
          "A cannot be truthful because that would imply A lies. Thus A lies and B's statement is true, so B is truthful; A's statement is false since B is truthful.",
          3
        ],
        [
          "Mọi bội của 4 đều chẵn. Có thể suy ra mọi số chẵn là bội của 4 không?",
          "Every multiple of 4 is even. Does this imply every even number is a multiple of 4?",
          "Không / No",
          "Số 6 là một phản ví dụ: 6 chẵn nhưng không chia hết cho 4.",
          "The number 6 is a counterexample: even, but not divisible by 4.",
          3
        ]
      ]
    },
    {
      "id": "G04",
      "primary": 2,
      "levels": [
        1,
        2,
        3
      ],
      "title": "Graph Theory: Networks, Paths and Structure",
      "titleVi": "Lý thuyết đồ thị: mạng lưới, đường đi và cấu trúc",
      "source": "New bilingual pedagogical adaptation based on the existing six-module Graph Theory manuscript (Chapter 4, compiled manuscript pages 27–33). The 12 coded G04 exercises are newly authored; no original Gorbachev problem statements are reproduced.",
      "outcomes": {
        "vi": [
          "Biểu diễn một mạng bằng tập đỉnh và cạnh, đếm số cạnh theo hình.",
          "Định nghĩa bậc của đỉnh; dùng bổ đề bắt tay để kiểm tra một mô hình.",
          "Phân biệt đường đi, chu trình, cây và đồ thị liên thông.",
          "Áp dụng cấu trúc cây hoặc tính chẵn lẻ để chứng minh khả thi hay không thể."
        ],
        "en": [
          "Represent a network through vertices and edges and count from a diagram.",
          "Define vertex degree and use the handshaking lemma to check a model.",
          "Distinguish paths, cycles, trees and connected graphs.",
          "Use tree structure or parity to establish possibility or impossibility."
        ]
      },
      "lessons": [
        {
          "id": "G04-S1",
          "levels": [
            1
          ],
          "titleVi": "Mạng, đỉnh và cạnh",
          "titleEn": "Networks, vertices and edges",
          "vi": "Đỉnh biểu diễn vị trí hoặc đối tượng; cạnh biểu diễn kết nối giữa hai đỉnh. Trong đồ thị vô hướng đơn, hai đỉnh khác nhau có nhiều nhất một cạnh nối và không có khuyên. Một đường đi là chuỗi đỉnh nối tiếp nhau bằng cạnh.",
          "en": "A vertex represents a place or object; an edge joins two vertices. In a simple undirected graph, each pair of distinct vertices is joined by at most one edge and there are no loops. A path follows successive edges.",
          "math": "\\(G=(V,E),\\quad |V|=\\text{number of vertices},\\ |E|=\\text{number of edges}.\\)"
        },
        {
          "id": "G04-S2",
          "levels": [
            1,
            2
          ],
          "titleVi": "Bậc đỉnh và tổng bậc",
          "titleEn": "Degrees and double counting",
          "vi": "Bậc của đỉnh là số cạnh kề với đỉnh ấy. Mỗi cạnh được đếm tại đúng hai đầu, vì vậy tổng bậc bằng hai lần số cạnh. Số đỉnh có bậc lẻ phải là số chẵn.",
          "en": "The degree of a vertex counts the incident edges. Every edge is counted at each endpoint, so the degree sum is twice the edge count. The number of odd-degree vertices is even.",
          "math": "\\(\\sum_{v\\in V}\\deg(v)=2|E|.\\)"
        },
        {
          "id": "G04-S3",
          "levels": [
            2
          ],
          "titleVi": "Cây và tính liên thông",
          "titleEn": "Trees and connectedness",
          "vi": "Đồ thị liên thông nếu giữa mọi cặp đỉnh có đường đi. Cây là đồ thị liên thông không có chu trình. Mọi cây hữu hạn gồm n đỉnh có đúng n−1 cạnh; thêm một cạnh nối hai đỉnh vốn chưa kề nhau tạo một chu trình duy nhất.",
          "en": "A graph is connected if every pair of vertices is linked by a path. A tree is connected and has no cycle. A finite tree with n vertices has n−1 edges; adding an edge between two previously nonadjacent vertices creates exactly one cycle.",
          "math": "\\(\\text{tree with }n\\text{ vertices}\\ \\Longrightarrow\\ |E|=n-1.\\)"
        },
        {
          "id": "G04-S4",
          "levels": [
            3
          ],
          "titleVi": "Chu trình Euler và đồ thị hai phía",
          "titleEn": "Euler trails and bipartite colouring",
          "vi": "Trong đồ thị vô hướng liên thông, có chu trình Euler (đi qua mỗi cạnh đúng một lần rồi về điểm đầu) khi và chỉ khi mọi đỉnh có bậc chẵn. Đồ thị hai phía không chứa chu trình độ dài lẻ.",
          "en": "A connected undirected graph admits an Euler circuit traversing every edge exactly once and returning to its start precisely when all vertex degrees are even. A bipartite graph has no odd cycle.",
          "math": "\\(\\#\\{v: \\deg(v)\\text{ odd}\\}=0\\ \\Longrightarrow\\ \\text{Euler circuit (connected graph)}.\\)"
        }
      ],
      "theorem": {
        "nameVi": "Bổ đề bắt tay",
        "nameEn": "The handshaking lemma",
        "vi": "Trong đồ thị vô hướng hữu hạn, tổng bậc các đỉnh bằng hai lần số cạnh; do đó số đỉnh bậc lẻ luôn chẵn.",
        "en": "For a finite undirected graph, the sum of all vertex degrees equals twice the number of edges. In particular, the number of vertices of odd degree must be even.",
        "proofVi": "Mỗi cạnh đóng góp một đơn vị bậc tại hai đầu của nó, tức tổng cộng hai. Tổng bậc vì thế chẵn, mà một tổng số nguyên chỉ chẵn khi có số số hạng lẻ chẵn.",
        "proofEn": "Each edge contributes one to the degree of each endpoint, hence two to the sum. That sum is even; an even sum of integers must contain an even number of odd summands.",
        "levels": [
          1,
          2,
          3
        ]
      },
      "examples": [
        {
          "levels": [
            1
          ],
          "nameVi": "Mạng kết nối ba địa điểm",
          "nameEn": "A three-stop network",
          "qVi": "Có ba địa điểm A,B,C và chỉ có các đường nối A–B, B–C. Có bao nhiêu cạnh và bậc của B bằng mấy?",
          "qEn": "A network has locations A,B,C and only links A–B and B–C. How many edges are there, and what is B's degree?",
          "solVi": "Có hai cạnh. B kề cả hai nên bậc B=2; A,C mỗi đỉnh có bậc 1.",
          "solEn": "There are two edges. B is incident to both, so deg(B)=2; deg(A)=deg(C)=1."
        },
        {
          "levels": [
            1,
            2
          ],
          "nameVi": "Kiểm tra số kết nối bằng tổng bậc",
          "nameEn": "Counting links from degrees",
          "qVi": "Một đồ thị vô hướng có 7 cạnh. Tổng bậc các đỉnh bằng bao nhiêu?",
          "qEn": "An undirected graph has seven edges. What is the sum of vertex degrees?",
          "solVi": "Mỗi cạnh được đếm hai lần: tổng bậc =2×7=14.",
          "solEn": "Each edge contributes twice, giving a degree sum of 2×7=14."
        },
        {
          "levels": [
            2
          ],
          "nameVi": "Mạng hình cây",
          "nameEn": "A tree network",
          "qVi": "Một mạng liên thông không chu trình gồm sáu trạm. Mạng có bao nhiêu dây nối?",
          "qEn": "A connected acyclic network contains six stations. How many links does it have?",
          "solVi": "Mạng là cây với n=6 đỉnh nên có n−1=5 cạnh.",
          "solEn": "The network is a tree on six vertices, so it contains 6−1=5 edges."
        },
        {
          "levels": [
            3
          ],
          "nameVi": "Tuyến Euler nhưng không phải chu trình Euler",
          "nameEn": "An Euler trail without a circuit",
          "qVi": "Đồ thị có cạnh AB,BC,CA,AD. Có đường đi qua mọi cạnh đúng một lần không? Có thể quay về điểm bắt đầu không?",
          "qEn": "A graph has edges AB, BC, CA, AD. Does it have a trail using each edge once? Can such a trail end at its starting vertex?",
          "solVi": "Bậc A=3,D=1,B=C=2 nên có hai đỉnh bậc lẻ A,D. Đường D–A–B–C–A đi qua mỗi cạnh đúng một lần; không thể là chu trình khép kín vì có đỉnh bậc lẻ.",
          "solEn": "Degrees are 3,2,2,1 for A,B,C,D. The trail D–A–B–C–A uses every edge once; no Euler circuit exists because A,D have odd degree."
        }
      ],
      "exercises": [
        [
          "Bốn đỉnh A,B,C,D tạo thành đường thẳng A–B–C–D. Có bao nhiêu cạnh?",
          "Four vertices form a chain A–B–C–D. How many edges?",
          "3",
          "Có các cạnh AB,BC,CD: tổng ba cạnh.",
          "Edges are AB, BC and CD, giving three.",
          1
        ],
        [
          "Tam giác nối ba đỉnh A,B,C bằng cả ba cạnh. Tổng bậc là bao nhiêu?",
          "Three vertices A,B,C form a triangle. What is the degree sum?",
          "6",
          "Mỗi đỉnh có bậc 2, nên tổng 2+2+2=6.",
          "Each vertex has degree two; the total is six.",
          1
        ],
        [
          "Một mạng hình vuông có bốn cạnh xung quanh, không có đường chéo. Có bao nhiêu cạnh?",
          "A square network has its four perimeter links but no diagonals. How many edges?",
          "4",
          "Bốn cạnh chu vi, không có cạnh bổ sung.",
          "The four sides are its only edges.",
          1
        ],
        [
          "Một trạm trung tâm nối riêng với bốn trạm vệ tinh, giữa các trạm vệ tinh không có dây. Có bao nhiêu cạnh?",
          "One hub connects separately to four satellite stations, with no satellite links. How many edges?",
          "4",
          "Có một cạnh từ trung tâm tới mỗi trạm vệ tinh.",
          "One hub-to-satellite edge per satellite.",
          1
        ],
        [
          "Một mạng phải liên thông và có ba đỉnh. Có thể chỉ có một cạnh không?",
          "Can a connected graph on three vertices have only one edge?",
          "Không / No",
          "Một cạnh chỉ nối được hai đỉnh, còn đỉnh thứ ba cô lập, nên mạng không liên thông.",
          "One edge joins only two vertices; the third is isolated, so the graph is disconnected.",
          1
        ],
        [
          "Đồ thị vô hướng có tám cạnh. Tổng bậc bằng bao nhiêu?",
          "An undirected graph has eight edges. What is the degree sum?",
          "16",
          "Theo bổ đề bắt tay: 2×8=16.",
          "By the handshaking lemma, 2×8=16.",
          2
        ],
        [
          "Đồ thị đơn năm đỉnh có thể có tất cả các đỉnh bậc 3 không?",
          "Can a simple graph on five vertices have every vertex of degree three?",
          "Không / No",
          "Tổng bậc 5×3=15 lẻ, trái với bổ đề bắt tay.",
          "The sum would be 5×3=15, an odd number, contradicting the handshaking lemma.",
          2
        ],
        [
          "Một cây có chín đỉnh. Có bao nhiêu cạnh?",
          "How many edges does a tree on nine vertices have?",
          "8",
          "Cây với n đỉnh có n−1 cạnh, nên 9−1=8.",
          "A tree on nine vertices has 9−1=8 edges.",
          2
        ],
        [
          "Đồ thị đầy đủ K6 có bao nhiêu cạnh?",
          "How many edges does the complete graph K6 have?",
          "15",
          "Mỗi cặp trong sáu đỉnh cho một cạnh: C(6,2)=6×5/2=15.",
          "Each pair creates one edge: C(6,2)=15.",
          2
        ],
        [
          "Đồ thị hai phía đầy đủ K3,4 có bao nhiêu cạnh?",
          "How many edges does the complete bipartite graph K3,4 contain?",
          "12",
          "Mỗi trong ba đỉnh phía thứ nhất kề cả bốn đỉnh phía thứ hai: 3×4=12.",
          "Each of three left vertices joins each of four right vertices: 3×4=12.",
          2
        ],
        [
          "Đồ thị vô hướng liên thông có bảy đỉnh và sáu cạnh. Nó có bắt buộc là cây không?",
          "Must a connected undirected graph with seven vertices and six edges be a tree?",
          "Có / Yes",
          "Đồ thị liên thông có cây bao trùm gồm 7−1=6 cạnh. Vì toàn đồ thị chỉ có sáu cạnh, nó trùng cây bao trùm nên không có chu trình.",
          "A connected graph has a spanning tree with six edges. Since the graph itself has exactly six, it equals that tree and is acyclic.",
          3
        ],
        [
          "Chu trình bảy đỉnh C7 có thể tô hai màu sao cho hai đầu mọi cạnh khác màu không?",
          "Can the seven-cycle C7 be 2-coloured so adjacent vertices always have different colours?",
          "Không / No",
          "Tô xen kẽ dọc chu trình độ dài lẻ buộc đỉnh cuối và đầu cùng màu dù kề nhau; mâu thuẫn.",
          "Alternating colours around an odd cycle forces the last and first adjacent vertices to share a colour, a contradiction.",
          3
        ]
      ]
    }
  ]
};
