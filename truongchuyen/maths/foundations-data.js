/* Authored online chapters, bilingual; no verbatim reproduction of third-party problem statements. */
window.VTALENT_FOUNDATIONS={
  "edition": "1.0 · 2026-11-29",
  "status": "Original bilingual teaching adaptations; internal review only, not external mathematical peer review.",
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
    }
  ]
};
