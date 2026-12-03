# CSS Studio

Học CSS bằng thí nghiệm trực quan và luyện tập theo trò chơi, không cần đăng nhập.

**Mở web: [ktzung.github.io/css-studio](https://ktzung.github.io/css-studio/)**

- 24 bài học về Selector, Properties, Layout; 562 mục tra cứu thuộc tính, 220 thí nghiệm trực quan.
- 6 dự án mẫu gồm 24 bước; 120 challenges gồm 12 bài dựng giao diện và 108 bài sửa lỗi.
- Ngân hàng 252 câu trắc nghiệm (180 câu có mã) và 108 nhiệm vụ sửa CSS.
- Mỗi lượt Olympia, Triệu phú CSS, CSS cứu hộ có 30 câu hoặc nhiệm vụ, chọn ngẫu nhiên không lặp và trộn đáp án.
- Olympia chia vòng 6–8–8–8. Triệu phú có 30 bậc, mốc an toàn sau câu 10 và 20; trả lời sai kết thúc sớm lượt chơi.
- CSS cứu hộ có một cửa sổ mã với tab HTML/CSS, tô màu cú pháp và định dạng; giao diện mẫu đặt cạnh kết quả. Các bài responsive được kiểm tra ở nhiều kích thước.

## Luyện tập và nộp bài

GitHub Pages là bản **luyện tập**. Kết quả chỉ ở trong bộ nhớ của phiên trình duyệt, không gửi cho giảng viên. Chỉ trạng thái hoàn thành bài học được lưu cục bộ.

Nút **Nộp bài có lưu** mở [hệ thống nộp bài hiện có](https://css-studio-hoc-va-thi-2026.hieu-ta-chi-7423.chatgpt.site/#kiem-tra). Hệ thống đó giữ luật cũ: Olympia 16 câu, Triệu phú 15 câu và đề sửa CSS theo lựa chọn. Dữ liệu nộp bài nằm ở máy chủ riêng; chỉ giảng viên được cấp quyền có thể xem và xuất dữ liệu tại [khu vực giảng viên](https://css-studio-hoc-va-thi-2026.hieu-ta-chi-7423.chatgpt.site/giang-vien).

Kho công khai này chỉ chứa học liệu và mã giao diện. Không chứa cơ sở dữ liệu sinh viên, mã truy cập hay cấu hình bí mật của máy chủ.

## Chạy và kiểm tra

Cần Node.js 20+ và Python 3 khi dùng máy chủ xem thử.

```sh
npm ci
npm test
npm run build
python3 -m http.server 5180
```

Mở `http://localhost:5180/docs/`. `npm run dev` cũng dựng và mở máy chủ tại cổng 5180.

`web/` chứa học liệu và ứng dụng; `src/` chứa mã nguồn trình soạn thảo CodeMirror; `scripts/build-pages.mjs` dựng thư mục `docs/`. HTML được thụt khối bằng Prettier. Đường dẫn tài nguyên tương đối hỗ trợ project Pages `/css-studio/`.

Kiểm tra tự động bao gồm đề 30 câu cho mọi chế độ/chủ đề, mức độ khó, trộn không lặp, đổi câu, điểm số, thời gian, từ khóa Olympia, mốc an toàn và rubric. Kiểm chứng trình duyệt đã chạy 144 bài dự án/challenges, kiểm tra mã ban đầu không đạt và lời giải mẫu đạt.

## Cập nhật GitHub Pages

GitHub Pages phục vụ nhánh `main`, thư mục `/docs`. Sau khi sửa mã nguồn:

```sh
npm ci
npm test
npm run build
git add web src scripts data qa docs package.json package-lock.json pages.config.json README.md
git commit -m "feat: update CSS Studio learning content"
git push origin main
```

Không đưa dữ liệu nộp bài hoặc mã bí mật vào kho công khai. `pages.config.json` chỉ chứa URL công khai của hệ thống nộp bài. Dữ liệu thuộc tính MDN đã ghim trong `data/mdn/`, gồm nguồn gốc và giấy phép CC0-1.0. Các thư viện bên thứ ba giữ thông báo giấy phép trong bản đóng gói.
