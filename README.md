# kinbox.duconmang.io.vn

Trang giới thiệu **Kín Inbox** — ứng dụng nhắn tin mã hóa đầu-cuối, từ máy tới máy (Android & iPhone).
Trang tĩnh trong `site/` (HTML/CSS, không cần build khi xuất bản), GitHub Actions đẩy lên GitHub Pages mỗi lần push vào `main`.

- Tiếng Anh ở `/`, tiếng Việt ở `/vi/`; chính sách quyền riêng tư ở `/privacy/` và `/vi/privacy/`. Giữ thẻ `hreflang` và `site/sitemap.xml` khớp khi thêm trang.
- Màn hình app trong khung điện thoại được dựng lại bằng HTML/CSS theo design system Paper & Ink của app (`src/screens.mjs`), không phải ảnh chụp.
- Font tự phục vụ (Be Vietnam Pro, Bricolage Grotesque, Plus Jakarta Sans, JetBrains Mono — SIL OFL qua Fontsource), không gọi Google Fonts.
- Tên miền khai báo trong `site/CNAME`. DNS: bản ghi `CNAME kinbox → duconmang-io.github.io`.

## Sửa nội dung

Nội dung hai thứ tiếng nằm cạnh nhau trong `src/build.mjs` (`T('tiếng Việt', 'English')`). Sửa xong thì sinh lại trang:

```bash
npm i qrcode            # một lần (hoặc dùng NODE_PATH trỏ tới node_modules có qrcode)
node src/build.mjs      # ghi site/index.html, site/vi/, site/privacy/, site/vi/privacy/, 404, sitemap
node src/fonts.mjs      # (khi đổi font) chép woff2 + sinh site/assets/fonts/fonts.css
node src/og.mjs         # (khi đổi ảnh chia sẻ) Satori → site/assets/og.jpg
```

Xem thử: `python -m http.server 8000 -d site`.

Video giới thiệu (`site/assets/video/`) được dựng bằng Remotion trong `~/video-kit/projects/kin-inbox-60s`.
