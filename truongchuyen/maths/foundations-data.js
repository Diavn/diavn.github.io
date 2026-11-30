/* Original bilingual Olympiad foundations, with theory codes and domain checks. */
window.VTALENT_FOUNDATIONS={
  "edition": "A01-C03-S2 homothety/rotation deep theory · 2026-12-01",
  "status": "Author-source grounded mathematics chapters with explicit theorem conditions and known independent verification limits.",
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
    },
    {
      "id": "G05",
      "primary": 3,
      "levels": [
        2,
        3,
        4
      ],
      "title": "Pouring Liquids and State Transitions",
      "titleVi": "Rót chất lỏng và phép chuyển trạng thái",
      "source": "Adapted from the author-prepared 17-page teaching manuscript Pouring Liquids and State Transitions (v0.3, 2 November 2026), inspired by N. V. Gorbachev’s Topic 3, items 3.1–3.29 (Vietnamese translation by Nguyễn Hữu Điển). The online examples and 12 coded practice questions are new teaching adaptations; the source problems are not reproduced verbatim.",
      "outcomes": {
        "vi": [
          "Biểu diễn trạng thái các bình bằng cặp có thứ tự và mô tả chính xác các thao tác hợp lệ.",
          "Phân biệt hệ mở có nguồn nước và hệ kín chỉ chuyển nước; chứng minh bảo toàn thể tích.",
          "Dùng ước chung lớn nhất để loại trừ mục tiêu không thể đạt.",
          "Xác định số thao tác tối thiểu bằng duyệt theo chiều rộng và giải thích giới hạn của mô hình.",
          "Lập công thức truy hồi cho bài toán pha loãng lặp lại và phân biệt hội tụ với đạt đúng."
        ],
        "en": [
          "Encode vessel states as ordered pairs and specify legal operations precisely.",
          "Distinguish open systems with filling/emptying from closed transfer-only systems; prove conservation.",
          "Apply gcd divisibility obstructions to rule out impossible targets.",
          "Use breadth-first search to certify a shortest move sequence and explain model boundaries.",
          "Model repeated dilution by a recurrence and distinguish convergence from exact attainment."
        ]
      },
      "lessons": [
        {
          "id": "G05-S1",
          "levels": [
            2,
            3
          ],
          "titleVi": "Biểu diễn trạng thái và thao tác hợp lệ",
          "titleEn": "State encoding and legal moves",
          "vi": "Với hai bình dung tích a và b, trạng thái là (x,y), trong đó 0≤x≤a, 0≤y≤b. Phép rót từ bình A sang B phải dừng khi A hết hoặc B đầy; không được dừng tùy ý nếu thiếu vạch chia. Hệ mở cho phép thêm nước từ nguồn và đổ bỏ; hệ kín chỉ được chuyển giữa các bình.",
          "en": "With vessel capacities a and b, a state (x,y) satisfies 0≤x≤a and 0≤y≤b. A legal maximal pour stops when the source is empty or the destination is full. An open system allows filling and emptying; a closed system allows transfers only.",
          "math": "\\[\\delta=\\min(x,b-y),\\qquad(x,y)\\longmapsto(x-\\delta,y+\\delta).\\]"
        },
        {
          "id": "G05-S2",
          "levels": [
            2,
            3
          ],
          "titleVi": "Bảo toàn trong hệ kín",
          "titleEn": "Conservation in a closed system",
          "vi": "Khi chuyển δ lít từ bình A sang bình B mà không hao hụt, tổng thể tích của tất cả các bình không đổi. Một đích có tổng khác tổng ban đầu là bất khả thi. Nhưng cùng tổng vẫn chưa chắc có đường đi hợp lệ.",
          "en": "A lossless transfer of δ units from A to B preserves the sum of all vessel volumes. A target with a different total is impossible. Equal totals alone do not guarantee that a sequence of maximal pours exists.",
          "math": "\\[(x-\\delta)+(y+\\delta)=x+y.\\]"
        },
        {
          "id": "G05-S3",
          "levels": [
            3,
            4
          ],
          "titleVi": "Ước chung lớn nhất và tính đạt được",
          "titleEn": "Gcd obstructions and reachability",
          "vi": "Trong mô hình hai bình hệ mở có dung tích nguyên a,b, ban đầu rỗng và chỉ được đổ đầy, làm rỗng hoặc rót tối đa, mọi thể tích đạt được là bội của d=ƯCLN(a,b). Vì vậy không thể đo số t không chia hết cho d. Đây là điều kiện cần; nếu thay đổi mô hình cho phép thì cần chứng minh lại.",
          "en": "For integral capacities a,b in the standard two-jug open model, starting empty and using fill, empty and maximal pour operations, every reachable amount is divisible by d=gcd(a,b). A target not divisible by d is impossible. Changing the move rules can invalidate a sufficiency claim.",
          "math": "\\[d=\\gcd(a,b),\\quad d\\mid x,\\;d\\mid y\\quad\\text{at every reachable state}.\\]"
        },
        {
          "id": "G05-S4",
          "levels": [
            3,
            4
          ],
          "titleVi": "Tìm đường đi ngắn nhất bằng BFS",
          "titleEn": "Breadth-first search and shortest paths",
          "vi": "Xem mỗi trạng thái là một đỉnh, mỗi thao tác hợp lệ là một cạnh có độ dài một bước. Duyệt theo chiều rộng (BFS) thăm các đỉnh theo số bước tăng dần. Lần đầu tới trạng thái đích cho một chứng chỉ tối ưu theo số thao tác, không phải tối thiểu về thời gian hay lượng nước.",
          "en": "Build a directed graph of legal states, with one edge per permitted operation. Breadth-first search (BFS) explores states in nondecreasing move count: its first target is a shortest solution in moves, not necessarily in time, effort or waste.",
          "math": "\\[|V|\\le(a+1)(b+1)\\quad\\text{for integer-valued two-vessel states}.\\]"
        },
        {
          "id": "G05-S5",
          "levels": [
            3,
            4
          ],
          "titleVi": "Pha loãng lặp lại và giới hạn",
          "titleEn": "Repeated dilution and limiting values",
          "vi": "Nếu trộn đều rồi rút tỉ phần α của dung dịch và thay bằng cùng lượng chất lỏng mới có nồng độ q, nồng độ sau một lần là (1−α)c+αq. Với 0<α<1, c_n tiến dần về q, nhưng nói chung không bằng đúng q trong hữu hạn bước.",
          "en": "After mixing, remove a fraction α and replace it with liquid of concentration q. The resulting concentration is (1−α)c+αq. For 0<α<1, the sequence converges to q, but in general it never equals q in a finite number of operations.",
          "math": "\\[c_{n+1}=(1-\\alpha)c_n+\\alpha q,\\quad c_n=q+(1-\\alpha)^n(c_0-q).\\]"
        }
      ],
      "theorem": {
        "nameVi": "Tính chia hết trong bài toán đong nước hệ mở",
        "nameEn": "Divisibility invariant in open two-jug puzzles",
        "vi": "Cho hai bình dung tích nguyên a,b, ban đầu đều rỗng; cho phép đổ đầy, làm rỗng và rót tối đa từ bình này sang bình kia. Với d=ƯCLN(a,b), mọi lượng nước ở mỗi bình tại mọi thời điểm đều chia hết cho d.",
        "en": "Let a,b be positive integer capacities, initially empty, with only fill, empty and maximal-pour operations. Every amount present in either vessel at every reachable state is divisible by d=gcd(a,b).",
        "proofVi": "Ban đầu x=y=0 chia hết cho d. Đổ đầy cho lượng a hoặc b đều chia hết cho d; làm rỗng cho 0. Khi rót, lượng chuyển δ=min(x,b−y) là bội của d nếu x,y là bội d. Quy nạp qua các thao tác.",
        "proofEn": "Initially both amounts are zero. Filling gives a or b, each a multiple of d; emptying gives zero. In a maximal pour, δ=min(x,b−y) is a multiple of d when x and y are, so the next state also has the property. Induct on the number of moves.",
        "levels": [
          3,
          4
        ]
      },
      "examples": [
        {
          "levels": [
            2,
            3
          ],
          "nameVi": "Hai bình 3 và 5 lít đo 1 lít",
          "nameEn": "Measuring one litre with 3- and 5-litre vessels",
          "qVi": "Hai bình 3 và 5 lít ban đầu rỗng; có nguồn nước và chỗ đổ bỏ, mỗi lần rót phải tối đa. Đo đúng 1 lít.",
          "qEn": "Two empty vessels hold 3 and 5 litres; filling and emptying are available and pours are maximal. Measure exactly one litre.",
          "solVi": "(0,0) → (3,0) → (0,3) → (3,3) → (1,5). Có 1 lít trong bình 3 lít sau bốn thao tác.",
          "solEn": "(0,0) → (3,0) → (0,3) → (3,3) → (1,5). After four moves, one litre remains in the three-litre vessel."
        },
        {
          "levels": [
            2,
            3
          ],
          "nameVi": "Hệ kín: tổng đúng vẫn chưa đủ",
          "nameEn": "Closed system: total alone is insufficient",
          "qVi": "Bình A dung tích 4, bình B dung tích 7; ban đầu (0,6), chỉ rót tối đa giữa hai bình. Có đạt (3,3) không?",
          "qEn": "Vessels A and B hold 4 and 7 units, start at (0,6), and allow only maximal inter-vessel pours. Is (3,3) reachable?",
          "solVi": "Không. Chỉ có hai trạng thái (0,6) và (4,2) có thể chuyển qua lại, nên (3,3) không đạt được dù tổng đều bằng 6.",
          "solEn": "No. Only (0,6) and (4,2) alternate under the legal moves. The target (3,3) has the same total of six but is unreachable."
        },
        {
          "levels": [
            3
          ],
          "nameVi": "Cản trở do ước chung lớn nhất",
          "nameEn": "A gcd obstruction",
          "qVi": "Hai bình 6 và 10 lít trong hệ mở, ban đầu rỗng. Có đo 3 lít không?",
          "qEn": "Can an open system with empty 6- and 10-litre vessels measure exactly three litres?",
          "solVi": "Không, vì ƯCLN(6,10)=2. Mọi trạng thái hợp lệ đều có lượng nước chẵn trong từng bình, trong khi 3 lẻ.",
          "solEn": "No. Since gcd(6,10)=2, every achievable vessel content is even, whereas three is odd."
        },
        {
          "levels": [
            3,
            4
          ],
          "nameVi": "Pha loãng liên tiếp",
          "nameEn": "Repeated dilution",
          "qVi": "Bình chứa 8 lít dung dịch chỉ có chất A. Mỗi lần rút 2 lít, thay bằng 2 lít nước, khuấy đều. Sau ba lần còn bao nhiêu lít chất A?",
          "qEn": "A vessel contains eight litres of pure substance A. Remove two litres, replace them with two litres of water, and mix each time. How much A remains after three rounds?",
          "solVi": "Mỗi lần giữ lại tỉ phần 6/8=3/4. Lượng A còn 8×(3/4)³=27/8 lít.",
          "solEn": "Each round retains fraction 6/8=3/4 of A. After three rounds the quantity is 8(3/4)³=27/8 litres."
        }
      ],
      "exercises": [
        [
          "Bình A dung tích 3 lít, B dung tích 5 lít đang ở (2,4). Rót tối đa A→B. Trạng thái mới?",
          "Vessel capacities are (3,5), current state (2,4). Pour maximally A→B. What is the new state?",
          "(1,5)",
          "B chỉ thiếu 1 lít; chuyển δ=min(2,5−4)=1 nên còn (1,5).",
          "B has room for one litre, so δ=min(2,5−4)=1 and the result is (1,5).",
          2
        ],
        [
          "Hai bình dung tích (4,7), đang ở (0,2). Đổ đầy bình A từ nguồn. Trạng thái mới là gì?",
          "Capacities (4,7), state (0,2). Fill A from a reservoir. What state results?",
          "(4,2)",
          "Phép đổ đầy thay lượng trong A bằng 4, giữ y=2.",
          "Filling sets A to capacity four while B remains at two.",
          2
        ],
        [
          "Trong hệ mở, hai bình (3,5) bắt đầu (0,0). Có được đổ đầy bình A trực tiếp không?",
          "In an open (3,5) jug model starting (0,0), is filling vessel A directly allowed?",
          "Có / Yes",
          "Hệ mở có thao tác đổ đầy từ nguồn; kết quả (3,0).",
          "An open system permits filling from the reservoir, yielding (3,0).",
          2
        ],
        [
          "Ba bình ban đầu chứa (2,3,1) lít. Trong hệ kín không mất nước, có thể đạt trạng thái tổng 7 lít không?",
          "Three closed-system vessels initially hold (2,3,1) litres. Can their contents later total seven litres?",
          "Không / No",
          "Tổng ban đầu 2+3+1=6 không đổi qua chuyển nước, nên không thể bằng 7.",
          "The initial total 2+3+1=6 is invariant under lossless transfers.",
          2
        ],
        [
          "Hai bình 4 và 6 lít ban đầu rỗng, có nguồn và chỗ đổ. Có thể đo 3 lít không?",
          "Empty jugs of capacities 4 and 6 allow filling, emptying and maximal pouring. Can three litres be measured?",
          "Không / No",
          "ƯCLN(4,6)=2, mỗi lượng đạt được đều chẵn; 3 không chia hết cho 2.",
          "The gcd is two, so all reachable contents are multiples of two.",
          3
        ],
        [
          "Hai bình 3 và 5 lít trong hệ mở, từ (0,0), cần ít nhất bao nhiêu thao tác để có 1 lít trong một bình?",
          "For empty open-system (3,5) jugs, what is the minimum number of operations needed to leave one litre in a vessel?",
          "4",
          "Dãy (0,0)→(3,0)→(0,3)→(3,3)→(1,5) có 4 thao tác. Liệt kê các trạng thái ở độ sâu BFS 0–3 cho thấy chưa có 1 lít, nên tối ưu.",
          "Four moves suffice via (0,0)→(3,0)→(0,3)→(3,3)→(1,5). Exhaustive BFS layers 0–3 contain no state with one litre, proving optimality.",
          3
        ],
        [
          "Hai bình 3 và 5 lít trong hệ mở, ban đầu rỗng. Ít nhất bao nhiêu thao tác để có 4 lít?",
          "Empty open-system jugs of capacities 3 and 5: minimum operations to measure four litres?",
          "6",
          "Dãy (0,0)→(0,5)→(3,2)→(0,2)→(2,0)→(2,5)→(3,4). BFS cho thấy không có đích ở các độ sâu 0–5.",
          "The path (0,0)→(0,5)→(3,2)→(0,2)→(2,0)→(2,5)→(3,4) has six moves; BFS finds no goal at depths 0–5.",
          3
        ],
        [
          "Hệ kín hai bình dung tích 4 và 7 lít, ban đầu (0,6), chỉ rót tối đa. Có thể đạt (3,3) không?",
          "In a closed (4,7) vessel system starting (0,6) with maximal pours only, is (3,3) reachable?",
          "Không / No",
          "Trạng thái duy nhất có thể đạt là (0,6) và (4,2). Không có (3,3).",
          "The legal reachable states are exactly (0,6) and (4,2); (3,3) is absent.",
          3
        ],
        [
          "Bình 12 lít chứa dung dịch có một chất tan duy nhất, mỗi vòng rút 1/4 và thay bằng nước, khuấy đều. Sau hai vòng còn bao nhiêu lít chất ban đầu?",
          "A 12-litre vessel initially holds pure A. Each round removes one quarter and replaces it with water. How much A remains after two rounds?",
          "27/4 lít",
          "Lượng A còn 12×(3/4)²=27/4=6,75 lít.",
          "A retained after two rounds is 12(3/4)²=27/4=6.75 litres.",
          3
        ],
        [
          "Hai bình 2 và 7 lít trong hệ mở, ban đầu rỗng. Tối thiểu bao nhiêu thao tác để có 1 lít?",
          "For empty open-system vessels of capacities 2 and 7, what is the minimum moves required for one litre?",
          "6",
          "Dãy (0,0)→(0,7)→(2,5)→(0,5)→(2,3)→(0,3)→(2,1) có 6 thao tác, BFS xác nhận không có đường ngắn hơn.",
          "A six-move path is (0,0)→(0,7)→(2,5)→(0,5)→(2,3)→(0,3)→(2,1). Exhaustive BFS confirms no shorter solution.",
          4
        ],
        [
          "Nồng độ ban đầu 0,7; thay mỗi vòng 1/4 bằng dung dịch có nồng độ 0,3. Sau hai vòng nồng độ bằng bao nhiêu?",
          "Initial concentration 0.7; each round replaces one quarter with fluid of concentration 0.3. Find concentration after two rounds.",
          "0.525",
          "Công thức c₂=0,3+(3/4)²(0,7−0,3)=0,3+0,225=0,525.",
          "Using c₂=0.3+(3/4)²(0.7−0.3)=0.525.",
          4
        ],
        [
          "Trong hệ kín chỉ rót tối đa, hai trạng thái cùng tổng thể tích thì luôn chuyển được giữa chúng?",
          "In a maximal-pour closed system, does equal total volume guarantee a path between any two states?",
          "Không / No",
          "Đó chỉ là điều kiện cần. Ví dụ bình (4,7) từ (0,6) không thể tới (3,3) dù tổng đều là 6.",
          "Equal total is necessary, not sufficient: capacities (4,7), from (0,6) the target (3,3) is unreachable.",
          4
        ]
      ]
    },
    {
      "id": "G06",
      "primary": 3,
      "levels": [
        2,
        3,
        4
      ],
      "title": "Weighing Puzzles, Information Theory and Decision Trees",
      "titleVi": "Bài toán cân, lý thuyết thông tin và cây quyết định",
      "source": "Adapted from the author-prepared 14-page teaching manuscript Weighing Puzzles (v0.4, 2 November 2026), drawing on the theme of N. V. Gorbachev's Topic 4, items 4.1–4.55 (Vietnamese translation by Nguyễn Hữu Điển). Online examples and 12 coded exercises are newly authored teaching adaptations; source problems are not reproduced.",
      "outcomes": {
        "vi": [
          "Xác định loại cân và số kết quả một phép cân cung cấp.",
          "Đếm số giả thuyết có thể xảy ra và tính cận dưới về số phép cân.",
          "Thiết kế chiến lược thích ứng tìm một đồng xu nhẹ hơn trong thời gian tồi nhất tối ưu.",
          "Phân biệt đồng xu giả đã biết nhẹ hơn với đồng xu chưa biết nặng hay nhẹ.",
          "Giải thích khác biệt giữa cây quyết định cân đĩa, cân điện tử và hệ tam phân cân bằng."
        ],
        "en": [
          "Specify the measuring instrument and the possible outcomes of a weighing.",
          "Count admissible hypotheses and derive information-theoretic lower bounds.",
          "Design optimal worst-case strategies for one known-lighter counterfeit coin.",
          "Distinguish known-direction from unknown-heavy-or-light counterfeit puzzles.",
          "Explain ternary balance trees, digital weighing and balanced ternary weights."
        ]
      },
      "lessons": [
        {
          "id": "G06-S1",
          "levels": [
            2,
            3
          ],
          "titleVi": "Mỗi loại cân cho loại thông tin khác nhau",
          "titleEn": "Specify the instrument and its outcomes",
          "vi": "Cân đĩa đối xứng có tối đa ba kết quả: trái nặng, cân bằng, phải nặng. Cân điện tử hiện số khối lượng có thể có nhiều kết quả khác nhau; không áp dụng máy móc giới hạn ba nhánh.",
          "en": "An equal-arm balance yields at most three results: left heavier, equal, right heavier. A precise digital scale may report many numerical results and should not be treated as ternary.",
          "math": "\\[\\text{Balance outcomes}=\\{L,E,R\\}.\\]"
        },
        {
          "id": "G06-S2",
          "levels": [
            2,
            3
          ],
          "titleVi": "Giả thuyết và cây quyết định",
          "titleEn": "Hypotheses and adaptive decision trees",
          "vi": "Mỗi giả thuyết là một tình huống xác định đầy đủ, chẳng hạn 'đồng xu 5 nhẹ hơn' khác 'đồng xu 5 nặng hơn'. Chiến lược cân tối ưu phải xử lý mọi nhánh kết quả, không chỉ một lộ trình thuận lợi.",
          "en": "A hypothesis is a fully specified state, such as 'coin 5 is light' versus 'coin 5 is heavy'. A complete adaptive weighing strategy must account for all possible outcome branches, not one successful path.",
          "math": "\\[\\text{hypotheses }H\\ \\Longrightarrow\\ H\\le 3^k\\ \\text{is necessary for }k\\text{ balance weighings}.\\]"
        },
        {
          "id": "G06-S3",
          "levels": [
            3,
            4
          ],
          "titleVi": "Một đồng xu biết chắc nhẹ hơn",
          "titleEn": "Searching for one known-lighter coin",
          "vi": "Nếu chính xác một trong n đồng xu là nhẹ hơn và các đồng còn lại như nhau, tách nhóm gần bằng nhau và cân hai nhóm cùng số lượng. Nhánh nghi vấn giảm còn tối đa ⌈n/3⌉, nên số lần cân ít nhất trong tình huống xấu nhất là ⌈log₃n⌉.",
          "en": "With one known-lighter coin among n otherwise identical coins, split candidates into three nearly equal sets and weigh two equal-sized sets. Each outcome leaves at most ceil(n/3) candidates. The exact optimal worst-case count is ceil(log_3 n).",
          "math": "\\[k_{\\min}=\\left\\lceil\\log_3 n\\right\\rceil\\quad(n\\ge 2).\\]"
        },
        {
          "id": "G06-S4",
          "levels": [
            3,
            4
          ],
          "titleVi": "Khi không biết đồng xu nặng hay nhẹ",
          "titleEn": "Unknown heavy or light counterfeit",
          "vi": "Mỗi đồng xu nghi vấn tạo hai giả thuyết, nặng hoặc nhẹ, nên có 2n khả năng. Cận 2n≤3^k chỉ là cần, không đủ: phép cân đĩa hai bên phải chứa số đồng xu bằng nhau và kết quả đối xứng hạn chế cấu trúc cây.",
          "en": "Each suspect coin yields two hypotheses, heavy or light, giving 2n in total. The condition 2n≤3^k is necessary but not sufficient: equal-sized comparison pans and outcome symmetry constrain what decision trees can actually be realised.",
          "math": "\\[H=2n,\\quad 2n\\le 3^k\\ \\text{(necessary only)}.\\]"
        },
        {
          "id": "G06-S5",
          "levels": [
            3,
            4
          ],
          "titleVi": "Hệ tam phân cân bằng và cân điện tử",
          "titleEn": "Balanced ternary and digital weighing",
          "vi": "Với cân đĩa và các quả cân khối lượng 1,3,9 đơn vị, có thể đặt quả cân ở cả hai bên: ví dụ 8=9−1. Nếu cân điện tử có độ chính xác lý tưởng và số đồng xu lấy từ mỗi túi khác nhau, một phép cân có thể mã hóa nhiều giả thuyết.",
          "en": "On an equal-arm balance, weights 1,3,9 can be placed on either pan, so 8=9−1 can be represented. An ideal digital scale can encode many hypotheses in a single precise reading by sampling different counts from different bags.",
          "math": "\\[m=\\sum_{j=0}^{r}\\varepsilon_j3^j,\\qquad\\varepsilon_j\\in\\{-1,0,1\\}.\\]"
        }
      ],
      "theorem": {
        "nameVi": "Số lần cân tối ưu khi đồng xu giả chắc chắn nhẹ hơn",
        "nameEn": "Optimal search for a known-lighter counterfeit",
        "vi": "Trong n≥2 đồng xu giống nhau, chính xác một đồng xu đã biết là nhẹ hơn. Với cân đĩa đối xứng, số lần cân ít nhất trong trường hợp xấu nhất để xác định đồng xu ấy là ⌈log₃n⌉.",
        "en": "Among n≥2 visually identical coins, exactly one is known to be lighter. The minimum worst-case number of equal-arm balance weighings required to identify it is ceil(log_3 n).",
        "proofVi": "Cây quyết định k phép cân có nhiều nhất 3^k lá, nên n≤3^k. Ngược lại, chia n nghi vấn thành ba nhóm có kích thước chênh nhau không quá một, cân hai nhóm có cùng số lượng (điều chỉnh cách chia theo n mod 3). Mỗi kết quả để lại không quá ⌈n/3⌉ nghi vấn; lặp cho tới một đồng xu.",
        "proofEn": "A depth-k ternary decision tree has at most 3^k leaves, so n≤3^k. Conversely, partition n candidates into three groups of sizes differing by at most one, comparing two equally sized groups (choose sizes according to n mod 3). Each outcome leaves at most ceil(n/3) suspects. Repeating attains the lower bound.",
        "levels": [
          3,
          4
        ]
      },
      "examples": [
        {
          "levels": [
            2,
            3
          ],
          "nameVi": "Ba đồng xu, một đồng chắc chắn nhẹ hơn",
          "nameEn": "Three coins, one known to be lighter",
          "qVi": "Ba đồng xu A,B,C giống nhau, một đồng nhẹ hơn. Tìm bằng một lần cân.",
          "qEn": "Three identical-looking coins A,B,C contain exactly one lighter coin. Find it in one weighing.",
          "solVi": "Cân A với B. Nếu cân bằng thì C nhẹ; nếu lệch thì đồng ở bên nhẹ là giả. Ba kết quả xác định ba đồng xu.",
          "solEn": "Weigh A against B. If equal, C is light; otherwise the coin on the lighter pan is the counterfeit. Three outcomes identify three possibilities."
        },
        {
          "levels": [
            3
          ],
          "nameVi": "Chín đồng xu và hai phép cân",
          "nameEn": "Nine coins and two weighings",
          "qVi": "Một trong chín đồng xu nhẹ hơn. Vì sao hai lần cân là đủ và tối ưu?",
          "qEn": "Exactly one of nine coins is lighter. Why do two weighings suffice and why is this optimal?",
          "solVi": "Chia ba nhóm 3–3–3, cân 3 với 3 để xác định nhóm chứa đồng giả; sau đó cân 1 với 1 trong nhóm ba. Một lần chỉ có ba kết quả <9 nên hai lần là tối ưu.",
          "solEn": "Split 3–3–3, compare two groups, and then weigh one against one from the selected group of three. One weighing has only three outcomes, fewer than nine, so two are optimal."
        },
        {
          "levels": [
            3,
            4
          ],
          "nameVi": "Ba đồng nghi vấn nặng hoặc nhẹ, có một đồng chuẩn",
          "nameEn": "Three suspects, heavy-or-light unknown, plus a genuine coin",
          "qVi": "Có ba đồng A,B,C; đúng một đồng giả nhưng có thể nặng hay nhẹ; có thêm G chắc chắn chuẩn. Tìm đồng giả và chiều lệch trong hai lần cân.",
          "qEn": "Among A,B,C exactly one is counterfeit, heavy or light, and G is certified genuine. Identify both the coin and the direction in two weighings.",
          "solVi": "Cân A với B. Nếu cân bằng, C là giả; cân C với G để biết nặng/nhẹ. Nếu A>B, chỉ còn A nặng hoặc B nhẹ; cân A với G: A>G thì A nặng, cân bằng thì B nhẹ. Trường hợp A<B đối xứng. Sáu giả thuyết không thể phân biệt chỉ qua ba kết quả của một phép cân.",
          "solEn": "Weigh A versus B. If equal, compare C with G to determine its direction. If A>B, candidates are A-heavy or B-light; compare A with G: heavier means A-heavy, equality means B-light. The A<B case is symmetric. Six hypotheses cannot be resolved by one ternary weighing."
        },
        {
          "levels": [
            3,
            4
          ],
          "nameVi": "Biểu diễn số 11 bằng quả cân 1,3,9",
          "nameEn": "Balanced ternary for mass eleven",
          "qVi": "Với quả cân 1,3,9 đơn vị và một cân đĩa, giải thích cách cân vật khối lượng 11 đơn vị.",
          "qEn": "Given unit weights 1,3,9 and an equal-arm balance, explain how to measure an 11-unit object.",
          "solVi": "Vì 11=9+3−1, đặt vật và quả 1 cùng một đĩa; đĩa kia đặt quả 9 và 3. Hai bên cân bằng nếu vật có khối lượng 11.",
          "solEn": "Since 11=9+3−1, place the object with the 1-unit weight on one pan and the 9- and 3-unit weights on the other."
        }
      ],
      "exercises": [
        [
          "Có ba đồng xu giống nhau, biết đúng một đồng nhẹ hơn. Số lần cân đĩa ít nhất?",
          "Three visually identical coins contain one known-lighter coin. Minimum balance weighings?",
          "1",
          "Cân A với B; lệch thì xác định đồng nhẹ, cân bằng thì C nhẹ. Không cần hơn một phép.",
          "Compare A and B; their relative weights or equality identifies the lighter coin in one weighing.",
          2
        ],
        [
          "Có chín đồng xu và đúng một đồng nhẹ hơn. Tối thiểu bao nhiêu phép cân đĩa?",
          "Nine coins with exactly one lighter coin: minimum balance weighings?",
          "2",
          "3²=9, hai phép cân đủ bằng chia 3–3–3 rồi 1–1; một phép có tối đa ba kết quả.",
          "Split 3–3–3 and then compare two of the remaining three. One weighing can distinguish at most three suspects.",
          2
        ],
        [
          "Cân đĩa đối xứng cho tối đa bao nhiêu loại kết quả trong một lần cân?",
          "How many outcomes can one equal-arm balance weighing produce?",
          "3",
          "Trái nặng, cân bằng, phải nặng.",
          "Left-heavy, equal, or right-heavy: three outcomes.",
          2
        ],
        [
          "Có bốn đồng xu, một đồng đã biết nhẹ hơn. Cần tối thiểu bao nhiêu phép cân?",
          "Four coins contain one known-lighter coin. What is the minimum number of weighings?",
          "2",
          "Một phép có tối đa ba kết quả nên chưa đủ cho bốn đồng. Cân 1 với 1; nếu cân bằng cân hai đồng còn lại, nếu lệch biết ngay. Trường hợp xấu nhất hai phép.",
          "One weighing has at most three outcomes. Compare one against one; if equal, compare the remaining two; otherwise the lighter pan identifies it.",
          2
        ],
        [
          "Có mười đồng xu, một đồng đã biết nhẹ hơn. Cần tối thiểu bao nhiêu phép cân?",
          "Ten coins contain one known-lighter coin. Minimum worst-case weighings?",
          "3",
          "3²=9<10≤27=3³. Chia gần đều thành 3 nhóm, lặp tối đa ba lần.",
          "Since 9<10≤27, the ternary bound gives three; near-equal group splitting attains it.",
          3
        ],
        [
          "Có 27 đồng xu và một đồng đã biết nhẹ hơn. Số lần cân tối ưu là bao nhiêu?",
          "One known-lighter coin among 27. Optimal worst-case weighing count?",
          "3",
          "Chia 9–9–9, rồi 3–3–3 và cuối 1–1. Hai phép chỉ có 9 kết quả, nên ít nhất ba.",
          "Split into groups 9–9–9, then 3–3–3, then 1–1. Two weighings yield at most nine leaves, so three are optimal.",
          3
        ],
        [
          "Ba đồng A,B,C có đúng một đồng giả chưa biết nặng hay nhẹ và có thêm G chuẩn. Cần ít nhất bao nhiêu lần cân để tìm đồng giả và chiều lệch?",
          "Among A,B,C one coin is heavy or light counterfeit; G is known genuine. Minimum balance weighings to identify coin and direction?",
          "2",
          "Có sáu giả thuyết nên một phép cân tối đa ba nhánh không đủ. Hai phép đạt được: cân A–B; nếu cân bằng cân C–G, nếu lệch cân A–G và suy luận theo chiều lệch.",
          "Six hypotheses require at least two weighings. A vs B then C vs G (if equal) or A vs G (if unbalanced) resolves all outcomes.",
          3
        ],
        [
          "Chín đồng xu, đúng một đồng giả có thể nặng hoặc nhẹ. Chỉ dùng cận 3^k, số phép cân ít nhất theo thông tin là bao nhiêu?",
          "Nine suspects, exactly one counterfeit either heavy or light. What is the information-theoretic lower bound k, without claiming feasibility?",
          "3",
          "Có 18 giả thuyết; 3²=9<18≤3³=27 nên k≥3. Cận chỉ cần, chưa chứng minh làm được.",
          "There are 18 hypotheses and 3²<18≤3³, giving k≥3; this counting bound does not establish a valid weighing strategy.",
          3
        ],
        [
          "Với ba quả cân 1,3,9 đặt được ở cả hai đĩa, khối lượng 8 biểu diễn bằng hiệu nào?",
          "Using 1,3,9 weights on either pan, express mass eight as a signed combination.",
          "9−1",
          "Đặt vật 8 cùng quả cân 1 ở một đĩa, quả 9 ở đĩa kia: 8+1=9.",
          "Put the 8-unit object with the 1-unit weight against the 9-unit weight: 8+1=9.",
          3
        ],
        [
          "Có 13 đồng xu nghi vấn, đúng một đồng giả nặng hoặc nhẹ, không có đồng chuẩn độc lập. Ba phép cân đĩa có bảo đảm tìm đúng đồng và chiều lệch?",
          "Thirteen suspects, exactly one heavy-or-light counterfeit, no certified genuine coin. Can three balance weighings always identify both coin and direction?",
          "Không / No",
          "Ở phép đầu cân x đồng với x đồng. Nếu lệch, còn 2x giả thuyết định hướng, đòi 2x≤9 nên x≤4. Nếu cân bằng, còn 13−2x đồng nghi vấn mỗi đồng có hai chiều, đòi 2(13−2x)≤9 nên x≥5. Mâu thuẫn.",
          "Suppose the first comparison uses x versus x coins. An imbalance leaves 2x directed hypotheses, forcing 2x≤9, hence x≤4. A balance leaves 13−2x suspect coins with two directions each, forcing 2(13−2x)≤9, hence x≥5. Contradiction.",
          4
        ],
        [
          "Có bốn túi, mỗi đồng chuẩn 10g; chỉ một túi có đồng 11g; mỗi túi đủ đồng. Dùng cân điện tử chính xác và lấy lần lượt 1,2,3,4 đồng thì cần bao nhiêu phép cân để xác định túi giả?",
          "Four bags contain coins normally weighing 10 g, but exactly one bag has 11 g coins. Each bag has enough coins. If we take 1,2,3,4 coins respectively and use an exact digital scale, how many weighings identify the faulty bag?",
          "1",
          "Khối lượng chuẩn 10×(1+2+3+4)=100g. Khối lượng đo được 101,102,103 hoặc 104g, sai lệch cho biết túi 1–4, nên một lần đủ.",
          "The expected mass is 100 g. The measured mass is 101,102,103, or 104 g, and its excess identifies the corresponding bag in one weighing.",
          4
        ],
        [
          "Dùng quả cân 1,3,9 ở hai đĩa cân, biểu diễn 11 bằng tổng có dấu.",
          "Using weights 1,3,9 on both sides of a balance, give a signed representation of 11.",
          "9+3−1",
          "Vì 11+1=9+3, đặt vật với quả cân 1 một bên và 9,3 bên kia.",
          "Because 11+1=9+3, place the object and 1 on one pan, and 9 and 3 on the other.",
          4
        ]
      ]
    },
    {
      "id": "A01-C01",
      "primary": 3,
      "levels": [
        3,
        4
      ],
      "title": "Advanced Triangle Geometry",
      "titleVi": "Hình học tam giác nâng cao",
      "source": "Based on Dr. Dang Minh Tuan, AMC 12 Preparation Revised Edition, Volume I, Chapter 1, Advanced Triangle Geometry (original manuscript chapter pages 1–3 and Appendix A solution pages 18–19). Eight original author-created exercises G01–G08 and their solutions are adapted from that manuscript into a bilingual web reader. Not a reproduction of official AMC past-paper text.",
      "outcomes": {
        "en": [
          "Use metric identities to connect sides, angles, circumradii, inradii and areas.",
          "Find angle-bisector and median lengths and explain the assumptions of each formula.",
          "Apply Ceva's and Menelaus's theorems to concurrent or collinear configurations.",
          "Construct complete arguments using area ratios, a countercheck and appropriate directed configurations."
        ],
        "vi": [
          "Dùng hệ thức lượng để liên hệ cạnh, góc, bán kính ngoại tiếp, nội tiếp và diện tích.",
          "Tính độ dài phân giác, trung tuyến và làm rõ giả thiết sử dụng từng công thức.",
          "Vận dụng định lý Ceva và Menelaus trong cấu hình đồng quy hoặc thẳng hàng.",
          "Trình bày lập luận hoàn chỉnh bằng tỉ số diện tích, kiểm chứng kết quả và xác định đúng điểm nằm ngoài tam giác."
        ]
      },
      "lessons": [
        {
          "id": "A01-C01-S1",
          "levels": [
            3
          ],
          "titleEn": "Metric relations beyond Pythagoras",
          "titleVi": "Hệ thức lượng trong tam giác",
          "en": "Let a=BC, b=CA, c=AB, and let A, B, C be the opposite angles. The laws of cosines and sines convert between side lengths and angles. If K denotes area, s semiperimeter, r inradius and R circumradius, combine Heron's formula with K=rs=abc/(4R). Always match a named angle to its opposite side.",
          "vi": "Đặt a=BC, b=CA, c=AB và A, B, C lần lượt là các góc đối diện. Định lý cosin và sin giúp chuyển đổi giữa độ dài cạnh và số đo góc. Với K là diện tích, s là nửa chu vi, r là bán kính nội tiếp và R là bán kính ngoại tiếp, ta có thể kết hợp công thức Heron với K=rs=abc/(4R). Phải ghép đúng góc và cạnh đối diện.",
          "math": "\\[\na^2=b^2+c^2-2bc\\cos A,\\quad \\frac a{\\sin A}=\\frac b{\\sin B}=\\frac c{\\sin C}=2R.\n\\]\n\\[\nK=\\frac12 bc\\sin A=rs=\\frac{abc}{4R},\\qquad\ns=\\frac{a+b+c}{2},\\quad K=\\sqrt{s(s-a)(s-b)(s-c)}.\n\\]"
        },
        {
          "id": "A01-C01-S2",
          "levels": [
            3
          ],
          "titleEn": "Angle bisectors, medians, and Stewart's theorem",
          "titleVi": "Phân giác, trung tuyến và định lý Stewart",
          "en": "When the internal angle bisector AD meets BC at D, the segment ratio equals the adjacent-side ratio. The bisector length follows from Stewart's theorem, while the median has a separate length formula. The formulas do not apply to arbitrary cevians without the required assumptions. The identity AD²=bc−mn is not independent of the angle-bisector theorem: with m/n=c/b and m+n=a, substitute m=ac/(b+c), n=ab/(b+c) into Stewart’s theorem and simplify. This derivation must be justified before applying the compact formula.",
          "vi": "Khi phân giác trong AD cắt BC tại D, tỉ số hai đoạn trên BC bằng tỉ số hai cạnh kề góc A. Độ dài phân giác được suy ra từ định lý Stewart, còn trung tuyến có công thức độ dài riêng. Không được áp dụng công thức phân giác cho một đường cevian bất kỳ. Hệ thức AD²=bc−mn không phải một công thức độc lập: từ m/n=c/b và m+n=a, ta có m=ac/(b+c), n=ab/(b+c). Thế vào định lý Stewart rồi rút gọn sẽ suy ra hệ thức. Học sinh cần chứng minh điều kiện sử dụng trước khi áp dụng công thức rút gọn.",
          "math": "\\[\n\\frac{BD}{DC}=\\frac{AB}{AC}=\\frac cb,\\quad\nAD^2=bc-BD\\cdot DC,\\quad\nm_a=\\frac12\\sqrt{2b^2+2c^2-a^2}.\n\\]",
          "detailedTheory": [
            {
              "code": "GEO-TRI-MED-01",
              "titleEn": "Median and centroid: what is preserved?",
              "titleVi": "Trung tuyến và trọng tâm bảo toàn điều gì?",
              "en": "A median joins a vertex to the midpoint of the opposite side. The medians are concurrent at a centroid G, and each is divided 2:1 from the vertex. A coordinate proof chooses position vectors a,b,c and midpoint m=(b+c)/2; then g=(a+b+c)/3=a+(2/3)(m−a). The relation AG:GM=2:1 is a consequence, not a diagram measurement.",
              "vi": "Trung tuyến nối đỉnh với trung điểm cạnh đối. Ba trung tuyến đồng quy tại G, mỗi trung tuyến được chia theo tỉ số 2:1 từ đỉnh. Dùng vectơ vị trí a,b,c, trung điểm m=(b+c)/2 thì g=(a+b+c)/3=a+(2/3)(m−a). Tỉ số AG:GM=2:1 phải được suy ra từ phép tính hoặc diện tích, không đo hình.",
              "math": "\\[M=\\frac{B+C}{2},\\qquad G=\\frac{A+B+C}{3},\\qquad AG:GM=2:1.\\]",
              "readingHintEn": "Try source item G06 and new assessment S2-Q14–Q17.",
              "readingHintVi": "Thử bài gốc G06 và các câu đánh giá S2-Q14–Q17.",
              "provenance": "Original independent exposition; aligned with author's Chapter 1 G03–G08 and standard Euclidean theorems. World Scientific Vol. 8 ch. 14/15 used at topic-index level only."
            },
            {
              "code": "GEO-TRI-BIS-01",
              "titleEn": "Angle-bisector theorem from areas",
              "titleVi": "Chứng minh định lý phân giác bằng diện tích",
              "en": "Let AD be the internal bisector of ∠BAC and D∈BC. Triangles ABD and ACD have a common altitude from A to line BC, so their area ratio is BD/DC. Using two sides and their included angles at A, their area ratio is also AB·sin∠BAD/(AC·sin∠DAC)=AB/AC, since ∠BAD=∠DAC. Equate the two ratios. It is essential that the two triangles are nondegenerate and AD is the internal, rather than an arbitrary, cevian.",
              "vi": "Cho AD là phân giác trong ∠BAC và D∈BC. Hai tam giác ABD và ACD có chung chiều cao từ A xuống BC nên tỉ số diện tích bằng BD/DC. Mặt khác, công thức diện tích theo hai cạnh và góc xen giữa cho tỉ số bằng AB·sin∠BAD/(AC·sin∠DAC)=AB/AC vì hai góc tại A bằng nhau. Đồng nhất hai tỉ số. Điều kiện cần: hai tam giác không suy biến và AD thực sự là phân giác trong.",
              "math": "\\[\\frac{BD}{DC}=\\frac{[ABD]}{[ACD]}=\\frac{AB\\sin\\angle BAD}{AC\\sin\\angle DAC}=\\frac{AB}{AC}.\\]",
              "readingHintEn": "Before G03/G05, verify BD+DC=BC and the adjacent-side pairing.",
              "readingHintVi": "Trước G03/G05, kiểm tra BD+DC=BC và ghép đúng hai cạnh kề.",
              "provenance": "Original independent exposition; aligned with author's Chapter 1 G03–G08 and standard Euclidean theorems. World Scientific Vol. 8 ch. 14/15 used at topic-index level only."
            },
            {
              "code": "GEO-TRI-STEW-01",
              "titleEn": "Stewart's theorem for a general cevian",
              "titleVi": "Định lý Stewart cho một cevian bất kỳ",
              "en": "Fix triangle ABC with a=BC, b=CA, c=AB and a point D strictly between B and C. Write m=BD, n=DC and d=AD. Choose coordinates B=(0,0), C=(m+n,0), D=(m,0), A=(u,v). Expand the squared distances. The general cevian identity follows without assuming D is a midpoint or angle-bisector foot. This is the correct formula for a point D whose side ratio is arbitrary.",
              "vi": "Trong tam giác ABC đặt a=BC, b=CA, c=AB và D ở bên trong BC. Gọi m=BD, n=DC, d=AD. Chọn B=(0,0), C=(m+n,0), D=(m,0), A=(u,v). Khai triển bình phương các khoảng cách để thu được hệ thức tổng quát. Không cần giả thiết D là trung điểm hay giao điểm phân giác. Đây mới là công thức phù hợp với D tùy ý.",
              "math": "\\[b^2m+c^2n=(m+n)(d^2+mn),\\qquad d^2=\\frac{b^2m+c^2n}{m+n}-mn.\\]",
              "readingHintEn": "Apply to source G05, then alter BD from 5 to 3 to see why the shortcut fails.",
              "readingHintVi": "Giải G05, rồi thay BD từ 5 thành 3 để thấy công thức rút gọn không còn đúng.",
              "provenance": "Original independent exposition; aligned with author's Chapter 1 G03–G08 and standard Euclidean theorems. World Scientific Vol. 8 ch. 14/15 used at topic-index level only."
            },
            {
              "code": "GEO-TRI-STEW-02",
              "titleEn": "Bisector-length formula as a corollary",
              "titleVi": "Công thức độ dài phân giác là một hệ quả",
              "en": "Under the internal angle-bisector condition, m/n=c/b and m+n=a. Hence m=ac/(b+c), n=ab/(b+c). Substitute these into Stewart's theorem and simplify to d²=bc−mn. The formula is invalid for arbitrary cevians; compare with the actual median in a scalene triangle.",
              "vi": "Khi AD là phân giác trong, m/n=c/b và m+n=a nên m=ac/(b+c), n=ab/(b+c). Thay hai biểu thức vào Stewart rồi rút gọn được d²=bc−mn. Không dùng công thức này cho cevian bất kỳ; hãy so sánh với trung tuyến trong tam giác thường.",
              "math": "\\[m=\\frac{ac}{b+c},\\qquad n=\\frac{ab}{b+c},\\qquad d^2=bc-mn.\\]",
              "readingHintEn": "An answer with the correct number but an invalid formula is not a correct proof.",
              "readingHintVi": "Đúng số nhưng dùng công thức không thỏa giả thiết vẫn là một lời giải sai.",
              "provenance": "Original independent exposition; aligned with author's Chapter 1 G03–G08 and standard Euclidean theorems. World Scientific Vol. 8 ch. 14/15 used at topic-index level only."
            },
            {
              "code": "GEO-TRI-EXTBIS-01",
              "titleEn": "External angle bisectors and directed ratios",
              "titleVi": "Phân giác ngoài và tỉ số có hướng",
              "en": "The external bisector, if it meets the opposite side-line at a finite point, meets an extension rather than the segment itself; a directed-segment convention is safer than treating all ratios as positive interior divisions. In an isosceles case the external bisector can be parallel to the opposite side. State point order and exceptional cases before calculation.",
              "vi": "Phân giác ngoài, nếu có giao điểm hữu hạn với đường thẳng chứa cạnh đối, sẽ cắt phần kéo dài chứ không cắt đoạn cạnh. Vì vậy phải quy ước đoạn có hướng thay vì dùng máy móc công thức chia trong. Với tam giác cân, phân giác ngoài có thể song song với cạnh đối. Cần nêu rõ thứ tự điểm và trường hợp đặc biệt.",
              "math": "\\[\\frac{\\overline{BD}}{\\overline{DC}}=-\\frac{AB}{AC}\\quad\\text{(one consistent directed-length convention)}.\\]",
              "readingHintEn": "Advanced boundary check: show which part of the proof of the internal bisector theorem breaks.",
              "readingHintVi": "Kiểm chứng nâng cao: chỉ ra bước nào của chứng minh phân giác trong không áp dụng được.",
              "provenance": "Original independent exposition; aligned with author's Chapter 1 G03–G08 and standard Euclidean theorems. World Scientific Vol. 8 ch. 14/15 used at topic-index level only."
            }
          ]
        },
        {
          "id": "A01-C01-S3",
          "levels": [
            4
          ],
          "titleEn": "Ceva, Menelaus, and area-ratio reasoning",
          "titleVi": "Ceva, Menelaus và lập luận bằng tỉ số diện tích",
          "en": "For points D on BC, E on CA and F on AB, Ceva identifies concurrency of AD, BE, CF. When F lies beyond B on the line AB and D,E are on the other sides, Menelaus identifies collinearity. Both involve a product of ratios equal to one in the specified configurations. Their geometric meanings differ; the external point must not be overlooked. Domain check: the positive-length Ceva relation requires D,E,F on the three segments and concurrency of the corresponding cevians; the positive-length Menelaus expression used here requires D∈BC, E∈CA and F beyond B on the ray AB, with D,E,F collinear. Other configurations require directed ratios and their signs. For G07, area ratios can also be verified by choosing [ABP]=4t, [BCP]=3t, [CAP]=6t and checking both given side divisions.",
          "vi": "Với D thuộc BC, E thuộc CA và F thuộc AB, định lý Ceva xác định điều kiện để AD, BE, CF đồng quy. Nếu F nằm ngoài đoạn AB về phía B, còn D và E nằm trên hai cạnh kia, định lý Menelaus xác định điều kiện thẳng hàng. Cả hai có tích các tỉ số bằng một trong những cấu hình đã nêu, nhưng mang ý nghĩa hình học khác nhau. Điểm nằm ngoài tam giác là giả thiết quan trọng. Điều kiện miền: hệ thức Ceva theo độ dài dương dùng cho D,E,F nằm trên ba cạnh và ba đường cevian đồng quy; hệ thức Menelaus theo độ dài dương ở đây chỉ áp dụng với D∈BC, E∈CA và F ở ngoài B trên tia AB, đồng thời D,E,F thẳng hàng. Các cấu hình khác cần tỉ số đoạn có hướng cùng dấu thích hợp. Với G07, có thể kiểm tra ngược các tỉ số diện tích [ABP]=4t, [BCP]=3t, [CAP]=6t bằng hai tỉ số chia cạnh đã cho.",
          "math": "\\[\n\\frac{BD}{DC}\\cdot\\frac{CE}{EA}\\cdot\\frac{AF}{FB}=1.\n\\]\n\\(\\text{Ceva: concurrency; Menelaus (specified external configuration): collinearity.}\\)",
          "detailedTheory": [
            {
              "code": "GEO-TRI-AREA-01",
              "titleEn": "The equal-altitude area lemma",
              "titleVi": "Bổ đề diện tích khi cùng chiều cao",
              "en": "Two triangles with bases on the same straight line and the same perpendicular height have areas proportional to their bases. If P lies on the segment AD from vertex A to BC and D∈BC, then [ABP]/[ACP]=BD/DC. This remains true because triangles ABP and ACP are obtained by scaling the triangles ABD and ACD by the same factor along AD.",
              "vi": "Hai tam giác có đáy trên cùng đường thẳng và cùng chiều cao thì tỉ số diện tích bằng tỉ số đáy. Với P thuộc đoạn AD và D∈BC, [ABP]/[ACP]=BD/DC. Điều này đúng vì hai tam giác ABP và ACP có tỉ số với ABD và ACD cùng bằng hệ số vị trí P trên AD.",
              "math": "\\[\\frac{[ABP]}{[ACP]}=\\frac{BD}{DC},\\qquad \\frac{[BCP]}{[ABP]}=\\frac{CE}{EA}.\\]",
              "readingHintEn": "Draw P inside ABC and use the diagram to test both equal-altitude pairs.",
              "readingHintVi": "Vẽ P trong tam giác và kiểm chứng hai cặp tam giác có cùng chiều cao.",
              "provenance": "Original independent exposition; aligned with author's Chapter 1 G03–G08 and standard Euclidean theorems. World Scientific Vol. 8 ch. 14/15 used at topic-index level only."
            },
            {
              "code": "GEO-TRI-CEVA-01",
              "titleEn": "Ceva: why three cevians concur",
              "titleVi": "Ceva: vì sao ba cevian đồng quy",
              "en": "Assume D∈BC, E∈CA, F∈AB, and AD, BE, CF meet at an interior P. The three factors are [ABP]/[CAP], [BCP]/[ABP] and [CAP]/[BCP]. Their product telescopes to one. Conversely, construct P=AD∩BE; the line CP reaches AB at a unique F′ that satisfies the product. Thus if a third point F satisfies the same ratio, F=F′, proving concurrence. This establishes an if-and-only-if criterion.",
              "vi": "Giả sử D∈BC, E∈CA, F∈AB và AD, BE, CF gặp nhau tại P bên trong. Ba thừa số Ceva lần lượt bằng [ABP]/[CAP], [BCP]/[ABP], [CAP]/[BCP]. Tích triệt tiêu bằng 1. Chiều đảo: lấy P=AD∩BE, CP cắt AB ở F′ duy nhất thỏa tích. Nếu F cũng cho đúng tỉ số thì F=F′, suy ra ba cevian đồng quy. Vì vậy Ceva là điều kiện cần và đủ.",
              "math": "\\[\\frac{BD}{DC}\\frac{CE}{EA}\\frac{AF}{FB}=\\frac{[ABP]}{[CAP]}\\frac{[BCP]}{[ABP]}\\frac{[CAP]}{[BCP]}=1.\\]",
              "readingHintEn": "Source G07 gives the three areas in ratio 4:3:6; reconstruct all side ratios.",
              "readingHintVi": "Bài nguồn G07 cho tỉ số diện tích 4:3:6; hãy dựng lại ba tỉ số chia cạnh.",
              "provenance": "Original independent exposition; aligned with author's Chapter 1 G03–G08 and standard Euclidean theorems. World Scientific Vol. 8 ch. 14/15 used at topic-index level only."
            },
            {
              "code": "GEO-TRI-MEN-01",
              "titleEn": "Menelaus: collinearity and external points",
              "titleVi": "Menelaus: thẳng hàng và điểm ngoài",
              "en": "For D∈BC, E∈CA and F beyond B on ray AB, the collinearity of D,E,F implies (BD/DC)(CE/EA)(AF/FB)=1 in positive lengths. The same product as Ceva has a different meaning only because one of the points lies outside the triangle. Use directed ratios for other arrangements. This does not imply concurrency of AD, BE, CF.",
              "vi": "Cho D∈BC, E∈CA, F nằm ngoài B trên tia AB. Nếu D,E,F thẳng hàng thì (BD/DC)(CE/EA)(AF/FB)=1 với độ dài dương. Tuy biểu thức giống Ceva, ý nghĩa hình học khác hẳn vì một điểm nằm ngoài tam giác. Cấu hình khác đòi hỏi đoạn có hướng. Không suy ra ba đường AD, BE, CF đồng quy.",
              "math": "\\[\\frac{BD}{DC}\\cdot\\frac{CE}{EA}\\cdot\\frac{AF}{FB}=1\\quad\\text{(external F beyond B).}\\]",
              "readingHintEn": "For original source G08, the factors are 1/2, 1/3 and 6.",
              "readingHintVi": "Bài nguồn G08 có ba thừa số 1/2, 1/3 và 6.",
              "provenance": "Original independent exposition; aligned with author's Chapter 1 G03–G08 and standard Euclidean theorems. World Scientific Vol. 8 ch. 14/15 used at topic-index level only."
            },
            {
              "code": "GEO-TRI-BARY-01",
              "titleEn": "Area coordinates for deeper Olympiad reasoning",
              "titleVi": "Tọa độ diện tích cho lập luận Olympic",
              "en": "For an interior point P of ABC, let x=[BCP]/K, y=[CAP]/K, z=[ABP]/K, where K=[ABC]. Then x,y,z>0 and x+y+z=1. These are barycentric weights relative to the vertices A,B,C. Ceva becomes a product identity among the weights, and area ratios can be manipulated without assigning Cartesian coordinates.",
              "vi": "Với P bên trong ABC, đặt x=[BCP]/K, y=[CAP]/K, z=[ABP]/K, K=[ABC]. Khi đó x,y,z>0, x+y+z=1. Đây là trọng số barycentric đối với các đỉnh A,B,C. Ta có thể phân tích Ceva và tỉ số diện tích mà không cần đặt hệ trục Descartes.",
              "math": "\\[x+y+z=1,\\quad x,y,z>0,\\quad \\frac{BD}{DC}=\\frac zy,\\ \\frac{CE}{EA}=\\frac xz,\\ \\frac{AF}{FB}=\\frac yx.\\]",
              "readingHintEn": "Transfer check: from 4:3:6 and K=65, reconstruct the three subareas and the Ceva product.",
              "readingHintVi": "Bài chuyển giao: từ 4:3:6 và K=65 suy ra các diện tích thành phần và tích Ceva.",
              "provenance": "Original independent exposition; aligned with author's Chapter 1 G03–G08 and standard Euclidean theorems. World Scientific Vol. 8 ch. 14/15 used at topic-index level only."
            },
            {
              "code": "GEO-TRI-STRAT-01",
              "titleEn": "When to choose Ceva, Menelaus, area ratios or coordinates",
              "titleVi": "Chọn Ceva, Menelaus, diện tích hay tọa độ",
              "en": "First inspect the task's demand: concurrence suggests Ceva, collinearity suggests Menelaus, unknown subareas suggest a common-altitude argument, and multiple constructed intersections may justify barycentric or coordinate methods. An identical numeric product does not identify the correct theorem; incidence and point order must be verified. Advanced VMO/TST circle configurations also require circle geometry and transformations outside this chapter.",
              "vi": "Trước tiên xác định đích chứng minh: đồng quy hướng tới Ceva, thẳng hàng hướng tới Menelaus, tỉ số diện tích hướng tới bổ đề cùng chiều cao; nhiều giao điểm có thể cần tọa độ diện tích hoặc Descartes. Không dựa riêng vào tích số bằng 1 để gọi tên định lý; phải kiểm tra cấu hình và thứ tự điểm. Những cấu hình VMO/TST liên quan đường tròn còn cần kiến thức phép quay, vị tự và phương tích ngoài chương này.",
              "math": "\\[\\text{Identify geometry}\\ \\longrightarrow\\ \\text{select tool}\\ \\longrightarrow\\ \\text{check signed ratios}.\\]",
              "readingHintEn": "VMO 2026 Day 2 Problem 5 is indexed as a later capstone—not presented as a direct Ceva exercise.",
              "readingHintVi": "Bài 5 VMO 2026 ngày 2 chỉ được lập chỉ mục như chủ đề đỉnh cao, không gán trực tiếp thành bài Ceva.",
              "provenance": "Original independent exposition; aligned with author's Chapter 1 G03–G08 and standard Euclidean theorems. World Scientific Vol. 8 ch. 14/15 used at topic-index level only."
            }
          ]
        }
      ],
      "theorem": {
        "nameEn": "Stewart's theorem",
        "nameVi": "Định lý Stewart",
        "en": "In triangle ABC, let D be on BC, with BD=m, DC=n and BC=a=m+n. Let AB=c, AC=b and AD=d. Then b²m+c²n=a(d²+mn).",
        "vi": "Trong tam giác ABC, lấy D trên BC, BD=m, DC=n, BC=a=m+n. Gọi AB=c, AC=b và AD=d. Khi đó b²m+c²n=a(d²+mn).",
        "proofEn": "Place B=(0,0), C=(a,0), D=(m,0), A=(u,v). Then c²=u²+v², b²=(u−a)²+v² and d²=(u−m)²+v². Expand b²m+c²n−a(d²+mn); all terms cancel using n=a−m. Hence the identity holds.",
        "proofVi": "Đặt B=(0,0), C=(a,0), D=(m,0), A=(u,v). Ta có c²=u²+v², b²=(u−a)²+v² và d²=(u−m)²+v². Khai triển b²m+c²n−a(d²+mn), mọi hạng tử triệt tiêu do n=a−m; suy ra đẳng thức.",
        "levels": [
          3,
          4
        ]
      },
      "examples": [
        {
          "levels": [
            3
          ],
          "nameEn": "Heron's formula and inradius",
          "nameVi": "Diện tích Heron và bán kính nội tiếp",
          "qEn": "A triangle has AB=13, AC=15 and BC=14. Determine its area and inradius.",
          "qVi": "Tam giác có AB=13, AC=15 và BC=14. Tính diện tích và bán kính đường tròn nội tiếp.",
          "solEn": "The semiperimeter is s=(13+15+14)/2=21. Heron gives K=√(21·8·6·7)=84. Since K=rs, the inradius is r=84/21=4.",
          "solVi": "Nửa chu vi s=(13+15+14)/2=21. Theo Heron, K=√(21·8·6·7)=84. Vì K=rs nên r=84/21=4."
        },
        {
          "levels": [
            3
          ],
          "nameEn": "Internal angle bisector length",
          "nameVi": "Độ dài phân giác trong",
          "qEn": "In triangle ABC, AB=10, AC=14 and BC=12. The internal bisector of A meets BC at D. Find AD.",
          "qVi": "Trong tam giác ABC, AB=10, AC=14, BC=12. Phân giác trong của góc A cắt BC tại D. Tính AD.",
          "solEn": "BD:DC=10:14=5:7, and BD+DC=12, so BD=5, DC=7. The bisector identity gives AD²=AB·AC−BD·DC=140−35=105. Thus AD=√105. The identity follows by substituting the angle-bisector ratio into Stewart’s theorem; it applies to the internal bisector, not to an arbitrary cevian.",
          "solVi": "Theo định lý phân giác, BD:DC=10:14=5:7; vì BC=12 nên BD=5, DC=7. Công thức độ dài phân giác cho AD²=10·14−5·7=105. Vậy AD=√105. Hệ thức rút gọn xuất phát từ định lý Stewart kết hợp định lý phân giác trong; không áp dụng nguyên dạng cho một cevian bất kỳ."
        },
        {
          "levels": [
            4
          ],
          "nameEn": "Ceva and concurrency",
          "nameVi": "Định lý Ceva và đồng quy",
          "qEn": "Three cevians through A, B and C are concurrent. If BD:DC=2:3 and CE:EA=3:4, determine AF:FB.",
          "qVi": "Ba đường cevian qua A, B, C đồng quy. Biết BD:DC=2:3 và CE:EA=3:4, hãy tìm AF:FB.",
          "solEn": "Ceva yields (2/3)(3/4)(AF/FB)=1. Therefore AF/FB=2 and AF:FB=2:1.",
          "solVi": "Theo Ceva, (2/3)(3/4)(AF/FB)=1. Suy ra AF/FB=2, hay AF:FB=2:1."
        }
      ],
      "exercises": [
        [
          "Trong tam giác ABC, AB=13, AC=15, BC=14. Tính cos A.",
          "In triangle ABC, AB=13, AC=15 and BC=14. Compute cos A.",
          "33/65",
          "Vì BC đối diện A, định lý cosin cho 14²=13²+15²−2·13·15 cos A. Do đó 390 cos A=169+225−196=198, nên cos A=33/65.",
          "Since BC is opposite A, the cosine law gives 14²=13²+15²−2·13·15 cos A. Thus 390 cos A=169+225−196=198 and cos A=33/65.",
          3
        ],
        [
          "Góc A=30°, góc B=45° và BC=6. Tính CA.",
          "If A=30°, B=45° and BC=6, find CA.",
          "6√2",
          "Theo định lý sin, CA/sin45°=BC/sin30°=6/(1/2). Vậy CA=6(√2/2)/(1/2)=6√2.",
          "By the sine law, CA/sin45°=6/sin30°. Hence CA=6(√2/2)/(1/2)=6√2.",
          3
        ],
        [
          "Trong tam giác ABC, AB=10, AC=15, BC=20. Phân giác trong góc A cắt BC tại D. Tính BD.",
          "In triangle ABC, AB=10, AC=15, BC=20. The internal bisector of A meets BC at D. Find BD.",
          "8",
          "Định lý phân giác cho BD/DC=10/15=2/3. Tổng BD+DC=20 nên BD=20·2/(2+3)=8.",
          "The angle-bisector theorem yields BD/DC=10/15=2/3. Since BD+DC=20, BD=20·2/5=8.",
          3
        ],
        [
          "Tam giác có các cạnh 13,13,10. Tính độ dài trung tuyến đến cạnh 10.",
          "A triangle has side lengths 13,13,10. Find the median to the side of length 10.",
          "12",
          "Trong tam giác cân, trung tuyến đến đáy đồng thời là đường cao. Nửa đáy bằng 5. Áp dụng Pythagoras, trung tuyến dài √(13²−5²)=√144=12.",
          "In the isosceles triangle, the median to the base is also perpendicular to it. Half the base is 5, so its length is √(13²−5²)=12.",
          3
        ],
        [
          "Trong tam giác ABC, AB=10, AC=14, BC=12. Tính độ dài phân giác trong từ A.",
          "In triangle ABC with AB=10, AC=14 and BC=12, determine the length of the internal bisector from A.",
          "√105",
          "BD:DC=10:14=5:7, suy ra BD=5 và DC=7. Công thức phân giác: AD²=10·14−5·7=105 nên AD=√105.",
          "The bisector divides BC in the ratio 5:7, so BD=5, DC=7. Using Stewart's corollary, AD²=10·14−5·7=105, hence AD=√105.",
          3
        ],
        [
          "Hai trung tuyến AM và BN cắt nhau tại G. Hãy tìm AG:GM và giải thích bằng lập luận chứ không chỉ trích dẫn định lý trọng tâm.",
          "Medians AM and BN meet at G. Determine AG:GM and justify rather than only quoting the centroid rule.",
          "2:1",
          "Với vectơ vị trí a,b,c của A,B,C, trung điểm M của BC có vectơ (b+c)/2. Trọng tâm g=(a+b+c)/3=a+(2/3)(M−a) nằm trên AM và tương tự nằm trên BN. Vì AG=(2/3)AM và GM=(1/3)AM nên AG:GM=2:1.",
          "Let vertex position vectors be a,b,c and M=(b+c)/2. The point g=(a+b+c)/3=a+(2/3)(M−a) lies on AM and likewise on BN. Hence AG/AM=2/3, GM/AM=1/3, so AG:GM=2:1.",
          3
        ],
        [
          "Các đường AD, BE, CF đồng quy tại P trong tam giác ABC. Biết BD:DC=2:3 và CE:EA=3:4. Tìm [ABP]:[BCP]:[CAP] và giải thích cách suy ra AF:FB.",
          "In triangle ABC, cevians AD, BE and CF concur at interior P. Given BD:DC=2:3 and CE:EA=3:4, find [ABP]:[BCP]:[CAP], then determine AF:FB.",
          "4:3:6; 2:1",
          "Vì P nằm trên AD, hai tam giác BPD và CPD cùng đường cao xuống BC nên [BPD]:[CPD]=2:3; từ đó [ABP]:[ACP]=2:3. Vì P nằm trên BE, ta có [BCP]:[ABP]=CE:EA=3:4. Đặt [ABP]=4t, suy ra [BCP]=3t, [CAP]=6t. Theo Ceva, AF/FB=(DC/BD)(EA/CE)= (3/2)(4/3)=2; vì vậy tỉ số yêu cầu là 4:3:6 và 2:1.",
          "Since P lies on AD, triangles BPD and CPD share the altitude to BC, so their areas are in ratio 2:3; subtracting these areas from ABD and ACD gives [ABP]:[ACP]=2:3. Similarly, P on BE gives [BCP]:[ABP]=CE:EA=3:4. Taking [ABP]=4t yields [BCP]=3t and [CAP]=6t. Ceva then gives AF/FB=(DC/BD)(EA/CE)=(3/2)(4/3)=2; the results are 4:3:6 and 2:1.",
          4
        ],
        [
          "D thuộc BC, E thuộc CA; F nằm ngoài đoạn AB về phía B và D,E,F thẳng hàng. Nếu BD:DC=1:2 và CE:EA=1:3, hãy tìm AF:FB.",
          "D lies on BC, E on CA and F beyond B on ray AB; D,E,F are collinear. If BD:DC=1:2 and CE:EA=1:3, find AF:FB.",
          "6:1",
          "Áp dụng Menelaus với cấu hình có F nằm ngoài cạnh AB: (BD/DC)(CE/EA)(AF/FB)=1. Do (1/2)(1/3)(AF/FB)=1, suy ra AF:FB=6:1. Tỉ số >1 phù hợp với F ngoài B.",
          "By Menelaus, (BD/DC)(CE/EA)(AF/FB)=1 for the specified external configuration. Thus (1/2)(1/3)(AF/FB)=1, so AF:FB=6:1, consistent with F beyond B.",
          4
        ]
      ],
      "detailedStatus": "S1 metric foundation authored; S2/S3 five extended original theory units each, detailed proof and boundary conditions; third-party Vol. 8 only topic-indexed (copyright)."
    },
    {
      "id": "A01-C02",
      "primary": 3,
      "levels": [
        3,
        4
      ],
      "title": "Circle Geometry and Power of a Point",
      "titleVi": "Hình học đường tròn và phương tích của điểm",
      "source": "From Dr. Dang Minh Tuan's AMC 12 Preparation Revised Edition, Volume I, Chapter 2, Circle Geometry and Power of a Point (author manuscript content pp. 4–6, with Appendix A solutions on p. 19). The eight exercises G09–G16 and their solutions are source-grounded. This is an author-created preparation chapter, not the MAA official examination text.",
      "outcomes": {
        "en": [
          "Relate inscribed angles, arcs and cyclic quadrilaterals through direct and converse theorems.",
          "Apply Ptolemy's identity to cyclic quadrilaterals with a justified configuration.",
          "Use intersecting chords, external secants and tangent–secant products correctly.",
          "Calculate chord distances, common tangents and circular segment areas."
        ],
        "vi": [
          "Liên hệ góc nội tiếp, cung tròn và tứ giác nội tiếp qua cả định lý thuận và đảo.",
          "Áp dụng đẳng thức Ptolemy cho tứ giác nội tiếp và giải thích rõ cấu hình.",
          "Sử dụng đúng hệ thức hai dây cắt nhau, hai cát tuyến và tiếp tuyến–cát tuyến.",
          "Tính khoảng cách từ tâm đến dây, tiếp tuyến chung và diện tích hình viên phân."
        ]
      },
      "lessons": [
        {
          "id": "A01-C02-S1",
          "levels": [
            3
          ],
          "titleEn": "Inscribed angles, cyclic quadrilaterals and Ptolemy",
          "titleVi": "Góc nội tiếp, tứ giác nội tiếp và Ptolemy",
          "en": "An inscribed angle equals half the measure of its intercepted arc. Opposite angles in a cyclic quadrilateral sum to 180 degrees; conversely, a convex quadrilateral with one pair of supplementary opposite angles is cyclic. Ptolemy's theorem relates the diagonals and sides of four concyclic points in cyclic order. Ptolemy’s formula depends on the cyclic order A–B–C–D; the identity must be relabelled if the vertex order changes. A convex quadrilateral is cyclic if and only if opposite interior angles are supplementary.",
          "vi": "Góc nội tiếp bằng nửa số đo cung bị chắn. Hai góc đối của tứ giác nội tiếp bù nhau; ngược lại, một tứ giác lồi có một cặp góc đối bù nhau là tứ giác nội tiếp. Định lý Ptolemy liên hệ hai đường chéo và bốn cạnh của tứ giác có các đỉnh cùng thuộc một đường tròn, theo thứ tự chu vi. Đẳng thức Ptolemy phụ thuộc thứ tự điểm A–B–C–D trên đường tròn; nếu thay thứ tự đỉnh phải đổi nhãn các đường chéo và cặp cạnh đối. Tứ giác lồi nội tiếp khi và chỉ khi hai góc đối bù nhau.",
          "math": "\\[\n\\angle A+\\angle C=180^\\circ,\\qquad AC\\cdot BD=AB\\cdot CD+BC\\cdot DA.\n\\]",
          "detailedTheory": [
            {
              "code": "GEO-CIRC-BAS-01",
              "titleEn": "Inscribed angles and intercepted arcs",
              "titleVi": "Góc nội tiếp và cung bị chắn",
              "en": "An inscribed angle has its vertex on the circle and its sides are chords. Its measure is half the measure of the arc not containing the vertex. A central angle subtending the same arc has twice the inscribed angle. Clearly specify which arc is intercepted; a major arc gives a different inscribed angle. The special case of a diameter implies a 90° inscribed angle.",
              "vi": "Góc nội tiếp có đỉnh trên đường tròn và hai cạnh là dây. Số đo góc bằng một nửa cung bị chắn không chứa đỉnh. Góc ở tâm cùng chắn cung đó gấp đôi góc nội tiếp. Phải chọn đúng cung bị chắn; cung lớn cho góc nội tiếp khác cung nhỏ. Góc nội tiếp chắn nửa đường tròn (đường kính) bằng 90°.",
              "math": "\\[\\angle APB=\\tfrac12\\,\\widehat{AB}_{\\mathrm{intercepted}},\\qquad \\angle AOB=2\\angle APB\\quad\\text{(same intercepted arc).}\\]",
              "readingHintEn": "Example: an intercepted minor arc of 110° gives a 55° inscribed angle. Try original G09.",
              "readingHintVi": "Cung nhỏ bị chắn 110° thì góc nội tiếp 55°. Giải G09.",
              "provenance": "Independent authored proof exposition aligned with source Chapter 2 G09–G16; cross-references publisher Vol.8 circle/cyclic topics at title level only."
            },
            {
              "code": "GEO-CIRC-CYCLIC-01",
              "titleEn": "Cyclic quadrilaterals and the converse",
              "titleVi": "Tứ giác nội tiếp và điều kiện đảo",
              "en": "If A,B,C,D occur in that cyclic order around a circle, the opposite angles ∠A and ∠C subtend complementary arcs with total 360°, so ∠A+∠C=180°. Conversely, for a convex quadrilateral, supplementary opposite interior angles imply that all four vertices lie on a circle. Convexity and the actual cyclic vertex order must be stated; arbitrary self-intersecting polygons require separate signed-angle conventions.",
              "vi": "Nếu A,B,C,D nằm theo thứ tự vòng quanh một đường tròn, hai góc đối ∠A và ∠C chắn hai cung có tổng 360°, nên ∠A+∠C=180°. Chiều đảo: với tứ giác lồi, hai góc đối bù nhau thì bốn đỉnh cùng thuộc một đường tròn. Phải nêu tính lồi và thứ tự đỉnh; tứ giác tự cắt cần góc có hướng riêng.",
              "math": "\\[\\angle BAD+\\angle BCD=180^\\circ,\\qquad \\angle ABC+\\angle CDA=180^\\circ.\\]",
              "readingHintEn": "Work G10 and test the converse with a quadrilateral whose opposite angles add to 170°, not 180°.",
              "readingHintVi": "Giải G10 và thử phản ví dụ có hai góc đối cộng thành 170°.",
              "provenance": "Independent authored proof exposition aligned with source Chapter 2 G09–G16; cross-references publisher Vol.8 circle/cyclic topics at title level only."
            },
            {
              "code": "GEO-CIRC-PTOLEMY-01",
              "titleEn": "Ptolemy's theorem and necessary vertex order",
              "titleVi": "Định lý Ptolemy và thứ tự các đỉnh",
              "en": "For a convex cyclic quadrilateral ABCD listed around its circle, Ptolemy relates products of the two diagonals to two pairs of opposite sides. To prove it, construct a point K on diagonal AC with ∠ABK=∠DBC; first use similarity ABK∼DBC to obtain AB·CD=BD·AK, then similarity BCK∼BAD to obtain BC·DA=BD·CK. Adding yields the theorem. For an arbitrary convex noncyclic quadrilateral only the inequality AC·BD≤AB·CD+BC·DA holds, and equality characterises cyclicity.",
              "vi": "Cho tứ giác lồi nội tiếp ABCD được liệt kê theo đúng thứ tự vòng quanh. Ptolemy liên hệ tích hai đường chéo với tổng tích hai cặp cạnh đối. Để chứng minh, dựng K trên AC sao cho ∠ABK=∠DBC; dùng đồng dạng ABK∼DBC để suy ra AB·CD=BD·AK, rồi dùng đồng dạng BCK∼BAD để có BC·DA=BD·CK. Cộng hai đẳng thức thu được hệ thức. Tứ giác lồi bất kỳ chỉ thỏa bất đẳng thức AC·BD≤AB·CD+BC·DA; dấu bằng tương đương nội tiếp.",
              "math": "\\[AC\\cdot BD=AB\\cdot CD+BC\\cdot DA\\quad\\text{for cyclic }A,B,C,D.\\]",
              "readingHintEn": "Check a 3×4 rectangle: diagonals 5, so 5·5=3·3+4·4. Test a distorted quadrilateral as a counterexample to equality.",
              "readingHintVi": "Thử hình chữ nhật 3×4: hai đường chéo 5, nên 5·5=3·3+4·4. Sau đó dựng một tứ giác không nội tiếp để thấy đẳng thức không còn đúng.",
              "provenance": "Independent authored proof exposition aligned with source Chapter 2 G09–G16; cross-references publisher Vol.8 circle/cyclic topics at title level only."
            },
            {
              "code": "GEO-CIRC-STRAT-01",
              "titleEn": "Choosing angle, cyclicity and metric tools",
              "titleVi": "Lựa chọn giữa góc, nội tiếp và hệ thức độ dài",
              "en": "A statement asking for an angle frequently suggests identifying its intercepted arc. To prove four points cyclic, search for supplementary opposite angles or equal subtended angles. When known side lengths and diagonals occur, Ptolemy becomes useful only after cyclicity is justified. If point power or tangent/secant segments appear, study Sections 2.2–2.3 instead. Every drawn arc and point order must be checked rather than inferred by scale.",
              "vi": "Yêu cầu tính góc thường dẫn đến xác định cung bị chắn. Muốn chứng minh bốn điểm nội tiếp, hãy tìm hai góc đối bù hoặc hai góc cùng chắn một cung. Khi biết độ dài các cạnh, đường chéo, Ptolemy hữu ích nhưng phải chứng minh nội tiếp trước. Nếu có phương tích, tiếp tuyến, cát tuyến thì học mục 2.2–2.3. Phải kiểm tra cung và thứ tự điểm thay vì dựa vào hình vẽ theo tỉ lệ.",
              "math": "\\[\\text{Identify arcs}\\longrightarrow\\text{prove cyclicity}\\longrightarrow\\text{apply Ptolemy, if relevant.}\\]",
              "readingHintEn": "After the four foundational steps, apply them to a square and an isosceles trapezoid, then solve source G09/G10.",
              "readingHintVi": "Sau bốn bước nền tảng, giải hình vuông và hình thang cân nội tiếp, rồi làm G09/G10.",
              "provenance": "Independent authored proof exposition aligned with source Chapter 2 G09–G16; cross-references publisher Vol.8 circle/cyclic topics at title level only."
            }
          ]
        },
        {
          "id": "A01-C02-S2",
          "levels": [
            3
          ],
          "titleEn": "Power of a point: chords, secants and tangents",
          "titleVi": "Phương tích của điểm: dây, cát tuyến và tiếp tuyến",
          "en": "The product of the two intersection distances from P is independent of the chosen line through P, using directed segments for interior points. For an exterior point P, with near-to-far intersections A,B on a secant and tangent PT, PA·PB=PT². PB is the full distance from P to the farther intersection, not just AB. For an interior point P, the signed power is negative: if the line is oriented consistently through P, its two directed intersection parameters have opposite signs, and PA·PB=OP²−R²<0. The formula PA·PB=PT² with positive lengths is used only for exterior P with A and B ordered near-to-far. These two conventions must not be mixed.",
          "vi": "Tích các độ dài đại số đến hai giao điểm của đường thẳng qua P với đường tròn không phụ thuộc cát tuyến; với P bên trong đường tròn cần quy ước đoạn có hướng. Nếu P ở ngoài, A và B là hai giao điểm gần–xa trên một cát tuyến, còn PT là tiếp tuyến, thì PA·PB=PT². PB là khoảng cách từ P đến giao điểm xa, không phải chỉ là đoạn AB. Với P nằm trong đường tròn, phương tích có dấu âm: nếu định hướng đường thẳng đi qua P nhất quán, hai tham số giao điểm trái dấu và PA·PB=OP²−R²<0. Công thức PA·PB=PT² với độ dài dương chỉ dùng khi P ở ngoài đường tròn, A và B là giao điểm gần–xa. Không được trộn hai quy ước độ dài có hướng và độ dài dương.",
          "math": "\\[\nPA\\cdot PB=PC\\cdot PD=PT^2\\quad\\text{(exterior P, positive lengths).}\n\\]",
          "detailedTheory": [
            {
              "code": "GEO-CIRC-POW-SIGN-01",
              "titleEn": "Power of a point: signed definition and domain",
              "titleVi": "Phương tích: định nghĩa có hướng và điều kiện",
              "en": "Let the circle have centre O and radius R. The signed power of any point P is OP²−R², irrespective of which line through P is chosen. For P outside the circle it is positive; on the circle it is zero; inside it is negative. If two intersections along an oriented line have directed parameters t₁ and t₂ measured from P, their product equals the signed power. The product of two unsigned interior lengths has the opposite sign. Never equate an interior positive-length product to the negative signed power.",
              "vi": "Cho đường tròn tâm O bán kính R. Phương tích có hướng của P là OP²−R², không phụ thuộc đường thẳng qua P. Nếu P ngoài đường tròn, phương tích dương; trên đường tròn bằng 0; bên trong âm. Với hai giao điểm trên một đường thẳng có hướng, tích hai tham số có hướng tính từ P bằng phương tích. Nếu P trong đường tròn, tích hai độ dài không âm bằng số đối của phương tích có hướng. Không được trộn hai quy ước.",
              "math": "\\[\\operatorname{Pow}_{\\omega}(P)=OP^{2}-R^{2}=t_1t_2.\\]",
              "readingHintEn": "Why does an interior point have negative signed power although the products PA·PB of ordinary lengths are positive?",
              "readingHintVi": "Vì sao P trong đường tròn có phương tích âm trong khi tích các độ dài thông thường PA·PB vẫn dương?"
            },
            {
              "code": "GEO-CIRC-POW-CHORD-01",
              "titleEn": "Intersecting chords: derive the positive segment identity",
              "titleVi": "Hai dây cắt nhau: chứng minh tích các đoạn dương",
              "en": "Let chords AB and CD meet at interior P. The two triangles PAC and PDB have one vertical angle and equal inscribed angles intercepting the same arcs, so they are similar; matching corresponding sides yields PA·PB=PC·PD. The ordinary-length product equals R²−OP², not OP²−R². If PA=3, PB=8 and PC=4 then PD=6, all lengths positive.",
              "vi": "Giả sử hai dây AB, CD cắt tại P nằm trong đường tròn. Hai tam giác PAC và PDB có một cặp góc đối đỉnh và các góc nội tiếp chắn cùng cung, nên đồng dạng. Từ các cạnh tương ứng suy ra PA·PB=PC·PD. Tích độ dài dương bằng R²−OP², không phải OP²−R². Với PA=3, PB=8, PC=4 thì PD=6.",
              "math": "\\[PA\\cdot PB=PC\\cdot PD=R^2-OP^2\\qquad(P\\text{ inside}).\\]",
              "readingHintEn": "Which triangles are similar, and where exactly are the inscribed-angle equalities used?",
              "readingHintVi": "Cặp tam giác nào đồng dạng? Hai góc nội tiếp bằng nhau được sử dụng ở đâu?"
            },
            {
              "code": "GEO-CIRC-POW-SEC-01",
              "titleEn": "Two secants from one external point: near-to-far ordering",
              "titleVi": "Hai cát tuyến từ điểm ngoài: thứ tự gần–xa",
              "en": "For exterior point P, each crossing ray meets the circle first at A and then B; the second ray meets C then D. The power identity uses the full distances PB and PD to the farther intersections. In particular PB=PA+AB, not AB. If PA=3, PB=15, PC=5 then PD=9, consistent with PD>PC.",
              "vi": "Với P ngoài đường tròn, mỗi tia cát tuyến cắt đường tròn lần lượt tại A rồi B; tia thứ hai tại C rồi D. Công thức phương tích dùng PB và PD là toàn bộ khoảng cách đến giao điểm xa. Cụ thể PB=PA+AB, không phải AB. Nếu PA=3, PB=15, PC=5 thì PD=9, đúng với PD>PC.",
              "math": "\\[PA\\cdot PB=PC\\cdot PD,\\qquad PA<PB,\\quad PC<PD.\\]",
              "readingHintEn": "What goes wrong if you replace the complete far distance PB by the chord length AB?",
              "readingHintVi": "Điều gì sai khi thay khoảng cách xa PB bằng độ dài dây AB?"
            },
            {
              "code": "GEO-CIRC-POW-TAN-01",
              "titleEn": "Tangent–secant theorem from a limiting secant",
              "titleVi": "Tiếp tuyến–cát tuyến: hệ thức phương tích",
              "en": "Let PT be tangent at T and PAB a secant, with A near and B far. The tangent is perpendicular to OT. Hence in the right triangle POT, PT²=PO²−R². The secant product equals the same point power, so PT²=PA·PB. A real tangent exists only if PO≥R; for a genuine external tangent segment require PO>R.",
              "vi": "Cho PT là tiếp tuyến tại T, và PAB là cát tuyến (A gần, B xa). Bán kính OT vuông góc PT. Bởi định lý Pythagore trong tam giác POT, PT²=PO²−R². Tích cát tuyến cũng bằng phương tích ấy, do đó PT²=PA·PB. Tiếp tuyến thực chỉ tồn tại khi PO≥R; đoạn tiếp tuyến ngoài không suy biến cần PO>R.",
              "math": "\\[PT^2=PO^2-R^2=PA\\cdot PB.\\]",
              "readingHintEn": "Explain why a point inside the circle cannot have a real tangent segment.",
              "readingHintVi": "Giải thích vì sao điểm nằm trong đường tròn không thể có tiếp tuyến thực."
            },
            {
              "code": "GEO-CIRC-POW-VIETE-01",
              "titleEn": "Olympiad proof: invariance by coordinate and Viète",
              "titleVi": "Chứng minh nâng cao: phương tích không đổi qua Viète",
              "en": "Write the circle as |X−O|²=R². Choose a unit direction u and parameterise a line through P as X=P+tu. Substitution gives the quadratic t²+2(P−O)·u t+(|P−O|²−R²)=0. By Viète, the product of the directed intersection parameters is |P−O|²−R², independent of u. This proves the general formula and clarifies the signed convention for all point locations, including tangent double roots.",
              "vi": "Viết đường tròn dưới dạng |X−O|²=R². Với vectơ đơn vị u, tham số hóa đường qua P bởi X=P+tu. Thế vào phương trình đường tròn thu được t²+2(P−O)·u t+(|P−O|²−R²)=0. Theo Viète, tích hai nghiệm (tham số có hướng) bằng |P−O|²−R², không phụ thuộc u. Đây là chứng minh tổng quát, đồng thời giải thích dấu và trường hợp tiếp tuyến là nghiệm kép.",
              "math": "\\[t^2+2(P-O)\\cdot u\\,t+(|P-O|^2-R^2)=0,\\qquad t_1t_2=|P-O|^2-R^2.\\]",
              "readingHintEn": "Does the result still hold if the line does not meet the circle in real points? Distinguish the algebraic identity from real intersections.",
              "readingHintVi": "Nếu đường thẳng không cắt đường tròn tại điểm thực, kết luận đại số còn đúng không? Phân biệt nghiệm đại số với giao điểm thực."
            },
            {
              "code": "GEO-CIRC-POW-RAD-01",
              "titleEn": "National-team extension: equal powers and radical axes",
              "titleVi": "Mở rộng đội tuyển: đẳng phương và trục đẳng phương",
              "en": "For two nonconcentric circles with centres O₁,O₂ and radii R₁,R₂, subtract their power functions. The difference is affine-linear in the coordinates of P; therefore the equal-power locus, when nonempty, is a straight line perpendicular to O₁O₂. For concentric circles with different radii the locus is empty; if the circles coincide every point has equal power. The radical axis often replaces a complicated multi-circle angle chase with an algebraic incidence statement.",
              "vi": "Cho hai đường tròn không đồng tâm có tâm O₁,O₂ và bán kính R₁,R₂. Lấy hiệu hai hàm phương tích theo P sẽ được một biểu thức affine tuyến tính. Vì thế quỹ tích điểm có hai phương tích bằng nhau (nếu không rỗng) là một đường thẳng vuông góc O₁O₂. Hai đường tròn đồng tâm bán kính khác nhau không có trục đẳng phương; nếu trùng nhau thì mọi điểm đều có phương tích bằng nhau. Công cụ này giúp giải cấu hình nhiều đường tròn ở mức VMO/TST.",
              "math": "\\[\\operatorname{Pow}_{\\omega_1}(P)=\\operatorname{Pow}_{\\omega_2}(P)\\iff |P-O_1|^2-R_1^2=|P-O_2|^2-R_2^2.\\]",
              "readingHintEn": "Why is the difference of two squared distances linear in P rather than quadratic?",
              "readingHintVi": "Vì sao hiệu hai bình phương khoảng cách theo P lại tuyến tính, không còn bậc hai?"
            }
          ]
        },
        {
          "id": "A01-C02-S3",
          "levels": [
            2,
            3,
            4
          ],
          "titleEn": "Tangency, chord distance and circular segments",
          "titleVi": "Tiếp xúc, khoảng cách đến dây và hình viên phân",
          "en": "The radius to a point of tangency is perpendicular to the tangent. A perpendicular from the centre to a chord bisects the chord. For radius R, half-chord length ℓ and distance d from centre to chord, use R²=ℓ²+d². Sector area for central angle θ in degrees is (θ/360)πR², while the minor segment area for θ≤180° subtracts the isosceles triangle area (R²/2)sinθ. In the minor-segment formula the central angle θ must describe the minor arc, hence 0<θ≤180° when expressed in degrees. For a major arc, choose the corresponding sector and triangle signs consistently rather than reusing the minor-segment formula without checking.",
          "vi": "Bán kính đến tiếp điểm vuông góc với tiếp tuyến. Đường vuông góc từ tâm đến dây đi qua trung điểm dây. Nếu bán kính R, nửa dây ℓ và khoảng cách từ tâm đến dây là d thì R²=ℓ²+d². Diện tích hình quạt với góc ở tâm θ (độ) bằng (θ/360)πR²; hình viên phân nhỏ có diện tích bằng diện tích quạt trừ tam giác cân tạo bởi hai bán kính. Trong công thức diện tích hình viên phân nhỏ, θ phải chắn cung nhỏ, do đó 0<θ≤180° nếu đo theo độ. Với cung lớn phải chọn đúng quạt tròn và dấu diện tích tam giác thay vì áp dụng máy móc công thức dành cho viên phân nhỏ.",
          "math": "\\[\nR^2=\\ell^2+d^2,\\quad S_{\\rm sector}=\\frac{\\theta}{360^\\circ}\\pi R^2,\\quad\nS_{\\rm minor\\ segment}=\\frac{\\theta}{360^\\circ}\\pi R^2-\\frac12R^2\\sin\\theta.\n\\]",
          "detailedTheory": [
            {
              "code": "GEO-CIRC-CHORD-01",
              "titleEn": "Perpendicular-bisector theorem and chord length",
              "titleVi": "Đường vuông góc từ tâm và độ dài dây",
              "en": "Let AB be a nondegenerate chord, O the circle centre, and M the foot of the perpendicular from O onto AB. Right triangles OMA and OMB are congruent because OA=OB and OM is shared. Therefore M bisects AB. If R is the radius, d=OM and ℓ=AM=BM, the Pythagorean theorem gives R²=d²+ℓ², so AB=2√(R²−d²). The domain for a nondegenerate chord is 0≤d<R; d=0 gives a diameter; d=R is the zero-length limiting case.",
              "vi": "Cho dây AB không suy biến của đường tròn tâm O, M là chân đường vuông góc từ O xuống AB. Hai tam giác vuông OMA, OMB bằng nhau vì OA=OB và OM chung, suy ra M là trung điểm của AB. Nếu R là bán kính, d=OM, ℓ=AM=BM thì theo Pythagore R²=d²+ℓ², nên AB=2√(R²−d²). Miền giá trị của dây không suy biến là 0≤d<R; d=0 cho đường kính, d=R là trường hợp giới hạn dây dài 0.",
              "math": "\\[\\boxed{AB=2\\sqrt{R^2-d^2}},\\quad 0\\le d<R.\\]",
              "readingHintEn": "Can you prove AM=MB without assuming that the diagram is symmetric?",
              "readingHintVi": "Có thể chứng minh AM=MB mà không dựa vào vẻ đối xứng của hình vẽ không?"
            },
            {
              "code": "GEO-CIRC-CHORD-MON-01",
              "titleEn": "Equal chords and monotonicity without calculus",
              "titleVi": "Dây bằng nhau và tính đơn điệu không dùng đạo hàm",
              "en": "For chords in the same circle, equal lengths are equivalent to equal nonnegative perpendicular distances from the centre. If 0≤d₁<d₂<R, then L(d₁)²=4(R²−d₁²)>4(R²−d₂²)=L(d₂)². Both lengths are positive, hence L(d₁)>L(d₂). This is a proof that a chord closer to the centre is longer, not merely an empirical picture rule.",
              "vi": "Trong cùng một đường tròn, hai dây bằng nhau tương đương với khoảng cách vuông góc không âm từ tâm tới hai dây bằng nhau. Nếu 0≤d₁<d₂<R, ta có L(d₁)²=4(R²−d₁²)>4(R²−d₂²)=L(d₂)². Do cả hai độ dài dương, suy ra L(d₁)>L(d₂). Đây là chứng minh đại số, không chỉ là nhận xét từ hình.",
              "math": "\\[0\\le d_1<d_2<R\\ \\Longrightarrow\\ L(d_1)>L(d_2).\\]",
              "readingHintEn": "Where is positivity used when passing from squared chord lengths to chord lengths?",
              "readingHintVi": "Tính dương được sử dụng ở bước nào khi suy ra bất đẳng thức độ dài từ bình phương độ dài?"
            },
            {
              "code": "GEO-CIRC-TANGENT-01",
              "titleEn": "Tangent perpendicularity and the two-tangent theorem",
              "titleVi": "Bán kính vuông góc tiếp tuyến và hai tiếp tuyến bằng nhau",
              "en": "If PT touches a circle at T, then OT is perpendicular to PT. For an external point P with OP>R, triangle OPT is right-angled at T, giving PT²=OP²−R². If PA and PB are the two tangents from P, the right triangles OAP and OBP have the same hypotenuse OP and equal radius legs OA=OB, so they are congruent and PA=PB. Do not assume a nondegenerate tangent segment exists for a point inside the circle.",
              "vi": "Nếu PT tiếp xúc đường tròn tại T thì OT vuông góc PT. Với P ngoài đường tròn và OP>R, tam giác OPT vuông tại T nên PT²=OP²−R². Nếu PA, PB là hai tiếp tuyến từ P, hai tam giác vuông OAP, OBP có cùng cạnh huyền OP và cạnh góc vuông OA=OB, nên chúng bằng nhau và PA=PB. Điểm trong đường tròn không có đoạn tiếp tuyến thực không suy biến.",
              "math": "\\[PT=\\sqrt{OP^2-R^2},\\quad OP>R,\\qquad PA=PB.\\]",
              "readingHintEn": "Explain why two tangent segments from one external point must be equal.",
              "readingHintVi": "Giải thích bằng trường hợp bằng nhau của hai tam giác vuông vì sao hai đoạn tiếp tuyến bằng nhau."
            },
            {
              "code": "GEO-CIRC-CHORD-ANGLE-01",
              "titleEn": "Central angle and chord inversion",
              "titleVi": "Liên hệ góc ở tâm và độ dài dây",
              "en": "For a circle of radius R and a chord subtending a minor central angle θ satisfying 0<θ≤180°, the two radii form an isosceles triangle. The perpendicular bisector of the chord creates two right triangles with half-angle θ/2, so c=2R sin(θ/2). Conversely θ=2arcsin(c/(2R)) on the minor-angle branch, for 0<c≤2R. The explicit branch restriction prevents confusing the minor and major arcs.",
              "vi": "Với đường tròn bán kính R, dây chắn góc ở tâm nhỏ θ (0<θ≤180°). Hai bán kính tạo thành tam giác cân, đường cao xuống dây chia góc ở tâm thành θ/2, nên c=2R sin(θ/2). Chiều ngược θ=2arcsin(c/(2R)) theo nhánh góc nhỏ, với 0<c≤2R. Phải giữ điều kiện nhánh để không nhầm cung nhỏ và cung lớn.",
              "math": "\\[c=2R\\sin\\frac{\\theta}{2},\\qquad \\theta=2\\arcsin\\frac{c}{2R}.\\]",
              "readingHintEn": "Why must the inverse-sine solution be restricted to a minor central angle?",
              "readingHintVi": "Vì sao cần hạn chế nghiệm arsin trong miền góc ở tâm nhỏ?"
            },
            {
              "code": "GEO-CIRC-SEGMENT-01",
              "titleEn": "Minor circular segment as sector minus triangle",
              "titleVi": "Viên phân nhỏ bằng diện tích quạt trừ tam giác",
              "en": "For 0<θ≤180° measured in degrees, the sector area is (θ/360°)πR². The central isosceles triangle has area (R²/2)sinθ. Their difference is the minor circular segment. In radians the formula is (R²/2)(θ−sinθ). Degrees and radians must not be substituted interchangeably. For θ>180°, do not reuse this minor-segment subtraction without reconsidering the region.",
              "vi": "Với góc ở tâm nhỏ 0<θ≤180° đo bằng độ, diện tích quạt tròn là (θ/360°)πR². Tam giác cân ở tâm có diện tích (R²/2)sinθ. Hiệu hai diện tích chính là viên phân nhỏ. Khi θ đo bằng radian, công thức là (R²/2)(θ−sinθ). Không tráo đổi đơn vị góc hoặc áp dụng công thức viên phân nhỏ cho cung lớn mà không xét lại miền hình.",
              "math": "\\[S_{\\mathrm{minor}}=\\frac{\\theta}{360^\\circ}\\pi R^2-\\frac{R^2}{2}\\sin\\theta\\quad\\text{(degrees)}.\\]",
              "readingHintEn": "What geometric region is mistakenly counted if a student reports only the sector area?",
              "readingHintVi": "Nếu học sinh chỉ tính diện tích quạt tròn thì đã cộng thừa miền hình nào?"
            },
            {
              "code": "GEO-CIRC-SEGMENT-RAD-01",
              "titleEn": "Radians, scale factors and analytic checks",
              "titleVi": "Radian, tỉ lệ đồng dạng và kiểm chứng giải tích",
              "en": "For θ radians in (0,π], the segment area S=(R²/2)(θ−sinθ). At fixed θ, doubling the radius multiplies area by four. This scaling law is a simple dimensional check on numerical answers. The boundary θ=π gives a semicircle, while θ approaching zero gives a vanishingly small segment.",
              "vi": "Với θ radian thuộc (0,π], diện tích viên phân là S=(R²/2)(θ−sinθ). Khi θ cố định, tăng gấp đôi bán kính làm diện tích gấp bốn. Đó là phép kiểm tra thứ nguyên đối với đáp số. Ở θ=π, viên phân là nửa hình tròn; khi θ tiến về 0, diện tích tiến về 0.",
              "math": "\\[S=\\frac{R^2}{2}(\\theta-\\sin\\theta),\\quad S(2R,\\theta)=4S(R,\\theta).\\]",
              "readingHintEn": "Can your answer pass the radius-doubling check without recomputation?",
              "readingHintVi": "Đáp số có thỏa quy luật gấp bốn diện tích khi bán kính tăng gấp đôi không?"
            },
            {
              "code": "GEO-CIRC-STEM-01",
              "titleEn": "STEM transfer: optical apertures and tank cross sections",
              "titleVi": "Ứng dụng STEM: khẩu độ quang học và mặt cắt bồn chứa",
              "en": "An ideal circular aperture limited by a straight baffle has a circular-segment cross section. The same mathematics models a horizontal cylindrical tank partly filled with liquid or a circular sensor footprint cut by a straight boundary. Always state the ideal-circle and negligible-boundary-thickness assumptions; units for area must be squared. A diagram is useful for choosing the correct segment, not a substitute for checking the sector-minus-triangle formula.",
              "vi": "Khẩu độ tròn lý tưởng bị chặn bởi một đường thẳng tạo thành hình viên phân. Công thức này còn mô hình hóa mặt cắt bồn hình trụ nằm ngang chứa một phần chất lỏng hoặc vùng quét cảm biến tròn bị giới hạn bởi đường thẳng. Cần nêu giả thiết mặt cắt tròn và bỏ qua độ dày biên; đơn vị diện tích phải là bình phương. Sơ đồ giúp chọn đúng viên phân nhưng không thay thế phép suy luận quạt tròn trừ tam giác.",
              "math": "\\[A_{\\mathrm{cap}}=\\frac{R^2}{2}(\\theta-\\sin\\theta)\\quad(\\theta\\text{ in radians}).\\]",
              "readingHintEn": "Which physical assumptions could make the ideal circular-cap model inaccurate?",
              "readingHintVi": "Những giả thiết vật lý nào có thể khiến mô hình viên phân lý tưởng kém chính xác?"
            }
          ]
        }
      ],
      "theorem": {
        "nameEn": "Ptolemy's theorem",
        "nameVi": "Định lý Ptolemy",
        "en": "For concyclic points A,B,C,D in that cyclic order, the product of the diagonals equals the sum of the products of opposite sides: AC·BD=AB·CD+BC·DA.",
        "vi": "Với bốn điểm A,B,C,D nằm trên cùng một đường tròn theo thứ tự vòng quanh, tích hai đường chéo bằng tổng các tích hai cặp cạnh đối: AC·BD=AB·CD+BC·DA.",
        "proofEn": "Choose K on AC such that ∠ABK=∠DBC. Since ∠BAK=∠BDC, triangles ABK and DBC are similar, yielding AB·CD=BD·AK. Angle comparisons also make triangles BCK and BAD similar, yielding BC·AD=BD·CK. Adding gives AB·CD+BC·AD=BD(AK+KC)=BD·AC.",
        "proofVi": "Chọn K trên AC sao cho ∠ABK=∠DBC. Vì ∠BAK=∠BDC (cùng chắn cung BC), các tam giác ABK và DBC đồng dạng, nên AB·CD=BD·AK. Tương tự, các tam giác BCK và BAD đồng dạng, suy ra BC·AD=BD·CK. Cộng hai đẳng thức: AB·CD+BC·AD=BD(AK+KC)=BD·AC.",
        "levels": [
          3,
          4
        ]
      },
      "examples": [
        {
          "levels": [
            3
          ],
          "nameEn": "Supplementary angles in a cyclic quadrilateral",
          "nameVi": "Hai góc đối bù nhau",
          "qEn": "A cyclic quadrilateral has ∠A=74°. Find ∠C.",
          "qVi": "Một tứ giác nội tiếp có góc A=74°. Tính góc C.",
          "solEn": "Opposite angles of a cyclic quadrilateral are supplementary; therefore ∠C=180°−74°=106°.",
          "solVi": "Hai góc đối tứ giác nội tiếp bù nhau, nên ∠C=180°−74°=106°."
        },
        {
          "levels": [
            3
          ],
          "nameEn": "External tangent from a secant",
          "nameVi": "Tính tiếp tuyến từ cát tuyến",
          "qEn": "From exterior P, a secant intersects a circle at A and B in near-to-far order. If PA=4 and PB=25, find tangent length PT.",
          "qVi": "Từ P ngoài đường tròn, một cát tuyến cắt đường tròn lần lượt ở A (gần) và B (xa). Nếu PA=4, PB=25, hãy tìm độ dài tiếp tuyến PT.",
          "solEn": "The tangent–secant formula gives PT²=PA·PB=4·25=100. Because length is positive, PT=10.",
          "solVi": "Theo hệ thức tiếp tuyến–cát tuyến, PT²=PA·PB=4·25=100. Vì độ dài dương nên PT=10."
        },
        {
          "levels": [
            4
          ],
          "nameEn": "Distance from chord to centre",
          "nameVi": "Khoảng cách từ tâm đến dây",
          "qEn": "A circle of radius 10 has a chord of length 16. What is its perpendicular distance from the centre?",
          "qVi": "Đường tròn bán kính 10 có dây dài 16. Tính khoảng cách vuông góc từ tâm đến dây.",
          "solEn": "The perpendicular from the centre bisects the chord; the half-chord is 8. The Pythagorean relation gives d=√(10²−8²)=6.",
          "solVi": "Đường vuông góc từ tâm đi qua trung điểm dây, nên nửa dây bằng 8. Theo Pythagoras, d=√(10²−8²)=6."
        }
      ],
      "exercises": [
        [
          "Một góc nội tiếp chắn cung nhỏ 110°. Tính góc đó.",
          "An inscribed angle intercepts a minor arc of 110°. Find its measure.",
          "55°",
          "Góc nội tiếp bằng nửa số đo cung bị chắn, nên góc cần tìm bằng 110°/2=55°.",
          "The inscribed angle equals half the measure of its intercepted arc, hence 110°/2=55°.",
          3
        ],
        [
          "Trong tứ giác nội tiếp ABCD, góc A=73°. Tính góc C.",
          "In cyclic quadrilateral ABCD, ∠A=73°. Find ∠C.",
          "107°",
          "Hai góc đối bù nhau, vì vậy ∠C=180°−73°=107°.",
          "Opposite angles in a cyclic quadrilateral are supplementary; thus ∠C=180°−73°=107°.",
          3
        ],
        [
          "Hai dây AB và CD cắt nhau tại P nằm trong đường tròn. PA=3, PB=8, PC=4. Tính PD.",
          "Chords AB and CD intersect at interior point P. If PA=3, PB=8 and PC=4, find PD.",
          "6",
          "Hệ thức hai dây cắt nhau cho PA·PB=PC·PD. Vậy 3·8=4·PD, suy ra PD=6.",
          "The intersecting-chords identity gives PA·PB=PC·PD. Therefore 3·8=4·PD and PD=6.",
          3
        ],
        [
          "Hai cát tuyến từ P ngoài đường tròn đi qua A,B và C,D theo thứ tự gần–xa. Biết PA=3, PB=15, PC=5. Tính PD.",
          "Two secants from exterior point P meet the circle at A,B and C,D in near-to-far order. If PA=3, PB=15 and PC=5, find PD.",
          "9",
          "Theo phương tích PA·PB=PC·PD nên 3·15=5·PD, suy ra PD=9. Kết quả lớn hơn PC=5, phù hợp thứ tự gần–xa.",
          "By the exterior power relation, PA·PB=PC·PD, so 3·15=5·PD and PD=9. This exceeds the nearer distance PC=5, as required.",
          3
        ],
        [
          "Từ P kẻ tiếp tuyến PT và cát tuyến cắt đường tròn tại A,B gần–xa. PA=6, PB=24. Tính PT.",
          "A tangent from P touches the circle at T. A secant has PA=6, PB=24 in near-to-far order. Find PT.",
          "12",
          "PT²=PA·PB=6·24=144, nên độ dài tiếp tuyến PT=12.",
          "The tangent–secant identity yields PT²=6·24=144; tangent length PT=12.",
          3
        ],
        [
          "Một dây dài 16 nằm cách tâm đường tròn 6 đơn vị. Tính bán kính.",
          "A chord is 16 units long and lies 6 units from the circle centre. Find the radius.",
          "10",
          "Nửa dây dài 8. Tam giác vuông có các cạnh góc vuông 8 và 6, nên bán kính R=√(8²+6²)=10.",
          "The perpendicular bisects the chord, so the half-chord is 8. By Pythagoras, R=√(8²+6²)=10.",
          3
        ],
        [
          "Hai đường tròn bán kính 8 và 3 có khoảng cách hai tâm bằng 13. Tính độ dài đoạn tiếp tuyến chung ngoài nối hai tiếp điểm.",
          "Two circles of radii 8 and 3 have centres 13 units apart. Find the common external tangent segment joining their contact points.",
          "12",
          "Hai bán kính tới tiếp điểm vuông góc với tiếp tuyến và song song. Thành phần vuông góc của đoạn nối tâm bằng hiệu bán kính 8−3=5. Khi đó 13²=5²+L², nên L=√144=12.",
          "Radii to tangent contacts are perpendicular to the common external tangent. The perpendicular centre displacement equals 8−3=5. Hence 13²=5²+L² and L=12.",
          4
        ],
        [
          "Hình viên phân nhỏ giới hạn bởi dây và cung nhỏ ứng với góc ở tâm 120° trong đường tròn bán kính 12. Tính diện tích viên phân.",
          "A circular segment is bounded by a chord and minor arc subtended by a 120° central angle in a radius-12 circle. Find its area.",
          "48π−36√3",
          "Diện tích hình quạt là (120/360)π·12²=48π. Tam giác cân do hai bán kính tạo thành có diện tích (1/2)·12²·sin120°=36√3. Lấy hiệu: 48π−36√3.",
          "The sector area is (120/360)π·12²=48π. The triangle formed by the radii has area (1/2)·12²·sin120°=36√3. Their difference is 48π−36√3.",
          4
        ]
      ],
      "detailedStatus": "Circle section S1 has 4 independently authored theory units, full theorem conditions, example links and a 20-item formative assessment planned; S2/S3 long-form adaptation still pending."
    },
    {
      "id": "A01-C03",
      "primary": 3,
      "levels": [
        3,
        4
      ],
      "title": "Similarity, Area, and Transformations",
      "titleVi": "Đồng dạng, diện tích và các phép biến hình",
      "source": "Dr. Dang Minh Tuan, AMC 12 Preparation Revised Edition, Volume I, Chapter 3, Similarity, Area, and Transformations, chapter pp. 7–9 and Appendix A complete solutions pp. 19–20. Book exercises G17–G24 are preserved in meaning and solutions were checked against source. These are original textbook problems, not verbatim official MAA AMC 12 past-paper statements.",
      "outcomes": {
        "en": [
          "Establish similarity from corresponding angles and compute linear and area ratios correctly.",
          "Apply homotheties, rotations and translations in both geometric and coordinate models.",
          "Explain and prove Varignon's midpoint-parallelogram theorem in a convex quadrilateral.",
          "Use a complete reasoning chain for eight author-source practice problems (G17–G24), from Easy to Hard."
        ],
        "vi": [
          "Chứng minh hai tam giác đồng dạng bằng các góc tương ứng; sử dụng đúng tỉ số độ dài và tỉ số diện tích.",
          "Thực hiện phép vị tự, phép quay và phép tịnh tiến trong hình học và hệ tọa độ.",
          "Phát biểu và chứng minh định lý Varignon về hình bình hành nối trung điểm của tứ giác lồi.",
          "Trình bày lời giải đầy đủ cho tám bài luyện nguồn tác giả G17–G24, từ dễ đến khó."
        ]
      },
      "lessons": [
        {
          "id": "A01-C03-S1",
          "levels": [
            3
          ],
          "titleEn": "Similarity and the geometry of scale",
          "titleVi": "Đồng dạng và quy luật tỉ lệ",
          "en": "Triangles are similar when corresponding angles match. A positive similarity factor k multiplies lengths and perimeter by k, but area by k². If D lies on AB, E lies on AC and DE is parallel to BC, triangles ADE and ABC are similar; the scale factor is AD/AB=AE/AC=DE/BC. This formula applies to corresponding sides in the indicated order. A negative signed homothety factor reverses the direction of radius vectors, but the resulting length factor is |k| and the area factor is k². Do not treat a negative area as a consequence of a negative homothety.",
          "vi": "Hai tam giác đồng dạng khi các góc tương ứng bằng nhau. Tỉ số đồng dạng k>0 làm độ dài và chu vi nhân với k, còn diện tích nhân với k². Nếu D nằm trên AB, E nằm trên AC và DE song song BC thì hai tam giác ADE và ABC đồng dạng, hệ số tỉ lệ k=AD/AB=AE/AC=DE/BC. Cần xác định đúng các cạnh tương ứng. Phép vị tự với tỉ số có dấu k<0 làm đảo hướng vectơ bán kính, nhưng hệ số tỉ lệ độ dài là |k| và hệ số diện tích là k². Không suy ra diện tích âm từ tỉ số vị tự âm.",
          "math": "\\[\n\\frac{AD}{AB}=\\frac{AE}{AC}=\\frac{DE}{BC}=k,\\qquad\n\\frac{[ADE]}{[ABC]}=k^2.\n\\]",
          "detailedTheory": [
            {
              "code": "GEO-SIM-CRIT-01",
              "titleEn": "The AA, SAS and SSS similarity criteria",
              "titleVi": "Ba tiêu chuẩn đồng dạng AA, SAS và SSS",
              "en": "Two nondegenerate triangles are similar if (AA) two pairs of corresponding angles agree, (SAS) two pairs of corresponding positive side lengths are proportional and the included angles agree, or (SSS) all three pairs of corresponding sides are proportional. Correspondence must be stated: for ABC~DEF we require AB/DE=BC/EF=CA/FD. Naming vertices in the wrong order can produce a false conclusion.",
              "vi": "Hai tam giác không suy biến đồng dạng nếu (AA) hai cặp góc tương ứng bằng nhau, (SAS) hai cặp cạnh tương ứng dương tỉ lệ và góc xen giữa bằng nhau, hoặc (SSS) cả ba cặp cạnh tương ứng tỉ lệ. Phải nêu đúng thứ tự đỉnh: với ABC~DEF, cần AB/DE=BC/EF=CA/FD. Ghi sai thứ tự đỉnh có thể dẫn đến kết luận sai.",
              "math": "\\[\\triangle ABC\\sim\\triangle DEF\\implies\\frac{AB}{DE}=\\frac{BC}{EF}=\\frac{CA}{FD}.\\]",
              "readingHintEn": "Can two triangles have equal areas but fail to be similar?",
              "readingHintVi": "Hai tam giác có diện tích bằng nhau có nhất thiết đồng dạng không?"
            },
            {
              "code": "GEO-SIM-INTERCEPT-01",
              "titleEn": "Intercept theorem and its converse",
              "titleVi": "Định lý Thales và định lý đảo",
              "en": "Let D lie strictly between A and B, and E lie strictly between A and C in a nondegenerate triangle ABC. If DE is parallel to BC, AA similarity gives AD/AB=AE/AC=DE/BC. Conversely, if AD/AB=AE/AC, then DE is parallel to BC, provided D and E lie on the specified interior rays. For example, AB=15, AC=20, AD=6 implies AE=8 when DE is parallel to BC.",
              "vi": "Cho D nằm trong đoạn AB và E nằm trong đoạn AC của tam giác ABC không suy biến. Nếu DE song song BC, từ đồng dạng AA suy ra AD/AB=AE/AC=DE/BC. Ngược lại, nếu AD/AB=AE/AC và D,E nằm trên đúng các tia trong thì DE song song BC. Ví dụ AB=15, AC=20, AD=6 cho AE=8 khi DE song song BC.",
              "math": "\\[DE\\parallel BC\\iff\\frac{AD}{AB}=\\frac{AE}{AC},\\quad D\\in AB,\\ E\\in AC.\\]",
              "readingHintEn": "Why are the point-order assumptions essential to the converse?",
              "readingHintVi": "Vì sao phải nêu điều kiện vị trí điểm trong chiều đảo?"
            },
            {
              "code": "GEO-SIM-SCALE-01",
              "titleEn": "Length, perimeter and area scale differently",
              "titleVi": "Độ dài, chu vi và diện tích có quy luật tỉ lệ khác nhau",
              "en": "For similar plane figures with positive length-scale factor k, every corresponding length and the perimeter multiply by k, whereas area multiplies by k². Conversely, the ratio of positive corresponding lengths is the square root of the area ratio. It is incorrect to multiply area by k or to take the area ratio as the linear ratio. For three-dimensional similar solids, volume scales as k³, an extension rather than the defining fact for planar similarity.",
              "vi": "Với hai hình phẳng đồng dạng có hệ số chiều dài k>0, mọi độ dài tương ứng và chu vi được nhân k, còn diện tích được nhân k². Ngược lại, tỉ số độ dài dương bằng căn bậc hai của tỉ số diện tích. Không được lấy tỉ số diện tích làm tỉ số độ dài. Với vật thể đồng dạng ba chiều, thể tích nhân k³; đây là mở rộng ngoài hình phẳng.",
              "math": "\\[\\frac{P'}{P}=k,\\qquad\\frac{S'}{S}=k^2,\\qquad\\frac{V'}{V}=k^3.\\]",
              "readingHintEn": "Why does doubling a triangle's sides produce four times the area rather than twice the area?",
              "readingHintVi": "Vì sao tăng gấp đôi cạnh tam giác làm diện tích tăng gấp bốn?"
            },
            {
              "code": "GEO-SIM-AREA-01",
              "titleEn": "Nested triangles and equal-altitude area ratios",
              "titleVi": "Tam giác lồng nhau và tỉ số diện tích cùng chiều cao",
              "en": "If DE is parallel to BC in triangle ABC with D in AB and E in AC, then area(ADE)/area(ABC)=(AD/AB)². The intervening trapezoid has area(ABC)−area(ADE). By contrast, two triangles sharing the same altitude to a common baseline have area ratio equal to the ratio of their bases, not the square. Identifying the correct type of comparison is essential.",
              "vi": "Nếu DE song song BC, D thuộc AB và E thuộc AC, thì diện tích(ADE)/diện tích(ABC)=(AD/AB)². Hình thang giữa hai đáy có diện tích bằng diện tích(ABC)−diện tích(ADE). Ngược lại, hai tam giác có cùng chiều cao đến cùng một đường thẳng đáy thì tỉ số diện tích bằng tỉ số hai đáy, không phải bình phương. Phải phân biệt hai tình huống.",
              "math": "\\[\\frac{[ADE]}{[ABC]}=\\left(\\frac{AD}{AB}\\right)^2,\\qquad \\frac{[PAB]}{[PAC]}=\\frac{AB}{AC}\\ \\text{if altitudes agree}.\\]",
              "readingHintEn": "Can an area ratio be linear in some geometric settings and quadratic in others?",
              "readingHintVi": "Khi nào tỉ số diện tích là tỉ số tuyến tính và khi nào là bình phương?"
            },
            {
              "code": "GEO-SIM-ALT-01",
              "titleEn": "The right-triangle altitude and geometric-mean identities",
              "titleVi": "Đường cao tam giác vuông và các hệ thức trung bình nhân",
              "en": "In right triangle ABC with right angle A, let AH be the perpendicular to hypotenuse BC. The three triangles ABC, ABH and ACH are similar by AA. Writing BH=m, HC=n, BC=m+n, we obtain AH²=mn, AB²=BC·BH and AC²=BC·HC. The altitude and the two legs are positive; the foot H lies inside BC for a nondegenerate right triangle. These identities often avoid trigonometric computation.",
              "vi": "Trong tam giác ABC vuông tại A, đường cao AH xuống cạnh huyền BC. Ba tam giác ABC, ABH và ACH đồng dạng theo AA. Đặt BH=m, HC=n và BC=m+n, suy ra AH²=mn, AB²=BC·BH, AC²=BC·HC. Các đoạn dương và H nằm trong BC khi tam giác không suy biến. Các hệ thức giúp giải nhanh nhiều bài không cần lượng giác.",
              "math": "\\[AH^2=BH\\cdot HC,\\qquad AB^2=BH\\cdot BC,\\qquad AC^2=HC\\cdot BC.\\]",
              "readingHintEn": "Derive AH²=BH·HC using matching sides in the two smaller triangles.",
              "readingHintVi": "Chứng minh AH²=BH·HC qua hai tam giác nhỏ đồng dạng."
            },
            {
              "code": "GEO-SIM-HOM-01",
              "titleEn": "Signed homothety and a crucial sign distinction",
              "titleVi": "Phép vị tự có dấu và lưu ý quan trọng về dấu",
              "en": "A homothety of signed factor t centred at O sends P to P' with vector OP'=t·OP. Its positive length factor is |t|, its area factor t², and its orientation in the plane is preserved for nonzero t because the determinant of tI is t²>0. If t<0, each radius vector reverses direction, but polygon area does not become negative. For a full treatment of rotations and compositions, proceed to A01-C03-S2.",
              "vi": "Phép vị tự tâm O tỉ số có dấu t biến P thành P' với vectơ OP'=t·OP. Hệ số độ dài dương là |t|, hệ số diện tích là t², và định hướng phẳng vẫn được giữ với t khác 0 vì định thức của tI là t²>0. Khi t<0, vectơ bán kính đảo chiều nhưng diện tích đa giác không âm. Phép quay và phép hợp thành được học tiếp trong A01-C03-S2.",
              "math": "\\[\\overrightarrow{OP'}=t\\overrightarrow{OP},\\quad\\text{length factor}=|t|,\\quad\\text{area factor}=t^2.\\]",
              "readingHintEn": "Does multiplying both coordinate axes by −1 reverse the clockwise order of vertices?",
              "readingHintVi": "Khi nhân đồng thời hai tọa độ với −1, chiều định hướng đa giác có đổi không?"
            },
            {
              "code": "GEO-SIM-STEM-01",
              "titleEn": "Transfer to cartography, images and scale models",
              "titleVi": "Ứng dụng trong bản đồ, ảnh và mô hình tỉ lệ",
              "en": "A map scale 1:N means one map unit represents N real-world units of the same dimension. A 7 cm feature on a 1:500 map corresponds to 3500 cm or 35 m; an area on that map has scale 1:N², not 1:N. For image enlargement or a physical prototype, express a linear scale before using any area or volume conversion. Real engineering tolerances, distortions and perspective can break exact similarity.",
              "vi": "Tỉ lệ bản đồ 1:N nghĩa là một đơn vị trên bản đồ tương ứng N đơn vị thực tế cùng thứ nguyên. Đoạn dài 7 cm trên bản đồ 1:500 ứng với 3500 cm hay 35 m; diện tích có tỉ lệ 1:N², không phải 1:N. Khi phóng ảnh hoặc chế tạo mô hình, luôn xác định tỉ lệ chiều dài trước khi suy ra diện tích, thể tích. Sai số chế tạo, méo ảnh và phối cảnh có thể khiến phép đồng dạng chỉ gần đúng.",
              "math": "\\[\\text{real length}=N\\times\\text{map length},\\qquad \\text{area factor}=N^2.\\]",
              "readingHintEn": "Why does a photograph taken with perspective distortion generally fail to be a single global similarity?",
              "readingHintVi": "Vì sao ảnh phối cảnh thường không tuân theo một hệ số đồng dạng chung trên toàn ảnh?"
            }
          ]
        },
        {
          "id": "A01-C03-S2",
          "levels": [
            3,
            4
          ],
          "titleEn": "Homothety and rotation",
          "titleVi": "Phép vị tự và phép quay",
          "en": "A homothety of signed ratio k centred at O maps the vector OP to OP′=k·OP. Negative k reverses the ray from O, while the area scale remains k². A counterclockwise 90° rotation about the origin takes (x,y) to (−y,x); for a rotation about centre C, translate by −C, rotate, then translate back. Rotations preserve lengths, angles, area and orientation; reflections reverse orientation.",
          "vi": "Phép vị tự tâm O, tỉ số đại số k, biến vectơ OP thành OP′=k·OP. Khi k âm, tia từ tâm bị đảo hướng, nhưng hệ số diện tích vẫn là k². Phép quay 90° ngược chiều kim đồng hồ quanh gốc biến (x,y) thành (−y,x); để quay quanh tâm C bất kỳ, trừ tọa độ C, quay vectơ hiệu rồi cộng C trở lại. Phép quay bảo toàn độ dài, góc, diện tích và định hướng; phép đối xứng trục đảo định hướng.",
          "math": "\\[\n\\overrightarrow{OP'}=k\\overrightarrow{OP},\\quad\n(x,y)\\xmapsto{90^\\circ\\ \\mathrm{CCW}}(-y,x),\\quad\n\\begin{pmatrix}x'\\\\y'\\end{pmatrix}\n=\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix}\n\\begin{pmatrix}x\\\\y\\end{pmatrix}.\n\\]",
          "detailedTheory": [
            {
              "code": "GEO-TRF-HOM-01",
              "titleEn": "Signed homothety and the centre of similarity",
              "titleVi": "Phép vị tự có dấu và tâm vị tự",
              "en": "For a fixed centre O and nonzero real factor k, the homothety sends X to X′ satisfying the directed vector equation OX′=k·OX. In coordinates H_{O,k}(X)=O+k(X−O). If k>0, X and X′ lie on the same ray; if k<0 they lie on opposite rays. A factor k=0 collapses the plane to O and is not a similarity. Both sign and reference centre must be included in a proof.",
              "vi": "Với tâm cố định O và tỉ số thực k khác 0, phép vị tự gửi X tới X′ thỏa phương trình vectơ có hướng OX′=k·OX. Theo tọa độ H_{O,k}(X)=O+k(X−O). Nếu k>0, X và X′ cùng tia; nếu k<0, chúng ở hai tia đối nhau. Khi k=0, cả mặt phẳng co vào O nên không còn là phép đồng dạng. Khi chứng minh phải nêu rõ dấu và tâm.",
              "math": "\\[H_{O,k}(X)=O+k(X-O),\\qquad k\\in\\mathbb R\\setminus\\{0\\}.\\]",
              "readingHintEn": "Does a negative factor reverse the orientation of a triangle in the plane? Verify using a determinant, not a picture.",
              "readingHintVi": "Tỉ số âm có đảo định hướng của một tam giác trên mặt phẳng không? Hãy kiểm tra bằng định thức thay vì nhìn hình."
            },
            {
              "code": "GEO-TRF-SCALE-01",
              "titleEn": "Length, area, lines and circles under homothety",
              "titleVi": "Độ dài, diện tích, đường thẳng và đường tròn qua phép vị tự",
              "en": "A homothety with nonzero ratio k multiplies distances and radii by |k|, areas by k², and maps any line not passing through O to a parallel line. Every line through O is mapped onto itself. A circle with centre C and radius R goes to the circle with centre H(C) and radius |k|R. In the Euclidean plane the orientation determinant k² is positive even for k<0; hence do not confuse a negative homothety with reflection.",
              "vi": "Phép vị tự tỉ số k≠0 nhân độ dài và bán kính với |k|, diện tích với k², biến đường thẳng không qua O thành đường thẳng song song, còn đường thẳng qua O thành chính nó. Đường tròn tâm C bán kính R biến thành đường tròn tâm H(C), bán kính |k|R. Trong mặt phẳng, định thức k² dương ngay cả khi k<0; không được nhầm vị tự âm với đối xứng trục.",
              "math": "\\[A'B'=|k|AB,\\qquad S'=k^2S,\\qquad R'=|k|R.\\]",
              "readingHintEn": "If k=−2, are the image and original polygons oppositely oriented or identically oriented?",
              "readingHintVi": "Với k=−2, đa giác ảnh có định hướng ngược hay cùng với đa giác gốc?"
            },
            {
              "code": "GEO-TRF-MID-01",
              "titleEn": "Midpoint and intercept theorems as homotheties",
              "titleVi": "Đường trung bình và Ta-lét dưới góc nhìn phép vị tự",
              "en": "Let M and N be the midpoints of AB and AC of a nondegenerate triangle ABC. The homothety H_{A,1/2} maps B to M and C to N, so MN is parallel to BC and MN=BC/2. The converse can be reasoned via uniqueness of line intersections, not by assuming midpoint ratios beforehand. This illustrates a useful strategy: search for one shared centre mapping a known segment to a smaller parallel segment.",
              "vi": "Gọi M,N lần lượt là trung điểm của AB,AC trong tam giác ABC không suy biến. Phép vị tự H_{A,1/2} biến B thành M và C thành N nên MN song song BC và MN=BC/2. Chiều đảo phải chứng minh bằng tính duy nhất của giao điểm, không được giả định trước tỉ số trung điểm. Chiến lược hữu ích: tìm tâm chung biến một đoạn đã biết thành đoạn song song nhỏ hơn.",
              "math": "\\[\\overrightarrow{AM}=\\tfrac12\\overrightarrow{AB},\\qquad\\overrightarrow{AN}=\\tfrac12\\overrightarrow{AC}\\implies MN=\\tfrac12 BC.\\]",
              "readingHintEn": "How could you identify the centre of homothety if only two corresponding parallel segments are drawn?",
              "readingHintVi": "Nếu chỉ có hai đoạn thẳng song song tương ứng, làm sao tìm được tâm vị tự?"
            },
            {
              "code": "GEO-TRF-ROT-01",
              "titleEn": "Rotations about an arbitrary centre",
              "titleVi": "Phép quay quanh một tâm bất kỳ",
              "en": "A positive angle means counterclockwise rotation. The image of X under a rotation through θ about C is C+Rθ(X−C), where Rθ is the usual 2×2 orthogonal matrix with determinant +1. A +90° turn takes a vector (x,y) to (−y,x); a −90° turn takes it to (y,−x). Rotating the coordinates of X without subtracting C first generally gives the wrong point when C is not the origin.",
              "vi": "Quy ước góc dương là quay ngược chiều kim đồng hồ. Phép quay góc θ quanh C biến X thành C+Rθ(X−C), với ma trận Rθ trực giao và có định thức +1. Quay +90° biến (x,y) thành (−y,x), quay −90° biến thành (y,−x). Nếu tâm C không ở gốc tọa độ, quay trực tiếp X mà không trừ C sẽ cho ảnh sai.",
              "math": "\\[R_\\theta=\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix},\\qquad X'=C+R_\\theta(X-C).\\]",
              "readingHintEn": "Check rotation by +90° around C=(1,2) for X=(4,2); is the result (1,5) or (−2,4)?",
              "readingHintVi": "Kiểm tra quay +90° quanh C=(1,2) với X=(4,2); ảnh là (1,5) hay (−2,4)?"
            },
            {
              "code": "GEO-TRF-INV-01",
              "titleEn": "Invariants, orientation and inverses of rotations",
              "titleVi": "Đại lượng bất biến, định hướng và phép quay ngược",
              "en": "Each rotation preserves distances, directed angles, unsigned area, and planar orientation because RθᵀRθ=I and det(Rθ)=1. Its inverse is rotation about the same centre through −θ. A rotation through 180° is a half-turn, which is also the homothety with ratio −1 about that centre. A reflection also preserves distances but reverses orientation, so length data alone cannot identify the transformation.",
              "vi": "Mỗi phép quay bảo toàn khoảng cách, góc có hướng, diện tích thông thường và định hướng do RθᵀRθ=I, det(Rθ)=1. Phép nghịch đảo là quay quanh cùng tâm góc −θ. Quay 180° (đối xứng tâm) chính là vị tự tỉ số −1 quanh tâm đó. Phép đối xứng trục cũng bảo toàn độ dài nhưng đảo định hướng; vì vậy chỉ dựa vào độ dài sẽ không phân biệt được.",
              "math": "\\[R_\\theta^{\\mathsf T}R_\\theta=I,\\quad\\det R_\\theta=1,\\quad R_\\theta^{-1}=R_{-\\theta}.\\]",
              "readingHintEn": "Construct a pair of congruent triangles with opposite orientations; why cannot a rotation alone map the first to the second with listed corresponding vertices?",
              "readingHintVi": "Dựng hai tam giác bằng nhau nhưng có định hướng ngược; vì sao một phép quay không thể biến tam giác thứ nhất thành thứ hai theo đúng thứ tự đỉnh?"
            },
            {
              "code": "GEO-TRF-COMP-01",
              "titleEn": "Compositions: rotations, half-turns and translation",
              "titleVi": "Phép hợp: quay, đối xứng tâm và tịnh tiến",
              "en": "Two rotations through α and β about the same centre compose to the rotation through α+β. If T_U and T_V are half-turns about distinct centres U,V and T_V is performed after T_U, then the composition sends X to X+2(V−U): a translation, not in general a rotation about a finite centre. For a rotation followed by a homothety with the same centre, the combined complex multiplier is k e^{iθ}; its length factor is |k| and area factor is k².",
              "vi": "Hai phép quay cùng tâm góc α và β hợp thành phép quay góc α+β. Nếu T_U và T_V là hai phép đối xứng tâm khác nhau và thực hiện T_V sau T_U thì hợp thành phép tịnh tiến X↦X+2(V−U), nói chung không phải phép quay quanh tâm hữu hạn. Quay rồi vị tự đồng tâm có thể biểu diễn bằng hệ số phức k e^{iθ}; hệ số độ dài là |k| và diện tích là k².",
              "math": "\\[T_V(T_U(X))=2V-(2U-X)=X+2(V-U).\\]",
              "readingHintEn": "Why does reversing the order of the two half-turns reverse the translation vector?",
              "readingHintVi": "Vì sao đảo thứ tự hai phép đối xứng tâm thì vectơ tịnh tiến đổi dấu?"
            },
            {
              "code": "GEO-TRF-OLY-01",
              "titleEn": "Olympiad method: 60° rotation and equilateral constructions",
              "titleVi": "Chiến lược Olympic: quay 60° và dựng tam giác đều",
              "en": "When a problem contains equilateral triangles or 60° angles, a well-chosen +60° or −60° rotation can make two apparently unrelated segments correspond. The full solution must specify the rotation centre, sign of the angle, image of each vertex, and proof of collinearity or length equality. Constructing an equilateral triangle is an auxiliary-line technique, not evidence that an arbitrary 60° configuration is already congruent.",
              "vi": "Khi đề bài có tam giác đều hoặc góc 60°, phép quay +60° hay −60° quanh tâm thích hợp có thể biến các đoạn tưởng như không liên quan thành các đoạn tương ứng. Lời giải hoàn chỉnh phải chỉ rõ tâm, chiều quay, ảnh của từng đỉnh và chứng minh thẳng hàng hoặc bằng nhau. Dựng thêm tam giác đều là kỹ thuật phụ trợ, không phải bằng chứng rằng các hình có góc 60° bất kỳ đã bằng nhau.",
              "math": "\\[|OA|=|OB|,\\quad \\angle AOB=60^\\circ\\quad\\Longrightarrow\\quad\\triangle OAB\\text{ equilateral}.\\]",
              "readingHintEn": "Why are equal radii and the included 60° angle both indispensable for concluding equilateral?",
              "readingHintVi": "Vì sao cả hai điều kiện bán kính bằng nhau và góc xen giữa 60° đều cần để kết luận tam giác đều?"
            },
            {
              "code": "GEO-TRF-STEM-01",
              "titleEn": "STEM applications: robot coordinates, CAD and map scale",
              "titleVi": "Ứng dụng STEM: tọa độ robot, CAD và tỉ lệ bản đồ",
              "en": "An ideal rigid robot movement can be modelled by X↦RθX+t: it preserves distances and areas. Resizing a CAD plan or map additionally introduces a nonzero homothety factor k, giving X↦kRθX+t. A negative k is equivalent to a positive scale |k| plus an extra half-turn, not a reflection. In a practical model, state the units, the coordinate frame, and whether deformation/calibration errors are ignored; otherwise the geometry cannot validate the engineering approximation.",
              "vi": "Một chuyển động robot cứng lý tưởng được mô hình bởi X↦RθX+t: bảo toàn khoảng cách và diện tích. Phóng to/thu nhỏ bản vẽ CAD hay bản đồ cần thêm hệ số vị tự k khác 0, thành X↦kRθX+t. Tỉ số k âm tương đương độ phóng |k| và quay thêm 180°, không phải đối xứng trục. Trong mô hình thực phải nêu đơn vị, hệ trục tọa độ và việc bỏ qua biến dạng/sai số hiệu chuẩn; hình học đúng không đủ chứng minh mô hình kỹ thuật chính xác.",
              "math": "\\[X_{\\mathrm{image}}=kR_\\theta X+t,\\qquad \\mathrm{length\\ factor}=|k|,\\quad \\mathrm{area\\ factor}=k^2.\\]",
              "readingHintEn": "If a drawing is enlarged by 150%, what happens to lengths and areas? What else must be checked before using a robot map?",
              "readingHintVi": "Nếu bản vẽ phóng lên 150% thì độ dài và diện tích thay đổi thế nào? Cần kiểm tra thêm gì trước khi dùng bản đồ cho robot?"
            }
          ]
        },
        {
          "id": "A01-C03-S3",
          "levels": [
            4
          ],
          "titleEn": "Midpoint quadrilaterals and rotated configurations",
          "titleVi": "Tứ giác trung điểm và cấu hình quay",
          "en": "The midpoints of consecutive sides of any convex quadrilateral A,B,C,D form the Varignon parallelogram E,F,G,H. Opposite sides of EFGH are equal and parallel because they are half of AC or BD. The midpoint parallelogram occupies half the original quadrilateral's area. In equilateral-triangle configurations, a 120° rotation may reveal equal sides more directly than repeated length calculations.",
          "vi": "Trung điểm các cạnh liên tiếp của tứ giác lồi ABCD tạo thành hình bình hành Varignon EFGH. Các cặp cạnh đối của EFGH bằng nhau và song song vì mỗi cạnh ứng với một nửa AC hoặc BD. Diện tích hình bình hành nối trung điểm bằng một nửa diện tích tứ giác gốc. Trong cấu hình tam giác đều, phép quay 120° đôi khi giúp nhận ra các cạnh bằng nhau mà không cần tính từng độ dài.",
          "math": "\\[\nEF\\parallel GH\\parallel AC,\\quad\nFG\\parallel HE\\parallel BD,\\quad [EFGH]=\\tfrac12[ABCD].\n\\]"
        }
      ],
      "theorem": {
        "nameEn": "Varignon's midpoint theorem",
        "nameVi": "Định lý Varignon về tứ giác trung điểm",
        "en": "For a convex quadrilateral ABCD, let E, F, G, H be the midpoints of AB, BC, CD, DA, respectively. Then EFGH is a parallelogram and its area is one-half of the original quadrilateral.",
        "vi": "Cho tứ giác lồi ABCD. Gọi E, F, G, H lần lượt là trung điểm AB, BC, CD, DA. Khi đó EFGH là hình bình hành và diện tích bằng một nửa diện tích ABCD.",
        "proofEn": "In triangle ABC, EF is parallel to AC and has half its length; in triangle ADC, GH is also parallel to AC and has half its length. Thus EF and GH are equal and parallel, proving EFGH is a parallelogram. The four corner triangles AHE, EBF, FCG, GDH have areas [ABD]/4, [ABC]/4, [BCD]/4 and [ACD]/4. Since [ABD]+[BCD]=[ABCD] and [ABC]+[ACD]=[ABCD], their total area is [ABCD]/2. The remaining midpoint parallelogram therefore has area [ABCD]/2.",
        "proofVi": "Trong tam giác ABC, EF song song AC và EF=AC/2. Trong tam giác ADC, GH cũng song song AC và GH=AC/2. Vì vậy EF và GH là hai cạnh đối bằng nhau và song song, suy ra EFGH là hình bình hành. Bốn tam giác ở góc AHE, EBF, FCG, GDH có diện tích lần lượt là [ABD]/4, [ABC]/4, [BCD]/4, [ACD]/4. Do [ABD]+[BCD]=[ABCD] và [ABC]+[ACD]=[ABCD], tổng diện tích bốn tam giác góc bằng [ABCD]/2. Phần còn lại là EFGH, cũng có diện tích bằng [ABCD]/2.",
        "levels": [
          3,
          4
        ]
      },
      "examples": [
        {
          "levels": [
            3
          ],
          "nameEn": "Example 7 · Area under similarity",
          "nameVi": "Ví dụ 7 · Diện tích và đồng dạng",
          "qEn": "A triangle has area 125. A line parallel to the base cuts off a similar top triangle with linear scale 3/5. Find its area.",
          "qVi": "Tam giác có diện tích 125. Một đường thẳng song song với đáy cắt ra tam giác nhỏ ở đỉnh, đồng dạng với tỉ số độ dài 3/5. Tìm diện tích tam giác nhỏ.",
          "solEn": "An area is scaled by the square of the linear factor: 125×(3/5)² =125×9/25=45. Applying 3/5 directly to area would be incorrect.",
          "solVi": "Diện tích thay đổi theo bình phương hệ số đồng dạng: 125×(3/5)²=125×9/25=45. Không nhân trực tiếp diện tích với 3/5."
        },
        {
          "levels": [
            3
          ],
          "nameEn": "Example 8 · Rotation about an arbitrary centre",
          "nameVi": "Ví dụ 8 · Phép quay quanh tâm bất kỳ",
          "qEn": "Rotate P=(5,2) by 90° counterclockwise about C=(1,1).",
          "qVi": "Quay điểm P=(5,2) góc 90° ngược chiều kim đồng hồ quanh C=(1,1).",
          "solEn": "First subtract the centre: P−C=(4,1). Rotate the displacement 90° CCW: (4,1)→(−1,4). Add C back: P′=(1,1)+(−1,4)=(0,5).",
          "solVi": "Lấy hiệu P−C=(4,1). Phép quay 90° ngược chiều kim đồng hồ đưa (4,1) thành (−1,4). Cộng trở lại tâm C: P′=(1,1)+(−1,4)=(0,5)."
        },
        {
          "levels": [
            4
          ],
          "nameEn": "Example 9 · Equilateral rotated configuration",
          "nameVi": "Ví dụ 9 · Cấu hình quay tam giác đều",
          "qEn": "In an equilateral triangle ABC of side 12, choose D∈AB, E∈BC, F∈CA such that AD=BE=CF=4. Find [DEF].",
          "qVi": "Tam giác đều ABC cạnh 12. Lấy D∈AB, E∈BC, F∈CA sao cho AD=BE=CF=4. Tìm diện tích tam giác DEF.",
          "solEn": "Use A=(0,0), B=(12,0), C=(6,6√3). Then D=(4,0), E=(10,2√3), F=(4,4√3). The three squared distances DE²=EF²=FD²=48; hence DEF is equilateral of side 4√3 and [DEF]=(√3/4)·(4√3)²=12√3.",
          "solVi": "Đặt A=(0,0), B=(12,0), C=(6,6√3). Khi đó D=(4,0), E=(10,2√3), F=(4,4√3). Tính được DE²=EF²=FD²=48 nên DEF là tam giác đều cạnh 4√3; suy ra [DEF]=(√3/4)·(4√3)²=12√3."
        }
      ],
      "exercises": [
        [
          "Hai tam giác đồng dạng có các cạnh tương ứng tỉ lệ 3:5. Tìm tỉ số diện tích của chúng.",
          "Two similar triangles have corresponding side lengths in the ratio 3:5. Determine their area ratio.",
          "9:25",
          "Với tỉ số độ dài 3/5, tỉ số diện tích bằng bình phương: (3/5)²=9/25. Do đó diện tích hai tam giác tỉ lệ 9:25.",
          "A similarity ratio of 3/5 scales areas by (3/5)²=9/25. The area ratio is 9:25.",
          3
        ],
        [
          "Trong tam giác ABC, D thuộc AB, E thuộc AC, DE song song BC. Cho AB=18, AD=12, AC=15. Tính AE.",
          "In triangle ABC, D∈AB, E∈AC and DE∥BC. Given AB=18, AD=12 and AC=15, find AE.",
          "10",
          "Từ DE∥BC suy ra ΔADE∼ΔABC, nên AE/AC=AD/AB=12/18=2/3. Suy ra AE=(2/3)·15=10.",
          "DE∥BC implies triangles ADE and ABC are similar. Hence AE/AC=AD/AB=12/18=2/3 and AE=(2/3)·15=10.",
          3
        ],
        [
          "Tam giác ABC có diện tích 90. D thuộc AB, E thuộc AC; AD:DB=AE:EC=2:3. Tính [ADE].",
          "In triangle ABC of area 90, points D∈AB and E∈AC satisfy AD:DB=AE:EC=2:3. Find [ADE].",
          "72/5",
          "Ta có AD/AB=AE/AC=2/5. Theo định lý Ta-lét đảo, DE∥BC, nên ΔADE∼ΔABC với tỉ số 2/5. Diện tích [ADE]=90·(2/5)²=90·4/25=72/5.",
          "The equal division ratios give AD/AB=AE/AC=2/5; by the converse intercept theorem DE∥BC. Thus [ADE]/[ABC]=(2/5)²=4/25, and [ADE]=90·4/25=72/5.",
          3
        ],
        [
          "Phép vị tự tâm O=(0,0), tỉ số -2 biến điểm (3,-4) thành điểm nào?",
          "A homothety centred at the origin has scale factor −2. Find the image of (3,−4).",
          "(-6,8)",
          "Phép vị tự tâm O nhân cả hai tọa độ với -2: (3,-4)→(-6,8).",
          "A homothety about the origin multiplies both coordinates by −2, sending (3,−4) to (−6,8).",
          3
        ],
        [
          "Quay (2,5) góc 90° ngược chiều kim đồng hồ quanh gốc O. Tìm tọa độ ảnh.",
          "Rotate (2,5) 90° counterclockwise about the origin. Find the image.",
          "(-5,2)",
          "Công thức quay 90° ngược chiều kim đồng hồ: (x,y)→(-y,x). Do đó (2,5)→(-5,2).",
          "The counterclockwise quarter-turn rule is (x,y)→(−y,x), so (2,5) maps to (−5,2).",
          3
        ],
        [
          "Diện tích hình bình hành nối trung điểm các cạnh tứ giác lồi là 26. Tính diện tích tứ giác gốc.",
          "The midpoint quadrilateral of a convex quadrilateral has area 26. Find the area of the original quadrilateral.",
          "52",
          "Theo định lý Varignon, diện tích hình bình hành trung điểm bằng một nửa tứ giác gốc. Vì vậy [ABCD]=2·26=52.",
          "By Varignon's theorem, the midpoint parallelogram has half the area of the source quadrilateral. Thus the original area is 2·26=52.",
          3
        ],
        [
          "Tam giác vuông có hai cạnh góc vuông 12 và 9. Tìm đường cao từ đỉnh góc vuông xuống cạnh huyền.",
          "A right triangle has legs 12 and 9. Find the altitude from the right-angle vertex to its hypotenuse.",
          "36/5",
          "Cạnh huyền c=√(12²+9²)=15. Diện tích tam giác vừa bằng (1/2)·12·9 vừa bằng (1/2)·15·h, suy ra h=(12·9)/15=36/5.",
          "The hypotenuse is √(12²+9²)=15. Equating the triangle areas (1/2)·12·9 and (1/2)·15·h gives h=108/15=36/5.",
          4
        ],
        [
          "Trong tam giác đều ABC cạnh 12, lấy D trên AB, E trên BC, F trên CA với AD=BE=CF=4. Tính [DEF] bằng phép quay hoặc tọa độ.",
          "In equilateral triangle ABC of side 12, points D∈AB, E∈BC and F∈CA satisfy AD=BE=CF=4. Find [DEF] using a rotation or coordinates.",
          "12√3",
          "Chọn A=(0,0), B=(12,0), C=(6,6√3), D=(4,0), E=(10,2√3), F=(4,4√3). Khi đó DE²=36+12=48, EF²=36+12=48, FD²=48. Tam giác DEF đều cạnh 4√3; diện tích bằng (√3/4)·48=12√3.",
          "Set A=(0,0), B=(12,0), C=(6,6√3), D=(4,0), E=(10,2√3), F=(4,4√3). We have DE²=36+12=48, EF²=36+12=48 and FD²=48. Thus DEF is equilateral with side 4√3 and area (√3/4)·48=12√3.",
          4
        ]
      ]
    },
    {
      "id": "A01-C04",
      "primary": 3,
      "levels": [
        3,
        4
      ],
      "title": "Analytic Geometry, Vectors, and Loci",
      "titleVi": "Hình học giải tích, vectơ và quỹ tích",
      "source": "Original author manuscript: Dr. Dang Minh Tuan, AMC 12 Preparation, Volume I: Advanced Geometry, Chapter 4 (chapter-local pages 10–12; three lessons 4.1–4.3, Examples 10–12, practice G25–G32); complete original solutions, Appendix A.4 (page 20). The supplied 104-chapter archive contains this in A01-C04_L3_L3_L4.pdf, extracted and inspected on 2026-11-29. Problems and full solutions reproduce the author's mathematical content in bilingual teaching form, not official MAA AMC 12 questions. An independent mathematical peer review is not yet recorded.",
      "outcomes": {
        "en": [
          "Choose a coordinate system and derive equations of circles, lines and distances without losing geometric constraints.",
          "Use dot products and squared distances to identify perpendicularity and perpendicular-bisector loci.",
          "Prove shortest broken-path results by reflection and the triangle inequality without calculus.",
          "Solve the eight original textbook problems G25–G32 with complete reasoning, including a constrained maximum."
        ],
        "vi": [
          "Chọn hệ tọa độ hợp lý và thiết lập phương trình đường tròn, đường thẳng, công thức khoảng cách mà không bỏ sót điều kiện hình học.",
          "Dùng tích vô hướng và bình phương khoảng cách để nhận biết tính vuông góc và quỹ tích đường trung trực.",
          "Chứng minh đường gấp khúc ngắn nhất bằng phép phản xạ và bất đẳng thức tam giác, không dùng đạo hàm.",
          "Giải tám bài nguồn G25–G32 với lập luận đầy đủ, gồm cả bài toán cực đại có điều kiện."
        ]
      },
      "lessons": [
        {
          "id": "A01-C04-S1",
          "levels": [
            3
          ],
          "titleEn": "4.1 Coordinate choices and equations",
          "titleVi": "4.1 Lựa chọn tọa độ và phương trình",
          "en": "Coordinate geometry converts geometric conditions into algebraic identities. For two points P=(x₁,y₁), Q=(x₂,y₂), use the distance formula; for a circle of centre (h,k) and radius R, use its standard equation. The point-to-line distance is the absolute value of the substituted line equation divided by the norm of its normal vector. Before expanding expressions, put a natural vertex at the origin or align a major side with an axis.",
          "vi": "Hình học giải tích chuyển điều kiện hình học thành hệ thức đại số. Với P=(x₁,y₁), Q=(x₂,y₂), sử dụng công thức khoảng cách; đường tròn tâm (h,k), bán kính R có phương trình chuẩn. Khoảng cách từ điểm đến đường thẳng bằng trị tuyệt đối của biểu thức phương trình đường thẳng tại điểm đó, chia cho độ dài vectơ pháp tuyến. Trước khi khai triển, nên đưa một đỉnh quan trọng về gốc hoặc đặt cạnh nổi bật trên trục tọa độ.",
          "math": "\\[\nPQ=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2},\\quad\n(x-h)^2+(y-k)^2=R^2,\\quad\nd((x_0,y_0),ax+by+c=0)=\\frac{|ax_0+by_0+c|}{\\sqrt{a^2+b^2}}.\n\\]"
        },
        {
          "id": "A01-C04-S2",
          "levels": [
            3
          ],
          "titleEn": "4.2 Vectors and metric constraints",
          "titleVi": "4.2 Vectơ và các điều kiện độ dài",
          "en": "For u=(u₁,u₂) and v=(v₁,v₂), their dot product is u₁v₁+u₂v₂. It equals |u||v|cosθ and vanishes when nonzero vectors are perpendicular. The squared-distance relation is the cosine law in vector form. The locus PA=PB is the perpendicular bisector of segment AB; equating squared distances usually removes quadratic terms and produces a linear equation.",
          "vi": "Với u=(u₁,u₂), v=(v₁,v₂), tích vô hướng là u₁v₁+u₂v₂, đồng thời bằng |u||v|cosθ; tích bằng 0 nếu hai vectơ khác 0 vuông góc. Hệ thức bình phương độ dài là dạng vectơ của định lý cosin. Quỹ tích PA=PB là đường trung trực của đoạn AB; khi bình phương hai khoảng cách rồi đặt bằng nhau, các số hạng bậc hai thường triệt tiêu, để lại phương trình bậc nhất.",
          "math": "\\[\n\\mathbf u\\cdot\\mathbf v=u_1v_1+u_2v_2\n=\\|\\mathbf u\\|\\|\\mathbf v\\|\\cos\\theta,\\qquad\n\\|\\mathbf u-\\mathbf v\\|^2=\\|\\mathbf u\\|^2+\\|\\mathbf v\\|^2-2\\mathbf u\\cdot\\mathbf v.\n\\]"
        },
        {
          "id": "A01-C04-S3",
          "levels": [
            4
          ],
          "titleEn": "4.3 Shortest paths and optimization without calculus",
          "titleVi": "4.3 Đường đi ngắn nhất và tối ưu không dùng đạo hàm",
          "en": "When a broken path from P to Q must touch a line ℓ, and both endpoints lie on the same side of ℓ, reflect P across ℓ to P′. For X on ℓ, reflection gives PX=P′X, and the triangle inequality gives PX+XQ≥P′Q. The unique minimizer is the intersection of segment P′Q with ℓ (for distinct endpoints). When maximizing a linear form over a disk, Cauchy–Schwarz relates the coefficient vector and the position vector. Always check equality cases and constraints after squaring or optimizing.",
          "vi": "Khi đường gấp khúc từ P đến Q phải chạm một đường thẳng ℓ, với P,Q cùng phía, phản xạ P qua ℓ thành P′. Với mọi X trên ℓ, PX=P′X, rồi theo bất đẳng thức tam giác PX+XQ≥P′Q. Điểm đạt cực tiểu là giao của đoạn P′Q với ℓ (với hai đầu mút phân biệt). Để tìm cực đại biểu thức tuyến tính trên đĩa tròn, dùng Cauchy–Schwarz cho vectơ hệ số và vectơ vị trí. Sau khi bình phương hoặc tối ưu, cần xét điều kiện đạt dấu bằng và miền giá trị.",
          "math": "\\[\nPX+XQ=P'X+XQ\\ge P'Q,\\qquad\nax+by\\le\\sqrt{a^2+b^2}\\sqrt{x^2+y^2}.\n\\]"
        }
      ],
      "theorem": {
        "nameEn": "The reflection principle for a shortest broken path",
        "nameVi": "Nguyên lý phản xạ cho đường gấp khúc ngắn nhất",
        "en": "Let P and Q be in the same open half-plane bounded by a line ℓ. For all X on ℓ, PX+XQ≥P′Q, where P′ is the reflection of P across ℓ. The minimum is attained at the intersection X of the straight segment P′Q with ℓ.",
        "vi": "Cho P và Q cùng thuộc một nửa mặt phẳng mở có bờ là đường thẳng ℓ. Với mọi X trên ℓ, ta có PX+XQ≥P′Q, trong đó P′ là ảnh phản xạ của P qua ℓ. Dấu bằng xảy ra tại giao điểm X của đoạn thẳng P′Q với ℓ.",
        "proofEn": "Because reflection is an isometry and X lies on the reflecting line, PX=P′X. The triangle inequality in triangle P′XQ yields P′X+XQ≥P′Q. Equality holds exactly when P′, X, Q are collinear in that order. Since P′ and Q lie on opposite sides of ℓ, their segment intersects ℓ, so such X exists and realizes the bound.",
        "proofVi": "Do phép đối xứng trục bảo toàn khoảng cách và X nằm trên trục phản xạ, PX=P′X. Áp dụng bất đẳng thức tam giác cho P′,X,Q: P′X+XQ≥P′Q. Dấu bằng khi P′, X, Q thẳng hàng theo đúng thứ tự. Vì P′ và Q nằm khác phía đối với ℓ, đoạn P′Q cắt ℓ, nên tồn tại X đạt cận dưới.",
        "levels": [
          3,
          4
        ]
      },
      "examples": [
        {
          "levels": [
            3
          ],
          "nameEn": "Example 10 — Intersection of two circles",
          "nameVi": "Ví dụ 10 — Giao điểm của hai đường tròn",
          "qEn": "Find all intersections of the circles x²+y²=25 and (x−6)²+y²=25.",
          "qVi": "Tìm các giao điểm của hai đường tròn x²+y²=25 và (x−6)²+y²=25.",
          "solEn": "Subtract the second circle equation from the first: x²−(x−6)²=0, so 12x−36=0 and x=3. Substituting into x²+y²=25 gives y²=16, hence y=±4. The two intersections are (3,4) and (3,−4). The common chord lies on x=3, the perpendicular bisector of the line joining the centres.",
          "solVi": "Lấy phương trình đường tròn thứ nhất trừ phương trình thứ hai: x²−(x−6)²=0, suy ra 12x−36=0, hay x=3. Thay vào x²+y²=25 được y²=16, nên y=±4. Hai giao điểm là (3,4) và (3,−4). Dây chung thuộc đường x=3, tức đường trung trực của đoạn nối hai tâm."
        },
        {
          "levels": [
            3
          ],
          "nameEn": "Example 11 — The perpendicular-bisector locus",
          "nameVi": "Ví dụ 11 — Quỹ tích đường trung trực",
          "qEn": "Let A=(0,0), B=(6,0) and P=(x,y). Determine the locus of P when PA=PB.",
          "qVi": "Cho A=(0,0), B=(6,0), P=(x,y). Xác định quỹ tích của P khi PA=PB.",
          "solEn": "Equating squared distances, x²+y²=(x−6)²+y². Expanding and cancelling gives x²=x²−12x+36, hence x=3. Every point on x=3 is equally distant from A and B, so the full locus is the perpendicular bisector x=3.",
          "solVi": "Cho bình phương hai khoảng cách bằng nhau: x²+y²=(x−6)²+y². Khai triển, triệt tiêu x² và y², thu được 12x=36, tức x=3. Ngược lại, mọi điểm trên x=3 đều cách đều A,B, nên đây chính là toàn bộ đường trung trực."
        },
        {
          "levels": [
            4
          ],
          "nameEn": "Example 12 — Reflection and minimum distance",
          "nameVi": "Ví dụ 12 — Phản xạ và độ dài nhỏ nhất",
          "qEn": "From P=(1,3) to Q=(7,5), a broken path must touch the x-axis once. Find its minimum length and the optimal contact point.",
          "qVi": "Từ P=(1,3) đến Q=(7,5), một đường gấp khúc phải chạm trục Ox đúng một lần. Tìm độ dài nhỏ nhất và điểm chạm tối ưu.",
          "solEn": "Reflect P=(1,3) across y=0 to P′=(1,−3). By the reflection principle, min(PX+XQ)=P′Q=√(6²+8²)=10. Parameterize the segment P′Q as (1+6t,−3+8t), 0≤t≤1. Setting y=0 gives t=3/8 and x=1+6·3/8=13/4. Thus X=(13/4,0), and the minimum length is 10.",
          "solVi": "Phản xạ P=(1,3) qua trục Ox thành P′=(1,−3). Theo nguyên lý phản xạ, min(PX+XQ)=P′Q=√(6²+8²)=10. Viết điểm trên đoạn P′Q dưới dạng (1+6t,−3+8t), 0≤t≤1. Đặt tung độ bằng 0 được t=3/8; hoành độ x=1+6·3/8=13/4. Do đó X=(13/4,0), độ dài nhỏ nhất bằng 10."
        }
      ],
      "exercises": [
        [
          "Tính khoảng cách giữa (1,2) và (7,10).",
          "Find the distance between (1,2) and (7,10).",
          "10",
          "Theo công thức khoảng cách, d=√((7−1)²+(10−2)²)=√(36+64)=√100=10.",
          "Use the distance formula: d=√((7−1)²+(10−2)²)=√(36+64)=√100=10.",
          3
        ],
        [
          "Viết phương trình đường thẳng đi qua (1,1) và (5,9).",
          "Find the equation of the line passing through (1,1) and (5,9).",
          "y=2x−1",
          "Hệ số góc m=(9−1)/(5−1)=8/4=2. Phương trình qua (1,1) là y−1=2(x−1), hay y=2x−1. Thay hai điểm vào để kiểm tra đúng.",
          "The slope is (9−1)/(5−1)=2. The point-slope equation through (1,1) is y−1=2(x−1), so y=2x−1. Both given points satisfy it.",
          3
        ],
        [
          "Tính khoảng cách vuông góc từ (3,4) đến đường thẳng 3x+4y−10=0.",
          "Find the perpendicular distance from (3,4) to the line 3x+4y−10=0.",
          "3",
          "Công thức điểm–đường thẳng: d=|3·3+4·4−10|/√(3²+4²)=|9+16−10|/5=15/5=3.",
          "The point-to-line distance is d=|3·3+4·4−10|/√(3²+4²)=15/5=3.",
          3
        ],
        [
          "Viết phương trình đường tròn tâm (2,−1), bán kính 5.",
          "Write the equation of the circle centred at (2,−1) with radius 5.",
          "(x−2)²+(y+1)²=25",
          "Phương trình chuẩn đường tròn tâm (h,k), bán kính R: (x−h)²+(y−k)²=R². Với (h,k)=(2,−1), R=5, ta có (x−2)²+(y+1)²=25.",
          "Use (x−h)²+(y−k)²=R² with (h,k)=(2,−1) and R=5, giving (x−2)²+(y+1)²=25.",
          3
        ],
        [
          "Tìm cả hai giao điểm của x²+y²=25 và (x−6)²+y²=25.",
          "Find both points of intersection of x²+y²=25 and (x−6)²+y²=25.",
          "(3,4); (3,−4)",
          "Trừ hai phương trình được 12x−36=0, nên x=3. Thay vào phương trình đầu: 9+y²=25, suy ra y=±4. Hai điểm là (3,4), (3,−4), thỏa mãn cả hai đường tròn.",
          "Subtracting the two circle equations gives 12x−36=0, hence x=3. Substitution yields y²=16, so y=±4. Both (3,4) and (3,−4) satisfy both equations.",
          3
        ],
        [
          "Xác định quỹ tích các điểm cách đều (0,0) và (6,0).",
          "Find the locus of all points equidistant from (0,0) and (6,0).",
          "x=3",
          "Đặt P=(x,y). Điều kiện PA=PB cho x²+y²=(x−6)²+y². Rút gọn được 12x=36 hay x=3. Chiều ngược lại cũng đúng nên quỹ tích là toàn bộ đường thẳng x=3.",
          "Let P=(x,y). Equating squared distances gives x²+y²=(x−6)²+y², so 12x=36 and x=3. Conversely, each point on this line is equidistant; hence the locus is the entire line x=3.",
          3
        ],
        [
          "Đường gấp khúc từ P=(1,3) đến Q=(7,5) phải chạm trục Ox tại X. Tìm chính xác X tối ưu và độ dài nhỏ nhất.",
          "A broken path from P=(1,3) to Q=(7,5) must touch the x-axis at one point X. Find the exact optimal X and minimum total length.",
          "X=(13/4,0); minimum=10",
          "Phản xạ P qua trục Ox thành P′=(1,−3). Với X∈Ox, PX+XQ=P′X+XQ≥P′Q=√(6²+8²)=10. Gọi X trên đoạn P′Q là (1+6t,−3+8t). Điều kiện y=0 cho t=3/8, x=1+18/8=13/4. Vậy X=(13/4,0) là điểm duy nhất đạt min 10.",
          "Reflect P to P′=(1,−3). Since X lies on the x-axis, PX+XQ=P′X+XQ≥P′Q=√(6²+8²)=10. On P′Q write X=(1+6t,−3+8t). The condition y=0 gives t=3/8 and x=13/4, so X=(13/4,0) achieves the unique minimum of 10.",
          4
        ],
        [
          "Với x,y thực thỏa mãn x²+y²≤25 và y≥0, tìm giá trị lớn nhất của 3x+4y cùng mọi điểm đạt cực đại, không dùng đạo hàm.",
          "For real x,y satisfying x²+y²≤25 and y≥0, find the maximum of 3x+4y and all maximizing points. Do not use calculus.",
          "Maximum 25 at (3,4) only",
          "Bất đẳng thức Cauchy–Schwarz: 3x+4y≤√(3²+4²)√(x²+y²)≤5·5=25. Dấu bằng đồng thời đòi hỏi (x,y) là bội không âm của (3,4) và x²+y²=25, nên (x,y)=(3,4). Điểm này có y=4≥0, vì vậy max=25 và chỉ đạt tại (3,4).",
          "Cauchy–Schwarz gives 3x+4y≤√(3²+4²)√(x²+y²)≤5·5=25. Both equalities hold only when (x,y) is a nonnegative multiple of (3,4) of length 5. This forces (x,y)=(3,4), which satisfies y≥0. Thus the unique maximum is 25 at (3,4).",
          4
        ]
      ]
    },
    {
      "id": "A01-C05",
      "primary": 4,
      "levels": [
        3,
        4
      ],
      "title": "Integrated Olympiad Challenges",
      "titleVi": "Thử thách hình học Olympic tích hợp",
      "source": "Dr. Dang Minh Tuan, AMC 12 Preparation, Volume I: Advanced Geometry, original author manuscript Chapter 5, pp. 13–14, and Appendix A.5, pp. 20–21. Verified against A01-C05_L3_L3_L4.pdf in archived 104-chapter collection on 2026-11-29. G33–G40 are the author's original textbook problems, not official AMC 12 problems. Original answers transcribed and mathematically rechecked; independent peer review pending.",
      "outcomes": {
        "en": [
          "Represent, classify, select and verify a strategy rather than guessing the formula from answer choices.",
          "Integrate triangle metrics, incentres, radical axes, circle geometry and inequalities in multi-step competition problems.",
          "Solve coordinate-circle intersections and maxima without unnecessary algebra or calculus.",
          "Justify centroid area partition and volume of a square-pyramid frustum through similarity.",
          "Recognise what changes when moving from introductory geometry to inversion, barycentrics or projective configurations."
        ],
        "vi": [
          "Biểu diễn – phân loại – lựa chọn – kiểm chứng chiến lược giải, không suy đoán công thức từ các lựa chọn trắc nghiệm.",
          "Kết hợp hệ thức lượng tam giác, tâm nội tiếp, trục đẳng phương, hình học đường tròn và bất đẳng thức trong bài toán đa bước.",
          "Giải giao tuyến đường tròn và bài toán cực đại bằng lập luận ngắn gọn, tránh khai triển hoặc đạo hàm không cần thiết.",
          "Chứng minh sự phân chia diện tích bởi trọng tâm và thể tích khối chóp cụt bằng phép đồng dạng.",
          "Nhận diện ranh giới kiến thức và chuẩn bị cho hình học nghịch đảo, tọa độ barycentric, và các cấu hình xạ ảnh."
        ]
      },
      "lessons": [
        {
          "id": "A01-C05-S1",
          "levels": [
            3,
            4
          ],
          "titleEn": "5.1 A systematic plan for difficult problems",
          "titleVi": "5.1 Quy trình giải bài hình học khó",
          "en": "A strong competition solution begins before calculation. (1) Represent the configuration with all stated constraints, without trusting proportions in the drawing. (2) Classify what remains invariant: angle, ratio, area, length product, symmetry or transformation. (3) Compare synthetic, coordinate, vector and trigonometric approaches. (4) Verify sign, positivity, point order, units, equality conditions and limiting cases. A method is justified when it exploits the problem's structure, not merely because it reaches an answer. For two circles, subtract equations to find their radical axis. For a cyclic quadrilateral, consider Ptolemy; for xy with x²+y² fixed, try AM–GM.",
          "vi": "Lời giải thi đấu tốt bắt đầu trước khi tính toán. (1) Biểu diễn cấu hình với đầy đủ giả thiết; không coi hình vẽ là theo tỉ lệ. (2) Phân loại đại lượng bất biến: góc, tỉ số, diện tích, tích độ dài, đối xứng hoặc phép biến hình. (3) So sánh con đường tổng hợp, tọa độ, vectơ và lượng giác. (4) Kiểm tra dấu, tính dương, thứ tự điểm, đơn vị, dấu bằng và trường hợp biên. Một phương pháp được lựa chọn vì khai thác cấu trúc bài toán, không chỉ vì cho ra kết quả. Hai đường tròn thường dẫn tới phép trừ phương trình; tứ giác nội tiếp gợi Ptolemy; biểu thức xy với x²+y² cố định gợi AM–GM.",
          "math": "\\[\n\\text{Represent}\\longrightarrow\\text{Classify}\\longrightarrow\\text{Choose}\\longrightarrow\\text{Verify}.\n\\]"
        },
        {
          "id": "A01-C05-S2",
          "levels": [
            4
          ],
          "titleEn": "5.2 Integrating geometry across eight challenges",
          "titleVi": "5.2 Kết hợp các công cụ qua tám thử thách",
          "en": "Problems G33–G40 deliberately connect methods introduced in earlier chapters. A 13–14–15 triangle links Heron, inradius, circumradius and angle bisectors. Subtracting two equal quadratic circle equations reveals a line containing their intersection, but proving the circles actually intersect requires a radius–centre distance check. A rectangle under a semicircle or a frustum can be solved by equalities or similarity rather than calculus. Centroid medians create equal-area triangles only after an area argument. For external secants use half the positive difference of intercepted arcs, not half their sum. Try each source problem without opening the end solutions.",
          "vi": "Các bài G33–G40 cố ý kết nối phương pháp của những chương trước. Tam giác 13–14–15 liên hệ Heron, nội tiếp, ngoại tiếp và phân giác. Lấy hiệu hai phương trình đường tròn làm mất số hạng bậc hai để tìm đường thẳng chứa giao điểm, nhưng cần kiểm tra hai đường tròn thực sự cắt nhau bằng khoảng cách tâm và bán kính. Hình chữ nhật nội tiếp nửa đường tròn hoặc hình chóp cụt có thể giải bằng bất đẳng thức và đồng dạng thay vì tích phân. Ba tam giác từ trọng tâm có diện tích bằng nhau cần một lập luận diện tích rõ ràng. Với hai cát tuyến từ điểm ngoài, góc bằng nửa hiệu dương hai cung bị chắn, không phải nửa tổng. Hãy tự giải trước khi xem đáp án cuối chương.",
          "math": "\\[\nK=\\sqrt{s(s-a)(s-b)(s-c)},\\quad\nR=\\frac{abc}{4K},\\quad r=\\frac Ks,\\quad\n2xy\\le x^2+y^2.\n\\]"
        },
        {
          "id": "A01-C05-S3",
          "levels": [
            4
          ],
          "titleEn": "5.3 Beyond the volume: transfer and STEM modelling",
          "titleVi": "5.3 Vận dụng mở rộng và mô hình hóa STEM",
          "en": "Once students can prove similarity, power of a point and oriented-area relations, extensions include inversion, radical centres, barycentric coordinates, projective configurations and olympiad inequalities. At the transition, do not rush into new machinery: reconstruct a solution and ask whether an extremal invariant, a transformation or a model assumption explains it. A square-pyramid frustum provides a STEM example: extend the lateral faces to a larger pyramid and subtract the similar smaller pyramid. This is an ideal geometric volume model; real engineering also requires material and safety constraints.",
          "vi": "Khi học sinh đã chứng minh vững đồng dạng, phương tích và tỉ số diện tích có hướng, có thể mở rộng sang phép nghịch đảo, tâm đẳng phương, tọa độ barycentric, cấu hình xạ ảnh và bất đẳng thức Olympic. Không nên vội đưa thêm định lý: hãy yêu cầu học sinh xây dựng lại lời giải và xác định đại lượng bất biến, phép biến hình hay giả thiết mô hình hóa quyết định kết quả. Khối chóp cụt đáy vuông là ví dụ STEM: kéo dài mặt bên về đỉnh của khối chóp lớn, rồi trừ khối chóp nhỏ đồng dạng. Đây là mô hình thể tích lý tưởng; thiết kế kỹ thuật thực còn cần tải trọng, vật liệu và hệ số an toàn.",
          "math": "\\[\nV_{\\rm frustum}=\\frac h3(A_1+A_2+\\sqrt{A_1A_2})\n\\quad\\text{for parallel similar square cross-sections.}\n\\]"
        }
      ],
      "theorem": {
        "nameEn": "Radical axis of two intersecting circles",
        "nameVi": "Trục đẳng phương của hai đường tròn cắt nhau",
        "en": "The equations of two nonconcentric circles, written with the same x²+y² coefficient, differ by a nonzero linear expression. Their common points lie on the line obtained by subtracting the equations. If the circles intersect twice, that line contains the common chord. One must separately verify the intersection condition.",
        "vi": "Hai đường tròn không đồng tâm khi viết phương trình với cùng hệ số của x²+y² có hiệu là biểu thức bậc nhất khác hằng số. Mọi giao điểm chung đều thuộc đường thẳng thu được bằng cách trừ hai phương trình. Nếu hai đường tròn cắt nhau tại hai điểm, đường thẳng đó chứa dây chung. Cần kiểm tra riêng điều kiện hai đường tròn cắt nhau.",
        "proofEn": "At any point lying on both circles, both normalized defining expressions vanish, so their difference vanishes. The quadratic terms cancel and leave a linear equation (the radical axis). Conversely, points on that line have equal circle-power expressions, but need not lie on either circle; hence the intersection assumption is essential.",
        "proofVi": "Tại mỗi điểm thuộc cả hai đường tròn, hai vế phương trình chuẩn đều bằng 0, nên hiệu của chúng cũng bằng 0. Các số hạng x²+y² triệt tiêu và còn lại một phương trình bậc nhất (trục đẳng phương). Chiều ngược lại, điểm trên đường này chỉ có phương tích đối với hai đường tròn bằng nhau chứ chưa chắc nằm trên đường tròn nào; do đó giả thiết cắt nhau là cần thiết.",
        "levels": [
          3,
          4
        ]
      },
      "examples": [
        {
          "levels": [
            3
          ],
          "nameEn": "Worked example: right-triangle radii",
          "nameVi": "Ví dụ: bán kính trong tam giác vuông",
          "qEn": "A right triangle has legs 5 and 12. Determine area, inradius and circumradius.",
          "qVi": "Tam giác vuông có hai cạnh góc vuông dài 5 và 12. Tìm diện tích, bán kính nội tiếp và ngoại tiếp.",
          "solEn": "The hypotenuse is 13, K=5·12/2=30, s=(5+12+13)/2=15. Therefore r=K/s=2. For any right triangle, the hypotenuse is a diameter of the circumcircle, so R=13/2.",
          "solVi": "Cạnh huyền bằng 13, K=5·12/2=30, s=(5+12+13)/2=15. Suy ra r=K/s=2. Trong tam giác vuông, cạnh huyền là đường kính ngoại tiếp, nên R=13/2."
        },
        {
          "levels": [
            4
          ],
          "nameEn": "Worked example: a radical-axis shortcut",
          "nameVi": "Ví dụ: trừ phương trình tìm trục đẳng phương",
          "qEn": "Find the radical axis of x²+y²−4x=0 and x²+y²+2y−4=0.",
          "qVi": "Tìm trục đẳng phương của x²+y²−4x=0 và x²+y²+2y−4=0.",
          "solEn": "Subtract the second equation from the first: −4x−2y+4=0, equivalent to 2x+y=2. This linear equation describes equal powers; locating actual circle intersections would require an additional check.",
          "solVi": "Trừ phương trình thứ hai khỏi thứ nhất: −4x−2y+4=0, tương đương 2x+y=2. Đây là quỹ tích các điểm có phương tích bằng nhau; xác định giao điểm hai đường tròn cần thêm bước kiểm tra."
        },
        {
          "levels": [
            4
          ],
          "nameEn": "Worked example: a rectangle beneath a semicircle",
          "nameVi": "Ví dụ: hình chữ nhật trong nửa đường tròn",
          "qEn": "A rectangle of half-width x and height y has its top vertices on a semicircle of radius 3. Find its largest possible area.",
          "qVi": "Hình chữ nhật có nửa chiều rộng x và chiều cao y với hai đỉnh trên thuộc nửa đường tròn bán kính 3. Tìm diện tích lớn nhất.",
          "solEn": "The vertices impose x²+y²=9, x,y≥0. The rectangle area A=2xy≤x²+y²=9 because (x−y)²≥0. Equality occurs when x=y=3/√2, hence maximum A=9.",
          "solVi": "Hai đỉnh thuộc đường tròn cho x²+y²=9, x,y≥0. Diện tích A=2xy≤x²+y²=9 vì (x−y)²≥0. Dấu bằng khi x=y=3/√2, vậy diện tích lớn nhất bằng 9."
        }
      ],
      "exercises": [
        [
          "Một tam giác có các cạnh 13,14,15. Tính chính xác diện tích, bán kính nội tiếp và bán kính ngoại tiếp.",
          "A triangle has sides 13, 14 and 15. Find its exact area, inradius and circumradius.",
          "84; 4; 65/8",
          "Nửa chu vi s=21. Công thức Heron: K=√(21·8·7·6)=84. Bán kính nội tiếp r=K/s=84/21=4. Bán kính ngoại tiếp R=abc/(4K)=13·14·15/(4·84)=65/8. Cả ba đại lượng đều dương và phù hợp kích thước tam giác.",
          "The semiperimeter is s=21. Heron's formula gives K=√(21·8·7·6)=84. Then r=K/s=4 and R=abc/(4K)=(13·14·15)/(4·84)=65/8. Both radii are positive and geometrically plausible.",
          4
        ],
        [
          "Trong tam giác ABC, AB=13, AC=15, BC=14. Gọi I là tâm đường tròn nội tiếp. Tính AI.",
          "In triangle ABC, AB=13, AC=15 and BC=14. Let I be the incenter. Find AI.",
          "√65",
          "Từ G33, r=4. Định lý cosin: cos A=(13²+15²−14²)/(2·13·15)=33/65. Do đó sin²(A/2)=(1−cos A)/2=16/65; vì A/2 nhọn nên sin(A/2)=4/√65. Khoảng cách từ I đến AB bằng r=AI·sin(A/2), suy ra AI=4/(4/√65)=√65.",
          "From G33, r=4. The cosine rule yields cos A=(13²+15²−14²)/(2·13·15)=33/65, hence sin²(A/2)=(1−33/65)/2=16/65 and sin(A/2)=4/√65. As the incenter lies on the angle bisector, r=AI·sin(A/2), giving AI=√65.",
          4
        ],
        [
          "Hai đường tròn có phương trình x²+y²−4x+2y−5=0 và x²+y²+2x−6y−5=0. Tìm đường thẳng chứa dây chung và chứng minh có đúng hai giao điểm.",
          "Two circles satisfy x²+y²−4x+2y−5=0 and x²+y²+2x−6y−5=0. Find their common-chord line and justify that there are two intersections.",
          "3x−4y=0",
          "Lấy phương trình thứ nhất trừ phương trình thứ hai: −6x+8y=0, tương đương 3x−4y=0. Hai tâm lần lượt (2,−1), (−1,3), cách nhau 5; bán kính √10 và √15. Vì |√15−√10|<5<√15+√10 nên hai đường tròn cắt nhau tại hai điểm phân biệt và đường trên thực sự chứa dây chung.",
          "Subtract the second equation from the first: −6x+8y=0, so 3x−4y=0. The circle centres are (2,−1) and (−1,3), separated by 5, with radii √10 and √15. Since |√15−√10|<5<√15+√10, two distinct intersections exist and this is their common-chord line.",
          4
        ],
        [
          "Một hình chữ nhật nội tiếp nửa đường tròn bán kính 5, có cạnh đáy nằm trên đường kính và hai đỉnh trên cung. Tìm diện tích lớn nhất không dùng đạo hàm.",
          "A rectangle is inscribed in a semicircle of radius 5 with its base on the diameter and upper vertices on the arc. Find its maximum area without calculus.",
          "25",
          "Gọi x≥0 là nửa chiều rộng và y≥0 là chiều cao hình chữ nhật. Hai đỉnh trên cung cho x²+y²=25. Diện tích S=2xy≤x²+y²=25 theo (x−y)²≥0. Dấu bằng khi x=y=5/√2, thỏa điều kiện nội tiếp. Vậy S_max=25.",
          "Let x≥0 be the half-width and y≥0 the height. The upper vertices lie on the circle, so x²+y²=25. Rectangle area A=2xy≤x²+y²=25 since (x−y)²≥0. Equality holds at x=y=5/√2, satisfying the geometric constraints, hence maximum 25.",
          4
        ],
        [
          "Trung tuyến của tam giác có diện tích 72 cắt nhau tại G. Tìm diện tích của ba tam giác ABG, BCG và CAG và giải thích vì sao bằng nhau.",
          "The medians of a triangle of area 72 meet at G. Find [ABG], [BCG], [CAG] and explain equality.",
          "24;24;24",
          "Gọi M là trung điểm BC. Vì BM=MC, [ABM]=[AMC]=36. Trọng tâm G chia AM theo AG:GM=2:1. Các tam giác BGM và ABM có cùng chiều cao từ B xuống AM, nên [BGM]=[ABM]/3=12. Tương tự [CGM]=12, vậy [BGC]=24. Hoán vị vòng quanh các đỉnh thu được [ABG]=[BCG]=[CAG]=24.",
          "Let M be the midpoint of BC. Equal bases give [ABM]=[AMC]=36. Since G divides AM in ratio AG:GM=2:1, triangles BGM and ABM share the altitude from B to AM, and [BGM]=[ABM]/3=12. Similarly [CGM]=12, so [BGC]=24. Cycling the argument yields [ABG]=[BCG]=[CAG]=24.",
          4
        ],
        [
          "Hai cát tuyến xuất phát từ điểm ngoài đường tròn tạo thành góc nhọn. Hai cung bị chắn tương ứng có số đo 160° và 40°. Tính góc giữa hai cát tuyến.",
          "Two secants from a point outside a circle form an acute angle. The far and near intercepted arcs measure 160° and 40°. Find the angle between secants.",
          "60°",
          "Góc tạo bởi hai cát tuyến xuất phát từ điểm ngoài bằng nửa hiệu dương hai cung bị chắn. Vì vậy góc bằng (160°−40°)/2=60°, đúng điều kiện góc nhọn.",
          "The external secant-angle theorem states that the angle is half the positive difference of intercepted arc measures: (160°−40°)/2=60°, consistent with an acute angle.",
          4
        ],
        [
          "Hai đường tròn cùng bán kính 5, hai tâm cách nhau 6. Tìm độ dài dây chung.",
          "Two circles both have radius 5 and their centres are 6 units apart. Find the length of their common chord.",
          "8",
          "Dây chung vuông góc với đoạn nối hai tâm và đi qua trung điểm đoạn này do hai bán kính bằng nhau. Khoảng cách từ mỗi tâm đến dây là 3. Nửa dây dài √(5²−3²)=4. Vậy dây chung dài 8.",
          "The common chord is perpendicular to and bisects the segment between equal-radius centres. The distance from either centre to the chord is 3, so half the chord is √(5²−3²)=4. The full chord length is 8.",
          4
        ],
        [
          "Khối chóp cụt đáy vuông có hai mặt đáy song song cạnh 10 và 4, chiều cao vuông góc 9. Tính thể tích bằng phép đồng dạng và hiệu hai khối chóp, không dùng tích phân.",
          "A square-pyramid frustum has parallel square faces with side lengths 10 and 4 and perpendicular height 9. Find its volume by similarity and subtraction of pyramids, without integration.",
          "468",
          "Kéo dài các mặt bên tới đỉnh chung. Gọi H là chiều cao chóp lớn, h là chiều cao chóp nhỏ bị cắt. Đồng dạng cho h/H=4/10=2/5; mặt khác H−h=9, suy ra H=15, h=6. V=⅓·10²·15−⅓·4²·6=500−32=468 đơn vị thể tích.",
          "Extend the lateral faces to the apex of a full square pyramid. With full height H and removed height h, similarity gives h/H=4/10=2/5; H−h=9 yields H=15, h=6. Subtract volumes: V=(10²·15)/3−(4²·6)/3=500−32=468.",
          4
        ]
      ]
    },
    {
      "id": "A01-C06",
      "primary": 3,
      "levels": [
        3,
        4
      ],
      "title": "Geometry in STEM: Models and Applications",
      "titleVi": "Hình học trong STEM: Mô hình và ứng dụng",
      "source": "Source-grounded adaptation of Dr. Dang Minh Tuan, AMC 12 Preparation: Advanced Geometry I, Chapter 6, chapter-local pp. 15–17, Appendix A.6 solutions p. 21 (A01-C06_L3_L3_L4.pdf in the original author archive). Retains four original author-created exercises S01–S04 with the exact underlying conditions and answers, plus section 6.5 modelling judgment. Distinct added worked examples are explicitly newly authored. Third-party AMC question text is not reproduced; the book refers by link only to 2025 AMC 12B Problem 12.",
      "outcomes": {
        "en": [
          "Build a coordinate model for triangulation and derive a target location with explicit angle and projection assumptions.",
          "Apply planar rigid-body rotation about a general pivot, checking the pivot–tool distance invariant.",
          "Derive camera field-of-view footprint and explain how coverage scales with distance.",
          "Compute an idealized triangular truss member length and separate geometry from structural strength.",
          "Identify measurement uncertainty, model inadequacy, domain constraints and the limits of an ideal mathematical solution."
        ],
        "vi": [
          "Lập mô hình tọa độ cho bài toán tam giác đo đạc và suy ra vị trí mục tiêu, đồng thời phát biểu rõ giả thiết về góc và hình chiếu.",
          "Thực hiện phép quay vật rắn trong mặt phẳng quanh một tâm bất kỳ và kiểm chứng bất biến khoảng cách tới tâm.",
          "Suy ra vùng quan sát của camera từ góc nhìn và giải thích quy luật thay đổi theo khoảng cách.",
          "Tính chiều dài các thanh giàn mái trong mô hình lý tưởng và phân biệt hình học với khả năng chịu lực thực tế.",
          "Nhận diện sai số đo lường, giới hạn mô hình, điều kiện miền và sự khác biệt giữa nghiệm toán lý tưởng với quyết định kỹ thuật."
        ]
      },
      "lessons": [
        {
          "id": "A01-C06-S1",
          "levels": [
            3,
            4
          ],
          "titleEn": "6.1 Surveying and triangulation",
          "titleVi": "6.1 Trắc địa và phép tam giác đạc",
          "en": "A measured horizontal baseline AB=L and two interior elevation/bearing angles α at A and β at B determine an inaccessible target T, provided its perpendicular foot H lies between A and B. Set A=(0,0), B=(L,0), T=(x,h). Right triangles give h=x tanα=(L−x)tanβ, so solve for x and h. The measured angles must be interpreted relative to AB and BA respectively. In field use, angle error, baseline uncertainty, curvature and nonplanarity may matter.",
          "vi": "Hai điểm đo A,B cách nhau L trên một đường chuẩn nằm ngang, với các góc nhìn trong α tại A và β tại B, cho phép xác định mục tiêu T không thể tiếp cận trực tiếp, khi chân đường vuông góc H nằm trong đoạn AB. Đặt A=(0,0), B=(L,0), T=(x,h). Hai tam giác vuông cho h=x tanα=(L−x)tanβ, từ đó giải x và h. Cần hiểu góc tại B được đo từ BA, không phải từ chiều dương AB. Trong thực địa phải xét sai số góc, độ dài, độ cong và địa hình không phẳng.",
          "math": "\\[\nx=\\frac{L\\tan\\beta}{\\tan\\alpha+\\tan\\beta},\\quad\nh=\\frac{L\\tan\\alpha\\tan\\beta}{\\tan\\alpha+\\tan\\beta}\n\\quad(0<\\alpha,\\beta<90^\\circ).\n\\]"
        },
        {
          "id": "A01-C06-S2",
          "levels": [
            3,
            4
          ],
          "titleEn": "6.2 Robotics and rigid-body motion",
          "titleVi": "6.2 Robot học và chuyển động vật rắn",
          "en": "For a planar rigid tool, the point P rotates about a fixed pivot C through angle θ: P′=C+Rθ(P−C). First subtract the pivot, apply the 2×2 rotation matrix to the displacement, then add C back. For a 90° counterclockwise rotation, (u,v) maps to (−v,u). A rigid planar rotation preserves distances to the pivot and orientation; the equation does not automatically model translations, deformation, motor backlash or three-dimensional joints.",
          "vi": "Một công cụ phẳng quay quanh khớp cố định C góc θ có vị trí điểm P sau chuyển động là P′=C+Rθ(P−C). Trừ tọa độ khớp, quay vectơ dịch chuyển bằng ma trận 2×2, sau đó cộng tâm quay trở lại. Với phép quay 90° ngược chiều kim đồng hồ, (u,v) chuyển thành (−v,u). Phép quay cứng giữ nguyên khoảng cách tới tâm và định hướng, nhưng không tự động mô tả tịnh tiến, biến dạng, độ rơ cơ khí hay khớp ba chiều.",
          "math": "\\[\nP'=C+R_\\theta(P-C),\\quad R_\\theta=\n\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix},\n\\quad \\|P'-C\\|=\\|P-C\\|.\n\\]"
        },
        {
          "id": "A01-C06-S3",
          "levels": [
            3,
            4
          ],
          "titleEn": "6.3 Optics, cameras and field of view",
          "titleVi": "6.3 Quang học, camera và góc nhìn",
          "en": "For a pinhole camera facing a flat wall perpendicularly at distance d, horizontal full field-of-view φ creates a symmetric footprint. The half-width w=d tan(φ/2), hence visible wall width W=2d tan(φ/2). This exact ideal geometry assumes a planar wall normal to the optical axis, rectilinear projection and no optical distortion. A doubling of d doubles W only when φ and orientation are unchanged.",
          "vi": "Camera lỗ kim hướng vuông góc vào tường phẳng ở khoảng cách d có góc nhìn ngang toàn phần φ, tạo ra vùng quan sát đối xứng. Nửa độ rộng w=d tan(φ/2), nên chiều rộng quan sát được W=2d tan(φ/2). Hệ thức lý tưởng giả thiết tường phẳng vuông góc trục quang học, phép chiếu thẳng và không biến dạng thấu kính. Khi φ và hướng đặt camera không đổi, nhân đôi d mới kéo theo W tăng gấp đôi.",
          "math": "\\[\nw=d\\tan\\left(\\frac{\\phi}{2}\\right),\\qquad W=2d\\tan\\left(\\frac{\\phi}{2}\\right).\n\\]"
        },
        {
          "id": "A01-C06-S4",
          "levels": [
            3,
            4
          ],
          "titleEn": "6.4 Structural geometry and material length",
          "titleVi": "6.4 Hình học kết cấu và chiều dài vật liệu",
          "en": "A symmetric triangular roof truss has span L and rise h with its apex above the midpoint of the base. Each diagonal member forms a right triangle with horizontal run L/2 and vertical rise h. Its ideal centreline length is s=√((L/2)²+h²), and the sum of two diagonals is 2s. The result does not determine structural capacity, member cross-section, connections or safety factors; those require a separate engineering design.",
          "vi": "Giàn mái tam giác đối xứng có khẩu độ L và độ vồng h; đỉnh mái nằm thẳng đứng trên trung điểm đáy. Mỗi thanh chéo tạo thành tam giác vuông có cạnh ngang L/2 và cạnh đứng h. Độ dài hình học lý tưởng của một thanh là s=√((L/2)²+h²), tổng hai thanh là 2s. Kết quả này chưa xác định khả năng chịu tải, tiết diện, liên kết hay hệ số an toàn; những yếu tố ấy thuộc thiết kế kỹ thuật tiếp theo.",
          "math": "\\[\ns=\\sqrt{\\left(\\frac L2\\right)^2+h^2},\\qquad\nL_{\\text{two diagonals}}=2s.\n\\]"
        },
        {
          "id": "A01-C06-S5",
          "levels": [
            4
          ],
          "titleEn": "6.5 Geometry and modelling judgment",
          "titleVi": "6.5 Hình học và phán đoán khi mô hình hóa",
          "en": "Competition problems usually fix exact assumptions, whereas STEM data are measured. A complete modelling argument names the idealizations, estimates uncertainty, checks the feasibility of the computed answer, and identifies effects deliberately excluded from the model. Distinguish propagated measurement error from structural model bias. An exact numerical result does not imply engineering validity. For fixed viewing angles in triangulation, h is proportional to baseline L; therefore a small baseline perturbation propagates proportionally if angular errors are negligible.",
          "vi": "Bài toán thi đấu thường cho điều kiện chính xác, trong khi dữ liệu STEM là kết quả đo. Lập luận mô hình hóa đầy đủ cần phát biểu lý tưởng hóa, ước lượng bất định, kiểm tra tính khả thi của nghiệm và nêu các tác động bị loại khỏi mô hình. Phải phân biệt sai số truyền từ phép đo với sai lệch do giả thiết mô hình không phù hợp. Kết quả toán học chính xác không tự động bảo đảm tính đúng đắn kỹ thuật. Với hai góc quan sát cố định trong phép tam giác đạc, độ cao h tỉ lệ với đường chuẩn L; sai số nhỏ của L truyền theo tỉ lệ đó nếu sai số góc không đáng kể.",
          "math": "\\[\nh(L)=kL,\\quad k=\\frac{\\tan\\alpha\\tan\\beta}{\\tan\\alpha+\\tan\\beta},\n\\qquad\\frac{\\Delta h}{h}=\\frac{\\Delta L}{L}\\quad(\\alpha,\\beta\\text{ fixed}).\n\\]"
        }
      ],
      "theorem": {
        "nameEn": "Triangulation recovery and feasibility",
        "nameVi": "Định lý xác định vị trí bằng tam giác đạc và điều kiện khả thi",
        "en": "For a baseline AB of length L>0 and two acute interior angles α, β at its endpoints, the two sight lines intersect at one point T above the baseline whose perpendicular foot lies within AB. Its height is h=L tanα tanβ/(tanα+tanβ) and the projected distance AH=L tanβ/(tanα+tanβ).",
        "vi": "Với đoạn chuẩn AB dài L>0 và hai góc nhìn trong α, β đều nhọn tại hai đầu mút, hai tia nhìn cắt nhau tại một điểm T phía trên AB, chân vuông góc H nằm trong đoạn AB. Độ cao h=L tanα tanβ/(tanα+tanβ), còn AH=L tanβ/(tanα+tanβ).",
        "proofEn": "Choose A=(0,0), B=(L,0), T=(x,h). Then h=x tanα and h=(L−x)tanβ. Equating and solving yields x=L tanβ/(tanα+tanβ), and substitution gives the stated h. Since both tangents are positive, 0<x<L and h>0, so the chosen projection configuration is self-consistent.",
        "proofVi": "Chọn A=(0,0), B=(L,0), T=(x,h). Từ hai tam giác vuông, h=x tanα và h=(L−x)tanβ. Đặt hai biểu thức bằng nhau được x=L tanβ/(tanα+tanβ), sau đó thế vào để tìm h. Do cả hai tang đều dương, 0<x<L và h>0, nên giả thiết chân H nằm trong đoạn AB được kiểm chứng.",
        "levels": [
          3,
          4
        ]
      },
      "examples": [
        {
          "levels": [
            3
          ],
          "nameEn": "Guided example: equal-angle surveying",
          "nameVi": "Ví dụ hướng dẫn: hai góc đo bằng nhau",
          "qEn": "Two stations are 80 m apart. Both interior angles to a target above the baseline are 45°. Determine the target's horizontal position and height.",
          "qVi": "Hai trạm đo cách nhau 80 m. Hai góc nhìn trong tới mục tiêu phía trên đường chuẩn đều bằng 45°. Xác định vị trí hình chiếu và độ cao.",
          "solEn": "Since the two angles are equal, the right triangles have equal horizontal legs. Thus AH=BH=40 m. At 45°, TH=AH·tan45°=40 m. The computed foot H lies within AB, as required.",
          "solVi": "Hai góc bằng nhau nên hai tam giác vuông có cạnh nằm ngang bằng nhau. Vì thế AH=BH=40 m. Với góc 45°, TH=AH·tan45°=40 m. Chân H thuộc đoạn AB, phù hợp giả thiết."
        },
        {
          "levels": [
            3
          ],
          "nameEn": "Guided example: rotating a tool point",
          "nameVi": "Ví dụ hướng dẫn: quay đầu công cụ robot",
          "qEn": "A point P=(7,4) cm rotates 90° counterclockwise about C=(3,2) cm. Find P′ and check the pivot distance.",
          "qVi": "Điểm P=(7,4) cm quay 90° ngược chiều kim đồng hồ quanh C=(3,2) cm. Tìm P′ và kiểm chứng khoảng cách tới tâm.",
          "solEn": "The relative vector is P−C=(4,2). A quarter turn produces (−2,4). Add C to get P′=(1,6). Both relative vectors have length √(4²+2²)=√20=2√5 cm.",
          "solVi": "Vectơ tương đối P−C=(4,2). Phép quay 90° cho (−2,4). Cộng C suy ra P′=(1,6). Hai vectơ tương đối có cùng độ dài √(4²+2²)=√20=2√5 cm."
        },
        {
          "levels": [
            3
          ],
          "nameEn": "Guided example: a 90° viewing angle",
          "nameVi": "Ví dụ hướng dẫn: camera có góc nhìn 90°",
          "qEn": "A camera has horizontal field of view 90° and is 3 m from a perpendicular wall. Find its ideal visible width.",
          "qVi": "Camera có góc nhìn ngang 90° đặt cách tường vuông góc trục quang học 3 m. Tìm chiều rộng vùng quan sát lý tưởng.",
          "solEn": "The half field angle is 45°. Thus w=3 tan45°=3 m, so W=2w=6 m. This assumes no lens distortion or wall tilt.",
          "solVi": "Nửa góc nhìn là 45°. Do đó w=3 tan45°=3 m và W=2w=6 m, dưới giả thiết không biến dạng thấu kính hoặc tường nghiêng."
        },
        {
          "levels": [
            3
          ],
          "nameEn": "Guided example: member lengths in a roof",
          "nameVi": "Ví dụ hướng dẫn: chiều dài thanh giàn mái",
          "qEn": "A symmetric roof has horizontal span 12 m and apex rise 4 m. Calculate one diagonal member and both together.",
          "qVi": "Mái đối xứng có khẩu độ ngang 12 m và độ vồng 4 m. Tính chiều dài một thanh chéo và tổng hai thanh.",
          "solEn": "Half-span is 6 m. By Pythagoras, each member measures √(6²+4²)=√52=2√13 m. Two members total 4√13 m. This is a geometric centreline estimate, excluding material thickness and joints.",
          "solVi": "Nửa khẩu độ là 6 m. Mỗi thanh dài √(6²+4²)=√52=2√13 m, hai thanh dài tổng cộng 4√13 m. Đây là chiều dài hình học theo trục thanh, chưa xét tiết diện và mối nối."
        },
        {
          "levels": [
            4
          ],
          "nameEn": "Guided example: scaling measurement uncertainty",
          "nameVi": "Ví dụ hướng dẫn: lan truyền sai số đường chuẩn",
          "qEn": "For fixed sight angles, a model predicts a target height of 40 m with a measured baseline of 80 m. If baseline measurement changes by +1%, by what percentage does the predicted height change, assuming the angles are exact?",
          "qVi": "Với các góc nhìn cố định, mô hình cho độ cao 40 m khi đường chuẩn đo là 80 m. Nếu số đo đường chuẩn tăng 1%, độ cao dự đoán thay đổi bao nhiêu phần trăm khi coi các góc là chính xác?",
          "solEn": "For fixed angles h=kL. Hence h′=k(1.01L)=1.01h=40.4 m. The predicted height rises by 1%. If angle measurements also change, this simple relation is insufficient.",
          "solVi": "Khi hai góc không đổi, h=kL. Vậy h′=k(1,01L)=1,01h=40,4 m, tăng 1%. Nếu góc nhìn cũng có sai số, quan hệ tỉ lệ đơn giản chưa đủ."
        }
      ],
      "exercises": [
        [
          "Hai điểm đo A và B trên đường chuẩn ngang cách nhau 100 m, góc nhìn trong tại A bằng 45°, tại B bằng 60°. T là mục tiêu cùng phía đường chuẩn, H là hình chiếu vuông góc nằm giữa A, B. Tính AH và TH chính xác và làm tròn một chữ số thập phân.",
          "Survey stations A and B lie 100 m apart on a level baseline. Their interior target bearings are 45° at A and 60° at B. The target T lies above the line, with perpendicular foot H between A and B. Find AH and TH exactly and to one decimal place.",
          "AH=TH=50(3−√3) m ≈63.4 m",
          "Đặt A=(0,0), B=(100,0), T=(x,h). Với tan45°=1, h=x. Tại B, tan60°=√3=h/(100−x), nên x=√3(100−x). Giải x(1+√3)=100√3, suy ra x=100√3/(1+√3)=50(3−√3)≈63,397 m. Vì h=x, AH=TH=50(3−√3)≈63,4 m. Kiểm tra 0<x<100 nên H nằm trong AB.",
          "Set A=(0,0), B=(100,0), T=(x,h). At A, h=x tan45°=x. At B, h=(100−x)tan60°=√3(100−x). Thus x(1+√3)=100√3, so x=100√3/(1+√3)=50(3−√3)≈63.397 m. Therefore AH=TH=50(3−√3)≈63.4 m. Since 0<x<100, H is indeed between A and B.",
          3
        ],
        [
          "Đầu công cụ robot ở P=(5,3) cm, quay 90° ngược chiều kim đồng hồ quanh C=(2,1) cm. Tìm P′ và kiểm chứng khoảng cách đến tâm giữ nguyên.",
          "A robotic tool tip at P=(5,3) cm rotates counterclockwise by 90° about pivot C=(2,1) cm. Find P′ and check preservation of the pivot distance.",
          "P′=(0,4) cm; distance √13 cm",
          "Vectơ từ tâm tới đầu công cụ là P−C=(3,2). Quay 90° ngược chiều kim đồng hồ đưa (3,2) thành (−2,3). Cộng lại tâm C được P′=(2,1)+(−2,3)=(0,4) cm. Trước quay |P−C|=√(3²+2²)=√13; sau quay |P′−C|=√((−2)²+3²)=√13 cm. Khoảng cách được bảo toàn.",
          "The relative vector is P−C=(3,2). A 90° counterclockwise rotation maps (3,2) to (−2,3). Hence P′=C+(−2,3)=(0,4) cm. Initially |P−C|=√(3²+2²)=√13; finally |P′−C|=√((−2)²+3²)=√13 cm, confirming rigidity.",
          3
        ],
        [
          "Một camera mô hình lỗ kim hướng vuông góc vào tường phẳng cách tâm quang học 5 m, góc nhìn ngang toàn phần 60°. Tính chính xác và làm tròn hai chữ số thập phân chiều rộng vùng quan sát; giải thích vì sao khi khoảng cách tăng gấp đôi thì chiều rộng cũng tăng gấp đôi nếu góc không đổi.",
          "A pinhole camera faces a perpendicular flat wall 5 m away with horizontal full field of view 60°. Calculate the exact visible width and round to two decimal places; explain why doubling the distance doubles the width if the field angle is fixed.",
          "W=10/√3 m ≈5.77 m",
          "Nửa góc nhìn là 30°. Nửa độ rộng w=5tan30°=5/√3 m. Do đó W=2w=10/√3≈5,77 m. Tổng quát W=2d tan(φ/2); khi φ cố định, W tỉ lệ thuận với d nên d nhân đôi kéo theo W nhân đôi. Giả thiết tường vuông góc và camera lý tưởng cần được giữ nguyên.",
          "The half-field angle is 30°, giving half-width w=5tan30°=5/√3 m. Therefore W=2w=10/√3≈5.77 m. Since W=2d tan(φ/2), with φ and wall orientation fixed the visible width is proportional to distance d; doubling d doubles W. This assumes the ideal perpendicular-wall model.",
          3
        ],
        [
          "Giàn mái tam giác đối xứng có khẩu độ ngang 20 m, đỉnh cao 7,5 m so với đáy, đỉnh nằm trên trung điểm đáy. Tính chiều dài mỗi thanh chéo và tổng chiều dài hai thanh; nêu một yếu tố kết cấu thực tế không có trong mô hình hình học hai chiều.",
          "A symmetric triangular roof truss spans 20 m horizontally with its apex 7.5 m above and centred over the base. Find each diagonal member's length and their combined length; name a real structural consideration excluded from this two-dimensional model.",
          "Each 12.5 m; combined 25 m",
          "Nửa khẩu độ dài 10 m, độ vồng 7,5 m. Tam giác vuông cho chiều dài mỗi thanh √(10²+7,5²)=√156,25=12,5 m; tổng hai thanh 25 m. Đây là chiều dài lý tưởng; thiết kế thực tế phải xét tải trọng, tiết diện, liên kết, độ võng hoặc hệ số an toàn.",
          "Half-span equals 10 m and rise 7.5 m. Pythagoras gives one diagonal √(10²+7.5²)=√156.25=12.5 m, so both total 25 m. Real structural design also considers loads, cross-sections, joints, deflection, material behaviour and safety factors.",
          3
        ]
      ]
    }
  ]
};
