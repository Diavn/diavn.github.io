/* V-TALENT 57-node curriculum knowledge atlas. */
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
      "descriptionEn": "Similarity criteria and scale, followed by eight transformation subtheorems on signed homothety, rotations, invariants, composition and STEM coordinate models.",
      "descriptionVi": "Tiêu chuẩn đồng dạng và tỉ lệ, nối tiếp tám chuyên đề biến hình: vị tự có dấu, phép quay, bất biến, hợp thành và tọa độ STEM.",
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
      "links": [],
      "aliasCodes": [
        "GEO-SIM-CRIT-01",
        "GEO-SIM-INTERCEPT-01",
        "GEO-SIM-SCALE-01",
        "GEO-SIM-AREA-01",
        "GEO-SIM-ALT-01",
        "GEO-SIM-HOM-01",
        "GEO-SIM-STEM-01",
        "GEO-TRF-HOM-01",
        "GEO-TRF-SCALE-01",
        "GEO-TRF-MID-01",
        "GEO-TRF-ROT-01",
        "GEO-TRF-INV-01",
        "GEO-TRF-COMP-01",
        "GEO-TRF-OLY-01",
        "GEO-TRF-STEM-01"
      ]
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
        "Mathematical Olympiad Series Vol. 8, ch. 10",
        "A01-C02-S3: seven original theorems and STEM extensions; Vol. 10 ch. 3 and Vol. 7 Geometry 3 for topic comparison"
      ],
      "status": "online",
      "links": [],
      "aliasCodes": [
        "GEO-CIRC-CHORD-01",
        "GEO-CIRC-CHORD-MON-01",
        "GEO-CIRC-TANGENT-01",
        "GEO-CIRC-CHORD-ANGLE-01",
        "GEO-CIRC-SEGMENT-01",
        "GEO-CIRC-SEGMENT-RAD-01",
        "GEO-CIRC-STEM-01"
      ]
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
      "descriptionEn": "Six source-aware sub-lessons: signed point power, intersecting chords, secants, tangent–secant, Viète's proof, and the radical axis.",
      "descriptionVi": "Sáu bài học thành phần: phương tích có hướng, hai dây, cát tuyến, tiếp tuyến, chứng minh bằng Viète, trục đẳng phương.",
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
      "links": [],
      "aliasCodes": [
        "GEO-CIRC-POW-SIGN-01",
        "GEO-CIRC-POW-CHORD-01",
        "GEO-CIRC-POW-SEC-01",
        "GEO-CIRC-POW-TAN-01",
        "GEO-CIRC-POW-VIETE-01",
        "GEO-CIRC-POW-RAD-01"
      ]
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
    },
    {
      "code": "NUM-DIV-01",
      "titleEn": "Divisibility and factors",
      "titleVi": "Chia hết và ước số",
      "descriptionEn": "The division algorithm, factors and integer reasoning.",
      "descriptionVi": "Phép chia có dư, ước số và lập luận số nguyên.",
      "formula": "a=bq+r",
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
        "Vol. 2: Divisibility"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "COMB-COUNT-01",
      "titleEn": "Sum and product counting rules",
      "titleVi": "Quy tắc cộng và nhân",
      "descriptionEn": "Model decisions with cases, stages and small diagrams.",
      "descriptionVi": "Mô hình hóa phân trường hợp và các bước lựa chọn.",
      "formula": "|A×B|=|A||B|",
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
        "Vol. 4: counting principles"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "COMB-PIGEON-01",
      "titleEn": "Pigeonhole principle",
      "titleVi": "Nguyên lý Dirichlet",
      "descriptionEn": "Prove an unavoidable repetition when objects exceed containers.",
      "descriptionVi": "Chứng minh sự lặp lại tất yếu khi số vật vượt số ngăn.",
      "formula": "n+1 objects, n boxes",
      "level": 1,
      "grades": [
        4,
        5
      ],
      "prereqs": [
        "COMB-COUNT-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Vol. 1 / Vol. 4"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "ALG-SEQ-01",
      "titleEn": "Patterns and simple sequences",
      "titleVi": "Quy luật dãy số đơn giản",
      "descriptionEn": "Detect recursion, generate tables and test counterexamples.",
      "descriptionVi": "Nhận ra quy luật đệ quy, lập bảng, thử phản ví dụ.",
      "formula": "aₙ₊₁=f(aₙ)",
      "level": 1,
      "grades": [
        4,
        5
      ],
      "prereqs": [
        "ALG-PAT-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Vol. 16: Sequences"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "PROOF-COUNTER-01",
      "titleEn": "Examples versus proofs",
      "titleVi": "Ví dụ và phản ví dụ",
      "descriptionEn": "Distinguish an observed pattern from a general theorem.",
      "descriptionVi": "Phân biệt quy luật quan sát với định lý tổng quát.",
      "formula": "one counterexample refutes ∀",
      "level": 1,
      "grades": [
        5,
        6
      ],
      "prereqs": [
        "PROOF-LOG-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Vol. 1: Proof"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "GEO-SYMM-01",
      "titleEn": "Symmetry and reflections",
      "titleVi": "Đối xứng và phản xạ",
      "descriptionEn": "Recognise rigid motions and invariant lengths.",
      "descriptionVi": "Nhận biết phép dời hình và tính bảo toàn độ dài.",
      "formula": "|P'Q'|=|PQ|",
      "level": 1,
      "grades": [
        4,
        6
      ],
      "prereqs": [
        "GEO-TRI-BASE-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Basic Euclidean geometry"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "NUM-PRIME-01",
      "titleEn": "Prime decomposition and gcd",
      "titleVi": "Phân tích nguyên tố và ƯCLN",
      "descriptionEn": "Prime factors, gcd/lcm and divisibility proofs.",
      "descriptionVi": "Thừa số nguyên tố, ƯCLN/BCNN và chứng minh chia hết.",
      "formula": "gcd(a,b)·lcm(a,b)=|ab|",
      "level": 2,
      "grades": [
        6,
        7
      ],
      "prereqs": [
        "NUM-DIV-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Vol. 2, ch. 1–3"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "NUM-MOD-01",
      "titleEn": "Modular arithmetic",
      "titleVi": "Số học đồng dư",
      "descriptionEn": "Use residues for feasibility and invariants.",
      "descriptionVi": "Dùng số dư xét tính khả thi và bất biến.",
      "formula": "a≡b (mod m)",
      "level": 2,
      "grades": [
        6,
        8
      ],
      "prereqs": [
        "NUM-PRIME-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Vol. 2: Congruence"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "ALG-FACT-01",
      "titleEn": "Algebraic factorisation",
      "titleVi": "Phân tích đa thức",
      "descriptionEn": "Factor products and recognise useful identities.",
      "descriptionVi": "Phân tích thành nhân tử và nhận diện hằng đẳng thức.",
      "formula": "a²−b²=(a−b)(a+b)",
      "level": 2,
      "grades": [
        6,
        8
      ],
      "prereqs": [
        "ALG-PAT-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Vol. 6 Junior 1: factorisation"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "ALG-EQN-01",
      "titleEn": "Linear equations and systems",
      "titleVi": "Phương trình và hệ phương trình",
      "descriptionEn": "Solve and verify linear models.",
      "descriptionVi": "Giải và kiểm tra các mô hình tuyến tính.",
      "formula": "ax+b=0",
      "level": 2,
      "grades": [
        6,
        8
      ],
      "prereqs": [
        "ALG-FACT-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Vol. 6 Junior 1"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "GEO-CONGR-01",
      "titleEn": "Congruence criteria and constructions",
      "titleVi": "Các trường hợp bằng nhau và dựng hình",
      "descriptionEn": "Explain SSS, SAS, ASA with correspondence of vertices.",
      "descriptionVi": "Giải thích CCC, CGC, GCG theo cặp đỉnh tương ứng.",
      "formula": "SSS · SAS · ASA",
      "level": 2,
      "grades": [
        6,
        8
      ],
      "prereqs": [
        "GEO-TRI-BASE-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Vol. 6 Junior 1: ch.11"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "GEO-MID-01",
      "titleEn": "Midpoint theorem",
      "titleVi": "Định lý đường trung bình",
      "descriptionEn": "Construct proportional lines in triangles.",
      "descriptionVi": "Dựng và nhận diện các đường song song, tỉ lệ trong tam giác.",
      "formula": "MN=BC/2",
      "level": 2,
      "grades": [
        6,
        8
      ],
      "prereqs": [
        "GEO-CONGR-01",
        "RAT-RATIO-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Vol. 6 Junior 1: ch.12"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "COMB-GRAPH-01",
      "titleEn": "Graph vertices and edges",
      "titleVi": "Đỉnh và cạnh của đồ thị",
      "descriptionEn": "Represent interactions and test parity of degrees.",
      "descriptionVi": "Mô tả quan hệ bằng đồ thị và xét bậc đỉnh.",
      "formula": "Σdeg(v)=2|E|",
      "level": 2,
      "grades": [
        6,
        8
      ],
      "prereqs": [
        "COMB-COUNT-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Vol. 3 Graph Theory"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "PROOF-IND-01",
      "titleEn": "Mathematical induction",
      "titleVi": "Quy nạp toán học",
      "descriptionEn": "Establish base case and induction step separately.",
      "descriptionVi": "Chứng minh cơ sở và bước quy nạp độc lập.",
      "formula": "P(1), P(n)⇒P(n+1)",
      "level": 2,
      "grades": [
        7,
        9
      ],
      "prereqs": [
        "PROOF-COUNTER-01",
        "ALG-SEQ-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Vol. 16: Induction"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "COMB-BINOM-01",
      "titleEn": "Permutations and combinations",
      "titleVi": "Chỉnh hợp và tổ hợp",
      "descriptionEn": "Choose between ordering and selection.",
      "descriptionVi": "Phân biệt sắp xếp có thứ tự với chọn tập hợp.",
      "formula": "C(n,k)=n!/(k!(n−k)!)",
      "level": 2,
      "grades": [
        7,
        9
      ],
      "prereqs": [
        "COMB-COUNT-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Vol. 4: Counting"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "ALG-POLY-01",
      "titleEn": "Polynomials and identities",
      "titleVi": "Đa thức và hằng đẳng thức",
      "descriptionEn": "Work with degrees, factorisations and root relations.",
      "descriptionVi": "Xử lý bậc đa thức, phân tích và quan hệ nghiệm.",
      "formula": "P(x)=(x−r)Q(x)",
      "level": 3,
      "grades": [
        8,
        10
      ],
      "prereqs": [
        "ALG-FACT-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Vol. 6 Junior 2"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "ALG-INEQ-01",
      "titleEn": "AM–GM, Cauchy and equality",
      "titleVi": "BĐT AM–GM, Cauchy và dấu bằng",
      "descriptionEn": "Prove with domain and equality conditions.",
      "descriptionVi": "Chứng minh với điều kiện miền và trường hợp đẳng thức.",
      "formula": "(a+b)/2≥√(ab)",
      "level": 3,
      "grades": [
        8,
        10
      ],
      "prereqs": [
        "ALG-FACT-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Vol. 5: Basic inequalities"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "NUM-DIO-01",
      "titleEn": "Diophantine equations",
      "titleVi": "Phương trình nghiệm nguyên",
      "descriptionEn": "Use parity, congruence and bounds.",
      "descriptionVi": "Sử dụng tính chẵn lẻ, đồng dư và đánh giá.",
      "formula": "ax+by=c in integers",
      "level": 3,
      "grades": [
        8,
        10
      ],
      "prereqs": [
        "NUM-MOD-01",
        "ALG-EQN-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Vol. 6 Junior 2"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "COMB-INV-01",
      "titleEn": "Invariants and colouring",
      "titleVi": "Bất biến và tô màu",
      "descriptionEn": "Determine which transitions are possible.",
      "descriptionVi": "Chứng minh trạng thái nào có thể hoặc không thể đạt.",
      "formula": "I(state_next)=I(state)",
      "level": 3,
      "grades": [
        8,
        10
      ],
      "prereqs": [
        "NUM-MOD-01",
        "COMB-GRAPH-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Gorbachev: invariants / Vol. 7"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "ALG-FUNC-01",
      "titleEn": "Functions and monotonicity",
      "titleVi": "Hàm số và tính đơn điệu",
      "descriptionEn": "Investigate domain, transformations and monotonic behaviour.",
      "descriptionVi": "Xét miền xác định, phép biến đổi và tính đơn điệu.",
      "formula": "f(x+1)−f(x)",
      "level": 3,
      "grades": [
        8,
        10
      ],
      "prereqs": [
        "ALG-EQN-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Vol. 8 Senior 1: Lecture 4"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "GEO-COORD-01",
      "titleEn": "Coordinate triangle proofs",
      "titleVi": "Chứng minh hình học tọa độ",
      "descriptionEn": "Encode distance, slopes and collinearity algebraically.",
      "descriptionVi": "Biểu diễn khoảng cách, hệ số góc và thẳng hàng bằng đại số.",
      "formula": "det(u,v)=0",
      "level": 3,
      "grades": [
        8,
        10
      ],
      "prereqs": [
        "GEO-PYTH-01",
        "ALG-EQN-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Vol. 1: Geometry 2"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "COMB-RECUR-01",
      "titleEn": "Recurrences and generating sequences",
      "titleVi": "Truy hồi và dãy phát sinh",
      "descriptionEn": "Prove recurrence correctness by induction.",
      "descriptionVi": "Chứng minh công thức truy hồi bằng quy nạp.",
      "formula": "aₙ=aₙ₋₁+aₙ₋₂",
      "level": 3,
      "grades": [
        8,
        10
      ],
      "prereqs": [
        "PROOF-IND-01",
        "COMB-BINOM-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Vol. 7: recurrence"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "ALG-INEQ-ADV-01",
      "titleEn": "Competition inequality design",
      "titleVi": "Thiết kế chứng minh bất đẳng thức",
      "descriptionEn": "Choose substitutions and verify equality cases.",
      "descriptionVi": "Chọn phép thế, phân tích dấu bằng và kiểm tra biên.",
      "formula": "Cauchy · AM–GM · Jensen",
      "level": 4,
      "grades": [
        10,
        12
      ],
      "prereqs": [
        "ALG-INEQ-01",
        "ALG-FUNC-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Vol. 5"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "COMB-EXTREM-01",
      "titleEn": "Extremal and double counting",
      "titleVi": "Cực trị và đếm hai cách",
      "descriptionEn": "Apply extremal selection and global constraints.",
      "descriptionVi": "Dùng chọn cực trị và ràng buộc tổng thể.",
      "formula": "double counting",
      "level": 4,
      "grades": [
        10,
        12
      ],
      "prereqs": [
        "COMB-INV-01",
        "COMB-BINOM-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Vol. 4 / Vol. 7"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "COMB-GENFUN-01",
      "titleEn": "Generating functions",
      "titleVi": "Hàm sinh",
      "descriptionEn": "Encode combinatorial counts by formal series.",
      "descriptionVi": "Mã hóa số cách đếm bằng chuỗi hình thức.",
      "formula": "G(x)=Σaₙxⁿ",
      "level": 4,
      "grades": [
        10,
        12
      ],
      "prereqs": [
        "COMB-RECUR-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Vol. 7"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "NUM-ADV-01",
      "titleEn": "Advanced modular and valuations",
      "titleVi": "Đồng dư nâng cao và số mũ p-adic",
      "descriptionEn": "Combine divisibility and exponent valuations.",
      "descriptionVi": "Kết hợp tính chia hết và số mũ của ước nguyên tố.",
      "formula": "vₚ(ab)=vₚ(a)+vₚ(b)",
      "level": 4,
      "grades": [
        10,
        12
      ],
      "prereqs": [
        "NUM-MOD-01",
        "NUM-DIO-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Vol. 2"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "GEO-TRI-OLY-01",
      "titleEn": "Triangle transformations for olympiads",
      "titleVi": "Phép biến đổi tam giác trong Olympic",
      "descriptionEn": "Choose reflection, extension or mass-point constructions.",
      "descriptionVi": "Chọn đối xứng, kéo dài đoạn, dựng hình và phương pháp trọng số.",
      "formula": "construct → compare → prove",
      "level": 4,
      "grades": [
        10,
        12
      ],
      "prereqs": [
        "GEO-TRI-STEW-01",
        "GEO-TRI-CEVA-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Vol. 10: geometry strategies"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "GEO-CIRC-EULER-01",
      "titleEn": "Euler line and nine-point circle",
      "titleVi": "Đường thẳng Euler và đường tròn 9 điểm",
      "descriptionEn": "Relate circumcenter, centroid and orthocenter.",
      "descriptionVi": "Liên hệ tâm ngoại tiếp, trọng tâm và trực tâm.",
      "formula": "O,G,H collinear",
      "level": 4,
      "grades": [
        10,
        12
      ],
      "prereqs": [
        "GEO-TRI-CENT-01",
        "GEO-CIRC-BAS-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Vol. 7: Geometry 3"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "PROOF-DESIGN-01",
      "titleEn": "Proof engineering and counterexamples",
      "titleVi": "Thiết kế chứng minh và phản ví dụ",
      "descriptionEn": "Compare auxiliary constructions and independent checks.",
      "descriptionVi": "So sánh dựng hình phụ và cách kiểm chứng độc lập.",
      "formula": "hypothesis → lemma → conclusion",
      "level": 4,
      "grades": [
        10,
        12
      ],
      "prereqs": [
        "PROOF-IND-01",
        "GEO-TRI-STRAT-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Vol. 10: geometric insight"
      ],
      "status": "curriculum_map",
      "links": []
    },
    {
      "code": "OLY-TST-TRANSFER-01",
      "titleEn": "International selection transfer",
      "titleVi": "Chuyển giao TST/IMO",
      "descriptionEn": "Use one theorem in an unfamiliar multi-step configuration.",
      "descriptionVi": "Vận dụng định lý vào cấu hình mới nhiều bước.",
      "formula": "source-linked; rights pending",
      "level": 4,
      "grades": [
        11,
        12
      ],
      "prereqs": [
        "GEO-CIRC-SPIRAL-01",
        "PROOF-DESIGN-01"
      ],
      "lessonRef": null,
      "sourceNotes": [
        "Saudi IMO Booklets 2023/2024 (Saudi TST only)"
      ],
      "status": "curriculum_map",
      "links": []
    }
  ],
  "sources": [
    {
      "id": "vol-1-pdf",
      "title": "A First Step to Mathematical Olympiad Problems",
      "author": "Derek Holton",
      "pages": 199,
      "filename": "Vol 1.pdf",
      "topics": "Proof, elementary geometry, graph theory, number theory and combinatorics",
      "status": "Table of contents/title checked; complete page-by-page proof audit NOT completed",
      "quality": "text searchable",
      "rights": "Third-party copyrighted volume. Bibliographic map only; no redistribution or verbatim problem copying.",
      "access": "Uploaded privately; source PDF not publicly distributed"
    },
    {
      "id": "vol-2-pdf",
      "title": "Problems of Number Theory in Mathematical Competitions",
      "author": "Yu Hong-Bing",
      "pages": 109,
      "filename": "Vol 2.pdf",
      "topics": "Divisibility, prime numbers, congruence and integer equations",
      "status": "Table of contents/title checked; complete page-by-page proof audit NOT completed",
      "quality": "partly scanned",
      "rights": "Third-party copyrighted volume. Bibliographic map only; no redistribution or verbatim problem copying.",
      "access": "Uploaded privately; source PDF not publicly distributed"
    },
    {
      "id": "vol-3-pdf",
      "title": "Graph Theory",
      "author": "Xiong Bin and Zheng Zhongyi",
      "pages": 129,
      "filename": "Vol 3.pdf",
      "topics": "Vertices, degrees, Euler trails, trees, Hamilton, planar graphs and Ramsey problems",
      "status": "Table of contents/title checked; complete page-by-page proof audit NOT completed",
      "quality": "image-only scan",
      "rights": "Third-party copyrighted volume. Bibliographic map only; no redistribution or verbatim problem copying.",
      "access": "Uploaded privately; source PDF not publicly distributed"
    },
    {
      "id": "vol-4-pdf",
      "title": "Combinatorial Problems in Mathematical Competitions",
      "author": "Yao Zhang",
      "pages": 302,
      "filename": "vol 4.pdf",
      "topics": "Counting, pigeonhole, generating functions, extremal problems",
      "status": "Table of contents/title checked; complete page-by-page proof audit NOT completed",
      "quality": "image-only scan",
      "rights": "Third-party copyrighted volume. Bibliographic map only; no redistribution or verbatim problem copying.",
      "access": "Uploaded privately; source PDF not publicly distributed"
    },
    {
      "id": "vol-5-pdf",
      "title": "Selected Problems of the Vietnamese Mathematical Olympiad 1962–2009",
      "author": "Le Hai Chau and Le Hai Khoi",
      "pages": 331,
      "filename": "Vol 5.pdf",
      "topics": "VMO historical syllabus and selected national problems",
      "status": "Table of contents/title checked; complete page-by-page proof audit NOT completed",
      "quality": "searchable; complete content audit pending",
      "rights": "Third-party copyrighted volume. Bibliographic map only; no redistribution or verbatim problem copying.",
      "access": "Uploaded privately; source PDF not publicly distributed"
    },
    {
      "id": "vol-6--1--pdf",
      "title": "Lecture Notes on Mathematical Olympiad Courses: Junior Section 1",
      "author": "Xu Jiagu",
      "pages": 183,
      "filename": "Vol 6 (1).pdf",
      "topics": "Triangle sides/angles; Pythagoras; congruence; midpoints; similarity; triangle areas",
      "status": "Table of contents/title checked; complete page-by-page proof audit NOT completed",
      "quality": "searchable",
      "rights": "Third-party copyrighted volume. Bibliographic map only; no redistribution or verbatim problem copying.",
      "access": "Uploaded privately; source PDF not publicly distributed"
    },
    {
      "id": "vol-6--2--pdf",
      "title": "Lecture Notes on Mathematical Olympiad Courses: Junior Section 2",
      "author": "Xu Jiagu",
      "pages": 190,
      "filename": "Vol 6 (2).pdf",
      "topics": "Congruences; quadratic roots; integer equations; inequalities",
      "status": "Table of contents/title checked; complete page-by-page proof audit NOT completed",
      "quality": "searchable",
      "rights": "Third-party copyrighted volume. Bibliographic map only; no redistribution or verbatim problem copying.",
      "access": "Uploaded privately; source PDF not publicly distributed"
    },
    {
      "id": "vol-7-pdf",
      "title": "A Second Step to Mathematical Olympiad Problems",
      "author": "Derek Holton",
      "pages": 312,
      "filename": "Vol 7.pdf",
      "topics": "Higher combinatorics, geometry of incircles/circumcircles, Euler line and 9-point circle",
      "status": "Table of contents/title checked; complete page-by-page proof audit NOT completed",
      "quality": "searchable",
      "rights": "Third-party copyrighted volume. Bibliographic map only; no redistribution or verbatim problem copying.",
      "access": "Uploaded privately; source PDF not publicly distributed"
    },
    {
      "id": "vol-8--1--pdf",
      "title": "Lecture Notes on Mathematical Olympiad Courses: Senior Section 1",
      "author": "Xu Jiagu",
      "pages": 130,
      "filename": "Vol 8 (1).pdf",
      "topics": "Senior Olympic methods and selected lecture notes",
      "status": "Table of contents/title checked; complete page-by-page proof audit NOT completed",
      "quality": "searchable",
      "rights": "Third-party copyrighted volume. Bibliographic map only; no redistribution or verbatim problem copying.",
      "access": "Uploaded privately; source PDF not publicly distributed"
    },
    {
      "id": "vol-8--1----lecturer-4--pdf",
      "title": "Lecture 4: Indicial and Logarithmic Functions",
      "author": "Xu Jiagu",
      "pages": 6,
      "filename": "Vol 8 (1) - Lecturer 4 .pdf",
      "topics": "Exponential and logarithmic functions (photocopy subset of Vol. 8)",
      "status": "Table of contents/title checked; complete page-by-page proof audit NOT completed",
      "quality": "image-only scan",
      "rights": "Third-party copyrighted volume. Bibliographic map only; no redistribution or verbatim problem copying.",
      "access": "Uploaded privately; source PDF not publicly distributed"
    },
    {
      "id": "vol-8--2--pdf",
      "title": "Lecture Notes on Mathematical Olympiad Courses: Senior Section 2",
      "author": "Xu Jiagu",
      "pages": 300,
      "filename": "Vol 8 (2).pdf",
      "topics": "Higher senior-level Olympiad mathematical methods",
      "status": "Table of contents/title checked; complete page-by-page proof audit NOT completed",
      "quality": "image-only scan",
      "rights": "Third-party copyrighted volume. Bibliographic map only; no redistribution or verbatim problem copying.",
      "access": "Uploaded privately; source PDF not publicly distributed"
    },
    {
      "id": "vol-9-pdf",
      "title": "Mathematical Olympiad in China 2009–2010",
      "author": "Xiong Bin and Lee Peng Yee (editors)",
      "pages": 205,
      "filename": "Vol 9.pdf",
      "topics": "Competition papers and worked solutions",
      "status": "Table of contents/title checked; complete page-by-page proof audit NOT completed",
      "quality": "searchable",
      "rights": "Third-party copyrighted volume. Bibliographic map only; no redistribution or verbatim problem copying.",
      "access": "Uploaded privately; source PDF not publicly distributed"
    },
    {
      "id": "vol-10-pdf",
      "title": "Solving Problems in Geometry: Insights and Strategies",
      "author": "Kim Hoo Hang and Haibin Wang",
      "pages": 370,
      "filename": "Vol 10.pdf",
      "topics": "Congruent/similar triangles; Ceva/Menelaus; circles and insight-led strategies",
      "status": "Table of contents/title checked; complete page-by-page proof audit NOT completed",
      "quality": "searchable",
      "rights": "Third-party copyrighted volume. Bibliographic map only; no redistribution or verbatim problem copying.",
      "access": "Uploaded privately; source PDF not publicly distributed"
    },
    {
      "id": "vol-15-pdf",
      "title": "Mathematical Olympiad in China 2011–2014",
      "author": "Xiong Bin and Lee Peng Yee (editors)",
      "pages": 368,
      "filename": "Vol 15.pdf",
      "topics": "National/selection contest problems and solutions",
      "status": "Table of contents/title checked; complete page-by-page proof audit NOT completed",
      "quality": "searchable",
      "rights": "Third-party copyrighted volume. Bibliographic map only; no redistribution or verbatim problem copying.",
      "access": "Uploaded privately; source PDF not publicly distributed"
    },
    {
      "id": "vol-16-pdf",
      "title": "Sequences and Mathematical Induction (2nd ed.)",
      "author": "Zhigang Feng",
      "pages": 219,
      "filename": "Vol 16.pdf",
      "topics": "Induction, sequences and recurrences",
      "status": "Table of contents/title checked; complete page-by-page proof audit NOT completed",
      "quality": "searchable",
      "rights": "Third-party copyrighted volume. Bibliographic map only; no redistribution or verbatim problem copying.",
      "access": "Uploaded privately; source PDF not publicly distributed"
    },
    {
      "id": "saudi-booklet-2023-pdf",
      "title": "Saudi Arabian Mathematical Competitions 2023",
      "author": "Mawhiba",
      "pages": 57,
      "filename": "Saudi Booklet 2023.pdf",
      "topics": "Preselection; EGMO/JBMO/IMO team selection papers and solutions",
      "status": "Table of contents/title checked; complete page-by-page proof audit NOT completed",
      "quality": "searchable",
      "rights": "Third-party copyrighted volume. Bibliographic map only; no redistribution or verbatim problem copying.",
      "access": "Uploaded privately; source PDF not publicly distributed"
    },
    {
      "id": "saudi-arabia-imo-booklet-2024--final--pdf",
      "title": "Saudi Arabian IMO Booklet 2024",
      "author": "Mawhiba",
      "pages": 61,
      "filename": "Saudi Arabia IMO booklet 2024 [Final].pdf",
      "topics": "Preselection; EGMO/JBMO/IMO team selection papers and solutions",
      "status": "Table of contents/title checked; complete page-by-page proof audit NOT completed",
      "quality": "searchable",
      "rights": "Third-party copyrighted volume. Bibliographic map only; no redistribution or verbatim problem copying.",
      "access": "Uploaded privately; source PDF not publicly distributed"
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
  ],
  "lastUpdated": "2026-11-30",
  "method": "57 source-aware graded prerequisite concepts; 17 uploaded volumes audited at file/title/TOC metadata level, not all 3471 pages checked in detail. Labels are educational scaffolds, not empirical difficulty parameters."
};
