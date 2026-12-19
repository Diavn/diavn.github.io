# VOL01-C04 — The hidden mathematics of networks / Toán học ẩn sau các mạng lưới
V2.3E · Internally reviewed bilingual edition / Bản song ngữ đã rà soát nội bộ · Dr. Dang Minh Tuan / TS. Đặng Minh Tuấn

## Big question / Câu hỏi lớn
Can individually plausible degree reports be globally impossible? / Các báo cáo bậc có vẻ hợp lý ở từng đỉnh có thể bất khả thi trên toàn mạng không?

## Foundations / Nền tảng
Define the outcome before counting. Use reversible encodings, disjoint branches, inclusion-exclusion and constant representation multiplicity. / Định nghĩa đối tượng trước khi đếm; dùng mã hóa thuận nghịch, nhánh rời nhau, bù trừ và số lần biểu diễn không đổi.

## A local-to-global invariant / Bất biến từ cục bộ đến toàn cục
For a finite simple undirected graph, counting vertex-edge incidences gives the degree-sum law. Counting incidences only within a vertex set S gives
$$\sum_{v\in S} d(v)=2|E(S)|+|\delta(S)|.$$
For this identity, E(S) contains internal edges and delta(S) contains edges with exactly one endpoint in S. / Đếm liên thuộc đỉnh-cạnh trong tập S cho định luật lát cắt; cạnh nội bộ được đếm hai lần, cạnh cắt được đếm một lần.

## Beyond a correct count / Vượt ra ngoài đáp số đúng
Degree reports need not determine network connectivity or redundancy. Construct two rival models with the same degree sequence, then propose an observation whose predictions differ. / Dãy bậc không nhất thiết xác định liên thông hoặc tính dự phòng; dựng mô hình cạnh tranh và đề xuất quan sát phân biệt.

## Explore / Khám phá
A simulated network reports degrees 2,2,2,1,1. Can both a connected and a disconnected network satisfy the report? Do not infer actual reliability from this static model. / Mạng giả lập báo cáo bậc 2,2,2,1,1. Có thể có cả mạng liên thông và không liên thông với báo cáo đó không? Không suy diễn độ tin cậy vận hành từ mô hình tĩnh.

Further reading: [MIT OCW Mathematics for Computer Science reading guide, units 2–3](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/pages/readings/) · [Levin, Discrete Mathematics: An Open Introduction, §2.1](https://discrete.openmathbooks.org/dmoi4/sec_gt-intro.html).
Internal chapter review passed; external review remains pending. Private full solutions and sources are not published. No human external review or learning-effectiveness evidence.

## From counting to algorithms / Từ đếm đến thuật toán
The last-step partition yields a recurrence on a directed monotone lattice, with blocked vertices and boundary values specified explicitly. Replace addition by a minimum over predecessor costs for an optimal route; this is a different question. / Phân hoạch bước cuối tạo truy hồi trên lưới đơn điệu có hướng, với điều kiện biên và đỉnh cấm rõ ràng. Thay phép cộng bằng phép lấy min chi phí để tìm tuyến tối ưu; đây là câu hỏi khác.

For a finite simple undirected graph with at least one edge, an Euler trail exists exactly when the positive-degree vertices belong to one connected component and there are zero or two odd-degree vertices. A constructive proof joins closed trails; the two-odd-vertex case introduces and removes an auxiliary edge. / Định lý Euler được chứng minh bằng ghép các hành trình khép kín; trường hợp hai đỉnh lẻ dùng cạnh phụ. Phân biệt duyệt cạnh, ghé đỉnh và tối ưu chi phí.

Further reading: [NIST DLMF §26.3](https://dlmf.nist.gov/26.3), [Levin, Euler Trails and Circuits](https://math.oscarlevin.com/discrete-book/sec_paths.html). Full sources and keys remain private. No independent validation.

## V2.3E — Inverse problems and sufficient state / Bài toán ngược và trạng thái đủ
A route count can distinguish two candidate obstacle models without uniquely identifying the obstacle. Ask learners to construct a third hypothesis and design a second discriminating observation. A shortest-prefix algorithm can fail if future cost depends on previous direction; augment the state with direction before optimising. / Số tuyến có thể phân biệt hai giả thuyết nhưng không nhận diện duy nhất chướng ngại. Hãy dựng giả thuyết thứ ba và thiết kế quan sát phân biệt. Khi chi phí phụ thuộc hướng trước, chỉ giữ đoạn đầu rẻ nhất tại một đỉnh có thể sai; cần mở rộng trạng thái. Full solutions remain private. No human or classroom validation.
