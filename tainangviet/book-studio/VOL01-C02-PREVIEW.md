# VOL01-C02 | The mathematics of change — Toán học của sự biến thiên
**V2.1C · Internally reviewed bilingual draft · Dr. Dang Minh Tuan / TS. Đặng Minh Tuấn**
## Big question / Câu hỏi lớn
Can two systems with the same total inputs and demands end in different states? / Hai hệ có cùng tổng đầu vào và nhu cầu có thể kết thúc ở trạng thái khác nhau không?
### 1. History matters / Lịch sử có ý nghĩa
For constant simultaneous input and requested withdrawal over each interval, update the stored amount by a clamp to the capacity interval, using the previous state. A single clamp of the final net sum is generally wrong when the net flow changes direction. / Với tốc độ không đổi trong mỗi khoảng, cập nhật lượng chứa từ trạng thái trước đó và chặn theo dung tích. Chặn một lần tổng dòng ròng cuối kỳ thường sai khi dòng ròng đổi dấu.
### 2. Sensitivity / Độ nhạy
The map (P_C(z)=\min(C,\max(0,z))) is non-expansive: it cannot amplify a difference between two input arguments. This property yields a deterministic state-error bound across steps, not a statistical confidence interval. / Phép chặn không khuếch đại sai khác giữa hai đầu vào; từ đó suy ra cận sai số tất định của trạng thái, không phải khoảng tin cậy.
### 3. Geometry and optimisation / Hình học và tối ưu
An intersection of half-planes represents feasible decisions. A linear objective may have a unique optimum or an entire optimal edge; nonnegative combinations of constraints can certify global bounds. / Giao các nửa mặt phẳng biểu diễn quyết định khả thi; mục tiêu tuyến tính có thể có nghiệm duy nhất hoặc cả một cạnh tối ưu. Tổ hợp không âm các ràng buộc cho phép chứng minh cận toàn cục.
### Explore / Khám phá
A simulated system begins at 3 units with capacity 5. Compare adding 4 then requesting 4 with requesting 4 then adding 4. Draw both paths and account for overflow and unmet demand. / Hệ giả lập bắt đầu với 3 đơn vị, dung tích 5. So sánh cấp 4 rồi yêu cầu rút 4 với yêu cầu rút 4 rồi cấp 4. Vẽ hai đường đi, kiểm tra tràn và thiếu.
Further reading: [OpenStax Elementary Algebra 2e §5.6](https://openstax.org/books/elementary-algebra-2e/pages/5-6-graphing-systems-of-linear-inequalities); [Calculus Volume 1 §5.1](https://openstax.org/books/calculus-volume-1/pages/5-1-approximating-areas).
All cases are synthetic. Full solutions and editable sources remain private. Internal author checks do not establish learning effectiveness or external expert validation.

## V2.1C learning bridge and reconstruction
Start with units, affine models, induction, geometric area and feasible sets. Transfer the stock–flow structure to a computing queue; explicitly distinguish unused service capacity from lost demand, and ask when an external waiting list makes a second state necessary. The chapter includes a criterion-referenced mentor guide and optional advanced route. Full keys remain private. Independent review and classroom evidence pending.
