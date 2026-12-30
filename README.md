# FoodWise — Khung thư mục rỗng (HTML / CSS / JS thuần)

Khung cấu trúc rỗng chưa có giao diện hay logic, xây dựng theo tài liệu hướng dẫn sử dụng FoodWise để phân chia đầu việc cho các thành viên.

- **Tài liệu đặc tả màn hình & chức năng chi tiết (`.md`)**: [FOODWISE_SPEC.md](./FOODWISE_SPEC.md)
- **Tài liệu PDF gốc**: `public/assets/aistudio/Hu_o__ng_da__n_su___du_ng_FoodWise_Website_76fce985.pdf`

## Cấu trúc thư mục

```text
/
├── index.html                    # File HTML gốc (rỗng, chỉ gắn CSS/JS chính)
├── css/
│   ├── main.css                  # Import tổng hợp CSS
│   ├── base/
│   │   ├── reset.css             # Reset CSS cơ bản
│   │   └── variables.css         # Biến màu sắc, font chữ, khoảng cách
│   ├── layout/
│   │   └── app-shell.css         # Layout sidebar (máy tính) & thanh dưới (điện thoại)
│   ├── components/
│   │   └── common.css            # Nút bấm, input, card, modal, nhãn trạng thái
│   └── pages/
│       ├── auth.css              # Đăng nhập & Chào mừng
│       ├── dashboard.css         # Tổng quan & Báo cáo
│       ├── fridge.css            # Tủ lạnh & Chi tiết thực phẩm
│       ├── recipes.css           # Món ăn & Tạo món từ tủ lạnh
│       ├── meal-plan.css         # Thực đơn tuần
│       ├── shopping.css          # Đi chợ
│       ├── family.css            # Gia đình
│       └── data.css              # Dữ liệu
├── js/
│   ├── main.js                   # Điểm khởi chạy ứng dụng
│   ├── core/
│   │   ├── constants.js          # Nhóm thực phẩm, ngăn tủ, lý do bỏ, quy tắc nhắc việc
│   │   ├── storage.js            # localStorage, xuất / khôi phục tệp JSON
│   │   ├── router.js             # Điều hướng trang (desktop & mobile)
│   │   ├── state.js              # Trạng thái dùng chung
│   │   └── utils.js              # Xử lý ngày tháng, đổi đơn vị (g/kg, ml/lít)
│   ├── components/
│   │   ├── navigation.js         # Thanh điều hướng trái & thanh dưới mobile
│   │   └── modals.js             # Modal dùng chung
│   ├── data/
│   │   ├── seed-recipes.js       # Công thức món mặc định
│   │   └── sample-data.js        # Dữ liệu mẫu dùng thử
│   └── modules/
│       ├── auth/
│       │   ├── login.js          # Đăng nhập (chỉ nhập tên, tối đa 30 ký tự)
│       │   └── welcome.js        # Chào mừng (3 lựa chọn khởi đầu)
│       ├── dashboard/
│       │   ├── dashboard.js      # Cần chú ý & Hôm nay ăn gì
│       │   └── report.js         # Báo cáo & in báo cáo
│       ├── fridge/
│       │   ├── fridge.js         # Danh sách tủ lạnh, tìm, lọc, sắp xếp
│       │   ├── food-detail.js    # Chi tiết thực phẩm & lịch sử
│       │   ├── food-form.js      # Thêm / sửa thực phẩm
│       │   └── usage-log.js      # Ghi nhận đã dùng & bỏ đi
│       ├── recipes/
│       │   ├── recipes.js        # Sổ công thức & thêm món riêng
│       │   └── cook-from-fridge.js # Gợi ý món từ tủ lạnh
│       ├── meal-plan/
│       │   └── meal-plan.js      # Thực đơn tuần 7 ngày
│       ├── shopping/
│       │   └── shopping.js       # Danh sách đi chợ, tiến độ, chia sẻ
│       ├── family/
│       │   └── family.js         # Thành viên, khẩu phần, dị ứng
│       └── data/
│           ├── data.js           # Sao lưu, khôi phục, nạp dữ liệu mẫu, đặt lại
│           └── metrics.js        # Số liệu thử nghiệm cục bộ
├── pages/
│   ├── auth.html
│   ├── dashboard.html
│   ├── fridge.html
│   ├── food-detail.html
│   ├── recipes.html
│   ├── cook-from-fridge.html
│   ├── meal-plan.html
│   ├── shopping.html
│   ├── family.html
│   ├── data.html
│   └── more.html
└── assets/
    ├── icons/
    └── images/
```

## Gợi ý phân chia đầu việc theo PDF

1. **Khung chung & Core**: `index.html`, `css/base/*`, `css/layout/*`, `css/components/*`, `js/core/*`, `js/components/*`, `pages/more.html`.
2. **Đăng nhập, Chào mừng & Dữ liệu**: `pages/auth.html`, `pages/data.html`, `css/pages/auth.css`, `css/pages/data.css`, `js/modules/auth/*`, `js/modules/data/*`, `js/data/sample-data.js`.
3. **Tủ lạnh & Ghi nhận dùng/bỏ**: `pages/fridge.html`, `pages/food-detail.html`, `css/pages/fridge.css`, `js/modules/fridge/*`.
4. **Tổng quan & Báo cáo**: `pages/dashboard.html`, `css/pages/dashboard.css`, `js/modules/dashboard/*`.
5. **Món ăn & Nấu từ tủ lạnh**: `pages/recipes.html`, `pages/cook-from-fridge.html`, `css/pages/recipes.css`, `js/modules/recipes/*`, `js/data/seed-recipes.js`.
6. **Thực đơn, Đi chợ & Gia đình**: `pages/meal-plan.html`, `pages/shopping.html`, `pages/family.html`, `css/pages/meal-plan.css`, `css/pages/shopping.css`, `css/pages/family.css`, `js/modules/meal-plan/*`, `js/modules/shopping/*`, `js/modules/family/*`.
