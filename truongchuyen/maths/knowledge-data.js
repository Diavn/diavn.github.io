/* Original, curated Grade 4–12 prerequisite knowledge graph. Source metadata is not a third-party textbook transcription. */
window.VTALENT_KNOWLEDGE_GRAPH={
  "edition": "2026-11-29 v0.1",
  "editorialPolicy": "Grade bands are recommendations, not placement decisions. Third-party material is concept-mapped, not reproduced. 'online' means supporting author-written teaching content is present, not externally reviewed.",
  "levels": [
    {
      "id": 1,
      "nameEn": "Explorer",
      "nameVi": "Khám phá",
      "grades": [
        4,
        5
      ],
      "aimEn": "Visualise, estimate, describe and explain.",
      "aimVi": "Quan sát, ước lượng, mô tả và giải thích."
    },
    {
      "id": 2,
      "nameEn": "Builder",
      "nameVi": "Kiến tạo",
      "grades": [
        6,
        7
      ],
      "aimEn": "Reason with ratios, constructions and simple proofs.",
      "aimVi": "Lập luận bằng tỉ số, dựng hình và chứng minh sơ cấp."
    },
    {
      "id": 3,
      "nameEn": "Analyst",
      "nameVi": "Phân tích",
      "grades": [
        8,
        9
      ],
      "aimEn": "Connect theorems and compare solution pathways.",
      "aimVi": "Liên kết định lý và so sánh các con đường giải."
    },
    {
      "id": 4,
      "nameEn": "Olympiad Researcher",
      "nameVi": "Chinh phục Olympic",
      "grades": [
        10,
        11,
        12
      ],
      "aimEn": "Construct multi-step proofs and explore national/international methods.",
      "aimVi": "Chứng minh nhiều bước và mở rộng đến mức quốc gia/quốc tế."
    }
  ],
  "concepts": [
    {
      "code": "NUM-OPS-01",
      "titleEn": "Number sense and arithmetic",
      "titleVi": "Cảm nhận số và số học",
      "descriptionEn": "Operations, divisibility, mental calculation and estimation.",
      "descriptionVi": "Bốn phép tính, chia hết, tính nhẩm và ước lượng.",
      "formula": "n=qd+r",
      "level": 1,
      "grades": [
        4,
        5
      ],
      "prereqs": [],
      "lessonRef": null,
      "sourceNotes": [
        "Arithmetic foundations"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "ALG-PAT-01",
      "titleEn": "Patterns and functional thinking",
      "titleVi": "Quy luật và tư duy hàm",
      "descriptionEn": "Patterns, tables and descriptions of changing quantities.",
      "descriptionVi": "Quy luật, bảng và cách mô tả đại lượng biến thiên.",
      "formula": "aₙ = f(n)",
      "level": 1,
      "grades": [
        4,
        5
      ],
      "prereqs": [
        "NUM-OPS-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Early algebra"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "GEO-ANG-01",
      "titleEn": "Angles and parallel lines",
      "titleVi": "Góc và đường thẳng song song",
      "descriptionEn": "Angle sums and parallel-line angle relationships.",
      "descriptionVi": "Tổng góc và quan hệ góc tạo bởi các đường song song.",
      "formula": "∠A+∠B+∠C=180°",
      "level": 1,
      "grades": [
        4,
        6
      ],
      "prereqs": [],
      "lessonRef": null,
      "sourceNotes": [
        "IGCSE Theory: geometry overview"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "GEO-AREA-01",
      "titleEn": "Perimeter and area",
      "titleVi": "Chu vi và diện tích",
      "descriptionEn": "Visual decomposition and base–height area arguments.",
      "descriptionVi": "Cắt ghép hình và giải thích diện tích qua đáy, chiều cao.",
      "formula": "K=bh/2",
      "level": 1,
      "grades": [
        4,
        6
      ],
      "prereqs": [
        "NUM-OPS-01",
        "GEO-ANG-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Singapore G1 Mathematics Syllabus, Geometry & Measurement"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "GEO-TRI-BASE-01",
      "titleEn": "Triangles and constructions",
      "titleVi": "Tam giác và dựng hình",
      "descriptionEn": "Triangle inequality, classification and equal-angle properties.",
      "descriptionVi": "Bất đẳng thức tam giác, phân loại, góc bằng nhau.",
      "formula": "a+b>c",
      "level": 1,
      "grades": [
        5,
        7
      ],
      "prereqs": [
        "GEO-ANG-01",
        "GEO-AREA-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Basic Euclidean geometry"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "PROOF-LOG-01",
      "titleEn": "Logical proof habits",
      "titleVi": "Thói quen chứng minh",
      "descriptionEn": "Distinguish an observation from a justified inference.",
      "descriptionVi": "Phân biệt quan sát với kết luận đã chứng minh.",
      "formula": "assumptions ⇒ inference",
      "level": 1,
      "grades": [
        5,
        7
      ],
      "prereqs": [
        "ALG-PAT-01",
        "GEO-TRI-BASE-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Original pedagogical sequence"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "RAT-RATIO-01",
      "titleEn": "Ratio and proportionality",
      "titleVi": "Tỉ số và tỉ lệ",
      "descriptionEn": "Equivalence of ratios, partition and scale.",
      "descriptionVi": "Tỉ số tương đương, chia đoạn và tỉ lệ.",
      "formula": "a/b=c/d",
      "level": 2,
      "grades": [
        6,
        8
      ],
      "prereqs": [
        "NUM-OPS-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Basic proportionality"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "GEO-SIM-01",
      "titleEn": "Similarity and scale",
      "titleVi": "Đồng dạng và tỉ số",
      "descriptionEn": "Corresponding angles, side ratios and area scaling.",
      "descriptionVi": "Góc tương ứng, tỉ số cạnh, bình phương hệ số diện tích.",
      "formula": "K′/K=k²",
      "level": 2,
      "grades": [
        7,
        9
      ],
      "prereqs": [
        "GEO-TRI-BASE-01",
        "RAT-RATIO-01"
      ],
      "lessonRef": "A01-C03-S1",
      "sourceNotes": [
        "Mathematical Olympiad Series Vol. 8, ch. 14 (cross-reference)"
      ],
      "status": "online",
      "links": []
    },
    {
      "code": "GEO-PYTH-01",
      "titleEn": "Pythagoras and metric geometry",
      "titleVi": "Pythagoras và hệ thức lượng",
      "descriptionEn": "Right-triangle lengths and coordinate distance.",
      "descriptionVi": "Độ dài trong tam giác vuông và khoảng cách tọa độ.",
      "formula": "a²+b²=c²",
      "level": 2,
      "grades": [
        7,
        9
      ],
      "prereqs": [
        "GEO-TRI-BASE-01"
      ],
      "lessonRef": "A01-C01-S1",
      "sourceNotes": [
        "Triangle metric relations"
      ],
      "status": "online",
      "links": []
    },
    {
      "code": "GEO-AREA-RATIO-01",
      "titleEn": "Equal-altitude area ratios",
      "titleVi": "Tỉ số diện tích và chiều cao",
      "descriptionEn": "Same altitude means area ratios equal base ratios.",
      "descriptionVi": "Cùng chiều cao thì tỉ số diện tích bằng tỉ số đáy.",
      "formula": "K₁/K₂=b₁/b₂",
      "level": 2,
      "grades": [
        7,
        9
      ],
      "prereqs": [
        "GEO-AREA-01",
        "RAT-RATIO-01"
      ],
      "lessonRef": "A01-C01-S3",
      "sourceNotes": [
        "Mathematical Olympiad Series Vol. 8, ch. 14 (cross-reference)"
      ],
      "status": "online",
      "links": []
    },
    {
      "code": "GEO-CIRC-BAS-01",
      "titleEn": "Circle fundamentals",
      "titleVi": "Cơ bản về đường tròn",
      "descriptionEn": "Arc, chord, radius, inscribed and central angles.",
      "descriptionVi": "Cung, dây, bán kính, góc nội tiếp và góc ở tâm.",
      "formula": "∠inscribed=½ arc",
      "level": 2,
      "grades": [
        7,
        9
      ],
      "prereqs": [
        "GEO-ANG-01",
        "GEO-TRI-BASE-01"
      ],
      "lessonRef": "A01-C02-S1",
      "sourceNotes": [
        "Mathematical Olympiad Series Vol. 8, ch. 10"
      ],
      "status": "online",
      "links": []
    },
    {
      "code": "GEO-TRI-MED-01",
      "titleEn": "Medians and centroid",
      "titleVi": "Trung tuyến và trọng tâm",
      "descriptionEn": "Midpoint geometry, centroid 2:1 and triangle medians.",
      "descriptionVi": "Trung điểm, trọng tâm 2:1, công thức trung tuyến.",
      "formula": "mₐ²=(2b²+2c²−a²)/4",
      "level": 3,
      "grades": [
        8,
        11
      ],
      "prereqs": [
        "GEO-PYTH-01",
        "GEO-AREA-RATIO-01"
      ],
      "lessonRef": "A01-C01-S2",
      "sourceNotes": [
        "Mathematical Olympiad Series Vol. 8, ch. 15"
      ],
      "status": "online",
      "links": []
    },
    {
      "code": "GEO-TRI-BIS-01",
      "titleEn": "Internal angle bisector theorem",
      "titleVi": "Định lý phân giác trong",
      "descriptionEn": "Adjacent-side ratios determine the partition of BC.",
      "descriptionVi": "Tỉ số hai cạnh kề quyết định cách chia đoạn BC.",
      "formula": "BD/DC=AB/AC",
      "level": 3,
      "grades": [
        8,
        11
      ],
      "prereqs": [
        "RAT-RATIO-01",
        "GEO-TRI-BASE-01"
      ],
      "lessonRef": "A01-C01-S2",
      "sourceNotes": [
        "Mathematical Olympiad Series Vol. 8, ch. 14"
      ],
      "status": "online",
      "links": []
    },
    {
      "code": "GEO-TRI-STEW-01",
      "titleEn": "Stewart's theorem",
      "titleVi": "Định lý Stewart",
      "descriptionEn": "A general identity for cevian length; specify D∈BC.",
      "descriptionVi": "Hệ thức độ dài cevian tổng quát; chỉ rõ D thuộc BC.",
      "formula": "b²m+c²n=a(d²+mn)",
      "level": 3,
      "grades": [
        9,
        12
      ],
      "prereqs": [
        "GEO-PYTH-01",
        "GEO-TRI-MED-01"
      ],
      "lessonRef": "A01-C01-S2",
      "sourceNotes": [
        "Mathematical Olympiad Series Vol. 8, ch. 14"
      ],
      "status": "online",
      "links": []
    },
    {
      "code": "GEO-TRI-CENT-01",
      "titleEn": "Centroid area partitions",
      "titleVi": "Trọng tâm và diện tích",
      "descriptionEn": "Centroid partitions an area into three equal vertex-pair triangles.",
      "descriptionVi": "Trọng tâm chia diện tích thành ba tam giác bằng nhau.",
      "formula": "[ABG]=K/3",
      "level": 3,
      "grades": [
        8,
        10
      ],
      "prereqs": [
        "GEO-TRI-MED-01",
        "GEO-AREA-RATIO-01"
      ],
      "lessonRef": "A01-C01-S2",
      "sourceNotes": [
        "Original source Chapter 1"
      ],
      "status": "online",
      "links": []
    },
    {
      "code": "GEO-TRI-AREA-01",
      "titleEn": "Area-barycentric ratios",
      "titleVi": "Tỉ số diện tích và tọa độ barycentric",
      "descriptionEn": "Use interior point areas to recover cevian division ratios.",
      "descriptionVi": "Từ ba diện tích suy ra các tỉ số chia cạnh của cevian.",
      "formula": "BD/DC=[ABP]/[CAP]",
      "level": 3,
      "grades": [
        9,
        12
      ],
      "prereqs": [
        "GEO-AREA-RATIO-01",
        "GEO-TRI-CENT-01"
      ],
      "lessonRef": "A01-C01-S3",
      "sourceNotes": [
        "Mathematical Olympiad Series Vol. 8, ch. 14"
      ],
      "status": "online",
      "links": []
    },
    {
      "code": "GEO-TRI-CEVA-01",
      "titleEn": "Ceva and concurrence",
      "titleVi": "Ceva và đồng quy",
      "descriptionEn": "Cevian concurrency via product of three internal ratios.",
      "descriptionVi": "Đồng quy ba cevian qua tích ba tỉ số đoạn dương.",
      "formula": "(BD/DC)(CE/EA)(AF/FB)=1",
      "level": 3,
      "grades": [
        9,
        12
      ],
      "prereqs": [
        "GEO-TRI-AREA-01",
        "GEO-TRI-BIS-01"
      ],
      "lessonRef": "A01-C01-S3",
      "sourceNotes": [
        "Mathematical Olympiad Series Vol. 8, ch. 14"
      ],
      "status": "online",
      "links": []
    },
    {
      "code": "GEO-TRI-MEN-01",
      "titleEn": "Menelaus and transversals",
      "titleVi": "Menelaus và đường cắt",
      "descriptionEn": "Collinearity on three side-lines; account for directed lengths.",
      "descriptionVi": "Thẳng hàng trên ba đường chứa cạnh; cần xét đoạn có hướng.",
      "formula": "(BD/DC)(CE/EA)(AF/FB)=1*",
      "level": 3,
      "grades": [
        9,
        12
      ],
      "prereqs": [
        "GEO-TRI-AREA-01",
        "GEO-SIM-01"
      ],
      "lessonRef": "A01-C01-S3",
      "sourceNotes": [
        "Mathematical Olympiad Series Vol. 8, ch. 14"
      ],
      "status": "online",
      "links": []
    },
    {
      "code": "GEO-TRI-EXTBIS-01",
      "titleEn": "External angle bisectors",
      "titleVi": "Phân giác ngoài",
      "descriptionEn": "External division, directed ratios and incidence conditions.",
      "descriptionVi": "Chia ngoài, tỉ số có hướng và điều kiện đồng quy.",
      "formula": "BD/DC signed",
      "level": 4,
      "grades": [
        10,
        12
      ],
      "prereqs": [
        "GEO-TRI-BIS-01",
        "GEO-TRI-MEN-01"
      ],
      "lessonRef": "A01-C01-S2",
      "sourceNotes": [
        "Advanced triangle geometry"
      ],
      "status": "online",
      "links": []
    },
    {
      "code": "GEO-TRI-STRAT-01",
      "titleEn": "Proof strategy selection",
      "titleVi": "Lựa chọn chiến lược chứng minh",
      "descriptionEn": "Compare angle, area, ratio and coordinates; verify equality cases.",
      "descriptionVi": "So sánh góc, diện tích, tỉ số, tọa độ; kiểm chứng điều kiện.",
      "formula": "choose / justify / verify",
      "level": 4,
      "grades": [
        10,
        12
      ],
      "prereqs": [
        "GEO-TRI-STEW-01",
        "GEO-TRI-CEVA-01",
        "GEO-TRI-MEN-01"
      ],
      "lessonRef": "A01-C01-S3",
      "sourceNotes": [
        "Original structured pedagogy"
      ],
      "status": "online",
      "links": []
    },
    {
      "code": "GEO-CIRC-POWER-01",
      "titleEn": "Signed power of a point",
      "titleVi": "Phương tích có hướng",
      "descriptionEn": "Relate chords, secants and tangents with proper signs.",
      "descriptionVi": "Dây, cát tuyến và tiếp tuyến với đúng quy ước dấu.",
      "formula": "Pow(P)=OP²−R²",
      "level": 4,
      "grades": [
        10,
        12
      ],
      "prereqs": [
        "GEO-CIRC-BAS-01",
        "GEO-PYTH-01"
      ],
      "lessonRef": "A01-C02-S2",
      "sourceNotes": [
        "Mathematical Olympiad Series Vol. 8, ch. 13"
      ],
      "status": "online",
      "links": []
    },
    {
      "code": "GEO-CIRC-PTOLEMY-01",
      "titleEn": "Ptolemy and cyclic quadrilaterals",
      "titleVi": "Ptolemy và tứ giác nội tiếp",
      "descriptionEn": "Prove diagonal products with correct cyclic vertex order.",
      "descriptionVi": "Chứng minh tích đường chéo với thứ tự đỉnh phù hợp.",
      "formula": "AC·BD=AB·CD+BC·DA",
      "level": 4,
      "grades": [
        10,
        12
      ],
      "prereqs": [
        "GEO-CIRC-BAS-01",
        "GEO-SIM-01"
      ],
      "lessonRef": "A01-C02-S1",
      "sourceNotes": [
        "Mathematical Olympiad Series Vol. 8, ch. 12"
      ],
      "status": "online",
      "links": []
    },
    {
      "code": "GEO-TRANS-ROT-01",
      "titleEn": "Rotations and homotheties",
      "titleVi": "Phép quay và vị tự",
      "descriptionEn": "Invariant lengths, directed similarity and angle structure.",
      "descriptionVi": "Bảo toàn độ dài, đồng dạng có hướng, cấu hình góc.",
      "formula": "Rθ(P−C)+C",
      "level": 4,
      "grades": [
        10,
        12
      ],
      "prereqs": [
        "GEO-SIM-01",
        "GEO-PYTH-01"
      ],
      "lessonRef": "A01-C03-S2",
      "sourceNotes": [
        "Mathematical Olympiad Series Vol. 7, problem-creation (cross-reference)"
      ],
      "status": "online",
      "links": []
    },
    {
      "code": "GEO-CIRC-SPIRAL-01",
      "titleEn": "Spiral similarity and harmonic configurations",
      "titleVi": "Đồng dạng xoắn ốc và cấu hình điều hòa",
      "descriptionEn": "A bridge from rotation and circles to national-level geometry.",
      "descriptionVi": "Cầu nối từ phép quay và đường tròn tới hình học cấp quốc gia.",
      "formula": "spiral map",
      "level": 4,
      "grades": [
        11,
        12
      ],
      "prereqs": [
        "GEO-CIRC-POWER-01",
        "GEO-TRANS-ROT-01",
        "GEO-CIRC-PTOLEMY-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "VMO 2026, Day 2, Problem 5; source-linked extension"
      ],
      "status": "outline",
      "links": []
    },
    {
      "code": "GEO-CIRC-RAD-01",
      "titleEn": "Radical axis and multi-circle power",
      "titleVi": "Trục đẳng phương và nhiều đường tròn",
      "descriptionEn": "Equal-power loci and configurations of intersecting circles.",
      "descriptionVi": "Quỹ tích cùng phương tích và nhiều đường tròn cắt nhau.",
      "formula": "Pow₁(P)=Pow₂(P)",
      "level": 4,
      "grades": [
        11,
        12
      ],
      "prereqs": [
        "GEO-CIRC-POWER-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "VMO 2026 Day 2, Problem 5b"
      ],
      "status": "outline",
      "links": []
    },
    {
      "code": "GEO-VMO-2026-05",
      "titleEn": "VMO 2026 geometry pathway",
      "titleVi": "Lộ trình hình học VMO 2026",
      "descriptionEn": "Official Problem 5: midpoint, reflections, spiral similarity, cyclicity and circle configurations; original paper linked.",
      "descriptionVi": "Bài 5 chính thức: trung điểm, đối xứng, vị tự quay, nội tiếp và các đường tròn; chỉ dẫn nguồn gốc.",
      "formula": "VMO 2026 D2 P5",
      "level": 4,
      "grades": [
        11,
        12
      ],
      "prereqs": [
        "GEO-CIRC-SPIRAL-01",
        "GEO-CIRC-RAD-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Official Ministry of Education 2025–2026 exam PDF"
      ],
      "status": "source_index",
      "links": [
        {
          "label": "VMO 2026 original paper & official marking scheme",
          "url": "https://cdn.nhandan.vn/files/fdff11c3511f9f0e661c59ea7de0a9a14d45bb36fea217d69c90b9091e73317e/01toan.pdf"
        }
      ]
    },
    {
      "code": "GEO-TST-2026-GEO",
      "titleEn": "Vietnam TST 2026 geometry pathway",
      "titleVi": "Lộ trình hình học TST 2026",
      "descriptionEn": "Advanced selected geometry topics; problem texts await verification against an authoritative original scan.",
      "descriptionVi": "Các chuyên đề hình học TST nâng cao; nguyên văn đề cần đối chiếu bản gốc có thẩm quyền.",
      "formula": "TST 2026 (index only)",
      "level": 4,
      "grades": [
        11,
        12
      ],
      "prereqs": [
        "GEO-TRI-STRAT-01",
        "GEO-CIRC-SPIRAL-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Third-party problem index; authoritative primary paper not yet validated"
      ],
      "status": "source_index",
      "links": [
        {
          "label": "2026 TST discussion / third-party archive",
          "url": "https://diendantoanhoc.org/topic/197258-%C4%91%E1%BB%81-thi-tst-vi%E1%BB%87t-nam-2026/page-1?cal_id=&langid=2&setlanguage=1"
        }
      ]
    }
  ],
  "sources": [
    {
      "id": "SRC-AUTHOR-C01",
      "kind": "user-authored",
      "title": "AMC12 Preparation — Advanced Geometry I, Chapter 1, G01–G08, full solutions",
      "access": "author's 104-chapter source archive",
      "status": "verified source chapter"
    },
    {
      "id": "SRC-WS8",
      "kind": "third-party-book",
      "title": "Lecture Notes on Mathematical Olympiad Courses, Senior Section, Mathematical Olympiad Series Vol. 8",
      "access": "User Library Vol 8 (1).pdf",
      "status": "contents/selected topic headings verified; full chapter-by-chapter scan conversion not verified",
      "rights": "citation and original adaptation only"
    },
    {
      "id": "SRC-WS7",
      "kind": "third-party-book",
      "title": "Derek Holton — A Second Step to Mathematical Olympiad Problems, Vol. 7",
      "access": "User Library Vol 7.pdf",
      "status": "front matter and contents sampled; full exercise extraction not complete",
      "rights": "citation only"
    },
    {
      "id": "SRC-ZNOTES",
      "kind": "third-party-notes",
      "title": "CAIE IGCSE Mathematics 0580 Theory (ZNotes)",
      "access": "User Library caie-igcse-mathematics-0580-theory-v6.pdf",
      "status": "overview snippet verified; full book not processed",
      "rights": "citation only"
    },
    {
      "id": "SRC-MOET-VMO26",
      "kind": "official-exam",
      "title": "Vietnam National Mathematics Olympiad 2025–2026, Day 1 and Day 2 official mathematics examination & solutions",
      "access": "https://cdn.nhandan.vn/files/fdff11c3511f9f0e661c59ea7de0a9a14d45bb36fea217d69c90b9091e73317e/01toan.pdf",
      "status": "official paper read and diagram inspected; exact year and Problem 5 verified",
      "rights": "external PDF link only"
    },
    {
      "id": "SRC-TST26",
      "kind": "independent-archive",
      "title": "Vietnam TST 2026, geometry problems, external archive / discussion",
      "access": "https://diendantoanhoc.org/topic/197258-%C4%91%E1%BB%81-thi-tst-vi%E1%BB%87t-nam-2026/page-1?cal_id=&langid=2&setlanguage=1",
      "status": "reference discovered; primary problem scan not independently verified",
      "rights": "external links only"
    }
  ]
};
