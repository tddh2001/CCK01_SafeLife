# Tài liệu đặc tả màn hình & chức năng — FoodWise

> Tổng hợp từ tài liệu gốc **Hướng dẫn sử dụng FoodWise** (Dec 25, 2026 · DATNT).  
> File PDF gốc: `public/assets/aistudio/Hu_o__ng_da__n_su___du_ng_FoodWise_Website_76fce985.pdf`  
> Công nghệ yêu cầu: **HTML, CSS, JS thuần** (chạy trực tiếp trên trình duyệt, không cài đặt, không gửi dữ liệu ra ngoài).

---

## 1. Tổng quan & Nguyên tắc chung

- **Mục tiêu ứng dụng**: Giúp cả nhà ghi lại đồ ăn trong tủ lạnh, biết món nào cần dùng trước, lên thực đơn tuần, lập danh sách đi chợ và xem gia đình đã dùng / bỏ đi bao nhiêu.
- **Lưu trữ dữ liệu**:
  - 100% lưu cục bộ trên trình duyệt (`localStorage`) của thiết bị đang dùng, **không có backend**, **không gửi dữ liệu đi đâu**.
  - Đổi máy hoặc xóa dữ liệu trình duyệt sẽ mất dữ liệu → bắt buộc có tính năng **Sao lưu / Khôi phục tệp JSON**.
- **Quy tắc hiển thị điều hướng**:
  - **Máy tính (Desktop)**: Thanh điều hướng cố định ở cột bên trái gồm 7 mục: `Tổng quan`, `Món ăn`, `Thực đơn`, `Đi chợ` (kèm huy hiệu số lượng món còn phải mua nếu có), `Tủ lạnh`, `Gia đình`, `Dữ liệu`. Cuối cột trái hiển thị `[Tên người dùng]` và nút `Đăng xuất`.
  - **Điện thoại (Mobile)**:
    - Thanh trên (Header): Logo `FoodWise` và nút `+ Thêm thực phẩm`.
    - Thanh điều hướng cạnh dưới gồm 5 mục: `Tổng quan`, `Món ăn`, `Thực đơn`, `Đi chợ`, `Thêm`.
    - `Tủ lạnh`, `Gia đình`, `Dữ liệu`, `Đăng xuất` nằm trong màn **Thêm**.
- **Quy tắc an toàn & thông báo bắt buộc**:
  - Ngày hạn người dùng nhập **chỉ để nhắc việc**. FoodWise **không bao giờ kết luận** thực phẩm còn ăn được hay an toàn — luôn nhắc người dùng **tự kiểm tra trước khi dùng**.
  - Các mốc `Cần sử dụng sớm`, `Sắp đến hạn`... là quy tắc nhắc việc mặc định, **không phải** tiêu chuẩn an toàn thực phẩm.
  - Số ngày còn lại tính theo ngày giờ hiện tại trên thiết bị (`hạn nhập - ngày hôm nay`).
- **Quy ước giao diện tham khảo từ PDF**:
  - Nền chính: trắng kem nhạt chấm bi nhẹ (`#F6F4ED`).
  - Thẻ nội dung (card): nền trắng (`#FFFFFF`), viền mảnh bo góc mềm.
  - Màu nhấn chính: xanh lá đậm (`#1F6E4A`), nền nhấn nhẹ xanh bạc hà nhạt (`#E8F2EC`).
  - Màu nhấn phụ (nút Đi chợ / cảnh báo): cam ấm (`#C26A28`).

---

## 2. Quy tắc trạng thái nhắc việc

Công thức: **`số ngày còn lại = hạn trên bao bì - ngày hôm nay trên thiết bị`**

| Nhãn hiển thị | Điều kiện |
| --- | --- |
| **Đã quá ngày ưu tiên** | Đã qua hạn bạn nhập (`< 0 ngày`) |
| **Hết hạn hôm nay** | Hạn là hôm nay (`= 0 ngày`) |
| **Cần sử dụng sớm** | Còn `1–2 ngày` |
| **Sắp đến hạn** | Còn `3–5 ngày` |
| **Còn thời gian** | Còn hơn `5 ngày` |
| **Không theo dõi ngày** | Không nhập hạn trên bao bì |

> **File liên quan**: `js/core/constants.js`, `js/core/utils.js`

---

## 3. Đặc tả chi tiết từng màn hình & chức năng

### 3.1. Màn Đăng nhập (Hình 1)
- **File**: `pages/auth.html`, `css/pages/auth.css`, `js/modules/auth/login.js`
- **Thành phần giao diện**:
  - Logo + chữ `FoodWise`.
  - Tiêu đề: `Chào bạn!` · Phụ đề: `Cho FoodWise biết tên của bạn để bắt đầu.`
  - Ô nhập: `Tên của bạn` (bắt buộc, **tối đa 30 ký tự**, không cần mật khẩu).
  - Nút chính: `Vào FoodWise`.
  - Hộp ghi chú bên dưới: `Tên chỉ lưu trên máy này, không cần mật khẩu và không gửi đi đâu.`
- **Luồng hoạt động**:
  - Lần đầu mở (chưa có tên) → vào màn Đăng nhập.
  - Nhập tên hợp lệ → lưu tên vào `localStorage`. Nếu ứng dụng còn trống dữ liệu → chuyển sang **Màn Chào mừng**; nếu đã có dữ liệu → chuyển sang **Tổng quan**.
  - Bấm `Đăng xuất` (cuối cột trái trên desktop / mục `Thêm` trên mobile): xóa trạng thái đăng nhập hiện tại nhưng **không xóa dữ liệu**.

---

### 3.2. Màn Chào mừng (Hình 2)
- **File**: `pages/auth.html`, `css/pages/auth.css`, `js/modules/auth/welcome.js`
- **Điều kiện hiển thị**: Khi ứng dụng còn trống dữ liệu.
- **Thành phần giao diện**:
  - Logo + `FoodWise` + tiêu đề `Chào mừng đến với FoodWise` + mô tả ngắn.
  - 3 nút lựa chọn:
    1. `Cất món đầu tiên vào tủ` (nút xanh chính) → mở Tủ lạnh / form thêm thực phẩm.
    2. `Dùng thử với dữ liệu mẫu` → nạp sẵn **8 món** và vài lần ghi nhận để làm quen (`js/data/sample-data.js`).
    3. `Khôi phục từ tệp sao lưu` → mở chọn tệp JSON để khôi phục dữ liệu cũ.
  - 2 ghi chú:
    - `Dữ liệu chỉ lưu trên thiết bị này. Hãy sao lưu thường xuyên.`
    - `Ngày bạn nhập chỉ để nhắc việc. FoodWise không đánh giá thực phẩm còn dùng được hay không.`

---

### 3.3. Trang Tổng quan & Báo cáo (Hình 3, Hình 4, Hình 17)
- **File**: `pages/dashboard.html`, `css/pages/dashboard.css`, `js/modules/dashboard/dashboard.js`, `js/modules/dashboard/report.js`

#### Phần A: Tổng quan (đầu trang)
- Header: `Tổng quan` + dòng chào `Chào [Tên] · [Thứ, dd/mm/yyyy]`.
- **Khối 1 — `Cần chú ý (n món)`**:
  - Phụ đề: `Hãy tự kiểm tra trước khi dùng.` + liên kết `Ngưỡng nhắc việc là gì?` (mở modal giải thích 6 mốc trạng thái).
  - Hiển thị các món thuộc 3 trạng thái ưu tiên: `Hết hạn hôm nay`, `Đã quá ngày ưu tiên`, `Cần sử dụng sớm`.
  - Mỗi dòng hiển thị: Tên món, nhãn trạng thái, số ngày còn/quá + số lượng còn lại.
  - Nút hành động trên từng dòng:
    - Thực phẩm nấu được: `Đề xuất món` (mở gợi ý món với nguyên liệu đó) + `Bỏ đi`.
    - Thực phẩm ăn liền (nhóm `Dùng ngay`, ví dụ sữa chua): `Dùng` + `Bỏ đi`.
- **Khối 2 — `Hôm nay ăn gì? Gợi ý từ tủ lạnh`**:
  - Liên kết `Xem thực đơn` → chuyển sang trang Thực đơn tuần.
  - Liệt kê các món nấu được từ đồ đang có trong tủ, kèm nhãn: `Đủ nguyên liệu` hoặc `Cần mua: [tên nguyên liệu thiếu]`.

#### Phần B: Báo cáo (kéo xuống dưới)
- Bộ lọc khoảng thời gian: `7 ngày`, `30 ngày`, `Tháng này`, `Tự chọn` (kèm dòng hiển thị khoảng ngày `dd/mm – dd/mm/yyyy`).
- **3 ô tóm tắt**:
  1. `Lần đã dùng` (đơn vị: lần ghi nhận)
  2. `Lần đã bỏ` (đơn vị: lần ghi nhận)
  3. `Nhóm bị bỏ nhiều nhất` (ví dụ: `Rau củ (1 lần)`)
- **2 biểu đồ thanh ngang**:
  1. `Số lần bỏ theo nhóm`
  2. `Số lần bỏ theo lý do`
- **Bảng `Chi tiết số lượng theo từng món`**:
  - Chia 2 bảng cạnh nhau (desktop) / xếp dọc (mobile): **`Đã bỏ`** và **`Đã dùng`**.
  - Cột: `Món` · `Số lượng`, dòng tổng cuối: `Cộng theo đơn vị`.
  - Quy tắc cộng đơn vị:
    - **`g` và `kg`** được cộng chung với nhau.
    - **`ml` và `lít`** được cộng chung với nhau.
    - **`quả`, `hộp`, `bó`...** giữ riêng từng đơn vị, không cộng gộp.
    - Tên món lưu theo tên lúc ghi nhận.
- Nút **`In báo cáo`** (hỗ trợ in ra giấy qua CSS `@media print` / `window.print()`).
- Ghi chú cách tính cuối báo cáo: đếm mỗi lần ghi nhận dùng/bỏ theo ngày ghi nhận trong khoảng đã chọn; ít lần bỏ đi hơn chưa chắc là lãng phí đã giảm vì có thể do ghi nhận ít hơn.

---

### 3.4. Trang Tủ lạnh (Hình 5)
- **File**: `pages/fridge.html`, `css/pages/fridge.css`, `js/modules/fridge/fridge.js`
- **Thành phần giao diện**:
  - Header: `Tủ lạnh`, phụ đề `X món trong tủ · Y món nên dùng sớm`, nút `+ Cất vào tủ` (máy tính) / `+ Thêm` (điện thoại).
  - Thanh tìm kiếm & bộ lọc:
    - `Tìm theo tên` (ô input)
    - `Nhóm: Tất cả` (select)
    - `Ngăn: Tất cả` (select: `Ngăn mát`, `Ngăn đông`, `Cửa tủ`)
    - `Sắp xếp: Ngày ưu tiên` (select)
  - Các nhóm danh sách:
    - **`NÊN DÙNG SỚM · X`** (xếp lên đầu)
    - **`CÒN LẠI · Y`**
    - **`Đã hết`** (cuối trang, chứa các món số lượng về `0`)
  - Mỗi dòng thực phẩm:
    - Tên món (bấm vào mở trang **Chi tiết thực phẩm**).
    - Hạn dùng (`Dùng trước dd/mm · còn/quá X ngày` hoặc `hôm nay`).
    - Dòng nhắc `Hãy tự kiểm tra trước khi dùng.` với món quá hạn / hết hạn hôm nay.
    - Cụm nút `- [số lượng đơn vị] +` để tăng/giảm nhanh số lượng.
  - Nút thanh nổi dưới cùng: `Tạo món ăn từ X nguyên liệu` → mở trang **Tạo món từ tủ lạnh**.

---

### 3.5. Hộp thoại Thêm / Sửa thực phẩm (Hình 6)
- **File**: `js/modules/fridge/food-form.js`, `js/components/modals.js`
- **Các trường dữ liệu**:
  - **Bắt buộc (4 ô)**:
    1. `Tên thực phẩm`
    2. `Nhóm` (có ghi chú: `Chọn "Dùng ngay" cho đồ ăn được luôn, không cần nấu: sữa chua, bánh, kẹo, đồ ăn nhanh...`)
    3. `Số lượng`
    4. `Đơn vị` (ví dụ: `kg`, `g`, `lít`, `ml`, `quả`, `hộp`, `bó`...)
  - **Tùy chọn**:
    - `Hạn trên bao bì` (bỏ trống → xếp vào `Không theo dõi ngày`, kèm lưu ý: `Ngày bạn nhập chỉ để nhắc việc.`).
    - Mục mở rộng `Thêm thông tin: ngày mua, ngăn, ghi chú`:
      - `Ngày mua`
      - `Ngăn` (`Ngăn mát`, `Ngăn đông`, `Cửa tủ`)
      - `Ghi chú`
- **Nút**: `Hủy`, `Lưu`.

---

### 3.6. Trang Chi tiết thực phẩm (Hình 7)
- **File**: `pages/food-detail.html`, `js/modules/fridge/food-detail.js`
- **Thành phần giao diện**:
  - Link `← Quay lại`.
  - Thẻ chính:
    - Tên món, nhãn trạng thái + số ngày (`Quá 1 ngày` / `Còn X ngày`), nhắc `Hãy tự kiểm tra trước khi dùng.`
    - Số lượng lớn: `Còn [số lượng] [đơn vị]`.
    - 2 nút hành động chính: `Dùng`, `Bỏ đi` (kèm thao tác `Sửa` và `Xóa` món).
  - 2 cột bên dưới (desktop) / xếp dọc (mobile):
    - **Khối `Thông tin`**: `Nhóm`, `Hạn trên bao bì` (`dd/mm/yyyy (do bạn nhập)`), `Ngày mua`, `Ngăn`, `Ghi chú`, `Cập nhật gần nhất`, link `Ngưỡng nhắc việc là gì?`.
    - **Khối `Lịch sử`**: Danh sách các lần ghi nhận dạng `dd/mm · Đã bỏ/Đã dùng · số lượng · lý do` + nút `Xóa ghi nhận` trên từng dòng.

---

### 3.7. Hộp thoại Ghi nhận đã dùng & Ghi nhận bỏ đi (Hình 8, Hình 9)
- **File**: `js/modules/fridge/usage-log.js`, `js/components/modals.js`
- **Quy tắc chung**: Số lượng ghi nhận phải **`> 0`** và **không vượt quá số lượng đang có** trong tủ.

#### Ghi nhận đã dùng (Hình 8)
- Tiêu đề: `Ghi nhận đã dùng: [Tên món]`, hiển thị nhãn trạng thái + `Còn lại: ...`.
- Ô `Số lượng đã dùng` + đơn vị + nút nhanh `Dùng hết`.
- `Ngày ghi nhận` (mặc định là hôm nay, cho phép chọn ngày trước đó).
- Nút `Hủy`, `Xác nhận` (tự trừ số lượng trong tủ và thêm vào lịch sử).

#### Ghi nhận bỏ đi (Hình 9)
- Tiêu đề: `Ghi nhận bỏ đi: [Tên món]`, hiển thị nhãn trạng thái + `Còn lại: ...`.
- Ô `Số lượng bỏ đi` + dropdown **đổi đơn vị** (ví dụ `kg` sang `g`, `lít` sang `ml`) + nút nhanh `Bỏ hết`.
- **`Lý do (bắt buộc)`** (radio, chọn 1 trong 5):
  1. `Hư hỏng`
  2. `Quá ngày ưu tiên`
  3. `Mua quá nhiều`
  4. `Không còn nhu cầu`
  5. `Lý do khác`
- `Ngày ghi nhận` (mặc định hôm nay, cho phép chọn ngày trước đó).
- Nút `Hủy`, `Xác nhận`.

---

### 3.8. Trang Tạo món từ tủ lạnh (Hình 10)
- **File**: `pages/cook-from-fridge.html`, `js/modules/recipes/cook-from-fridge.js`
- **Thành phần giao diện**:
  - Link `← Tủ lạnh`.
  - Tiêu đề: `Tạo món từ tủ lạnh` · phụ đề: `x/y nguyên liệu được chọn`.
  - Khối **`Dùng những nguyên liệu nào?`**:
    - Danh sách chip nguyên liệu có dấu tích để **chạm bỏ chọn / chọn lại**.
    - **Đồ nên dùng sớm đứng đầu và được ưu tiên**.
    - Ghi chú: `Chạm để bỏ hoặc chọn lại. Đồ nên dùng sớm đứng đầu và được ưu tiên. Gia vị coi như nhà đã có.`
  - Danh sách **`X món nấu được`**:
    - Mỗi thẻ hiển thị: loại món (`MÓN CANH`, `MÓN MẶN`, `MÓN RAU`), tên món, `Dùng từ tủ lạnh: ...`, dòng `Đủ nguyên liệu, không cần mua thêm` (hoặc nguyên liệu cần mua thêm).
    - Nút `+ Thêm vào hôm nay` (đưa món vào thực đơn ngày hôm nay).

---

### 3.9. Trang Món ăn (Hình 11)
- **File**: `pages/recipes.html`, `css/pages/recipes.css`, `js/modules/recipes/recipes.js`, `js/data/seed-recipes.js`
- **Thành phần giao diện**:
  - Header: `Món ăn`, phụ đề `X món · Y món cả nhà thích · tính cho Z người`, nút `+ Thêm món` (ghi món riêng của nhà mình).
  - Ô tìm kiếm: `Tìm món hoặc nguyên liệu (vd: gà, trứng)`.
  - Nhóm **`Nấu từ tủ lạnh`**: 2 thẻ `Dùng đồ trong tủ` (hiển thị số món) và `Chọn nguyên liệu` (hiển thị số nguyên liệu).
  - Nhóm **`Theo nguyên liệu chính`** (8 thẻ kèm số món):
    - `Gà` · `Heo` · `Bò` · `Cá` · `Tôm & hải sản` · `Trứng` · `Đậu phụ & nấm` · `Không thịt, cá`
  - Nhóm **`Theo loại món`** (3 thẻ kèm số món):
    - `Món mặn` · `Món rau` · `Món canh`

---

### 3.10. Trang Thực đơn tuần (Hình 12, Hình 13)
- **File**: `pages/meal-plan.html`, `css/pages/meal-plan.css`, `js/modules/meal-plan/meal-plan.js`
- **Thành phần giao diện**:
  - Header chuyển tuần: nút `<`, `Thực đơn tuần dd/mm – dd/mm` (`Tuần này`), nút `>`.
  - Dải chọn 7 ngày: `T2`, `T3`, `T4`, `T5`, `T6`, `T7`, `CN` (nổi bật ngày đang chọn và đánh dấu `Nay`).
  - Dòng thông tin ngày đang chọn (ví dụ `Thứ Sáu, 25/12 · Hôm nay`) và số người ăn (ví dụ `4 người`).
- **Trạng thái 1 — Tuần chưa có thực đơn (Hình 12)**:
  - Nút `+ Thêm món cho hôm nay`.
  - Thẻ `Tuần này chưa có thực đơn` + nút **`Tạo thực đơn tuần`**.
  - Logic tạo thực đơn: lập 7 ngày, mỗi ngày gồm **1 món mặn, 1 món rau, 1 món canh**; ưu tiên đồ đang có trong tủ (nhất là đồ sắp hết hạn) và tránh món thành viên trong gia đình kiêng/dị ứng.
- **Trạng thái 2 — Tuần đã có thực đơn (Hình 13)**:
  - Thẻ món cho từng loại (`MÓN MẶN`, `MÓN RAU`, `MÓN CANH`): tên món, danh sách nguyên liệu, dòng `Đủ nguyên liệu trong tủ` hoặc `Cần mua: ...`, và nút **mũi tên đổi món (`⇄`)** cạnh mỗi món.
  - Nút `+ Thêm món cho hôm nay`.
  - Nút cam nổi bật: `Danh sách đi chợ · còn X món` → chuyển sang trang Đi chợ.
  - Nút `Tạo lại thực đơn cả tuần`.

---

### 3.11. Trang Đi chợ (Hình 14)
- **File**: `pages/shopping.html`, `css/pages/shopping.css`, `js/modules/shopping/shopping.js`
- **Logic sinh danh sách**: Tự động lập từ thực đơn tuần và **đã trừ đồ đang có trong tủ**. Gia vị (nước mắm, muối, đường, tỏi...) coi như nhà đã có.
- **Thành phần giao diện**:
  - Header: `Đi chợ`, phụ đề `Tính cho X người`, nút `Chia sẻ` (sao chép/gửi danh sách cho người đi chợ).
  - Thanh chuyển tuần `<` `dd/mm – dd/mm/yyyy` `>` kèm link `Xem thực đơn tuần này`.
  - Thanh tiến độ: `X / Y đã mua` · `còn Z món`.
  - 2 tab lọc: `Tất cả (Y)` và `Còn phải mua (Z)`.
  - Danh sách gom nhóm theo nhóm thực phẩm (ví dụ `CÁ & HẢI SẢN`, `ĐỒ UỐNG`), kèm tiến độ nhỏ mỗi nhóm (`2/3 đã mua`).
  - Mỗi dòng nguyên liệu: checkbox đã mua, tên, số lượng, món ăn cần dùng + thứ (`T4`, `T6`, `CN`...).
  - Khi **đã tích mua** một món → hiện nút **`Cất vào tủ`** ngay dưới món đó để thêm nhanh vào Tủ lạnh.

---

### 3.12. Trang Gia đình (Hình 15)
- **File**: `pages/family.html`, `css/pages/family.css`, `js/modules/family/family.js`
- **Thành phần giao diện**:
  - Header: `Gia đình`, phụ đề giải thích (nếu chưa thêm ai thì mặc định tính khẩu phần cho **4 người**).
  - Khối `Thành viên` + nút `+ Thêm thành viên`.
  - Danh sách thành viên kèm các nguyên liệu không ăn được / dị ứng (để thực đơn tự tránh).
  - Trạng thái trống: `Chưa có thành viên nào. Thêm thành viên để thực đơn tránh món người trong nhà không ăn được.`
  - Hộp lưu ý: `Chỉ lưu tên gọi và các ô bạn tích, ngay trên máy này. FoodWise chỉ giúp tránh món khi lên thực đơn, không thay lời khuyên của bác sĩ. Luôn kiểm tra nguyên liệu khi nấu cho người bị dị ứng.`

---

### 3.13. Trang Dữ liệu (Hình 16)
- **File**: `pages/data.html`, `css/pages/data.css`, `js/modules/data/data.js`, `js/modules/data/metrics.js`, `js/core/storage.js`
- **Thành phần giao diện**:
  - Header: `Dữ liệu`, nút `+ Thêm thực phẩm`.
  - Banner: `Dữ liệu chỉ lưu trên trình duyệt của thiết bị này. Hãy sao lưu thường xuyên.`
  - 2 thẻ chức năng chính:
    - **`Sao lưu`**: Nút `Tải tệp sao lưu` → tải toàn bộ thực phẩm, nhật ký, thực đơn, gia đình, món riêng và số liệu thử nghiệm thành 1 tệp JSON.
    - **`Khôi phục`**: Nút `Chọn tệp sao lưu...` → **thay thế toàn bộ dữ liệu hiện tại**. Tệp không đúng cấu trúc phải **bị từ chối** và báo lỗi rõ ràng.
  - **`Số liệu thử nghiệm`** (tự đếm trên máy, không gửi đi đâu, đi kèm trong tệp sao lưu):
    - `Số thực phẩm đã nhập`
    - `Số lần xem cảnh báo`
    - `Số lần ghi nhận đã dùng`
    - `Số lần ghi nhận bỏ đi`
  - **`Dữ liệu mẫu`**: chỉ hiện khi ứng dụng còn trống; nút `Nạp dữ liệu mẫu`.
  - **`Đặt lại từ đầu`**: xóa toàn bộ thực phẩm, ghi nhận, thực đơn, danh sách đi chợ, món nhà mình, gia đình và tên đăng nhập trên máy này (nên cảnh báo sao lưu trước khi bấm).

---

### 3.14. Mục Thêm trên điện thoại (Hình 18)
- **File**: `pages/more.html`, `js/components/navigation.js`
- **Thành phần giao diện**:
  - Header có logo `FoodWise` + nút `+ Thêm thực phẩm`.
  - 3 thẻ điều hướng (kèm mũi tên `>`):
    - `Tủ lạnh` — *Đồ đang có trong tủ, cất thêm, ghi dùng hoặc bỏ đi*
    - `Gia đình` — *Thành viên, khẩu vị và dị ứng của từng người*
    - `Dữ liệu` — *Sao lưu, khôi phục, dữ liệu mẫu*
  - Thẻ tài khoản: `[Icon người] [Tên người dùng]` · nút `Đăng xuất`.

---

## 4. Gợi ý cấu trúc dữ liệu (`localStorage`)

Các thành viên cần thống nhất chung 1 key và format JSON để xuất/nhập sao lưu đồng bộ:

```js
// Ví dụ cấu trúc tổng lưu trong localStorage
{
  userName: "",          // string | null (tối đa 30 ký tự)
  foodItems: [           // Thực phẩm trong tủ lạnh
    {
      id: "",
      name: "",
      group: "",         // Ví dụ: "Rau củ", "Thịt", "Dùng ngay"...
      quantity: 0,
      unit: "",          // Ví dụ: "kg", "g", "lít", "ml", "hộp", "quả", "bó"
      expiryDate: "",    // Optional (YYYY-MM-DD)
      purchasedDate: "", // Optional (YYYY-MM-DD)
      compartment: "",   // Optional: "Ngăn mát" | "Ngăn đông" | "Cửa tủ"
      note: "",          // Optional
      updatedAt: ""
    }
  ],
  logs: [                // Nhật ký đã dùng / bỏ đi
    {
      id: "",
      foodItemId: "",
      foodName: "",      // Tên món lúc ghi nhận
      group: "",
      action: "consumed", // "consumed" | "discarded"
      quantity: 0,
      unit: "",
      reason: "",        // Bắt buộc khi action === "discarded"
      loggedDate: ""     // YYYY-MM-DD
    }
  ],
  customRecipes: [],     // Món riêng gia đình tự thêm
  weeklyPlans: {},       // Thực đơn theo tuần { [weekStart]: { [date]: [dishIds] } }
  shoppingChecked: {},   // Trạng thái đã mua theo tuần
  familyMembers: [],     // [{ id, name, disliked: [], allergies: [] }]
  metrics: {
    itemsEntered: 0,
    alertsViewed: 0,
    consumedLogs: 0,
    discardedLogs: 0
  }
}
```

---

## 5. Checklist kiểm tra trước khi ghép code cả nhóm

- [ ] Toàn bộ dữ liệu lưu ở `localStorage`, không dùng server hay API ngoài.
- [ ] Mọi thực phẩm không nhập hạn đều vào `Không theo dõi ngày`.
- [ ] Cộng báo cáo đúng quy tắc đơn vị (`g + kg`, `ml + lít`, các đơn vị khác để riêng).
- [ ] Ghi nhận đã dùng / bỏ đi chặn số lượng `<= 0` và `> số đang có`.
- [ ] Bỏ đi bắt buộc chọn 1 trong 5 lý do; hỗ trợ đổi đơn vị (`kg ↔ g`, `lít ↔ ml`).
- [ ] Đăng xuất không làm mất dữ liệu; chỉ **Đặt lại từ đầu** mới xóa hết.
- [ ] Khôi phục tệp JSON sai cấu trúc phải bị từ chối, không làm hỏng dữ liệu đang có.
- [ ] Mọi trang hoạt động tốt trên cả màn hình máy tính (sidebar trái) và điện thoại (thanh dưới + mục `Thêm`).
