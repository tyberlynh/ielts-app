// "Cẩm nang" articles (Vietnamese). Body is trusted HTML authored for this app.

export const GUIDE = [
{
  id: 'overview', icon: '🧭', title: 'Tổng quan đề thi IELTS Academic', sub: 'Cấu trúc, thời gian, cách tính điểm',
  body: `
<p>IELTS Academic có 4 kỹ năng, tổng thời gian khoảng <b>2 giờ 45 phút</b>. Từ năm 2026, IDP và British Council chuyển dần sang <b>thi trên máy tính</b> ở hầu hết các nước. Format đề và cách chấm <b>không đổi</b>, chỉ khác là bạn gõ phím thay vì viết tay.</p>
<table class="data"><tr><th>Kỹ năng</th><th>Thời gian</th><th>Nội dung</th></tr>
<tr><td>Listening</td><td>~30 phút</td><td>4 part, 40 câu. Nghe <b>1 lần duy nhất</b></td></tr>
<tr><td>Reading</td><td>60 phút</td><td>3 bài đọc học thuật, 40 câu</td></tr>
<tr><td>Writing</td><td>60 phút</td><td>Task 1 (≥150 từ, ~20 phút) + Task 2 (≥250 từ, ~40 phút)</td></tr>
<tr><td>Speaking</td><td>11–14 phút</td><td>Phỏng vấn trực tiếp với giám khảo, 3 part</td></tr></table>
<h3>Cách tính điểm</h3>
<ul>
<li>Listening và Reading: số câu đúng trên 40 được quy ra band. Muốn đạt <b>6.5</b> thì cần khoảng <b>26–29/40</b> ở Listening và <b>27–29/40</b> ở Reading.</li>
<li>Writing và Speaking: chấm theo 4 tiêu chí, mỗi tiêu chí chiếm 25%. Task 2 có trọng số gấp đôi Task 1.</li>
<li>Overall = trung bình 4 kỹ năng, làm tròn tới 0.5 gần nhất (ví dụ 6.25 → 6.5, 6.125 → 6.0).</li>
</ul>
<h3>Mục tiêu hợp lý cho 6.5</h3>
<p>Người Việt thường mạnh Reading và Listening hơn, yếu Writing và Speaking. Bạn có thể nhắm <b>L 7.0 · R 7.0 · W 6.0 · S 6.0</b>, trung bình 6.5. Hai kỹ năng nghe và đọc "gánh" cho hai kỹ năng nói và viết.</p>
<p class="muted">Thi trên máy tính có thêm tuỳ chọn <b>One Skill Retake</b>: thi lại một kỹ năng nếu chưa đạt (tuỳ nơi có hay không). Kiểm tra trên trang IDP hoặc British Council Việt Nam trước khi đăng ký.</p>`,
},
{
  id: 'plan', icon: '🗓️', title: 'Lộ trình 12 tuần: 5.0 → 6.5', sub: 'Mỗi ngày 30–60 phút trên điện thoại',
  body: `
<p>Lộ trình chia làm 3 giai đoạn. Tab <b>Hôm nay</b> tự giao bài theo tuần bạn đang học, tính từ ngày bắt đầu đặt trong Cài đặt.</p>
<h3>Tuần 1–4 · Xây nền</h3>
<ul><li>Mỗi ngày 15 từ mới + ôn từ đến hạn (AWL nhóm 1–3, ngôn ngữ Task 1)</li>
<li>Làm quen từng dạng câu hỏi Reading/Listening, chưa cần bấm giờ, đọc kỹ phần giải thích</li>
<li>Writing: học cấu trúc bài, viết từng đoạn (mở bài, overview)</li>
<li>Speaking Part 1: trả lời 2–4 câu, có lý do và ví dụ</li></ul>
<h3>Tuần 5–8 · Luyện kỹ năng</h3>
<ul><li>Reading/Listening bấm giờ, ghi lại lỗi sai theo từng dạng câu hỏi</li>
<li>Viết trọn bài Task 1 và Task 2 mỗi tuần, tự chấm theo checklist rồi cho AI chấm</li>
<li>Speaking Part 2 nói đủ 2 phút, Part 3 trả lời có giải thích + ví dụ</li></ul>
<h3>Tuần 9–12 · Luyện đề</h3>
<ul><li>Làm đề trọn bộ trong điều kiện thi thật (nghe 1 lần, đọc 60 phút)</li>
<li>Viết bài dưới áp lực thời gian: Task 1 20 phút, Task 2 40 phút</li>
<li>Ôn lại những lỗi lặp lại nhiều nhất trong phần Tiến độ</li></ul>
<p><b>Nguyên tắc vàng:</b> học đều mỗi ngày tốt hơn học dồn cuối tuần. Ôn từ vựng theo lịch lặp lại ngắt quãng (spaced repetition) giúp nhớ lâu gấp nhiều lần học nhồi (xem bài Reading "The Science of Forgetting").</p>`,
},
{
  id: 'listening', icon: '🎧', title: 'Chiến thuật Listening', sub: 'Bẫy thường gặp & cách tránh',
  body: `
<h3>4 phần của bài nghe</h3>
<ul><li><b>Part 1</b>: hội thoại đời thường (đặt phòng, đăng ký…), chủ yếu điền form. Phần dễ nhất, cố gắng đúng 9–10/10.</li>
<li><b>Part 2</b>: một người nói (giới thiệu địa điểm, sự kiện). Thường có trắc nghiệm, bản đồ, nối.</li>
<li><b>Part 3</b>: 2–4 người thảo luận học thuật. Khó vì nhiều ý kiến trái chiều.</li>
<li><b>Part 4</b>: bài giảng, điền ghi chú. Từ vựng học thuật nhiều, tốc độ đều.</li></ul>
<h3>Trước khi nghe</h3>
<ul><li>Đọc trước câu hỏi, <b>gạch chân từ khóa</b> và đoán loại từ cần điền (số, tên, danh từ số nhiều…).</li>
<li>Đọc giới hạn từ: "ONE WORD AND/OR A NUMBER" thì viết 2 từ là sai.</li></ul>
<h3>Những bẫy kinh điển</h3>
<ul><li><b>Đổi ý</b>: "I'll come at 10… actually, 10 is full, so 11.15". Đáp án luôn là thông tin <b>cuối cùng</b>.</li>
<li><b>Paraphrase</b>: đề viết "colleague", băng nói "someone I work with". Đừng chờ nghe đúng từ trong đề.</li>
<li><b>Đánh vần & số</b>: luyện bảng chữ cái tiếng Anh (A/E/I, G/J, double L…) và số dễ nhầm (13/30, 15/50).</li>
<li><b>Số nhiều</b>: thiếu "s" là mất điểm (towels, cats).</li></ul>
<h3>Luyện tập hiệu quả trên app</h3>
<ol><li>Lần 1: làm như thi thật, không xem transcript.</li>
<li>Chấm điểm và đọc giải thích từng câu sai.</li>
<li>Nghe lại từng câu (bấm vào dòng transcript), chép chính tả đoạn mình nghe sai. Đây là cách tăng band nhanh nhất.</li></ol>
<p class="muted">Giọng đọc trong app là giọng máy của iPhone. Bạn nên tải giọng tiếng Anh chất lượng cao (Cài đặt iPhone → Trợ năng → Nội dung được đọc → Giọng nói → English → chọn giọng "Nâng cao"). Ngoài ra nên nghe thêm audio thật trong sách Cambridge IELTS.</p>`,
},
{
  id: 'reading', icon: '📖', title: 'Chiến thuật Reading theo dạng câu hỏi', sub: 'TFNG, Headings, Matching, Completion…',
  body: `
<h3>Phân bổ thời gian</h3>
<p>3 bài × 20 phút. Không dừng quá 2 phút ở một câu: đoán, đánh dấu rồi làm tiếp. Bài 3 khó nhất, đừng để còn ít hơn 20 phút cho nó.</p>
<h3>TRUE / FALSE / NOT GIVEN</h3>
<ul><li><b>TRUE</b>: bài đọc nói cùng ý (thường bằng từ đồng nghĩa).</li>
<li><b>FALSE</b>: bài đọc nói <b>ngược lại</b> (larger ≠ smaller, never proved ≠ proved).</li>
<li><b>NOT GIVEN</b>: bài <b>không có thông tin</b> để kết luận. Đừng dùng hiểu biết của bạn.</li>
<li>Câu hỏi đi theo thứ tự bài đọc. Để ý từ "hạn định" như all/some/always/only/most: chúng thường quyết định đáp án.</li></ul>
<h3>Matching Headings</h3>
<ul><li>Làm <b>trước tiên</b> vì nó giúp hiểu bố cục bài.</li>
<li>Đọc câu đầu + câu cuối mỗi đoạn để tìm <b>ý chính</b>. Heading nói về ý chính của cả đoạn, không phải một chi tiết.</li>
<li>Cẩn thận heading có từ "lặp" y hệt từ trong đoạn: thường là bẫy.</li></ul>
<h3>Matching Information (đoạn nào chứa…)</h3>
<ul><li>Thông tin cần tìm thường là chi tiết nhỏ, <b>không theo thứ tự</b>. Nên làm sau cùng, khi đã quen bài.</li>
<li>Xác định loại thông tin: "a comparison", "a reason", "an example", "a description of a study"…</li></ul>
<h3>Sentence / Summary / Note Completion</h3>
<ul><li>Đoán loại từ cần điền, scan từ khóa (tên riêng, số, năm).</li>
<li>Chép <b>đúng chính tả</b> từ trong bài, đúng giới hạn số từ.</li></ul>
<h3>Multiple Choice</h3>
<ul><li>Đọc câu hỏi (chưa đọc đáp án), tìm đoạn liên quan, rồi so từng đáp án với bài.</li>
<li>Đáp án sai thường có từ giống bài nhưng nghĩa khác, hoặc đúng nhưng không trả lời câu hỏi.</li></ul>`,
},
{
  id: 'task1', icon: '📊', title: 'Writing Task 1: cấu trúc 4 đoạn', sub: 'Biểu đồ, bảng, quy trình, bản đồ',
  body: `
<h3>Cấu trúc an toàn cho band 6.5–7</h3>
<ol><li><b>Introduction</b> (1 câu): paraphrase đề. <i>The graph shows…</i> → <i>The line graph compares the proportion of… between… and…</i></li>
<li><b>Overview</b> (2 câu): 2 đặc điểm nổi bật nhất, <b>không có số liệu</b>. Thiếu overview thì Task Achievement khó vượt 5.</li>
<li><b>Body 1</b>: nhóm số liệu thứ nhất, có so sánh.</li>
<li><b>Body 2</b>: nhóm số liệu thứ hai, có so sánh.</li></ol>
<h3>Mẹo theo dạng</h3>
<ul><li><b>Line/Bar có thời gian</b>: mô tả xu hướng (tăng/giảm/dao động), điểm đầu, điểm cuối, đỉnh, đáy.</li>
<li><b>Pie/Table</b>: so sánh lớn nhất/nhỏ nhất, nhóm các mục giống nhau.</li>
<li><b>Process</b>: dùng <b>bị động</b> (is collected, are washed) và từ nối trình tự (first, then, after that, finally). Overview: số bước, bắt đầu và kết thúc.</li>
<li><b>Map</b>: dùng thì quá khứ đơn và hiện tại hoàn thành (was replaced by, has been converted into), chỉ hướng (to the north of, next to).</li></ul>
<h3>Lỗi hay gặp</h3>
<ul><li>Liệt kê toàn bộ số liệu mà không so sánh.</li>
<li>Đưa ý kiến cá nhân hoặc giải thích nguyên nhân (Task 1 chỉ <b>mô tả</b>).</li>
<li>Viết sai thì (dữ liệu quá khứ phải dùng quá khứ đơn).</li></ul>
<p>Học bộ từ <b>"Ngôn ngữ biểu đồ (Task 1)"</b> trong tab Từ vựng trước tiên.</p>`,
},
{
  id: 'task2', icon: '✍️', title: 'Writing Task 2: dạng bài & dàn ý', sub: '5 dạng đề + mẫu câu',
  body: `
<h3>Bố cục 4 đoạn (~270–300 từ)</h3>
<ol><li><b>Mở bài</b> (2–3 câu): paraphrase đề + <b>thesis</b> (trả lời trực tiếp câu hỏi).</li>
<li><b>Thân bài 1</b>: câu chủ đề → giải thích → ví dụ cụ thể.</li>
<li><b>Thân bài 2</b>: như trên.</li>
<li><b>Kết bài</b> (2 câu): nhắc lại quan điểm, không thêm ý mới.</li></ol>
<h3>5 dạng đề và cách trả lời</h3>
<table class="data">
<tr><th>Dạng</th><th>Phải làm</th></tr>
<tr><td>To what extent do you agree?</td><td>Nêu rõ mức độ đồng ý ngay ở mở bài và giữ nguyên lập trường đến hết bài</td></tr>
<tr><td>Discuss both views + opinion</td><td>Mỗi thân bài một quan điểm, nói ý kiến mình ở mở bài và kết bài</td></tr>
<tr><td>Advantages outweigh disadvantages?</td><td>Phải trả lời bên nào lớn hơn, không chỉ liệt kê</td></tr>
<tr><td>Causes / Problems + Solutions</td><td>Thân bài 1 nói nguyên nhân/vấn đề, thân bài 2 nói giải pháp tương ứng</td></tr>
<tr><td>Two-part question</td><td>Trả lời <b>đủ cả 2 câu hỏi</b>, mỗi câu một đoạn</td></tr></table>
<h3>Mẫu câu hữu ích</h3>
<ul><li><i>It is often argued that… / There is a growing belief that…</i></li>
<li><i>The main reason for this is that… / This is largely because…</i></li>
<li><i>For example, in Vietnam, … / A clear example of this is…</i></li>
<li><i>As a result, … / Consequently, …</i></li>
<li><i>While it is true that…, I believe that…</i></li></ul>
<h3>Lỗi người Việt hay mắc</h3>
<ul><li>Thiếu chủ ngữ hoặc động từ, câu quá dài nối bằng dấu phẩy (run-on sentences).</li>
<li>Thiếu mạo từ a/an/the, thiếu "s" số nhiều, chia sai động từ với chủ ngữ số ít.</li>
<li>Dùng "In my opinion" ở mọi câu, lạm dụng "Moreover/Furthermore".</li>
<li>Ví dụ chung chung ("many people think…"). Nên đưa ví dụ cụ thể có tên, nơi chốn, số liệu.</li>
<li>Học thuộc câu mẫu dài: giám khảo nhận ra ngay và trừ điểm.</li></ul>`,
},
{
  id: 'speaking', icon: '🗣️', title: 'Chiến thuật Speaking', sub: 'Kéo dài câu trả lời, phát âm cho người Việt',
  body: `
<h3>Part 1 (4–5 phút)</h3>
<p>Câu hỏi về bản thân. Trả lời <b>2–4 câu</b> theo công thức: <b>Trả lời trực tiếp → Lý do → Ví dụ/chi tiết</b>.</p>
<p class="example">Q: Do you like reading?<br>A: Yes, I do, although I don't read as much as I used to. I mostly read on my phone these days, usually self-help books, because they give me practical ideas. For example, I recently finished a book about building good habits.</p>
<h3>Part 2 (1 phút chuẩn bị + 2 phút nói)</h3>
<ul><li>Dùng 1 phút ghi <b>từ khóa</b>, không viết câu.</li>
<li>Đi lần lượt theo từng gợi ý, dành nhiều thời gian nhất cho câu "explain why" vì đây là chỗ thể hiện từ vựng.</li>
<li>Nếu hết ý: kể thêm cảm xúc, so sánh quá khứ/hiện tại, hoặc nói điều bạn muốn làm trong tương lai.</li></ul>
<h3>Part 3 (4–5 phút)</h3>
<p>Câu hỏi trừu tượng về xã hội. Trả lời theo công thức <b>Ý kiến → Giải thích → Ví dụ → (Mặt khác)</b>, khoảng 4–6 câu.</p>
<h3>Câu "câu giờ" tự nhiên</h3>
<ul><li><i>That's an interesting question. I've never really thought about it, but…</i></li>
<li><i>Well, it depends on… / I'd say that…</i></li>
<li><i>Let me think… / How can I put it…</i></li></ul>
<h3>Phát âm: lỗi phổ biến của người Việt</h3>
<ul><li><b>Âm cuối</b>: nuốt âm /t/, /d/, /s/, /z/, /k/ (like → "lai", cats → "cat").</li>
<li><b>-s/-es và -ed</b>: works /s/, plays /z/, watches /ɪz/; worked /t/, played /d/, wanted /ɪd/.</li>
<li><b>/θ/ và /ð/</b> (think, this): đặt lưỡi giữa hai răng.</li>
<li><b>Trọng âm từ</b>: PHOtograph, phoTOgrapher, photoGRAphic. Bấm 🔊 ở flashcard để nghe.</li>
<li><b>Ngữ điệu</b>: đừng nói đều đều. Nhấn mạnh từ quan trọng, hạ giọng ở cuối câu khẳng định.</li></ul>
<p class="muted">App không chấm được phát âm vì AI chỉ đọc được chữ. Hãy ghi âm, nghe lại và so với giọng mẫu. Tốt nhất là nhờ giáo viên hoặc bạn có trình độ cao nghe giúp.</p>`,
},
{
  id: 'bands', icon: '🎯', title: 'Band 6 khác band 7 ở đâu?', sub: 'Band descriptors tóm tắt (Writing & Speaking)',
  body: `
<p>Tóm tắt từ bảng tiêu chí chấm điểm công khai của IELTS. Muốn lên 6.5, bạn cần đạt "band 7" ở ít nhất một vài tiêu chí.</p>
<h3>Task Response (Task 2)</h3>
<ul><li><b>6</b>: trả lời đủ các phần nhưng có phần phát triển chưa đều; quan điểm có nhưng đôi khi chưa rõ.</li>
<li><b>7</b>: trả lời đủ, <b>quan điểm rõ ràng xuyên suốt</b>, ý chính được mở rộng và có dẫn chứng.</li></ul>
<h3>Coherence & Cohesion</h3>
<ul><li><b>6</b>: bố cục mạch lạc, có từ nối nhưng đôi khi máy móc hoặc dùng sai.</li>
<li><b>7</b>: các ý <b>tiến triển logic</b>, từ nối đa dạng và tự nhiên, mỗi đoạn một ý trung tâm rõ ràng.</li></ul>
<h3>Lexical Resource</h3>
<ul><li><b>6</b>: từ vựng đủ dùng, có cố dùng từ ít phổ biến nhưng còn sai.</li>
<li><b>7</b>: dùng được <b>collocation</b> và từ ít phổ biến khá chính xác, lỗi từ vựng hiếm.</li></ul>
<h3>Grammatical Range & Accuracy</h3>
<ul><li><b>6</b>: kết hợp câu đơn và câu phức; có lỗi nhưng hiếm khi gây khó hiểu.</li>
<li><b>7</b>: nhiều cấu trúc phức, <b>phần lớn câu không có lỗi</b>.</li></ul>
<h3>Speaking: Fluency & Coherence</h3>
<ul><li><b>6</b>: nói được dài, đôi lúc ngập ngừng, lặp lại hoặc tự sửa.</li>
<li><b>7</b>: nói dài <b>không cần cố gắng nhiều</b>, ngập ngừng chủ yếu khi tìm ý chứ không phải tìm từ.</li></ul>
<p><b>Mẹo:</b> cách nhanh nhất từ 6 lên 6.5–7 là <b>giảm lỗi ngữ pháp cơ bản</b> (mạo từ, số nhiều, chia thì) và <b>phát triển ý đầy đủ hơn</b> (lý do + ví dụ cụ thể).</p>`,
},
{
  id: 'grammar', icon: '🧩', title: 'Ngữ pháp trọng tâm cho band 6.5', sub: '8 cấu trúc nên dùng trong Writing & Speaking',
  body: `
<ol>
<li><b>Mệnh đề quan hệ</b>: <i>People <u>who live in cities</u> often suffer from stress.</i> / <i>Vietnam, <u>which has a young population</u>, …</i></li>
<li><b>Câu điều kiện</b>: <i>If governments <u>invested</u> more in public transport, fewer people <u>would drive</u>.</i></li>
<li><b>Bị động</b> (Task 1 Process, văn phong học thuật): <i>It <u>is widely believed</u> that… / The bottles <u>are washed</u>…</i></li>
<li><b>Mệnh đề nhượng bộ</b>: <i><u>Although</u> technology has many benefits, …</i> / <i><u>Despite</u> the cost, …</i></li>
<li><b>Danh động từ làm chủ ngữ</b>: <i><u>Learning</u> a foreign language opens many doors.</i></li>
<li><b>So sánh</b>: <i>far <u>more expensive than</u> / <u>the</u> second <u>largest</u> / twice <u>as high as</u></i></li>
<li><b>Hiện tại hoàn thành</b> (thay đổi đến nay): <i>The number of cars <u>has doubled</u> over the past decade.</i></li>
<li><b>Mệnh đề kết quả với "which"</b>: <i>Many people work from home, <u>which reduces traffic</u>.</i></li>
</ol>
<h3>Kiểm tra 5 lỗi trước khi nộp bài</h3>
<ul><li>Mỗi câu có chủ ngữ + động từ chưa?</li>
<li>Danh từ đếm được số ít có a/an/the chưa?</li>
<li>Chủ ngữ số ít thì động từ có thêm -s chưa?</li>
<li>Thì đã khớp với mốc thời gian chưa?</li>
<li>Có câu nào dài quá 35 từ không? Nếu có, tách ra.</li></ul>`,
},
{
  id: 'resources', icon: '🔗', title: 'Tài liệu nên dùng thêm', sub: 'Nguồn chính thức & miễn phí',
  body: `
<p>App này giúp bạn luyện mỗi ngày trên điện thoại. Để quen đề thật, bạn nên kết hợp thêm các nguồn sau (đã chọn lọc, ưu tiên nguồn chính thức):</p>
<h3>Đề thật / đề mẫu chính thức</h3>
<ul><li><b>Cambridge IELTS 15–20 (Academic)</b>: bộ đề thật tốt nhất. Mua sách có bản quyền (có audio). Mỗi tuần ở giai đoạn 3 làm 1 đề.</li>
<li><b>Đề mẫu miễn phí trên ielts.org</b> và <b>takeielts.britishcouncil.org</b>, gồm cả bản mô phỏng thi trên máy tính. Nên làm thử ít nhất 1 lần trước khi thi.</li>
<li><b>IELTS Ready / Road to IELTS</b> (IDP và British Council): khóa luyện miễn phí khi đăng ký thi.</li></ul>
<h3>Nghe & đọc hằng ngày</h3>
<ul><li><b>BBC Learning English – 6 Minute English</b>: podcast ngắn, có transcript, rất hợp trình độ 5.0–6.0.</li>
<li><b>TED-Ed</b>: video 5 phút về khoa học, lịch sử, gần với chủ đề Part 4 Listening và Reading.</li>
<li><b>The Guardian / BBC News (Science, Environment)</b>: đọc 1 bài mỗi ngày, ghi lại collocation.</li></ul>
<h3>Từ vựng</h3>
<ul><li><b>Academic Word List</b> (Coxhead): đã có đủ 570 từ trong app.</li>
<li><b>Oxford Collocations Dictionary</b>: tra cách dùng từ khi viết.</li>
<li><b>Cambridge Dictionary</b> (bản online): nghe phát âm Anh–Anh, xem ví dụ.</li></ul>`,
},
];
