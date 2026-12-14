// Writing Task 1 (Academic) visuals + Task 2 prompts, ideas and model answers. All original.

export const TASK1 = [
{
  id: 'internet-line',
  kind: 'line',
  title: 'Biểu đồ đường – Internet access',
  prompt: 'The graph below shows the percentage of households with internet access in three countries between 2000 and 2020.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
  chart: {
    title: 'Households with internet access (%)',
    x: ['2000', '2005', '2010', '2015', '2020'],
    unit: '%', max: 100,
    series: [
      { name: 'Sweden', data: [48, 73, 88, 91, 96] },
      { name: 'Brazil', data: [5, 13, 27, 51, 71] },
      { name: 'Vietnam', data: [1, 4, 14, 35, 68] },
    ],
  },
  model: `The line graph compares the proportion of homes with internet access in Sweden, Brazil and Vietnam over a twenty-year period starting in 2000.

Overall, internet access rose considerably in all three countries. Sweden had by far the highest level throughout the period, while Vietnam, which started from almost zero, saw the most dramatic growth and had nearly caught up with Brazil by 2020.

In 2000, almost half of Swedish households (48%) were already connected, compared with just 5% in Brazil and only 1% in Vietnam. Sweden's figure climbed rapidly to 88% in 2010, after which growth slowed, and it eventually reached a near-universal 96% in 2020.

The other two countries followed a similar pattern, with slow growth in the first decade and much faster growth afterwards. Brazil's figure rose gradually to 27% in 2010 before almost doubling to 51% five years later and finishing at 71%. Vietnam remained below 15% until 2010, but then increased sharply to 35% in 2015 and 68% in 2020, just three percentage points behind Brazil.`,
},
{
  id: 'leisure-bar',
  kind: 'bar',
  title: 'Biểu đồ cột – Leisure time',
  prompt: 'The chart below shows the average number of hours per week spent on four leisure activities by people in three age groups in one country in 2023.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
  chart: {
    title: 'Average hours per week',
    x: ['Social media', 'Watching TV', 'Sport/exercise', 'Reading'],
    unit: 'h', max: 20,
    series: [
      { name: '16–24', data: [17, 5, 6, 2] },
      { name: '25–44', data: [9, 9, 4, 3] },
      { name: '65+', data: [2, 18, 3, 7] },
    ],
  },
},
{
  id: 'energy-pie',
  kind: 'pie',
  title: 'Biểu đồ tròn – Household energy',
  prompt: 'The pie charts below show how energy was used in an average household in one country in 1990 and 2020.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
  chart: {
    pies: [
      { name: '1990', data: [['Heating', 52], ['Water heating', 20], ['Cooking', 10], ['Lighting', 8], ['Electronics', 4], ['Cooling', 6]] },
      { name: '2020', data: [['Heating', 38], ['Water heating', 17], ['Cooking', 7], ['Lighting', 4], ['Electronics', 18], ['Cooling', 16]] },
    ],
  },
  model: `The two pie charts illustrate the proportion of energy used for six different purposes in a typical home in one country in 1990 and 2020.

Overall, heating was the largest use of household energy in both years, although its share fell noticeably. The most significant changes were the sharp increases in the shares of electronics and cooling, while all the other categories declined.

In 1990, heating accounted for just over half of all household energy (52%), but this figure had fallen to 38% by 2020. Water heating was the second largest category in both years, though its share dropped slightly from 20% to 17%. Similarly, the proportions used for cooking and lighting both decreased, from 10% to 7% and from 8% to 4% respectively.

By contrast, electronics, which represented only 4% of energy use in 1990, made up 18% thirty years later, making it the second most important category alongside water heating. The share of energy used for cooling also rose considerably, from 6% to 16%, almost a threefold increase.`,
},
{
  id: 'students-table',
  kind: 'table',
  title: 'Bảng số liệu – International students',
  prompt: 'The table below shows the number of international students (in thousands) in five countries in 2010 and 2020.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
  chart: {
    head: ['Country', '2010', '2020', 'Change'],
    rows: [
      ['USA', '691', '957', '+38%'],
      ['UK', '405', '551', '+36%'],
      ['Australia', '271', '458', '+69%'],
      ['Canada', '96', '323', '+236%'],
      ['Japan', '141', '222', '+57%'],
    ],
  },
},
{
  id: 'bottles-process',
  kind: 'process',
  title: 'Quy trình – Recycling plastic bottles',
  prompt: 'The diagram below shows how used plastic bottles are recycled to make clothing.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
  chart: {
    steps: [
      'Used bottles collected from homes and recycling bins',
      'Transported by truck to a sorting centre',
      'Sorted by colour and type; labels and caps removed',
      'Washed in hot water',
      'Crushed and cut into small flakes',
      'Flakes melted and pushed through fine holes to form threads',
      'Threads stretched, cooled and wound onto large rolls',
      'Spun and woven into fabric',
      'Fabric made into clothing (e.g. jackets, T-shirts)',
    ],
  },
  model: `The diagram illustrates the process by which used plastic bottles are turned into clothing.

Overall, there are nine stages in the process, beginning with the collection of used bottles and ending with the production of garments such as jackets and T-shirts. The process can be divided into two main phases: preparing the plastic, and turning it into fabric.

At the first stage, used bottles are collected from homes and recycling bins and are then transported by truck to a sorting centre. There, they are sorted according to their colour and type, and their labels and caps are removed. After being washed in hot water, the bottles are crushed and cut into small flakes.

In the second phase, these flakes are melted and pushed through fine holes, which turns the plastic into threads. The threads are then stretched, cooled and wound onto large rolls. Next, they are spun and woven into fabric, which is finally used to make items of clothing.`,
},
{
  id: 'town-map',
  kind: 'map',
  title: 'Bản đồ – Town centre changes',
  prompt: 'The maps below show the centre of a small town called Riverton in 2000 and today.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
  chart: {
    maps: [
      { name: '2000', items: [
        { x: 0, y: 0, w: 100, h: 14, label: 'River', kind: 'water' },
        { x: 5, y: 22, w: 30, h: 22, label: 'Factory', kind: 'b' },
        { x: 42, y: 22, w: 22, h: 22, label: 'Car park', kind: 'p' },
        { x: 70, y: 22, w: 25, h: 22, label: 'Houses', kind: 'b' },
        { x: 0, y: 50, w: 100, h: 8, label: 'Main Street (cars)', kind: 'road' },
        { x: 5, y: 64, w: 25, h: 30, label: 'Shops', kind: 'b' },
        { x: 36, y: 64, w: 28, h: 30, label: 'Market square', kind: 'p' },
        { x: 70, y: 64, w: 25, h: 30, label: 'Bank', kind: 'b' },
      ] },
      { name: 'Today', items: [
        { x: 0, y: 0, w: 100, h: 14, label: 'River', kind: 'water' },
        { x: 5, y: 22, w: 30, h: 22, label: 'Apartments', kind: 'b' },
        { x: 42, y: 22, w: 22, h: 22, label: 'Park', kind: 'g' },
        { x: 70, y: 22, w: 25, h: 22, label: 'Houses', kind: 'b' },
        { x: 0, y: 50, w: 100, h: 8, label: 'Main Street (pedestrians only)', kind: 'road' },
        { x: 5, y: 64, w: 25, h: 30, label: 'Shops & cafés', kind: 'b' },
        { x: 36, y: 64, w: 28, h: 30, label: 'Market square', kind: 'p' },
        { x: 70, y: 64, w: 25, h: 30, label: 'Library', kind: 'b' },
      ] },
    ],
  },
},
];

/** Plain-text version of a Task 1 visual, sent to the AI grader. */
export function chartToText(t) {
  const c = t.chart;
  if (t.kind === 'line' || t.kind === 'bar') return `${c.title}. Categories: ${c.x.join(', ')}.\n` + c.series.map((s) => `${s.name}: ${s.data.map((v, i) => `${c.x[i]}=${v}${c.unit}`).join(', ')}`).join('\n');
  if (t.kind === 'pie') return c.pies.map((p) => `${p.name}: ${p.data.map(([k, v]) => `${k} ${v}%`).join(', ')}`).join('\n');
  if (t.kind === 'table') return [c.head.join(' | '), ...c.rows.map((r) => r.join(' | '))].join('\n');
  if (t.kind === 'process') return c.steps.map((s, i) => `${i + 1}. ${s}`).join('\n');
  if (t.kind === 'map') return c.maps.map((m) => `${m.name}: ` + m.items.map((i) => `${i.label} at (${i.x},${i.y})`).join('; ')).join('\n') + '\n(coordinates: x from west 0 to east 100, y from north 0 to south 100; river in the north)';
  return '';
}

// ---------- Task 2 ----------
// type: opinion | discussion | advdis | problem | twopart
export const TASK2_TYPES = {
  opinion: 'Agree / Disagree (Opinion)',
  discussion: 'Discuss both views',
  advdis: 'Advantages & Disadvantages',
  problem: 'Problem / Cause – Solution',
  twopart: 'Two-part question',
};

export const TASK2 = [
{ id: 'uni-free', type: 'opinion', topic: 'Giáo dục',
  prompt: 'Some people believe that university education should be free for all students, regardless of their family income. To what extent do you agree or disagree?',
  ideas: ['Đồng ý: giáo dục là quyền cơ bản; tạo cơ hội ngang nhau cho người nghèo; xã hội có lợi từ lực lượng lao động trình độ cao.', 'Phản đối: gánh nặng ngân sách thuế; sinh viên có thể kém trân trọng; nên ưu tiên miễn phí cho người nghèo + học bổng.', 'Gợi ý lập trường cân bằng: miễn phí cho gia đình thu nhập thấp, người khá giả đóng một phần.'] },
{ id: 'online-learning', type: 'discussion', topic: 'Giáo dục',
  prompt: 'Some people think that online learning is as effective as studying in a classroom, while others believe that face-to-face teaching is essential. Discuss both views and give your opinion.',
  ideas: ['Online: linh hoạt thời gian, rẻ, học lại bài giảng, tiếp cận giáo viên giỏi ở xa.', 'Trực tiếp: tương tác, kỷ luật, kỹ năng xã hội, giáo viên phát hiện học sinh yếu.', 'Ý kiến: kết hợp (blended learning); trẻ nhỏ cần lớp học thật.'] },
{ id: 'kids-phones', type: 'advdis', topic: 'Công nghệ',
  prompt: 'Nowadays, many children have their own smartphones from a young age. Do the advantages of this outweigh the disadvantages?',
  ideas: ['Lợi: liên lạc an toàn với bố mẹ; app học tập; kỹ năng số.', 'Hại: nghiện màn hình, ngủ kém, ít vận động; bắt nạt trên mạng; nội dung độc hại.', 'Kết luận gợi ý: hại > lợi với trẻ nhỏ; nên dùng điện thoại đơn giản hoặc có kiểm soát.'] },
{ id: 'city-traffic', type: 'problem', topic: 'Đô thị',
  prompt: 'Traffic congestion is becoming a serious problem in many major cities. What are the causes of this problem, and what measures can be taken to solve it?',
  ideas: ['Nguyên nhân: đô thị hóa nhanh, sở hữu xe cá nhân tăng, giao thông công cộng kém, quy hoạch tập trung.', 'Giải pháp: đầu tư metro/bus; phí vào trung tâm (congestion charge); làm việc linh hoạt/từ xa; làn xe đạp.'] },
{ id: 'work-home', type: 'advdis', topic: 'Công việc',
  prompt: 'More and more people are working from home instead of in an office. Do the advantages of this trend outweigh the disadvantages?',
  ideas: ['Lợi: không mất thời gian đi lại, linh hoạt, công ty tiết kiệm văn phòng, giảm tắc đường.', 'Hại: cô lập, khó tách công việc/đời sống, khó làm việc nhóm, người mới khó học hỏi.'] },
{ id: 'climate-individual', type: 'discussion', topic: 'Môi trường',
  prompt: 'Some people believe that individuals can do little to improve the environment and that only governments and large companies can make a difference. Others think individuals can also play an important role. Discuss both views and give your opinion.',
  ideas: ['Chính phủ/doanh nghiệp: luật, thuế carbon, đầu tư năng lượng tái tạo; quy mô lớn.', 'Cá nhân: hàng triệu hành động nhỏ cộng lại (tái chế, ít bay, ăn ít thịt); áp lực người tiêu dùng & cử tri.', 'Ý kiến: cả hai, nhưng chính phủ quan trọng nhất; cá nhân tạo áp lực.'] },
{ id: 'youth-crime', type: 'problem', topic: 'Tội phạm',
  prompt: 'In many countries, crime committed by young people is increasing. What are the causes of this, and what can be done to reduce it?',
  ideas: ['Nguyên nhân: gia đình thiếu quan tâm, nghèo, bỏ học, bạn bè xấu, nội dung bạo lực.', 'Giải pháp: hoạt động thanh thiếu niên, hỗ trợ gia đình, giáo dục nghề, cải tạo thay vì giam giữ.'] },
{ id: 'old-buildings', type: 'opinion', topic: 'Văn hóa',
  prompt: 'Governments should spend money on preserving old buildings rather than building new ones. To what extent do you agree or disagree?',
  ideas: ['Đồng ý: bản sắc văn hóa, du lịch, lịch sử cho thế hệ sau.', 'Phản đối: thiếu nhà ở, hạ tầng hiện đại cần thiết; tiền có hạn.', 'Cân bằng: bảo tồn công trình quan trọng, xây mới ở nơi khác.'] },
{ id: 'tourism-local', type: 'advdis', topic: 'Toàn cầu hóa',
  prompt: 'International tourism has grown rapidly in recent decades. Do the advantages of this for local communities outweigh the disadvantages?',
  ideas: ['Lợi: việc làm, thu nhập, hạ tầng, giao lưu văn hóa.', 'Hại: ô nhiễm, giá nhà tăng, văn hóa bị thương mại hóa, quá tải.'] },
{ id: 'sport-salaries', type: 'opinion', topic: 'Xã hội',
  prompt: 'Professional sportspeople earn far more than people in other important jobs, such as nurses and teachers. Some people think this is unfair. To what extent do you agree or disagree?',
  ideas: ['Bất công: y tá, giáo viên đóng góp thiết yếu hơn.', 'Hợp lý: thị trường quyết định, sự nghiệp ngắn, tài năng hiếm, tạo doanh thu lớn.', 'Đề xuất: tăng lương nghề thiết yếu thay vì giảm lương VĐV.'] },
{ id: 'elderly-care', type: 'discussion', topic: 'Gia đình',
  prompt: 'Some people believe that elderly people should be looked after by their families, while others think it is better for them to live in care homes. Discuss both views and give your opinion.',
  ideas: ['Gia đình: tình cảm, truyền thống Á Đông, tiết kiệm chi phí.', 'Viện dưỡng lão: chăm sóc y tế chuyên nghiệp, bạn bè cùng tuổi, con cái bận đi làm.', 'Ý kiến: tùy sức khỏe và hoàn cảnh.'] },
{ id: 'ads-children', type: 'opinion', topic: 'Truyền thông',
  prompt: 'Advertising aimed at children should be banned. To what extent do you agree or disagree?',
  ideas: ['Đồng ý: trẻ không phân biệt được quảng cáo; đồ ăn vặt gây béo phì; áp lực cho bố mẹ.', 'Phản đối: cấm hoàn toàn khó thực hiện; có quảng cáo hữu ích (sách, đồ chơi giáo dục).', 'Gợi ý: cấm quảng cáo đồ ăn không lành mạnh.'] },
{ id: 'space-money', type: 'opinion', topic: 'Chính phủ',
  prompt: 'Some people think that the money spent on space exploration would be better spent on solving problems on Earth. To what extent do you agree or disagree?',
  ideas: ['Đồng ý: nghèo đói, y tế, biến đổi khí hậu cấp bách.', 'Phản đối: công nghệ vệ tinh (GPS, dự báo thời tiết), phát minh phụ (spin-off), truyền cảm hứng khoa học; chiếm phần nhỏ ngân sách.'] },
{ id: 'cities-young', type: 'twopart', topic: 'Đô thị',
  prompt: 'Many young people today are moving from rural areas to cities. Why is this happening? Is this a positive or negative development?',
  ideas: ['Lý do: việc làm, lương cao, trường đại học, giải trí, dịch vụ.', 'Tích cực cho cá nhân & kinh tế; tiêu cực: nông thôn già hóa, thành phố quá tải.'] },
{ id: 'museums-free', type: 'opinion', topic: 'Văn hóa',
  prompt: 'Museums and art galleries should be free for everyone to visit. To what extent do you agree or disagree?',
  ideas: ['Đồng ý: giáo dục công chúng, người nghèo tiếp cận văn hóa, tăng lượng khách.', 'Phản đối: chi phí bảo quản, tiền thuế; thu phí khách du lịch nước ngoài là hợp lý.'] },
{ id: 'fast-food-tax', type: 'opinion', topic: 'Sức khỏe',
  prompt: 'Governments should put a high tax on fast food and sugary drinks to improve public health. To what extent do you agree or disagree?',
  ideas: ['Đồng ý: giảm tiêu thụ (ví dụ thuế đường ở Anh), tiền thuế cho y tế.', 'Phản đối: ảnh hưởng người thu nhập thấp; giáo dục dinh dưỡng hiệu quả hơn; tự do lựa chọn.'] },
{ id: 'children-chores', type: 'twopart', topic: 'Gia đình',
  prompt: 'In some families, children are not expected to help with household tasks. Why do some parents not ask their children to do housework? Should children be given household tasks?',
  ideas: ['Lý do: muốn con tập trung học, thương con, việc nhà do giúp việc/máy móc.', 'Nên: tự lập, trách nhiệm, kỹ năng sống, gắn kết gia đình.'] },
{ id: 'languages-dying', type: 'problem', topic: 'Toàn cầu hóa',
  prompt: 'Many languages around the world are disappearing. Why is this happening, and what can be done to protect minority languages?',
  ideas: ['Nguyên nhân: toàn cầu hóa, tiếng Anh/ngôn ngữ chính để kiếm việc, di cư lên thành phố, trường học dạy tiếng phổ thông.', 'Giải pháp: dạy song ngữ, ghi âm/lưu trữ, truyền thông bằng tiếng địa phương, ứng dụng học.'] },
{ id: 'robots-jobs', type: 'discussion', topic: 'Công nghệ',
  prompt: 'Some people fear that artificial intelligence and robots will take away many jobs, while others believe that they will create new jobs and improve working life. Discuss both views and give your opinion.',
  ideas: ['Lo ngại: tự động hóa công việc lặp lại (nhà máy, thu ngân, văn phòng); thất nghiệp ngắn hạn.', 'Lạc quan: nghề mới (kỹ sư dữ liệu, bảo trì), làm việc ít nguy hiểm hơn, năng suất tăng.', 'Ý kiến: cả hai đúng; cần đào tạo lại.'] },
{ id: 'uniform', type: 'advdis', topic: 'Giáo dục',
  prompt: 'In many schools, students are required to wear a uniform. Do the advantages of school uniforms outweigh the disadvantages?',
  ideas: ['Lợi: bình đẳng giàu nghèo, giảm áp lực thời trang, tinh thần trường, an toàn.', 'Hại: hạn chế cá tính, chi phí, không thoải mái theo thời tiết.'] },
{ id: 'public-transport-free', type: 'opinion', topic: 'Giao thông',
  prompt: 'Public transport in cities should be free of charge. To what extent do you agree or disagree?',
  ideas: ['Đồng ý: giảm xe cá nhân, ô nhiễm, giúp người thu nhập thấp.', 'Phản đối: tốn ngân sách, quá tải, chất lượng giảm; nên giảm giá thay vì miễn phí.'] },
{ id: 'news-negative', type: 'twopart', topic: 'Truyền thông',
  prompt: 'News media today focus mainly on negative events. Why is this the case? What effects does this have on people?',
  ideas: ['Lý do: tin xấu thu hút chú ý, lượt xem/quảng cáo, tâm lý con người chú ý mối nguy.', 'Ảnh hưởng: lo âu, bi quan, hiểu sai thế giới (thấy nguy hiểm hơn thực tế); mặt tích cực: cảnh báo.'] },
{ id: 'gap-year', type: 'advdis', topic: 'Giáo dục',
  prompt: 'Some students take a year off between finishing school and starting university, in order to work or travel. Do the advantages of this outweigh the disadvantages?',
  ideas: ['Lợi: trưởng thành, kinh nghiệm làm việc, tiết kiệm tiền, xác định ngành học.', 'Hại: mất nhịp học, tốn tiền đi du lịch, có thể không quay lại học.'] },
{ id: 'happiness-money', type: 'discussion', topic: 'Xã hội',
  prompt: 'Some people believe that having a high income is the key to happiness, while others think that other factors are more important. Discuss both views and give your opinion.',
  ideas: ['Tiền: đáp ứng nhu cầu cơ bản, giảm lo lắng, cơ hội.', 'Yếu tố khác: sức khỏe, gia đình, bạn bè, ý nghĩa công việc; nghiên cứu: trên một mức thu nhập, hạnh phúc tăng rất ít.'] },
];

export const TASK2_MODELS = {
  'online-learning': `In recent years, online courses have become a common alternative to traditional lessons. While some people argue that learning on a screen is just as effective as being in a classroom, others insist that face-to-face teaching cannot be replaced. In my view, online learning works well for motivated adults, but classroom teaching remains essential for most younger learners.

On the one hand, online learning has several clear strengths. Firstly, it offers a level of flexibility that classroom courses cannot match. Students can watch lectures at any time and replay difficult sections as many times as they need, which is particularly helpful for those who work full-time or have family responsibilities. Secondly, it gives learners access to excellent teachers regardless of where they live. A student in a small town in Vietnam, for example, can now take a course taught by a professor at a leading British university.

On the other hand, there are strong reasons to believe that classroom teaching is essential. The most important is interaction. In a classroom, teachers can notice immediately when a student is confused and adjust their explanation, and students can learn from discussing ideas with one another. In addition, a fixed timetable and the presence of a teacher help learners stay disciplined. Many people who sign up for online courses never finish them, because there is nobody to encourage them when their motivation falls.

In conclusion, both forms of learning have their merits. For independent adult learners, online courses can be just as effective as traditional ones. For children and teenagers, however, who need guidance and social contact, I believe face-to-face teaching remains the better option, ideally supported by online materials.`,

  'kids-phones': `It is now common for children to own a smartphone well before they become teenagers. Although these devices bring some benefits, I believe that for young children the disadvantages are more significant.

There are certainly some advantages to children having their own phones. The most obvious is safety: parents can contact their children at any time and, with location apps, know where they are. This gives many working parents peace of mind. Smartphones can also be useful learning tools. There are many educational apps that make subjects such as maths and English more engaging, and children who use technology from an early age often develop strong digital skills, which will be valuable in their future careers.

However, these benefits are outweighed by the risks. Firstly, smartphones are designed to be addictive, and children are less able than adults to control the time they spend on them. As a result, many spend hours a day on games and social media instead of playing outside, reading or sleeping, which can harm both their physical health and their concentration at school. Secondly, a phone exposes children to dangers such as cyberbullying and inappropriate content. Even with parental controls, it is very difficult for parents to monitor everything their children see online.

In conclusion, while smartphones can help children stay safe and learn, the threats they pose to children's health, sleep and well-being are more serious. In my opinion, it would be better for young children to use a basic phone for calls, and for parents to delay giving them a smartphone until they are mature enough to use it responsibly.`,

  'city-traffic': `Traffic jams have become a daily reality in many large cities around the world, wasting time and polluting the air. This essay will examine the main causes of this problem and suggest some practical solutions.

The main cause of congestion is the rapid growth in the number of private vehicles. As incomes rise, especially in developing countries, more families can afford cars and motorbikes, and these are often seen as symbols of success. In cities such as Ho Chi Minh City, the road network simply cannot cope with this increase. A second cause is the lack of efficient public transport. When buses are slow, crowded and unreliable, people have little choice but to use their own vehicles. Finally, poor urban planning means that offices, schools and shopping centres are often concentrated in the city centre, so millions of people travel in the same direction at the same time.

There are several measures that could reduce this problem. The most effective long-term solution is to invest heavily in public transport, such as metro systems and dedicated bus lanes, so that it becomes faster and more convenient than driving. At the same time, governments could discourage car use in central areas, for example by introducing a congestion charge, as London did in 2003, which reduced traffic by around a fifth. In addition, employers could be encouraged to offer flexible working hours and the option of working from home, which would spread journeys more evenly throughout the day.

In conclusion, traffic congestion is mainly caused by the growing number of private vehicles, inadequate public transport and poor planning. A combination of better public transport, charges for driving in city centres and more flexible working patterns would go a long way towards solving it.`,
};
