# Website Vệ Sinh Công Nghiệp Tiến Lộc

Website giới thiệu dịch vụ của **CÔNG TY TNHH KINH DOANH THƯƠNG MẠI VÀ DỊCH VỤ TIẾN LỘC**.

## Cấu trúc

```
index.html          ← trang web (được sinh tự động, KHÔNG sửa trực tiếp)
data/site-data.js   ← toàn bộ nội dung: số điện thoại, dịch vụ, ảnh, hỏi đáp...
css/style.css       ← giao diện
js/main.js          ← tương tác: menu, thư viện ảnh, form
build/build.js      ← script sinh index.html từ dữ liệu
build.bat           ← bấm đúp để chạy build trên Windows
img/                ← ảnh, video, logo
```

## Cập nhật nội dung

1. Sửa `data/site-data.js`.
2. Bấm đúp `build.bat` (hoặc chạy `node build/build.js`). Cần cài [Node.js](https://nodejs.org).
3. Mở `index.html` để xem, rồi commit và push lên GitHub.

## Khi có tên miền

Điền tên miền vào `seo.siteUrl` trong `data/site-data.js` rồi chạy build lại để tạo `sitemap.xml` và đường dẫn chuẩn SEO.
