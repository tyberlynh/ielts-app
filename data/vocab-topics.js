// Topic collocations for Writing Task 2 / Speaking, plus Task 1 trend language.
// Each line: phrase | type | Vietnamese meaning | example sentence.
const T = {
  task1: ['Ngôn ngữ biểu đồ (Task 1)', `increase sharply|v phr|tăng mạnh|The number of users increased sharply in 2015.
rise steadily|v phr|tăng đều|Car sales rose steadily over the decade.
grow gradually|v phr|tăng dần|The population grew gradually.
decline slightly|v phr|giảm nhẹ|Coal use declined slightly after 2010.
drop dramatically|v phr|giảm đột ngột|Prices dropped dramatically in 2009.
plummet|v|giảm mạnh, lao dốc|Sales plummeted to just 200 units.
soar|v|tăng vọt|Online shopping soared during the pandemic.
fluctuate|v|dao động|Temperatures fluctuated between 20 and 25 degrees.
remain stable|v phr|giữ ổn định|The figure remained stable at 40%.
level off / plateau|v phr|chững lại|Growth levelled off at around 60%.
reach a peak of|v phr|đạt đỉnh|Visitors reached a peak of 3 million in July.
hit a low of|v phr|chạm đáy|Unemployment hit a low of 3% in 2019.
account for|v phr|chiếm (tỷ lệ)|Rent accounts for a third of spending.
make up|v phr|chiếm, tạo thành|Women made up 45% of the workforce.
the figure for|n phr|số liệu của|The figure for Japan was much lower.
a twofold increase|n phr|tăng gấp đôi|There was a twofold increase in exports.
roughly / approximately|adv|khoảng|Roughly half of the students walked to school.
just over / just under|adv phr|hơn một chút / dưới một chút|Just over 30% used public transport.
respectively|adv|lần lượt (theo thứ tự)|Figures for A and B were 20% and 30% respectively.
in comparison / by contrast|adv phr|so với / ngược lại|By contrast, spending on food fell.
overall / it is clear that|phr|nhìn chung (câu tổng quan)|Overall, it is clear that energy use rose in all countries.
the most striking feature|n phr|điểm nổi bật nhất|The most striking feature is the rise in solar power.
over the period shown|phr|trong suốt giai đoạn|Over the period shown, prices doubled.
followed by|phr|tiếp theo là|China had the highest figure, followed by India.
the former / the latter|n|cái trước / cái sau|The former rose while the latter fell.
at the first stage / subsequently|phr|ở bước đầu / sau đó|Subsequently, the mixture is heated.
is transported to|v phr|được vận chuyển tới|The milk is transported to a factory.
is converted into|v phr|được chuyển hóa thành|Sunlight is converted into electricity.
is located / lies to the north of|v phr|nằm ở phía bắc của|The park lies to the north of the river.
was replaced by / was demolished|v phr|bị thay bằng / bị phá bỏ|The old houses were demolished and replaced by flats.`],

  education: ['Giáo dục', `acquire knowledge|v phr|tiếp thu kiến thức|Students acquire knowledge through reading and practice.
academic performance|n phr|kết quả học tập|Sleep has a big effect on academic performance.
tuition fees|n phr|học phí|Tuition fees have become a burden for many families.
a well-rounded education|n phr|nền giáo dục toàn diện|Sport and art are part of a well-rounded education.
rote learning|n phr|học vẹt|Rote learning does not develop critical thinking.
critical thinking|n phr|tư duy phản biện|Schools should teach critical thinking skills.
vocational training|n phr|đào tạo nghề|Vocational training prepares students for practical jobs.
higher education|n phr|giáo dục đại học|Access to higher education should depend on ability, not wealth.
distance learning|n phr|học từ xa|Distance learning allows adults to study while working.
drop out of school|v phr|bỏ học|Many poor children drop out of school to work.
exam-oriented|adj|nặng về thi cử|The exam-oriented system puts students under pressure.
extracurricular activities|n phr|hoạt động ngoại khóa|Extracurricular activities build teamwork.
peer pressure|n phr|áp lực đồng trang lứa|Peer pressure can lead teenagers to smoke.
gain hands-on experience|v phr|có kinh nghiệm thực tế|Internships help students gain hands-on experience.
lifelong learning|n phr|học tập suốt đời|Lifelong learning is essential in a changing job market.`],

  environment: ['Môi trường', `climate change|n phr|biến đổi khí hậu|Climate change is causing more extreme weather.
greenhouse gas emissions|n phr|khí thải nhà kính|Cars are a major source of greenhouse gas emissions.
fossil fuels|n phr|nhiên liệu hóa thạch|We must reduce our dependence on fossil fuels.
renewable energy|n phr|năng lượng tái tạo|Renewable energy such as wind and solar is becoming cheaper.
carbon footprint|n phr|lượng khí thải carbon cá nhân|Flying less is the easiest way to reduce your carbon footprint.
deforestation|n|nạn phá rừng|Deforestation destroys the habitats of many species.
endangered species|n phr|loài có nguy cơ tuyệt chủng|Zoos can help protect endangered species.
natural habitat|n phr|môi trường sống tự nhiên|Animals should be kept in their natural habitat.
single-use plastics|n phr|nhựa dùng một lần|Many countries have banned single-use plastics.
waste disposal|n phr|xử lý rác thải|Waste disposal is a growing problem in cities.
take drastic measures|v phr|có biện pháp quyết liệt|Governments must take drastic measures to cut pollution.
raise public awareness|v phr|nâng cao nhận thức cộng đồng|Campaigns can raise public awareness of recycling.
environmentally friendly|adj|thân thiện với môi trường|Cycling is an environmentally friendly way to travel.
pose a threat to|v phr|đe dọa|Rising sea levels pose a threat to coastal cities.
sustainable development|n phr|phát triển bền vững|Sustainable development meets present needs without harming the future.`],

  technology: ['Công nghệ', `technological advances|n phr|tiến bộ công nghệ|Technological advances have made life more convenient.
artificial intelligence|n phr|trí tuệ nhân tạo|Artificial intelligence may replace some office jobs.
be addicted to|v phr|nghiện|Many teenagers are addicted to their phones.
screen time|n phr|thời gian dùng màn hình|Parents should limit children's screen time.
social networking sites|n phr|mạng xã hội|Social networking sites help people stay in touch.
cyberbullying|n|bắt nạt trên mạng|Cyberbullying can cause depression in young people.
invasion of privacy|n phr|xâm phạm quyền riêng tư|CCTV cameras can be an invasion of privacy.
face-to-face interaction|n phr|giao tiếp trực tiếp|Technology reduces face-to-face interaction.
digital literacy|n phr|kỹ năng số|Digital literacy is essential for modern jobs.
automation|n|tự động hóa|Automation has replaced many factory workers.
work remotely|v phr|làm việc từ xa|More people now work remotely.
keep up with|v phr|theo kịp|Older people find it hard to keep up with technology.
a double-edged sword|n phr|con dao hai lưỡi|The internet is a double-edged sword.
access information|v phr|truy cập thông tin|Students can access information instantly.
sedentary lifestyle|n phr|lối sống ít vận động|Computers have led to a sedentary lifestyle.`],

  health: ['Sức khỏe', `a balanced diet|n phr|chế độ ăn cân bằng|A balanced diet includes fruit, vegetables and protein.
processed food|n phr|thực phẩm chế biến sẵn|Processed food is often high in salt and sugar.
obesity|n|béo phì|Childhood obesity is rising in many countries.
life expectancy|n phr|tuổi thọ trung bình|Life expectancy has increased thanks to modern medicine.
preventive measures|n phr|biện pháp phòng ngừa|Preventive measures are cheaper than treatment.
healthcare system|n phr|hệ thống y tế|A free healthcare system benefits poor families.
mental well-being|n phr|sức khỏe tinh thần|Exercise improves mental well-being.
work out regularly|v phr|tập thể dục đều đặn|People who work out regularly sleep better.
chronic disease|n phr|bệnh mãn tính|Diabetes is a chronic disease.
junk food|n phr|đồ ăn vặt không lành mạnh|Junk food advertising should be banned on children's TV.
a sugar tax|n phr|thuế đường|A sugar tax could reduce consumption of soft drinks.
medical treatment|n phr|điều trị y tế|Everyone should have access to medical treatment.
ageing population|n phr|dân số già hóa|An ageing population puts pressure on healthcare.
be prone to|adj phr|dễ bị|Office workers are prone to back problems.
take responsibility for|v phr|chịu trách nhiệm về|Individuals should take responsibility for their own health.`],

  work: ['Công việc', `job satisfaction|n phr|sự hài lòng trong công việc|Job satisfaction is more important than salary.
work-life balance|n phr|cân bằng công việc – cuộc sống|Flexible hours improve work-life balance.
career prospects|n phr|triển vọng nghề nghiệp|A degree improves career prospects.
job security|n phr|sự ổn định công việc|Government jobs offer good job security.
unemployment rate|n phr|tỷ lệ thất nghiệp|The unemployment rate among young people is high.
a high-paying job|n phr|công việc lương cao|Many students choose a subject that leads to a high-paying job.
be self-employed|v phr|tự kinh doanh|More people are self-employed than before.
working conditions|n phr|điều kiện làm việc|Factory workers often have poor working conditions.
climb the career ladder|v phr|thăng tiến|Women still find it harder to climb the career ladder.
burnout|n|kiệt sức vì công việc|Long hours can lead to burnout.
gender pay gap|n phr|chênh lệch lương theo giới|The gender pay gap still exists.
manual labour|n phr|lao động chân tay|Machines have replaced much manual labour.
the retirement age|n phr|tuổi nghỉ hưu|Some countries are raising the retirement age.
gain work experience|v phr|tích lũy kinh nghiệm làm việc|Part-time jobs help students gain work experience.
be motivated by|v phr|có động lực bởi|Some employees are motivated by money, others by recognition.`],

  crime: ['Tội phạm & Luật', `commit a crime|v phr|phạm tội|Young people who commit crimes often come from poor families.
juvenile delinquency|n phr|tội phạm vị thành niên|Juvenile delinquency is linked to lack of education.
a deterrent|n|biện pháp răn đe|Heavy fines act as a deterrent.
rehabilitation|n|cải tạo, phục hồi|Prisons should focus on rehabilitation, not punishment.
re-offend|v|tái phạm|Many prisoners re-offend after release.
a custodial sentence|n phr|án tù giam|Minor offenders should not receive custodial sentences.
community service|n phr|lao động công ích|Community service is a better punishment for minor crimes.
law enforcement|n phr|thực thi pháp luật|Stricter law enforcement can reduce crime.
the root causes of crime|n phr|nguyên nhân gốc rễ của tội phạm|Poverty is one of the root causes of crime.
crime rate|n phr|tỷ lệ tội phạm|The crime rate has fallen in many cities.
petty crime|n phr|tội phạm vặt|Petty crime is common in tourist areas.
be sentenced to|v phr|bị kết án|He was sentenced to five years in prison.
surveillance cameras|n phr|camera giám sát|Surveillance cameras help police catch criminals.
break the law|v phr|phạm luật|People who break the law must be punished.
capital punishment|n phr|án tử hình|Capital punishment remains controversial.`],

  city: ['Đô thị & Nhà ở', `urbanisation|n|đô thị hóa|Rapid urbanisation has created huge cities.
traffic congestion|n phr|ùn tắc giao thông|Traffic congestion wastes time and fuel.
public transport|n phr|giao thông công cộng|Investing in public transport reduces congestion.
the cost of living|n phr|chi phí sinh hoạt|The cost of living in cities is rising.
affordable housing|n phr|nhà ở giá rẻ|There is a shortage of affordable housing.
green spaces|n phr|không gian xanh|Parks and green spaces improve residents' health.
overcrowding|n|quá tải dân số|Overcrowding leads to poor living conditions.
rural areas|n phr|vùng nông thôn|Young people are leaving rural areas.
migrate to cities|v phr|di cư lên thành phố|Many young people migrate to cities to find work.
infrastructure|n|cơ sở hạ tầng|Cities need better infrastructure.
high-rise buildings|n phr|nhà cao tầng|High-rise buildings save land.
air quality|n phr|chất lượng không khí|Air quality in Hanoi is often poor.
a sense of community|n phr|tinh thần cộng đồng|Villages have a stronger sense of community.
pedestrian zones|n phr|phố đi bộ|Pedestrian zones make city centres safer.
urban sprawl|n phr|đô thị lan rộng|Urban sprawl destroys farmland.`],

  society: ['Gia đình & Xã hội', `the generation gap|n phr|khoảng cách thế hệ|The generation gap causes conflict in families.
nuclear family|n phr|gia đình hạt nhân|Nuclear families are now more common than extended families.
extended family|n phr|đại gia đình|In Vietnam, many people live with their extended family.
role model|n phr|tấm gương|Parents are children's first role models.
gender equality|n phr|bình đẳng giới|Gender equality has improved in recent decades.
social inequality|n phr|bất bình đẳng xã hội|Education can reduce social inequality.
the elderly|n|người cao tuổi|The elderly should be cared for by their families.
a nursing home|n phr|viện dưỡng lão|Some old people prefer to live in a nursing home.
upbringing|n|sự nuôi dạy|A child's upbringing shapes their character.
discipline|n/v|kỷ luật|Children need discipline and love.
working parents|n phr|bố mẹ đi làm|Working parents have less time with their children.
childcare|n|việc chăm sóc trẻ|Affordable childcare helps mothers return to work.
volunteer work|n phr|công việc tình nguyện|Volunteer work builds a sense of responsibility.
low-income families|n phr|gia đình thu nhập thấp|Low-income families should receive financial support.
social cohesion|n phr|sự gắn kết xã hội|Community events strengthen social cohesion.`],

  globalisation: ['Toàn cầu hóa & Văn hóa', `globalisation|n|toàn cầu hóa|Globalisation has made products cheaper.
cultural identity|n phr|bản sắc văn hóa|Globalisation can threaten cultural identity.
cultural diversity|n phr|đa dạng văn hóa|Cultural diversity makes cities more interesting.
traditional customs|n phr|phong tục truyền thống|Young people are losing interest in traditional customs.
multinational companies|n phr|công ty đa quốc gia|Multinational companies create jobs in developing countries.
international tourism|n phr|du lịch quốc tế|International tourism brings foreign currency.
mass tourism|n phr|du lịch đại trà|Mass tourism damages historic sites.
cultural heritage|n phr|di sản văn hóa|Governments should protect cultural heritage.
a global village|n phr|ngôi làng toàn cầu|The internet has turned the world into a global village.
learn a foreign language|v phr|học ngoại ngữ|Learning a foreign language opens career doors.
lose its uniqueness|v phr|mất đi sự độc đáo|Each city is losing its uniqueness.
broaden one's horizons|v phr|mở mang tầm mắt|Travelling broadens your horizons.
local businesses|n phr|doanh nghiệp địa phương|Supermarkets put pressure on local businesses.
the influence of Western culture|n phr|ảnh hưởng của văn hóa phương Tây|The influence of Western culture is clear in fashion.
preserve|v|bảo tồn|We should preserve historic buildings.`],

  media: ['Truyền thông & Quảng cáo', `mass media|n phr|truyền thông đại chúng|The mass media shapes public opinion.
fake news|n phr|tin giả|Fake news spreads quickly on social media.
a reliable source of information|n phr|nguồn tin đáng tin cậy|Newspapers are a more reliable source of information.
celebrity culture|n phr|văn hóa sùng bái người nổi tiếng|Celebrity culture influences teenagers' values.
invade someone's privacy|v phr|xâm phạm đời tư|Journalists should not invade celebrities' privacy.
advertising campaigns|n phr|chiến dịch quảng cáo|Advertising campaigns target children.
consumerism|n|chủ nghĩa tiêu dùng|Advertising encourages consumerism.
impulse buying|n phr|mua sắm bốc đồng|Online ads lead to impulse buying.
freedom of the press|n phr|tự do báo chí|Freedom of the press is essential for democracy.
censorship|n|kiểm duyệt|Some censorship is needed to protect children.
go viral|v phr|lan truyền nhanh|The video went viral within hours.
influencer|n|người có tầm ảnh hưởng|Influencers promote products on social media.
violent content|n phr|nội dung bạo lực|Children should not watch violent content.
mislead consumers|v phr|đánh lừa người tiêu dùng|Some adverts mislead consumers.
public opinion|n phr|dư luận|Television has a strong influence on public opinion.`],

  government: ['Chính phủ & Kinh tế', `government funding|n phr|ngân sách nhà nước|Government funding for the arts has been cut.
taxpayers' money|n phr|tiền thuế của dân|Taxpayers' money should be spent on healthcare.
public services|n phr|dịch vụ công|Public services include hospitals and schools.
economic growth|n phr|tăng trưởng kinh tế|Tourism contributes to economic growth.
developing countries|n phr|các nước đang phát triển|Developing countries need investment in education.
the gap between rich and poor|n phr|khoảng cách giàu nghèo|The gap between rich and poor is widening.
allocate resources|v phr|phân bổ nguồn lực|Governments must allocate resources fairly.
impose strict regulations|v phr|áp đặt quy định nghiêm|The government should impose strict regulations on factories.
financial support|n phr|hỗ trợ tài chính|Students from poor families need financial support.
a top priority|n phr|ưu tiên hàng đầu|Health should be a top priority for governments.
space exploration|n phr|khám phá vũ trụ|Space exploration is a waste of money, some argue.
poverty alleviation|n phr|xóa đói giảm nghèo|Education is key to poverty alleviation.
a welfare state|n phr|nhà nước phúc lợi|A welfare state supports the unemployed.
tax revenue|n phr|nguồn thu thuế|Tax revenue funds public services.
long-term benefits|n phr|lợi ích lâu dài|Investment in education brings long-term benefits.`],

  transport: ['Giao thông', `private vehicles|n phr|phương tiện cá nhân|Private vehicles cause most air pollution in cities.
road safety|n phr|an toàn giao thông|Road safety campaigns save lives.
rush hour|n phr|giờ cao điểm|Roads are jammed during rush hour.
commute|v/n|đi làm hằng ngày|Many people commute for two hours a day.
a congestion charge|n phr|phí vào khu vực đông đúc|London introduced a congestion charge in 2003.
cycle lanes|n phr|làn xe đạp|More cycle lanes would encourage cycling.
fuel-efficient|adj|tiết kiệm nhiên liệu|Fuel-efficient cars save money.
electric vehicles|n phr|xe điện|Electric vehicles produce no exhaust fumes.
high-speed rail|n phr|đường sắt cao tốc|High-speed rail can replace short flights.
traffic jams|n phr|tắc đường|Traffic jams are common in Ho Chi Minh City.
exhaust fumes|n phr|khí thải xe|Exhaust fumes damage people's lungs.
car ownership|n phr|tỷ lệ sở hữu ô tô|Car ownership has risen rapidly in Asia.
reliable and affordable|adj phr|đáng tin cậy và giá phải chăng|Public transport must be reliable and affordable.
reduce dependence on cars|v phr|giảm phụ thuộc vào ô tô|Cities should reduce dependence on cars.
the means of transport|n phr|phương tiện giao thông|The bicycle is the cheapest means of transport.`],
};

export const TOPIC_SETS = Object.entries(T).map(([id, [name]]) => ({ id, name, desc: id === 'task1' ? 'Mô tả xu hướng, số liệu, quy trình, bản đồ' : 'Collocation cho Writing Task 2 & Speaking' }));

export const TOPICS = Object.entries(T).flatMap(([id, [, block]]) => block.trim().split('\n').map((line, j) => {
  const [w, p, vi, ex] = line.split('|');
  return { id: `${id}-${j}`, w, p, vi, ex, set: id };
}));
