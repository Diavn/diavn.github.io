# VOL01-C04 — The hidden mathematics of networks / Toán học ẩn sau các mạng lưới
V2.3A · Part A compiled draft / Bản thảo phần A · Dr. Dang Minh Tuan / TS. Đặng Minh Tuấn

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
Part B remains pending. Private full solutions and sources are not published. No human external review or learning-effectiveness evidence.
