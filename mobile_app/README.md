# HƯỚNG DẪN CÀI ĐẶT & SỬ DỤNG APP CHẤM THI QM 2025 (HCMUE - v2.0)
**Trường Đại học Sư phạm TP. Hồ Chí Minh**

---

## ⚡ Cách 1: Cài Đặt Trực Tiếp 1 Chạm (PWA - Khuyên dùng cho cả Samsung, Android & iPhone)

> **Lưu ý quan trọng**: Nếu bạn nhận đường link qua **Zalo** hoặc **Messenger**, hãy bấm dấu `⋯` góc trên phải → chọn **"Mở bằng trình duyệt" (Chrome trên Android/Samsung, hoặc Safari trên iPhone)** trước khi cài.

1. **Trên Samsung / Android (Chrome, Samsung Internet)**:
   - Mở trang `/chamthi` → vào tab **"📲 Tải App Điện Thoại"**.
   - Bấm nút **"⚡ Cài App Trực Tiếp 1 Chạm"** → xác nhận **Cài đặt**.
   - Icon **Chấm Thi QM2025** xuất hiện ngay trên màn hình chính, chạy toàn màn hình và không bị cảnh báo bảo mật Play Protect.

2. **Trên iPhone / iPad (Safari)**:
   - Mở đường link trên trình duyệt **Safari**.
   - Bấm nút **Chia sẻ (Share)** (biểu tượng ô vuông có mũi tên lên ở thanh dưới cùng).
   - Chọn **"Thêm vào MH chính"** (*Add to Home Screen*) → bấm **Thêm**.

---

## 📦 Cách 2: Cài Đặt File `.APK` Offline Độc Lập (Dành cho Android / Samsung)

Dự án đi kèm bộ mã nguồn Native Android chuẩn tại `mobile_app/android_native/` và quy trình **GitHub Actions** (`.github/workflows/build-apk.yml`) tự động đóng gói toàn bộ mã nguồn + thư viện OpenCV/Excel/PDF vào bên trong file `.apk` đã ký số V1+V2:

- **Link tải trực tiếp bản mới nhất**:
  `https://github.com/MinhLFC/tnphet/releases/latest/download/qm2025-chamthi-hcmue.apk`
- Chạy **Offline 100%** ngay cả khi điện thoại tắt hoàn toàn Wifi/4G.
- Hỗ trợ trực tiếp Camera OMR, chọn nhiều ảnh chấm hàng loạt và xuất/chia sẻ file Excel `.xlsx` / PDF `.pdf` sang Zalo, Google Drive.
