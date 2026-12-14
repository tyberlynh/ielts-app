# IELTS 6.5: luyện IELTS Academic trên điện thoại

Web app (PWA) tối ưu cho iPhone: thêm vào màn hình chính là dùng như app, chạy được offline.

## Có gì bên trong
- **Hôm nay**: lộ trình 12 tuần (Xây nền → Luyện kỹ năng → Luyện đề), mỗi ngày 30–60 phút
- **Từ vựng**: Academic Word List (570 từ) + ~200 collocation theo 13 chủ đề, ôn bằng spaced repetition
- **Reading**: 5 bài kiểu Academic (TFNG, Headings, Matching, Completion, MCQ) có giải thích tiếng Việt
- **Listening**: Part 1–4, iPhone đọc kịch bản bằng giọng tiếng Anh, có transcript nghe lại từng dòng
- **Writing**: 6 đề Task 1 (line, bar, pie, table, process, map) + 24 đề Task 2, checklist tự chấm, AI chấm bằng Claude
- **Speaking**: 14 chủ đề Part 1, 16 cue card Part 2 kèm Part 3, bấm giờ, ghi âm, AI chấm transcript
- **Cẩm nang**: format đề, chiến thuật từng kỹ năng, band descriptors tóm tắt, ngữ pháp trọng tâm

Toàn bộ bài đọc, bài nghe và đề bài đều do app tự biên soạn theo format IELTS, không sao chép đề thi có bản quyền.

## AI chấm bài
Nhập Anthropic API key trong **Cài đặt**. Key chỉ lưu trên máy và chỉ được gửi tới `api.anthropic.com` khi bấm chấm bài.

## Phát triển
Không cần bước build. Sau khi sửa file, chạy `node tools/build-sw.mjs` để cập nhật cache offline.

- `vendor/anthropic.mjs`: bản bundle trình duyệt của `@anthropic-ai/sdk` (esbuild)
- `tools/make-icons.cjs`: tạo icon bằng Playwright
