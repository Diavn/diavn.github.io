# VOL01-C03 — The geometry of invariants / Hình học của những bất biến

V2.2B · Internally reviewed bilingual draft / Bản thảo song ngữ đã rà soát nội bộ · Dr. Dang Minh Tuan / TS. Đặng Minh Tuấn

## Big question / Câu hỏi lớn
What survives distortion? Why can differently sized objects make equal-sized camera images? / Điều gì còn nguyên khi hình bị biến dạng? Vì sao hai vật khác kích thước có thể cho ảnh dài bằng nhau?

## Learning pathways / Lộ trình
Core: similarity, scaling, shadow geometry and affine transformations. Advanced: pinhole perspective and cross-ratio. / Cơ bản: đồng dạng, quy luật tỷ lệ, hình học bóng đổ và biến đổi affine. Nâng cao: phối cảnh lỗ kim và tỷ số kép.

## Three ideas / Ba ý tưởng
- Uniform scale changes lengths, areas and volumes by factors $k$, $k^2$, $k^3$ respectively; physical mechanisms do not automatically scale in the same way. / Đổi tỷ lệ đồng nhất nhân độ dài, diện tích, thể tích với $k$, $k^2$, $k^3$; cơ chế vật lý không mặc nhiên đổi như vậy.
- An invertible affine map preserves directed ratios along a line, yet can alter angles and absolute distances. / Affine khả nghịch giữ tỷ số có hướng trên cùng đường nhưng có thể đổi góc và độ dài tuyệt đối.
- An ideal perspective camera loses depth information. A nonsingular projective change of coordinate on a line preserves ordered cross-ratio for four distinct points with finite images, not ordinary length ratios. / Máy ảnh phối cảnh lý tưởng làm mất thông tin chiều sâu; phép xạ ảnh khả nghịch trên đường thẳng giữ tỷ số kép có thứ tự với bốn điểm phân biệt hữu hạn và ảnh hữu hạn, không giữ tỷ số độ dài thông thường.

## Explore / Khám phá
Two markers have the same apparent width in an image. Can their real widths differ? Write two possible world configurations and a measurement that would distinguish them. / Hai mốc có độ rộng biểu kiến bằng nhau. Độ rộng thực có thể khác không? Hãy dựng hai cấu hình khả dĩ và phép đo phân biệt chúng.

## Further reading / Đọc thêm
[OpenStax Elementary Algebra 2e §8.7](https://openstax.org/books/elementary-algebra-2e/pages/8-7-solve-proportion-and-similar-figure-applications) · [Foundations of Computer Vision §5.3.1](https://visionbook.mit.edu/imaging.html) · [Triggs, Cross-Ratios on the Projective Line](https://homepages.inf.ed.ac.uk/rbf/CVonline/LOCAL_COPIES/MOHR_TRIGGS/node27.html).

Full editable sources, PDFs and answer keys remain in the private artifact store. No expert review or learning-effectiveness claim. / Nguồn chỉnh sửa, PDF và đáp án lưu riêng; chưa thẩm định chuyên gia, chưa có kết quả thực nghiệm.

## V2.2B: representation and reconstruction / Biểu diễn và tái kiến tạo
Build matrices from the images of unit directions; distinguish coordinate-chart failure from a singular transformation. An invertible projectivity may send a finite point to infinity without losing its inverse. Test the claim of equal spacing using previously unseen marker coordinates, then construct a rival world model. In a planar-image reconstruction task, compare a held-out marker prediction with an explicit deterministic error tolerance. / Dựng ma trận từ ảnh của vectơ đơn vị; phân biệt giới hạn biểu diễn và phép biến đổi suy biến. Kiểm tra giả thuyết cách đều bằng dữ liệu mới, dựng mô hình cạnh tranh. Dùng mốc ảnh chưa tham gia hiệu chuẩn để kiểm tra dự đoán theo cận sai số tất định. Full teaching keys remain private. No effectiveness or external validation claim.
