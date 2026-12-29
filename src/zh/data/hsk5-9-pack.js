// HuaSpeak Daily — Bộ Giáo Trình Nâng Cao HSK 5 · HSK 6 (+ tái xuất HSK 7 · HSK 8 · HSK 9 tách riêng)
// 100% Hán tự Giản Thể + Pinyin đầy đủ dấu thanh điệu + Nghĩa Việt chuẩn học thuật & thực chiến!
import { HSK7_PACK, HSK8_PACK, HSK9_PACK } from './hsk7-8-9-pack.js';

function buildRoadmapDays(levelKey, levelLabel, rawDays) {
  return rawDays.map((d) => ({
    ...d,
    level: levelLabel,
    words: d.words.map((w, idx) => ({
      id: `${levelKey}-d${d.day}-w${idx + 1}`,
      day: d.day,
      week: d.week,
      level: levelLabel,
      category: d.category,
      grammarPattern: d.grammarPattern,
      hanzi: w[0],
      pinyin: w[1],
      vi: w[2],
      exampleHanzi: w[3],
      examplePinyin: w[4],
      exampleVi: w[5],
    })),
  }));
}

// ============================================================================
// 1. HSK 5 — TRUNG CAO CẤP (10 BÀI · 40 TỪ CỐT LÕI · BÀY TỎ QUAN ĐIỂM & CÔNG VIỆC)
// ============================================================================
const RAW_HSK5_DAYS = [
  {
    day: 1, week: 1, category: 'hsk5-work',
    title: 'HSK 5 · Bài 1: Trình bày quan điểm sắc bén',
    focus: 'Cấu trúc: 在我看来... / 与其...不如...',
    grammarPattern: '与其 A 不如 B (Thà B hơn A)',
    drillPhrase: '在我看来，与其盲目加班，不如先把工作重点理清楚。',
    drillPinyin: 'Zài wǒ kànlái, yǔqí mángmù jiābān, bùrú xiān bǎ gōngzuò zhòngdiǎn lǐ qīngchu.',
    drillVi: 'Theo quan điểm của tôi, thà sắp xếp rõ trọng tâm công việc còn hơn tăng ca mù quáng.',
    words: [
      ['效率', 'xiàolǜ', 'Hiệu suất / Hiệu quả', '优化流程后，整个团队的工作效率提高了很多。', 'Yōuhuà liúchéng hòu, zhěnggè tuánduì de gōngzuò xiàolǜ tígāo le hěn duō.', 'Sau khi tối ưu quy trình, hiệu suất làm việc của cả nhóm tăng lên rất nhiều.'],
      ['与其', 'yǔqí', 'Thay vì / Thà... còn hơn', '与其一直犹豫，不如先迈出第一步试试看。', 'Yǔqí yīzhí yóuyù, bùrú xiān màichū dì yī bù shìshi kàn.', 'Thay vì cứ do dự mãi, chi bằng bước bước đầu tiên thử xem.'],
      ['重点', 'zhòngdiǎn', 'Trọng điểm / Điểm mấu chốt', '这次会议的重点是确定下季度的推广方案。', 'Zhè cì huìyì de zhòngdiǎn shì quèdìng xià jìdù de tuīguǎng fāng’àn.', 'Trọng tâm cuộc họp này là chốt phương án quảng bá quý tới.'],
      ['盲目', 'mángmù', 'Mù quáng / Thiếu cân nhắc', '投资之前一定要做好调研，千万不要盲目跟风。', 'Tóuzī zhīqián yīdìng yào zuòhǎo diàoyán, qiānwàn bùyào mángmù gēnfēng.', 'Trước khi đầu tư nhất định phải nghiên cứu kỹ, đừng chạy theo phong trào mù quáng.'],
    ],
  },
  {
    day: 2, week: 1, category: 'hsk5-life',
    title: 'HSK 5 · Bài 2: Cân bằng công việc & cuộc sống',
    focus: 'Cấu trúc: 宁可...也要... / 毕竟...',
    grammarPattern: '毕竟 (Suy cho cùng / Dù sao thì)',
    drillPhrase: '工作再忙也要照顾好身体，毕竟健康才是最宝贵的财富。',
    drillPinyin: 'Gōngzuò zài máng yě yào zhàogù hǎo shēntǐ, bìjìng jiànkāng cái shì zuì bǎoguì de cáifù.',
    drillVi: 'Công việc có bận đến mấy cũng phải chăm sóc sức khỏe, suy cho cùng sức khỏe mới là tài sản quý nhất.',
    words: [
      ['毕竟', 'bìjìng', 'Suy cho cùng / Dù sao thì', '别对他要求太严格，他毕竟才刚入职两个月。', 'Bié duì tā yāoqiú tài yángé, tā bìjìng cái gāng rùzhí liǎng gè yuè.', 'Đừng yêu cầu quá khắt khe với cậu ấy, dù sao cậu ấy cũng mới vào làm 2 tháng.'],
      ['平衡', 'pínghéng', 'Cân bằng', '学会在事业和家庭之间找到平衡，是一种很高的智慧。', 'Xuéhuì zài shìyè hé jiātíng zhījiān zhǎodào pínghéng, shì yī zhǒng hěn gāo de zhìhuì.', 'Học cách tìm sự cân bằng giữa sự nghiệp và gia đình là một trí tuệ rất cao.'],
      ['宝贵', 'bǎoguì', 'Quý báu / Đáng giá', '感谢您抽出宝贵的时间来参加我们的交流会。', 'Gǎnxiè nín chōuchū bǎoguì de shíjiān lái cānjiā wǒmen de jiāoliúhuì.', 'Cảm ơn anh/chị đã dành thời gian quý báu tham dự buổi giao lưu của chúng tôi.'],
      ['压力', 'yālì', 'Áp lực', '适当的压力能转化为动力，但过度焦虑反而适得其反。', 'Shìdàng de yālì néng zhuǎnhuà wéi dònglì, dàn guòdù jiāolǜ fǎn’ér shìdéqífǎn.', 'Áp lực vừa phải có thể biến thành động lực, nhưng lo âu quá mức lại phản tác dụng.'],
    ],
  },
  {
    day: 3, week: 1, category: 'hsk5-work',
    title: 'HSK 5 · Bài 3: Thương lượng & Đề xuất hợp tác',
    focus: 'Cấu trúc: 既然...就... / 针对...',
    grammarPattern: '针对 (Nhắm vào / Đối với vấn đề)',
    drillPhrase: '既然双方目标一致，我们就针对细节再进一步沟通吧。',
    drillPinyin: 'Jìrán shuāngfāng mùbiāo yīzhì, wǒmen jiù zhēnduì xìjié zài jìnyībù gōutōng ba.',
    drillVi: 'Đã đôi bên cùng chung mục tiêu, chúng ta hãy trao đổi sâu hơn nhắm vào các chi tiết nhé.',
    words: [
      ['针对', 'zhēnduì', 'Nhắm vào / Đối với', '我们针对客户反馈，迅速升级了售后服务体验。', 'Wǒmen zhēnduì kèhù fǎnkuì, xùnsù shēngjí le shòuhòu fúwù tǐyàn.', 'Chúng tôi nhắm vào phản hồi khách hàng để nâng cấp nhanh trải nghiệm hậu mãi.'],
      ['一致', 'yīzhì', 'Thống nhất / Nhất trí', '经过两个小时的讨论，大家终于达成了一致意见。', 'Jīngguò liǎng gè xiǎoshí de tǎolùn, dàjiā zhōngyú dáchéng le yīzhì yìjiàn.', 'Sau 2 tiếng thảo luận, mọi người cuối cùng đã đạt được ý kiến thống nhất.'],
      ['细节', 'xìjié', 'Chi tiết', '真正优秀的品牌，往往赢在别人忽略的细节上。', 'Zhēnzhèng yōuxiù de pǐnpái, wǎngwǎng yíng zài biérén hūlüè de xìjié shàng.', 'Thương hiệu thực sự xuất sắc thường thắng ở những chi tiết người khác bỏ qua.'],
      ['沟通', 'gōutōng', 'Giao tiếp / Trao đổi', '跨部门合作最重要的是保持透明和及时的沟通。', 'Kuà bùmén hézuò zuì zhòngyào de shì bǎochí tòumíng hé jíshí de gōutōng.', 'Hợp tác liên phòng ban quan trọng nhất là giữ giao tiếp minh bạch và kịp thời.'],
    ],
  },
  {
    day: 4, week: 2, category: 'hsk5-grammar',
    title: 'HSK 5 · Bài 4: So sánh xu hướng & Phân tích dữ liệu',
    focus: 'Cấu trúc: 随着...逐渐... / 显著...',
    grammarPattern: '随着... (Cùng với sự...)',
    drillPhrase: '随着环保意识的增强，新能源汽车的市场份额正在显著上升。',
    drillPinyin: 'Suízhe huánbǎo yìshí de zēngqiáng, xīn néngyuán qìchē de shìchǎng fèn’é zhèngzài xiǎnzhù shàngshēng.',
    drillVi: 'Cùng với ý thức bảo vệ môi trường tăng cao, thị phần xe năng lượng mới đang tăng lên rõ rệt.',
    words: [
      ['随着', 'suízhe', 'Cùng với / Theo đà', '随着人工智能的普及，学习外语的方式发生了巨大变化。', 'Suízhe réngōng zhìnéng de pǔjí, xuéxí wàiyǔ de fāngshì fāshēng le jùdà biànhuà.', 'Cùng với sự phổ cập của AI, cách học ngoại ngữ đã thay đổi to lớn.'],
      ['趋势', 'qūshì', 'Xu hướng', '把握行业发展趋势，才能在竞争中抢占先机。', 'Bǎwò hángyè fāzhǎn qūshì, cái néng zài jìngzhēng zhōng qiǎngzhàn xiānjī.', 'Nắm bắt xu hướng phát triển ngành mới có thể giành lợi thế tiên phong.'],
      ['显著', 'xiǎnzhù', 'Rõ rệt / Đáng kể', '坚持每天跟读十五分钟，一个月后她的发音有了显著进步。', 'Jiānchí měitiān gēndú shíwǔ fēnzhōng, yī gè yuè hòu tā de fāyīn yǒu le xiǎnzhù jìnbù.', 'Kiên trì nhại giọng 15 phút mỗi ngày, sau 1 tháng phát âm của cô ấy tiến bộ rõ rệt.'],
      ['份额', 'fèn’é', 'Thị phần / Phần chia', '我们的目标是在年底前把华南区的市场份额提升到三成。', 'Wǒmen de mùbiāo shì zài niándǐ qián bǎ Huánánqū de shìchǎng fèn’é tíshēng dào sānchéng.', 'Mục tiêu của chúng tôi là nâng thị phần khu vực phía Nam lên 30% trước cuối năm.'],
    ],
  },
  {
    day: 5, week: 2, category: 'hsk5-life',
    title: 'HSK 5 · Bài 5: Văn hóa, Du lịch & Trải nghiệm sâu',
    focus: 'Cấu trúc: 不仅...更... / 印象深刻',
    grammarPattern: '不仅...更... (Không chỉ... mà còn hơn thế)',
    drillPhrase: '这次去云南旅行不仅风景迷人，当地人的热情更让我印象深刻。',
    drillPinyin: 'Zhè cì qù Yúnnán lǚxíng bùjǐn fēngjǐng mírén, dāngdìrén de rèqíng gèng ràng wǒ yìnxiàng shēnkè.',
    drillVi: 'Chuyến đi Vân Nam lần này không chỉ phong cảnh mê người, sự nhiệt tình của người địa phương còn khiến tôi ấn tượng sâu sắc hơn.',
    words: [
      ['印象', 'yìnxiàng', 'Ấn tượng', '她大方得体的谈吐给所有面试官留下了深刻印象。', 'Tā dàfāng détǐ de tántǔ gěi suǒyǒu miànshìguān liúxià le shēnkè yìnxiàng.', 'Cách ăn nói đĩnh đạc lịch thiệp của cô ấy để lại ấn tượng sâu sắc cho mọi giám khảo.'],
      ['体验', 'tǐyàn', 'Trải nghiệm', '比起打卡网红景点，我更喜欢沉浸式体验当地的慢生活。', 'Bǐqǐ dǎkǎ wǎnghóng jǐngdiǎn, wǒ gèng xǐhuan chénjìnshì tǐyàn dāngdì de màn shēnghuó.', 'So với check-in điểm hot mạng, tôi thích trải nghiệm sâu nhịp sống chậm địa phương hơn.'],
      ['独特', 'dútè', 'Độc đáo / Riêng biệt', '这座古镇保留了非常独特的建筑风格和茶文化。', 'Zhè zuò gǔzhèn bǎoliú le fēicháng dútè de jiànzhù fēnggé hé chá wénhuà.', 'Cổ trấn này giữ lại phong cách kiến trúc và văn hóa trà vô cùng độc đáo.'],
      ['启发', 'qǐfā', 'Gợi mở / Truyền cảm hứng', '读完这本人物传记，我受到了很大的启发。', 'Dúwán zhè běn rénwù zhuànjì, wǒ shòudào le hěn dà de qǐfā.', 'Đọc xong cuốn tiểu sử nhân vật này, tôi nhận được nguồn cảm hứng rất lớn.'],
    ],
  },
  {
    day: 6, week: 2, category: 'hsk5-exam',
    title: 'HSK 5 · Bài 6: Thành ngữ 4 chữ thông dụng (HSK 5)',
    focus: 'Thành ngữ: 一举两得 · 实事求是 · 循序渐进',
    grammarPattern: '成语 Thành ngữ 4 chữ trong văn nói',
    drillPhrase: '学习语言讲究循序渐进，每天听新闻既练听力又涨见识，真是一举两得。',
    drillPinyin: 'Xuéxí yǔyán jiǎngjiu xúnxùjiànjìn, měitiān tīng xīnwén jì liàn tīnglì yòu zhǎng jiànshi, zhēn shì yījǔliǎngdé.',
    drillVi: 'Học ngoại ngữ coi trọng tiến từng bước vững chắc, mỗi ngày nghe tin tức vừa luyện nghe vừa mở mang kiến thức, đúng là một công đôi việc.',
    words: [
      ['一举两得', 'yījǔliǎngdé', 'Một công đôi việc', '骑车上下班既环保又能锻炼身体，真是一举两得。', 'Qíchē shàngxiàbān jì huánbǎo yòu néng duànliàn shēntǐ, zhēn shì yījǔliǎngdé.', 'Đạp xe đi làm vừa bảo vệ môi trường vừa rèn sức khỏe, đúng là một công đôi việc.'],
      ['循序渐进', 'xúnxùjiànjìn', 'Tiến từng bước vững chắc', '掌握一门外语没有捷径，唯有循序渐进地积累。', 'Zhǎngwò yī mén wàiyǔ méiyǒu jiéjìng, wéiyǒu xúnxùjiànjìn de jīlěi.', 'Làm chủ một ngoại ngữ không có đường tắt, chỉ có tích lũy từng bước vững chắc.'],
      ['实事求是', 'shíshìqiúshì', 'Thực tế cầu thị / Nhìn thẳng sự thật', '做复盘报告要实事求是，既要看到成绩，更要直面问题。', 'Zuò fùpán bàogào yào shíshìqiúshì, jì yào kàndào chéngjì, gèng yào zhímiàn wèntí.', 'Làm báo cáo tổng kết phải thực tế cầu thị, vừa thấy thành tích vừa nhìn thẳng vấn đề.'],
      ['不可思议', 'bùkěsīyì', 'Không thể tin nổi / Kỳ diệu', '短短半年时间，她的中文口语进步得简直不可思议。', 'Duǎnduǎn bànnián shíjiān, tā de Zhōngwén kǒuyǔ jìnbù de jiǎnzhí bùkěsīyì.', 'Chỉ trong vỏn vẹn nửa năm, khẩu ngữ tiếng Trung của cô ấy tiến bộ thật khó tin.'],
    ],
  },
  {
    day: 7, week: 2, category: 'hsk5-work',
    title: 'HSK 5 · Bài 7: Quản lý tài chính & Tiêu dùng thông minh',
    focus: 'Cấu trúc: 理性消费 / 性价比',
    grammarPattern: '注重性价比 (Chú trọng hiệu năng/giá)',
    drillPhrase: '如今的消费者越来越理性，比起盲目追求低价，他们更看重产品性价比。',
    drillPinyin: 'Rújīn de xiāofèizhě yuèláiyuè lǐxìng, bǐqǐ mángmù zhuīqiú dījià, tāmen gèng kànzhòng chǎnpǐn xìngjiàbǐ.',
    drillVi: 'Người tiêu dùng ngày nay ngày càng lý trí, so với ham rẻ mù quáng, họ coi trọng tỷ lệ giá trị/giá tiền hơn.',
    words: [
      ['理性', 'lǐxìng', 'Lý trí / Tỉnh táo', '遇到促销活动时要保持理性，只买真正需要的东西。', 'Yùdào cùxiāo huódòng shí yào bǎochí lǐxìng, zhǐ mǎi zhēnzhèng xūyào de dōngxi.', 'Gặp đợt khuyến mãi phải giữ lý trí, chỉ mua thứ thực sự cần.'],
      ['预算', 'yùsuàn', 'Ngân sách', '这个季度的营销预算需要重新分配一下。', 'Zhège jìdù de yíngxiāo yùsuàn xūyào chóngxīn fēnpèi yīxià.', 'Ngân sách marketing quý này cần phân bổ lại một chút.'],
      ['性价比', 'xìngjiàbǐ', 'Tỷ lệ chất lượng/giá', '这款新能源车空间大续航长，性价比非常突出。', 'Zhè kuǎn xīn néngyuánchē kōngjiān dà xùháng cháng, xìngjiàbǐ fēicháng tūchū.', 'Mẫu xe điện này rộng rãi, đi xa, giá trị so với tầm giá cực kỳ nổi bật.'],
      ['值得', 'zhídé', 'Đáng giá / Xứng đáng', '把时间花在自我提升上，永远是最值得的投资。', 'Bǎ shíjiān huā zài zìwǒ tíshēng shàng, yǒngyuǎn shì zuì zhídé de tóuzī.', 'Dành thời gian nâng cấp bản thân luôn là khoản đầu tư đáng giá nhất.'],
    ],
  },
  {
    day: 8, week: 2, category: 'hsk5-life',
    title: 'HSK 5 · Bài 8: Giao tiếp tinh tế & Trí tuệ cảm xúc (EQ)',
    focus: 'Cấu trúc: 换位思考 / 委婉表达',
    grammarPattern: '换位思考 (Đặt mình vào vị trí người khác)',
    drillPhrase: '高情商的沟通往往源于换位思考，先理解对方的立场再提出建议。',
    drillPinyin: 'Gāo qíngshāng de gōutōng wǎngwǎng yuányú huànwèisīkǎo, xiān lǐjiě duìfāng de lìchǎng zài tíchū jiànyì.',
    drillVi: 'Giao tiếp EQ cao thường bắt nguồn từ việc đặt mình vào vị trí đối phương, hiểu lập trường họ trước rồi mới góp ý.',
    words: [
      ['情商', 'qíngshāng', 'Trí tuệ cảm xúc (EQ)', '她不仅业务能力强，而且情商极高，很受客户信赖。', 'Tā bùjǐn yèwù nénglì qiáng, érqiě qíngshāng jí gāo, hěn shòu kèhù xìnlài.', 'Cô ấy không chỉ giỏi chuyên môn mà EQ còn cực cao, rất được khách tin tưởng.'],
      ['立场', 'lìchǎng', 'Lập trường / Góc nhìn', '站在客户立场上思考问题，很多分歧就会迎刃而解。', 'Zhàn zài kèhù lìchǎng shàng sīkǎo wèntí, hěn duō fēnqí jiù huì yíngrèn’érjiě.', 'Đứng từ góc nhìn khách hàng suy nghĩ, nhiều bất đồng sẽ tự giải quyết êm đẹp.'],
      ['委婉', 'wěiwǎn', 'Khéo léo / Uyển chuyển', '拒绝别人时措辞要委婉，这样既表达了态度又不伤和气。', 'Jùjué biérén shí cuòcí yào wěiwǎn, zhèyàng jì biǎodá le tàidù yòu bù shāng héqì.', 'Khi từ chối cần dùng lời khéo léo, vừa rõ thái độ vừa giữ hòa khí.'],
      ['信任', 'xìnrèn', 'Tin tưởng / Tín nhiệm', '建立信任需要很长时间，所以我们要珍惜每一次承诺。', 'Jiànlì xìnrèn xūyào hěn cháng shíjiān, suǒyǐ wǒmen yào zhēnxī měi yī cì chéngnuò.', 'Xây dựng niềm tin cần rất nhiều thời gian, nên hãy trân trọng mỗi lời hứa.'],
    ],
  },
  {
    day: 9, week: 2, category: 'hsk5-grammar',
    title: 'HSK 5 · Bài 9: Công nghệ, AI & Đời sống số',
    focus: 'Cấu trúc: 一方面...另一方面... / 极大提升了...',
    grammarPattern: '一方面...另一方面... (Một mặt... mặt khác...)',
    drillPhrase: '人工智能一方面极大提升了办公效率，另一方面也促使我们不断学习新技能。',
    drillPinyin: 'Réngōng zhìnéng yī fāngmiàn jídà tíshēng le bàngōng xiàolǜ, lìng yī fāngmiàn yě cùshǐ wǒmen bùduàn xuéxí xīn jìnéng.',
    drillVi: 'AI một mặt nâng cao vượt bậc hiệu suất công việc, mặt khác cũng thúc đẩy ta không ngừng học kỹ năng mới.',
    words: [
      ['效率', 'xiàolǜ', 'Hiệu suất', '善用数字工具能让日常工作事半功倍。', 'Shànyòng shùzì gōngjù néng ràng rìcháng gōngzuò shìbàngōngbèi.', 'Biết tận dụng công cụ số giúp công việc hàng ngày làm ít được nhiều.'],
      ['普及', 'pǔjí', 'Phổ cập / Phổ biến rộng rãi', '移动支付的普及让人们的日常生活变得无比便捷。', 'Yídòng zhīfù de pǔjí ràng rénmen de rìcháng shēnghuó biànde wúbǐ biànjié.', 'Sự phổ cập thanh toán di động khiến đời sống trở nên vô cùng tiện lợi.'],
      ['促使', 'cùshǐ', 'Thúc đẩy / Khiến cho', '激烈的市场竞争促使企业加快了产品迭代速度。', 'Jīliè de shìchǎng jìngzhēng cùshǐ qǐyè jiākuài le chǎnpǐn diédài sùdù.', 'Cạnh tranh khốc liệt thúc đẩy doanh nghiệp tăng tốc cải tiến sản phẩm.'],
      ['隐私', 'yǐnsī', 'Quyền riêng tư', '在享受智能服务的同时，我们也要高度重视个人隐私保护。', 'Zài xiǎngshòu zhìnéng fúwù de tóngshí, wǒmen yě yào gāodù zhòngshì gèrén yǐnsī bǎohù.', 'Song song hưởng tiện ích thông minh, ta cần coi trọng bảo vệ quyền riêng tư.'],
    ],
  },
  {
    day: 10, week: 2, category: 'hsk5-exam',
    title: 'HSK 5 · Bài 10: Tổng ôn diễn thuyết & Chinh phục HSK 5',
    focus: 'Cấu trúc: 总而言之 / 归根到底 / 受益匪浅',
    grammarPattern: '总而言之 (Tóm lại là...)',
    drillPhrase: '总而言之，只要保持热爱并坚持每天开口说，这次学习一定会让你受益匪浅。',
    drillPinyin: 'Zǒng’éryánzhī, zhǐyào bǎochí rè’ài bìng jiānchí měitiān kāikǒu shuō, zhè cì xuéxí yīdìng huì ràng nǐ shòuyìfěiqiǎn.',
    drillVi: 'Tóm lại là, chỉ cần giữ niềm yêu thích và kiên trì mở miệng nói mỗi ngày, hành trình này chắc chắn sẽ mang lại lợi ích to lớn.',
    words: [
      ['总而言之', 'zǒng’éryánzhī', 'Tóm lại là / Nói chung lại', '总而言之，今天讨论的三项改进措施都非常具有可行性。', 'Zǒng’éryánzhī, jīntiān tǎolùn de sān xiàng gǎijìn cuòshī dōu fēicháng jùyǒu kěxíngxìng.', 'Tóm lại, ba giải pháp cải tiến bàn hôm nay đều có tính khả thi rất cao.'],
      ['受益匪浅', 'shòuyìfěiqiǎn', 'Thu hoạch được rất nhiều lợi ích', '听了那场行业专家的分享，我真是受益匪浅。', 'Tīng le nà chǎng hángyè zhuānjiā de fēnxiǎng, wǒ zhēn shì shòuyìfěiqiǎn.', 'Nghe buổi chia sẻ của chuyên gia ngành hôm đó, tôi thu hoạch được vô cùng nhiều.'],
      ['可行性', 'kěxíngxìng', 'Tính khả thi', '这个创意很新颖，接下来我们需要评估一下它的落地可行性。', 'Zhège chuàngyì hěn xīnyǐng, jiēxiàlái wǒmen xūyào pínggū yīxià tā de luòdì kěxíngxìng.', 'Ý tưởng này rất mới mẻ, tiếp theo ta cần đánh giá tính khả thi khi triển khai.'],
      ['坚持不懈', 'jiānchíbùxiè', 'Kiên trì không ngừng nghỉ', '任何令人羡慕的成果背后，都离不开日复一日的坚持不懈。', 'Rènhé lìngrén xiànmù de chéngguǒ bèihòu, dōu líbukāi rìfùyīrì de jiānchíbùxiè.', 'Sau mọi thành quả đáng ngưỡng mộ đều không thể thiếu sự kiên trì mỗi ngày.'],
    ],
  },
];

// ============================================================================
// 2. HSK 6 — CAO CẤP (6 BÀI CHUYÊN SÂU · 24 TỪ & THÀNH NGỮ ĐẮT GIÁ · TRANH LUẬN & DIỄN THUYẾT)
// ============================================================================
const RAW_HSK6_DAYS = [
  {
    day: 1, week: 1, category: 'hsk6-work',
    title: 'HSK 6 · Bài 1: Tư duy phản biện & Tranh luận sắc bén',
    focus: 'Cấu trúc: 固然...然而... / 毋庸置疑',
    grammarPattern: '固然...然而... (Quả thực... tuy nhiên...)',
    drillPhrase: '短期促销固然能拉动销量，然而长期口碑才是品牌立于不败之地的关键。',
    drillPinyin: 'Duǎnqī cùxiāo gùrán néng lādòng xiāoliàng, rán’ér chángqī kǒubēi cái shì pǐnpái lìyúbùbàizhīdì de guānjiàn.',
    drillVi: 'Khuyến mãi ngắn hạn quả thực có thể kéo doanh số, tuy nhiên uy tín lâu dài mới là chìa khóa giúp thương hiệu đứng vững bất bại.',
    words: [
      ['固然', 'gùrán', 'Quả thực / Tuy là', '天赋固然重要，但决定上限的往往是日复一日的坚持。', 'Tiānfù gùrán zhòngyào, dàn juédìng shàngxiàn de wǎngwǎng shì rìfùyīrì de jiānchí.', 'Thiên phú quả thực quan trọng, nhưng thứ quyết định đỉnh cao thường là sự kiên trì mỗi ngày.'],
      ['毋庸置疑', 'wúyōngzhìyí', 'Không còn nghi ngờ gì nữa', '毋庸置疑，数字化转型已经成为企业生存的必答题。', 'Wúyōngzhìyí, shùzìhuà zhuǎnxíng yǐjīng chéngwéi qǐyè shēngcún de bìdátí.', 'Không còn nghi ngờ gì nữa, chuyển đổi số đã trở thành bài toán bắt buộc để doanh nghiệp tồn tại.'],
      ['口碑', 'kǒubēi', 'Uy tín truyền miệng / Danh tiếng', '好产品自己会说话，客户的好口碑是最好的广告。', 'Hǎo chǎnpǐn zìjǐ huì shuōhuà, kèhù de hǎo kǒubēi shì zuì hǎo de guǎnggào.', 'Sản phẩm tốt tự biết lên tiếng, lời khen truyền miệng của khách hàng là quảng cáo tốt nhất.'],
      ['立于不败之地', 'lìyúbùbàizhīdì', 'Đứng ở thế bất bại', '只有不断创新核心技术，企业才能在激烈竞争中立于不败之地。', 'Zhǐyǒu bùduàn chuàngxīn héxīn jìshù, qǐyè cái néng zài jīliè jìngzhēng zhōng lìyúbùbàizhīdì.', 'Chỉ có liên tục đổi mới công nghệ lõi, doanh nghiệp mới đứng vững trong cạnh tranh khốc liệt.'],
    ],
  },
  {
    day: 2, week: 1, category: 'hsk6-work',
    title: 'HSK 6 · Bài 2: Xử lý khủng hoảng & Ngoại giao khéo léo',
    focus: 'Cấu trúc: 权衡利弊 / 化危为机',
    grammarPattern: '权衡利弊 (Cân nhắc thiệt hơn)',
    drillPhrase: '面对突发状况，我们必须冷静权衡利弊，力争把挑战转化为新的契机。',
    drillPinyin: 'Miànduì tūfā zhuàngkuàng, wǒmen bìxū lěngjìng quánhéng lìbì, lìzhēng bǎ tiǎozhàn zhuǎnhuà wéi xīn de qìjī.',
    drillVi: 'Đối mặt tình huống bất ngờ, chúng ta phải bình tĩnh cân nhắc thiệt hơn, nỗ lực biến thách thức thành thời cơ mới.',
    words: [
      ['权衡', 'quánhéng', 'Cân nhắc / Đong đếm', '在做重大决策前，她总是会全面权衡成本与收益。', 'Zài zuò zhòngdà juécè qián, tā zǒngshì huì quánmiàn quánhéng chéngběn yǔ shōuyì.', 'Trước khi ra quyết định lớn, cô ấy luôn cân nhắc toàn diện chi phí và lợi ích.'],
      ['契机', 'qìjī', 'Thời cơ / Bước ngoặt', '这次战略合作为双方开拓东南亚市场提供了绝佳契机。', 'Zhè cì zhànlüè hézuò wèi shuāngfāng kāituò Dōngnányà shìchǎng tígōng le juéjiā qìjī.', 'Hợp tác chiến lược lần này mang lại thời cơ tuyệt vời cho hai bên mở rộng thị trường Đông Nam Á.'],
      ['妥善', 'tuǒshàn', 'Thỏa đáng / Chu toàn', '请您放心，客服团队会在今天内妥善处理您的诉求。', 'Qǐng nín fàngxīn, kèfú tuánduì huì zài jīntiān nèi tuǒshàn chǔlǐ nín de sùqiú.', 'Xin anh/chị yên tâm, đội CSKH sẽ xử lý thỏa đáng yêu cầu của anh/chị ngay trong hôm nay.'],
      ['统筹', 'tǒngchóu', 'Điều phối tổng thể', '大型项目最考验负责人的统筹协调能力和抗压素质。', 'Dàxíng xiàngmù zuì kǎoyàn fùzérén de tǒngchóu xiétiáo nénglì hé kàngyā sùzhì.', 'Dự án lớn thử thách nhất năng lực điều phối tổng thể và bản lĩnh chịu áp lực của người đứng đầu.'],
    ],
  },
  {
    day: 3, week: 2, category: 'hsk6-grammar',
    title: 'HSK 6 · Bài 3: Diễn đạt tinh tế & Sắc thái ngôn từ',
    focus: 'Cấu trúc: 潜移默化 · 精益求精 · 有的放矢',
    grammarPattern: '精益求精 (Tốt rồi càng muốn tốt hơn)',
    drillPhrase: '工匠精神的精髓在于精益求精，哪怕是一毫米的误差也不轻易妥协。',
    drillPinyin: 'Gōngjiàng jīngshén de jīngsuǐ zàiyú jīngyìqiújīng, nǎpà shì yī háomǐ de wùchā yě bù qīngyì tuǒxié.',
    drillVi: 'Tinh hoa của tinh thần nghệ nhân nằm ở việc không ngừng hoàn thiện, dù chỉ sai số 1 milimet cũng không dễ dàng thỏa hiệp.',
    words: [
      ['精益求精', 'jīngyìqiújīng', 'Càng tinh xảo, càng hoàn mỹ', '他们对产品设计精益求精，赢得了全球用户的高度赞誉。', 'Tāmen duì chǎnpǐn shèjì jīngyìqiújīng, yíngdé le quánqiú yònghù de gāodù zànyù.', 'Họ chăm chút hoàn mỹ từng chi tiết thiết kế sản phẩm, giành được lời khen cao từ người dùng toàn cầu.'],
      ['潜移默化', 'qiányímòhuà', 'Thấm dần một cách tự nhiên', '每天沉浸在纯正的语境里，语感会在潜移默化中形成。', 'Měitiān chénjìn zài chúnzhèng de yǔjìng lǐ, yǔgǎn huì zài qiányímòhuà zhōng xíngchéng.', 'Mỗi ngày đắm mình trong ngữ cảnh chuẩn, cảm giác ngôn ngữ sẽ hình thành thấm dần tự nhiên.'],
      ['有的放矢', 'yǒudìfàngshǐ', 'Nhắm đúng đích / Có trọng tâm', '有了声学数据分析，我们纠正声调就能做到有的放矢。', 'Yǒu le shēngxué shùjù fēnxī, wǒmen jiūzhèng shēngdiào jiù néng zuòdào yǒudìfàngshǐ.', 'Có phân tích dữ liệu âm học, chúng ta sửa thanh điệu sẽ nhắm trúng đích ngay.'],
      ['精髓', 'jīngsuǐ', 'Tinh hoa / Cốt lõi', '真正学懂一门语言，关键在于领悟它背后的文化精髓。', 'Zhēnzhèng xuédǒng yī mén yǔyán, guānjiàn zàiyú lǐngwù tā bèihòu de wénhuà jīngsuǐ.', 'Học thực sự thấu hiểu một ngôn ngữ, mấu chốt là cảm nhận được tinh hoa văn hóa phía sau nó.'],
    ],
  },
  {
    day: 4, week: 2, category: 'hsk6-exam',
    title: 'HSK 6 · Bài 4: Bình luận xã hội & Kinh tế hiện đại',
    focus: 'Cấu trúc: 归根结底... / 相辅相成',
    grammarPattern: '归根结底 (Quy cho cùng / Xét đến tận gốc)',
    drillPhrase: '归根结底，技术创新与用户体验是相辅相成的，缺一不可。',
    drillPinyin: 'Guīgēnjiédǐ, jìshù chuàngxīn yǔ yònghù tǐyàn shì xiāngfǔxiāngchéng de, quēyībùkě.',
    drillVi: 'Xét đến tận gốc, đổi mới công nghệ và trải nghiệm người dùng bổ trợ lẫn nhau, thiếu một không được.',
    words: [
      ['归根结底', 'guīgēnjiédǐ', 'Quy cho cùng / Xét tận gốc', '商业竞争归根结底拼的是谁能持续为用户创造真实价值。', 'Shāngyè jìngzhēng guīgēnjiédǐ pīn de shì shéi néng chíxù wèi yònghù chuàngzào zhēnshí jiàzhí.', 'Cạnh tranh thương mại quy cho cùng là xem ai tạo giá trị thật bền bỉ cho người dùng.'],
      ['相辅相成', 'xiāngfǔxiāngchéng', 'Bổ trợ lẫn nhau cùng phát triển', '听力和口语相辅相成，多听地道音频能让表达更流畅。', 'Tīnglì hé kǒuyǔ xiāngfǔxiāngchéng, duō tīng dìdào yīnpín néng ràng biǎodá gèng liúchàng.', 'Nghe và nói bổ trợ lẫn nhau, nghe nhiều audio bản xứ giúp diễn đạt trôi chảy hơn.'],
      ['高瞻远瞩', 'gāozhānyuǎnzhǔ', 'Nhìn xa trông rộng', '优秀的领导者不仅解决当下问题，更能高瞻远瞩地布局未来。', 'Yōuxiù de lǐngdǎozhě bùjǐn jiějué dāngxià wèntí, gèng néng gāozhānyuǎnzhǔ de bùjú wèilái.', 'Nhà lãnh đạo giỏi không chỉ giải quyết việc trước mắt mà còn nhìn xa trông rộng định hình tương lai.'],
      ['一针见血', 'yīzhēnjiànxiě', 'Đánh trúng tim đen / Sắc bén', '她的点评总是一针见血，几句话就能指出方案的核心漏洞。', 'Tā de diǎnpíng zǒngshì yīzhēnjiànxiě, jǐ jù huà jiù néng zhǐchū fāng’àn de héxīn lòudòng.', 'Nhận xét của cô ấy luôn sắc bén trúng đích, vài câu đã chỉ ra lỗ hổng cốt lõi của phương án.'],
    ],
  },
  {
    day: 5, week: 2, category: 'hsk6-work',
    title: 'HSK 6 · Bài 5: Quản trị nhân sự & Văn hóa đội ngũ',
    focus: 'Thành ngữ: 凝聚力 · 同舟共济 · 独当一面',
    grammarPattern: '独当一面 (Đủ bản lĩnh gánh vác một mảng lớn)',
    drillPhrase: '优秀的管理者懂得充分授权，让每位核心成员都能在关键时刻独当一面。',
    drillPinyin: 'Yōuxiù de guǎnlǐzhě dǒngde chōngfèn shòuquán, ràng měi wèi héxīn chéngyuán dōu néng zài guānjiàn shíkè dúdāngyīmiàn.',
    drillVi: 'Người quản lý giỏi biết trao quyền đầy đủ để mỗi thành viên nòng cốt đều đủ sức gánh vác lúc then chốt.',
    words: [
      ['凝聚力', 'níngjùlì', 'Sức gắn kết (đội nhóm)', '清晰透明的共同目标能极大增强团队的凝聚力。', 'Qīngxī tòumíng de gòngtóng mùbiāo néng jídà zēngqiáng tuánduì de níngjùlì.', 'Mục tiêu chung rõ ràng minh bạch giúp tăng mạnh sức gắn kết đội ngũ.'],
      ['授权', 'shòuquán', 'Trao quyền / Ủy quyền', '适当授权不仅能解放管理者，还能激发下属的主人翁意识。', 'Shìdàng shòuquán bùjǐn néng jiěfàng guǎnlǐzhě, hái néng jīfā xiàshǔ de zhǔrénwēng yìshí.', 'Trao quyền đúng mức vừa giải phóng sếp vừa khơi dậy tinh thần làm chủ của nhân viên.'],
      ['独当一面', 'dúdāngyīmiàn', 'Độc lập gánh vác một mảng', '经过两年历练，她已经成长为可以独当一面的区域负责人。', 'Jīngguò liǎng nián lìliàn, tā yǐjīng chéngzhǎng wéi kěyǐ dúdāngyīmiàn de qūyù fùzérén.', 'Sau 2 năm tôi luyện, cô ấy đã trưởng thành thành quản lý khu vực đủ sức gánh vác.'],
      ['同舟共济', 'tóngzhōugòngjì', 'Đồng cam cộng khổ / Chung thuyền vượt sóng', '越是在市场低谷期，团队越需要同舟共济、携手破浪。', 'Yuè shì zài shìchǎng dīgǔqī, tuánduì yuè xūyào tóngzhōugòngjì, xiéshǒu pòlàng.', 'Càng trong giai đoạn thị trường trầm lắng, đội ngũ càng cần đồng lòng vượt sóng.'],
    ],
  },
  {
    day: 6, week: 2, category: 'hsk6-life',
    title: 'HSK 6 · Bài 6: Tâm lý học hiện đại & Chữa lành nội tâm',
    focus: 'Cấu trúc: 与其内耗，不如... / 豁然开朗',
    grammarPattern: '豁然开朗 (Bừng tỉnh, thoáng đãng hẳn ra)',
    drillPhrase: '与其反复陷入精神内耗，不如静下心来梳理思绪，换个角度往往会豁然开朗。',
    drillPinyin: 'Yǔqí fǎnfù xiànrù jīngshén nèihào, bùrú jìngxiàxīn lái shūlǐ sīxù, huàn gè jiǎodù wǎngwǎng huì huòránkāilǎng.',
    drillVi: 'Thay vì lặp đi lặp lại tự hao tổn tinh thần, hãy tĩnh tâm gỡ rối suy nghĩ, đổi góc nhìn thường sẽ thấy sáng rõ ngay.',
    words: [
      ['豁然开朗', 'huòránkāilǎng', 'Bỗng thấy sáng tỏ, nhẹ nhõm', '听完老师的一番点拨，我原本纠结的难题顿时豁然开朗。', 'Tīngwán lǎoshī de yī fān diǎnbō, wǒ yuánběn jiūjié de nántí dùnshí huòránkāilǎng.', 'Nghe xong lời gợi mở của cô, bài toán tôi băn khoăn bỗng sáng tỏ ngay lập tức.'],
      ['从容', 'cóngróng', 'Ung dung / Điềm tĩnh', '真正的优雅，是在突如其来的变化面前依然保持从容不迫。', 'Zhēnzhèng de yōuyǎ, shì zài tūrúqílái de biànhuà miànqián yīrán bǎochí cóngróngbùpò.', 'Sự thanh lịch đích thực là vẫn giữ vẻ ung dung điềm tĩnh trước biến cố bất ngờ.'],
      ['共鸣', 'gòngmíng', 'Sự đồng điệu / Cộng hưởng', '真诚的故事最能跨越语言障碍，引发听众内心深处的共鸣。', 'Zhēnchéng de gùshi zuì néng kuàyuè yǔyán zhàng’ài, yǐnfā tīngzhòng nèixīn shēnchù de gòngmíng.', 'Câu chuyện chân thành dễ vượt rào cản ngôn ngữ và chạm tới sự đồng điệu sâu thẳm nhất.'],
      ['梳理', 'shūlǐ', 'Sắp xếp, hệ thống lại', '每天睡前花五分钟梳理一下当天的收获，思路会清晰很多。', 'Měitiān shuìqián huā wǔ fēnzhōng shūlǐ yīxià dàngtiān de shōuhuò, sīlù huì qīngxī hěn duō.', 'Mỗi tối dành 5 phút hệ thống lại điều thu hoạch trong ngày, tư duy sẽ sáng hơn nhiều.'],
    ],
  },
  {
    day: 7, week: 2, category: 'hsk6-work',
    title: 'HSK 6 · Bài 7: Đàm phán giá trị & Nghệ thuật nhượng bộ',
    focus: 'Thành ngữ: 求同存异 · 不卑不亢 · 恰到好处',
    grammarPattern: '求同存异 (Tìm điểm chung, tôn trọng khác biệt)',
    drillPhrase: '高水平的商务谈判讲究求同存异、不卑不亢，既守住底线又留足回旋余地。',
    drillPinyin: 'Gāo shuǐpíng de shāngwù tánpàn jiǎngjiu qiútóngcúnyì, bùbēibùkàng, jì shǒuzhù dǐxiàn yòu liúzú huíxuán yúdì.',
    drillVi: 'Đàm phán thương mại đẳng cấp đề cao tìm điểm chung tôn trọng khác biệt, không tự ti cũng không kiêu ngạo, vừa giữ giới hạn vừa chừa đường lui.',
    words: [
      ['求同存异', 'qiútóngcúnyì', 'Tìm điểm chung, gác lại khác biệt', '跨国合作难免有文化差异，关键在于秉持求同存异的态度。', 'Kuàguó hézuò nánmiǎn yǒu wénhuà chāyì, guānjiàn zàiyú bǐngchí qiútóngcúnyì de tàidù.', 'Hợp tác xuyên quốc gia khó tránh khác biệt văn hóa, mấu chốt là giữ thái độ tìm điểm chung.'],
      ['不卑不亢', 'bùbēibùkàng', 'Đĩnh đạc, không khúm núm không kiêu ngạo', '面对国际大客户，她的言行举止始终落落大方、不卑不亢。', 'Miànduì guójì dà kèhù, tā de yánxíng jǔzhǐ shǐzhōng luòluòdàfāng, bùbēibùkàng.', 'Trước khách hàng lớn quốc tế, phong thái cô ấy luôn tự tin đĩnh đạc.'],
      ['底线', 'dǐxiàn', 'Giới hạn cuối cùng / Lằn ranh đỏ', '谈判桌上可以灵活调整条款，但核心质量标准是不可动摇的底线。', 'Tánpànzhuō shàng kěyǐ línghuó tiáozhěng tiáokuǎn, dàn héxīn zhìliàng biāozhǔn shì bùkě dòngyáo de dǐxiàn.', 'Trên bàn đàm phán có thể linh hoạt điều khoản, nhưng chất lượng lõi là giới hạn không thể lay chuyển.'],
      ['恰到好处', 'qiàdàohǎochù', 'Vừa vặn hoàn hảo / Đúng mực', '她这句幽默的开场白恰到好处地化解了会场的紧张气氛。', 'Tā zhè jù yōumò de kāichǎngbái qiàdàohǎochù de huàjiě le huìchǎng de jǐnzhāng qìfēn.', 'Câu mở đầu hài hước của cô ấy đã hóa giải bầu không khí căng thẳng một cách vừa vặn hoàn hảo.'],
    ],
  },
  {
    day: 8, week: 2, category: 'hsk6-grammar',
    title: 'HSK 6 · Bài 8: Phát triển bền vững & Kinh tế xanh',
    focus: 'Cấu trúc: 势在必行 · 任重道远',
    grammarPattern: '势在必行 (Tất yếu phải làm, không thể đảo ngược)',
    drillPhrase: '推动绿色低碳转型已是大势所趋、势在必行，尽管前路依然任重道远。',
    drillPinyin: 'Tuīdòng lǜsè dītàn zhuǎnxíng yǐ shì dàshìsuǒqū, shìzàibìxíng, jǐnguǎn qiánlù yīrán rènzhòngdàoyuǎn.',
    drillVi: 'Thúc đẩy chuyển đổi xanh phát thải thấp đã là xu thế tất yếu không thể đảo ngược, dù chặng đường phía trước vẫn nặng nề dài lâu.',
    words: [
      ['势在必行', 'shìzàibìxíng', 'Tất yếu phải thực hiện', '升级数字化客户管理系统已经势在必行。', 'Shēngjí shùzìhuà kèhù guǎnlǐ xìtǒng yǐjīng shìzàibìxíng.', 'Nâng cấp hệ thống quản trị khách hàng số hóa là việc tất yếu phải làm.'],
      ['大势所趋', 'dàshìsuǒqū', 'Xu thế lớn tất yếu của thời đại', '电动化与智能化深度融合已成为全球汽车产业的大势所趋。', 'Diàndònghuà yǔ zhìnénghuà shēndù rónghé yǐ chéngwéi quánqiú qìchē chǎnyè de dàshìsuǒqū.', 'Điện khí hóa kết hợp thông minh hóa đã là xu thế tất yếu của ngành ô tô toàn cầu.'],
      ['任重道远', 'rènzhòngdàoyuǎn', 'Trọng trách nặng nề, đường dài phía trước', '打造世界级品牌绝非朝夕之功，我们深知任重道远。', 'Dǎzào shìjièjí pǐnpái juéfēi zhāoxīzhīgōng, wǒmen shēnzhī rènzhòngdàoyuǎn.', 'Xây dựng thương hiệu đẳng cấp thế giới không phải chuyện sớm chiều, ta hiểu rõ trọng trách còn dài.'],
      ['可持续', 'kěchíxù', 'Bền vững', '只有建立可持续的商业模式，企业才能穿越经济周期。', 'Zhǐyǒu jiànlì kěchíxù de shāngyè móshì, qǐyè cái néng chuānyuè jīngjì zhōuqī.', 'Chỉ có xây dựng mô hình kinh doanh bền vững doanh nghiệp mới vượt qua các chu kỳ kinh tế.'],
    ],
  },
  {
    day: 9, week: 2, category: 'hsk6-life',
    title: 'HSK 6 · Bài 9: Đọc sách, Nghệ thuật & Phẩm vị sống',
    focus: 'Thành ngữ: 博览群书 · 独具匠心 · 赏心悦目',
    grammarPattern: '独具匠心 (Sáng tạo tinh tế độc đáo)',
    drillPhrase: '这座美术馆的灯光与空间布局独具匠心，置身其中令人赏心悦目。',
    drillPinyin: 'Zhè zuò měishùguǎn de dēngguāng yǔ kōngjiān bùjú dújùjiàngxīn, zhìshēn qízhōng lìngrén shǎngxīnyuèmù.',
    drillVi: 'Ánh sáng và bố cục không gian của bảo tàng mỹ thuật này cực kỳ tinh tế độc đáo, đứng bên trong thật mãn nhãn dễ chịu.',
    words: [
      ['独具匠心', 'dújùjiàngxīn', 'Sáng tạo tinh xảo độc đáo', '这款概念车的内饰细节独具匠心，处处体现东方美学。', 'Zhè kuǎn gàiniànchē de nèishì xìjié dújùjiàngxīn, chùchù tǐxiàn Dōngfāng měixué.', 'Chi tiết nội thất mẫu xe ý tưởng này cực tinh xảo, toát lên mỹ học phương Đông.'],
      ['赏心悦目', 'shǎngxīnyuèmù', 'Đẹp mắt, khiến lòng thư thái', '整洁雅致的展厅环境总能让到访客户感到赏心悦目。', 'Zhěngjié yǎzhì de zhǎntīng huánjìng zǒng néng ràng dàofǎng kèhù gǎndào shǎngxīnyuèmù.', 'Không gian showroom gọn gàng thanh lịch luôn khiến khách ghé thăm thấy dễ chịu mãn nhãn.'],
      ['博览群书', 'bólǎnqúnshū', 'Đọc rộng hiểu sâu nhiều sách', '他之所以出口成章，全靠多年来博览群书的深厚积累。', 'Tā zhīsuǒyǐ chūkǒuchéngzhāng, quán kào duōnián lái bólǎnqúnshū de shēnhòu jīlěi.', 'Anh ấy mở miệng là thành văn nhờ tích lũy đọc rộng suốt nhiều năm.'],
      ['审美', 'shěnměi', 'Thẩm mỹ / Gu nghệ thuật', '好设计不仅满足实用功能，更能潜移默化地提升大众审美。', 'Hǎo shèjì bùjǐn mǎnzú shíyòng gōngnéng, gèng néng qiányímòhuà de tíshēng dàzhòng shěnměi.', 'Thiết kế tốt không chỉ hữu dụng mà còn âm thầm nâng tầm thẩm mỹ đại chúng.'],
    ],
  },
  {
    day: 10, week: 2, category: 'hsk6-exam',
    title: 'HSK 6 · Bài 10: Tổng kết HSK 6 & Tư duy sắc sảo',
    focus: 'Thành ngữ: 举一反三 · 融会贯通 · 炉火纯青',
    grammarPattern: '融会贯通 (Hội tụ thấu hiểu xuyên suốt)',
    drillPhrase: '把语法、成语和语音语调融会贯通后，Vi的中文表达定能达到炉火纯青的境界！',
    drillPinyin: 'Bǎ yǔfǎ, chéngyǔ hé yǔyīn yǔdiào rónghuìguàntōng hòu, Vi de Zhōngwén biǎodá dìng néng dádào lúhuǒchúnqīng de jìngjiè!',
    drillVi: 'Khi đã hòa quyện nhuần nhuyễn ngữ pháp, thành ngữ và ngữ điệu, cách diễn đạt tiếng Trung của Vi chắc chắn đạt độ điêu luyện!',
    words: [
      ['融会贯通', 'rónghuìguàntōng', 'Thông suốt, vận dụng nhuần nhuyễn', '学完知识点后多在对话中演练，才能真正做到融会贯通。', 'Xuéwán zhīshidiǎn hòu duō zài duìhuà zhōng yǎnliàn, cái néng zhēnzhèng zuòdào rónghuìguàntōng.', 'Học xong kiến thức cần thực hành nhiều trong hội thoại mới vận dụng nhuần nhuyễn được.'],
      ['举一反三', 'jǔyīfǎnsān', 'Học một biết mười / Suy rộng ra', '掌握核心句型后学会举一反三，口语表达力会瞬间倍增。', 'Zhǎngwò héxīn jùxíng hòu xuéhuì jǔyīfǎnsān, kǒuyǔ biǎodálì huì shùnjiān bèizēng.', 'Nắm chắc mẫu câu lõi rồi biết suy rộng, sức diễn đạt sẽ tăng gấp bội ngay.'],
      ['炉火纯青', 'lúhuǒchúnqīng', 'Đạt độ điêu luyện, thuần thục đỉnh cao', '她对中越双语同声传译的掌控已经达到炉火纯青的程度。', 'Tā duì Zhōng-Yuè shuāngyǔ tóngshēng chuányì de zhǎngkòng yǐjīng dádào lúhuǒchúnqīng de chéngdù.', 'Khả năng phiên dịch cabin song ngữ Trung–Việt của cô ấy đã đạt độ điêu luyện.'],
      ['境界', 'jìngjiè', 'Cảnh giới / Tầm mức', '持续精进会带我们走向更开阔的人生境界。', 'Chíxù jīngjìn huì dài wǒmen zǒuxiàng gèng kāikuò de rénshēng jìngjiè.', 'Không ngừng hoàn thiện bản thân sẽ đưa ta tới những tầm cao rộng mở hơn.'],
    ],
  },
];

// ==================== BUILD FULL PACKS MATCHING app-zh.js SCHEMA ====================
function buildPack({ key, tag, badge, rawDays, drills, liveClasses, listening, scenarios, reflex, game }) {
  const roadmapDays = buildRoadmapDays(key, tag, rawDays);
  const allVocab = roadmapDays.flatMap((d) => d.words);
  return {
    key,
    tag,
    badge,
    roadmapDays,
    allVocab,
    phonemeDrills: drills,
    liveClasses,
    listeningDrills: listening,
    scenarios,
    reflexPrompts: reflex,
    gameStages: game,
  };
}

export const HSK5_PACK = buildPack({
  key: 'hsk5',
  tag: 'HSK 5',
  badge: 'HSK 5 · Trung Cao Cấp',
  rawDays: RAW_HSK5_DAYS,
  drills: [
    {
      id: 'hsk5-rhythm',
      symbol: 'Nhịp câu phức HSK 5',
      name: 'Ngắt hơi chuẩn trong câu ghép 与其...不如... / 随着...',
      tagline: 'Nói câu dài 16–22 chữ mượt mà không bị hụt hơi',
      tipVi: 'Ở HSK 5, Vi chú ý ngắt nhịp nhẹ sau liên từ mở đầu (在我看来 / 随着...) và nhấn trọng âm vào vế chính sau 不如 / 更.',
      phrases: RAW_HSK5_DAYS.slice(0, 4).map((d) => ({ hanzi: d.drillPhrase, pinyin: d.drillPinyin, vi: d.drillVi })),
    },
    {
      id: 'hsk5-idioms',
      symbol: 'Thành ngữ 4 chữ HSK 5',
      name: 'Nhịp 2–2 chuẩn Bắc Kinh cho Thành ngữ 成语',
      tagline: '一举两得 · 循序渐进 · 实事求是 · 不可思议',
      tipVi: 'Mọi thành ngữ 4 chữ đều đọc theo nhịp 2–2 gọn gàng (一举 · 两得), giữ rõ từng thanh điệu không nuốt âm tiết thứ 2.',
      phrases: RAW_HSK5_DAYS[5].words.map((w) => ({ hanzi: w[3], pinyin: w[4], vi: w[5] })),
    },
  ],
  liveClasses: [
    {
      id: 'hsk5-cls-1',
      number: 1,
      badge: 'HSK 5 · LỚP 1–1',
      duration: '8 phút',
      title: 'Trình bày quan điểm sắc bén trong họp',
      subtitle: 'Làm chủ 在我看来 · 与其...不如... · 针对',
      coachIntroZh: 'Vi你好！欢迎来到HSK 5进阶课堂，今天我们练习如何用中文自信地表达观点！',
      coachIntroPinyin: 'Vi nǐ hǎo! Huānyíng láidào HSK 5 jìnjiē kètáng, jīntiān wǒmen liànxí rúhé yòng Zhōngwén zìxìn de biǎodá guāndiǎn!',
      coachIntroVi: 'Chào Vi! Chào mừng đến lớp nâng cao HSK 5, hôm nay cô trò mình luyện diễn đạt quan điểm thật tự tin bằng tiếng Trung nhé!',
      warmupHintVi: 'Mở lời bằng 在我看来... (Theo quan điểm của em...) để tạo phong thái chuyên nghiệp ngay!',
      lessons: [
        {
          formula: '在我看来，与其 [Cách cũ]，不如 [Cách tốt hơn]。',
          pinyin: 'Zài wǒ kànlái, yǔqí [...], bùrú [...].',
          meaningVi: 'Theo quan điểm của tôi, thay vì..., chi bằng...',
          coachExplainVi: 'Cấu trúc "đinh" của HSK 5 & HSKK Cao cấp — dùng để đề xuất giải pháp cực kỳ thuyết phục.',
          practiceTarget: '在我看来，与其盲目加班，不如先把工作重点理清楚。',
          practicePinyin: 'Zài wǒ kànlái, yǔqí mángmù jiābān, bùrú xiān bǎ gōngzuò zhòngdiǎn lǐ qīngchu.',
        },
      ],
      roleplay: {
        roleDescription: 'Vi và Cô Linh thảo luận tối ưu hiệu suất làm việc nhóm bằng tiếng Trung HSK 5!',
        turns: [
          {
            coachZh: 'Vi，最近团队经常加班但进度还是偏慢，你怎么看这个问题？',
            coachPinyin: 'Vi, zuìjìn tuánduì jīngcháng jiābān dàn jìndù háishi piān màn, nǐ zěnme kàn zhège wèntí?',
            coachVi: 'Vi ơi, dạo này nhóm hay tăng ca mà tiến độ vẫn hơi chậm, em nhìn nhận vấn đề này thế nào?',
            hintVi: 'Dùng 在我看来，与其...不如... để đề xuất sắp xếp lại trọng tâm công việc.',
            fallbackUpgrade: {
              hanzi: '在我看来，与其盲目加班，不如先把工作重点理清楚，提高沟通效率。',
              pinyin: 'Zài wǒ kànlái, yǔqí mángmù jiābān, bùrú xiān bǎ gōngzuò zhòngdiǎn lǐ qīngchu, tígāo gōutōng xiàolǜ.',
            },
          },
        ],
      },
    },
  ],
  listening: [
    {
      id: 'zh-hsk5-l1',
      pack: 'work',
      packLabel: '💼 HSK 5 · Công việc',
      speedLabel: 'Tốc độ thi HSK 5',
      audioText: '在我看来，与其盲目加班，不如先把工作重点理清楚，这样效率反而更高。',
      audioPinyin: 'Zài wǒ kànlái, yǔqí mángmù jiābān, bùrú xiān bǎ gōngzuò zhòngdiǎn lǐ qīngchu, zhèyàng xiàolǜ fǎn’ér gèng gāo.',
      viTranscript: 'Theo tôi, thay vì tăng ca mù quáng, chi bằng sắp xếp rõ trọng tâm trước, như vậy hiệu suất ngược lại còn cao hơn.',
      keywords: ['与其...不如...', '工作重点', '效率更高'],
      toneDecode: 'Nghe kỹ vế sau 不如 — đó luôn là phương án người nói ủng hộ!',
      intentQuestion: 'Người nói khuyên nên làm gì để tăng hiệu suất?',
      intentOptions: ['Sắp xếp rõ trọng tâm trước thay vì tăng ca mù quáng', 'Tăng ca thêm mỗi tối', 'Hủy bỏ cuộc họp'],
      modelReplies: ['我完全同意，把重点理清楚确实能事半功倍。'],
    },
    {
      id: 'zh-hsk5-l2',
      pack: 'life',
      packLabel: '🎯 HSK 5 · Đời sống',
      speedLabel: 'Tốc độ thi HSK 5',
      audioText: '学习语言讲究循序渐进，每天听十五分钟播客既练听力又涨见识，真是一举两得。',
      audioPinyin: 'Xuéxí yǔyán jiǎngjiu xúnxùjiànjìn, měitiān tīng shíwǔ fēnzhōng bōkè jì liàn tīnglì yòu zhǎng jiànshi, zhēn shì yījǔliǎngdé.',
      viTranscript: 'Học ngoại ngữ cần tiến từng bước, mỗi ngày nghe podcast 15 phút vừa luyện nghe vừa mở mang kiến thức, đúng là một công đôi việc.',
      keywords: ['循序渐进', '一举两得'],
      toneDecode: 'Chú ý nhịp 2–2 của thành ngữ 循序渐进 và 一举两得.',
      intentQuestion: 'Lợi ích của việc nghe podcast mỗi ngày là gì?',
      intentOptions: ['Vừa luyện nghe vừa mở mang kiến thức', 'Chỉ giúp dễ ngủ hơn', 'Thay thế hoàn toàn việc nói'],
      modelReplies: ['确实如此，每天坚持一点点进步非常显著。'],
    },
    {
      id: 'zh-hsk5-l3',
      pack: 'work',
      packLabel: '📊 HSK 5 · Kinh tế',
      speedLabel: 'Tốc độ thi HSK 5',
      audioText: '比起盲目追求低价，如今的消费者更看重产品的性价比与售后服务体验。',
      audioPinyin: 'Bǐqǐ mángmù zhuīqiú dījià, rújīn de xiāofèizhě gèng kànzhòng chǎnpǐn de xìngjiàbǐ yǔ shòuhòu fúwù tǐyàn.',
      viTranscript: 'So với chạy theo giá rẻ mù quáng, người tiêu dùng ngày nay coi trọng tỷ lệ hiệu năng/giá và dịch vụ hậu mãi hơn.',
      keywords: ['比起', '性价比', '售后服务'],
      toneDecode: 'Nghe rõ cấu trúc đối lập 比起...更看重... để nắm đúng xu hướng tiêu dùng.',
      intentQuestion: 'Người tiêu dùng ngày nay coi trọng điều gì nhất?',
      intentOptions: ['Tỷ lệ hiệu năng/giá và hậu mãi', 'Chỉ chọn sản phẩm rẻ nhất', 'Không quan tâm dịch vụ'],
      modelReplies: ['没错，现在大家购物更理性，既看品质也看售后保障。'],
    },
  ],
  scenarios: [
    {
      id: 'hsk5-sc-1',
      featured: true,
      icon: '💼',
      level: 'HSK 5',
      title: 'Họp đề xuất tối ưu dự án (HSK 5)',
      desc: 'Luyện nêu quan điểm khách quan & chốt phương án cùng đối tác Trung Quốc qua 3 lượt.',
      isFreeTalk: false,
      opener: {
        hanzi: 'Vi你好！针对下季度的推广方案，你觉得我们最应该优先解决哪一块？',
        pinyin: 'Vi nǐ hǎo! Zhēnduì xià jìdù de tuīguǎng fāng’àn, nǐ juéde wǒmen zuì yīnggāi yōuxiān jiějué nǎ yī kuài?',
        vi: 'Chào Vi! Với phương án quảng bá quý tới, em thấy mình nên ưu tiên giải quyết mảng nào nhất?',
      },
      turns: [
        {
          coachHanzi: '这个切入点很清晰。但预算有限，如果推广渠道和售后体验只能先保一个，你怎么选？',
          coachPinyin: 'Zhège qiērùdiǎn hěn qīngxī. Dàn yùsuàn yǒuxiàn, rúguǒ tuīguǎng qúdào hé shòuhòu tǐyàn zhǐ néng xiān bǎo yī gè, nǐ zěnme xuǎn?',
          coachVi: 'Góc tiếp cận này rất rõ ràng. Nhưng ngân sách có hạn, nếu chỉ giữ trước một trong hai là kênh quảng bá và hậu mãi, em chọn bên nào?',
          hints: [
            { hanzi: '与其盲目投广告，不如先把售后体验和性价比做扎实。', pinyin: 'Yǔqí mángmù tóu guǎnggào, bùrú xiān bǎ shòuhòu tǐyàn hé xìngjiàbǐ zuò zhāshi.', vi: 'Thà làm chắc hậu mãi và giá trị thực còn hơn đổ quảng cáo mù quáng.' },
            { hanzi: '在我看来，先留住老客户才能让后续推广事半功倍。', pinyin: 'Zài wǒ kànlái, xiān liúzhù lǎo kèhù cái néng ràng hòuxù tuīguǎng shìbàngōngbèi.', vi: 'Theo em, giữ chân khách cũ trước sẽ giúp quảng bá sau nhân đôi hiệu quả.' },
          ],
        },
        {
          coachHanzi: '有道理！那你觉得团队应该如何分配时间，既保证进度又不至于天天加班？',
          coachPinyin: 'Yǒu dàolǐ! Nà nǐ juéde tuánduì yīnggāi rúhé fēnpèi shíjiān, jì bǎozhèng jìndù yòu bù zhìyú tiāntiān jiābān?',
          coachVi: 'Có lý đấy! Vậy em thấy nhóm nên phân bổ thời gian ra sao để vừa đảm bảo tiến độ vừa không phải tăng ca mỗi ngày?',
          hints: [
            { hanzi: '我们可以先把核心重点理清楚，按轻重缓急循序渐进。', pinyin: 'Wǒmen kěyǐ xiān bǎ héxīn zhòngdiǎn lǐ qīngchu, àn qīngzhònghuǎnjí xúnxùjiànjìn.', vi: 'Mình sắp xếp rõ trọng tâm trước, làm lần lượt theo mức độ ưu tiên.' },
            { hanzi: '每天开十五分钟短会同步进度，既省时间又提效率，一举两得。', pinyin: 'Měitiān kāi shíwǔ fēnzhōng duǎnhuì tóngbù jìndù, jì shěng shíjiān yòu tí xiàolǜ, yījǔliǎngdé.', vi: 'Mỗi ngày họp nhanh 15 phút đồng bộ tiến độ, một công đôi việc.' },
          ],
        },
        {
          coachHanzi: '非常棒的建议！今天听你汇报受益匪浅，那我们就按这个方向推进吧。',
          coachPinyin: 'Fēicháng bàng de jiànyì! Jīntiān tīng nǐ huìbào shòuyìfěiqiǎn, nà wǒmen jiù àn zhège fāngxiàng tuījìn ba.',
          coachVi: 'Đề xuất xuất sắc quá! Nghe em báo cáo hôm nay học hỏi được rất nhiều, mình cứ triển khai theo hướng này nhé.',
          hints: [
            { hanzi: '谢谢认可！会后我马上整理行动清单发给大家确认。', pinyin: 'Xièxie rènkě! Huìhòu wǒ mǎshàng zhěnglǐ xíngdòng qīngdān fāgěi dàjiā quèrèn.', vi: 'Cảm ơn sự ghi nhận! Sau họp em lập ngay danh sách hành động gửi mọi người xác nhận.' },
            { hanzi: '总而言之，只要团队换位思考、密切配合，目标一定能达成。', pinyin: 'Zǒng’éryánzhī, zhǐyào tuánduì huànwèisīkǎo, mìqiè pèihé, mùbiāo yīdìng néng dáchéng.', vi: 'Tóm lại, chỉ cần cả nhóm đặt mình vào vị trí nhau và phối hợp chặt là chắc chắn đạt mục tiêu.' },
          ],
        },
      ],
    },
    {
      id: 'hsk5-sc-2',
      featured: false,
      icon: '🏠',
      level: 'HSK 5',
      title: 'Trao đổi làm việc từ xa & Hiệu suất (HSK 5)',
      desc: 'Luyện thuyết phục quản lý về mô hình hybrid linh hoạt bằng lập luận thuyết phục.',
      isFreeTalk: false,
      opener: {
        hanzi: '最近不少同事提出希望每周在家办公一天，你站在团队管理的角度怎么看？',
        pinyin: 'Zuìjìn bùshǎo tóngshì tíchū xīwàng měi zhōu zài jiā bàngōng yī tiān, nǐ zhàn zài tuánduì guǎnlǐ de jiǎodù zěnme kàn?',
        vi: 'Gần đây nhiều đồng nghiệp đề xuất muốn làm ở nhà 1 ngày mỗi tuần, dưới góc độ quản lý Vi thấy sao?',
      },
      turns: [
        {
          coachHanzi: '听起来不错，但也有人担心居家办公会影响沟通效率，你怎么回应这种顾虑？',
          coachPinyin: 'Tīng qǐlái bùcuò, dàn yě yǒurén dānxīn jūjiā bàngōng huì yǐngxiǎng gōutōng xiàolǜ, nǐ zěnme huíyìng zhè zhǒng gùlǜ?',
          coachVi: 'Nghe hay đấy, nhưng cũng có người lo làm ở nhà ảnh hưởng hiệu quả giao tiếp, em phản hồi nỗi lo đó ra sao?',
          hints: [
            { hanzi: '随着协作工具不断完善，只要制定明确规则，远程沟通同样高效。', pinyin: 'Suízhe xiézuò gōngjù bùduàn wánshàn, zhǐyào zhìdìng míngquè guīzé, yuǎnchéng gōutōng tóngyàng gāoxiào.', vi: 'Cùng với công cụ cộng tác ngày càng hoàn thiện, chỉ cần quy tắc rõ thì làm từ xa vẫn hiệu quả.' },
          ],
        },
        {
          coachHanzi: '如果先试行一个月，你认为应该用什么指标来评估效果？',
          coachPinyin: 'Rúguǒ xiān shìxíng yī gè yuè, nǐ rènwéi yīnggāi yòng shénme zhǐbiāo lái pínggū xiàoguǒ?',
          coachVi: 'Nếu thí điểm trước 1 tháng, em nghĩ nên dùng chỉ số nào để đánh giá hiệu quả?',
          hints: [
            { hanzi: '比起看打卡时长，我们更应该关注项目按时完成率和员工满意度。', pinyin: 'Bǐqǐ kàn dǎkǎ shícháng, wǒmen gèng yīnggāi guānzhù xiàngmù ànshí wánchénglǜ hé yuángōng mǎnyìdù.', vi: 'So với giờ chấm công, mình nên quan tâm tỷ lệ hoàn thành đúng hạn và mức độ hài lòng nhân viên.' },
          ],
        },
        {
          coachHanzi: '思路非常成熟，试行方案就拜托你先起草吧！',
          coachPinyin: 'Sīlù fēicháng chéngshú, shìxíng fāng’àn jiù bàituō nǐ xiān qǐcǎo ba!',
          coachVi: 'Tư duy rất chín chắn, bản thảo thí điểm nhờ em soạn trước nhé!',
          hints: [
            { hanzi: '没问题，我本周五前把试行方案和评估标准发给您过目。', pinyin: 'Méi wèntí, wǒ běn zhōuwǔ qián bǎ shìxíng fāng’àn hé pínggū biāozhǔn fāgěi nín guòmù.', vi: 'Không vấn đề gì, trước thứ Sáu em gửi phương án và tiêu chí đánh giá để sếp duyệt.' },
          ],
        },
      ],
    },
  ],
  reflex: [
    {
      id: 'hsk5-rf-1',
      pack: 'work',
      packLabel: '💼 HSK 5 · Công việc',
      coachAsk: '有人说加班越多成果越好，你同意吗？',
      coachPinyin: 'Yǒurén shuō jiābān yuè duō chéngguǒ yuè hǎo, nǐ tóngyì ma?',
      coachVi: 'Có người nói tăng ca càng nhiều kết quả càng tốt, Vi có đồng ý không?',
      models: [
        {
          hanzi: '在我看来，与其盲目加班，不如先提高工作效率、抓住核心重点。',
          pinyin: 'Zài wǒ kànlái, yǔqí mángmù jiābān, bùrú xiān tígāo gōngzuò xiàolǜ, zhuāzhù héxīn zhòngdiǎn.',
        },
      ],
    },
    {
      id: 'hsk5-rf-2',
      pack: 'life',
      packLabel: '🎯 HSK 5 · EQ cao',
      coachAsk: '团队里两位同事意见不合吵起来了，你会怎么调解？',
      coachPinyin: 'Tuánduì lǐ liǎng wèi tóngshì yìjiàn bùhé chǎo qǐlái le, nǐ huì zěnme tiáojiě?',
      coachVi: 'Hai đồng nghiệp trong nhóm bất đồng tranh cãi nhau, Vi sẽ hòa giải thế nào?',
      models: [
        {
          hanzi: '高情商的沟通源于换位思考，我会先倾听双方立场，再一起找双赢的办法。',
          pinyin: 'Gāo qíngshāng de gōutōng yuányú huànwèisīkǎo, wǒ huì xiān qīngtīng shuāngfāng lìchǎng, zài yīqǐ zhǎo shuāngyíng de bànfǎ.',
        },
      ],
    },
    {
      id: 'hsk5-rf-3',
      pack: 'work',
      packLabel: '📊 HSK 5 · Tiêu dùng',
      coachAsk: '你买东西时最看重价格还是品质？',
      coachPinyin: 'Nǐ mǎi dōngxi shí zuì kànzhòng jiàgé háishi pǐnzhì?',
      coachVi: 'Khi mua sắm, Vi coi trọng giá hay chất lượng hơn?',
      models: [
        {
          hanzi: '比起单纯追求低价，我更看重产品的性价比和长期使用体验。',
          pinyin: 'Bǐqǐ dānchún zhuīqiú dījià, wǒ gèng kànzhòng chǎnpǐn de xìngjiàbǐ hé chángqī shǐyòng tǐyàn.',
        },
      ],
    },
  ],
  game: RAW_HSK5_DAYS.map((d, i) => ({
    stage: i + 1,
    arena: 'HSK 5 · Trung Cao Cấp',
    title: d.title,
    passThreshold: 80,
    targetText: d.drillPhrase,
    targetPinyin: d.drillPinyin,
    vi: d.drillVi,
    tipVi: `Trọng tâm: ${d.grammarPattern}. Giữ đều 4 thanh điệu và ngắt nhịp rõ ở dấu phẩy!`,
  })),
});

export const HSK6_PACK = buildPack({
  key: 'hsk6',
  tag: 'HSK 6',
  badge: 'HSK 6 · Cao Cấp',
  rawDays: RAW_HSK6_DAYS,
  drills: [
    {
      id: 'hsk6-debate',
      symbol: 'Ngữ điệu Tranh luận HSK 6',
      name: 'Giọng đĩnh đạc trong 固然...然而... & Thành ngữ cao cấp',
      tagline: '毋庸置疑 · 精益求精 · 归根结底 · 一针见血',
      tipVi: 'Ở HSK 6, hạ nhẹ giọng ở vế 固然 (thừa nhận) rồi nhấn rõ cao độ ở vế 然而 / 归根结底 để tạo sức nặng thuyết phục!',
      phrases: RAW_HSK6_DAYS.map((d) => ({ hanzi: d.drillPhrase, pinyin: d.drillPinyin, vi: d.drillVi })),
    },
  ],
  liveClasses: [
    {
      id: 'hsk6-cls-1',
      number: 1,
      badge: 'HSK 6 · LỚP 1–1',
      duration: '10 phút',
      title: 'Phản biện tinh tế & Xử lý khủng hoảng',
      subtitle: 'Làm chủ 固然...然而... · 权衡利弊 · 妥善处理',
      coachIntroZh: 'Vi，今天我们进入HSK 6高阶对话！一起练习怎样既礼貌又有力量地表达不同意见。',
      coachIntroPinyin: 'Vi, jīntiān wǒmen jìnrù HSK 6 gāojiē duìhuà! Yīqǐ liànxí zěnyàng jì lǐmào yòu yǒu lìliàng de biǎodá bùtóng yìjiàn.',
      coachIntroVi: 'Vi ơi, hôm nay mình bước vào hội thoại cao cấp HSK 6! Cùng luyện cách phản biện vừa lịch thiệp vừa đầy sức nặng nhé.',
      warmupHintVi: 'Mẹo HSK 6: Luôn dùng 固然 (quả thực) để ghi nhận ý đối phương trước, sau đó mới chuyển sang 然而 (tuy nhiên)!',
      lessons: [
        {
          formula: '[Mặt tích cực] 固然 [Lợi ích]，然而 [Điểm cốt lõi] 才是关键。',
          pinyin: '[...] gùrán [...], rán’ér [...] cái shì guānjiàn.',
          meaningVi: '...quả thực..., tuy nhiên... mới là then chốt.',
          coachExplainVi: 'Mẫu câu kinh điển giúp Vi ghi điểm tuyệt đối trong tranh luận HSK 6 & HSKK Cao cấp.',
          practiceTarget: '短期促销固然能拉动销量，然而长期口碑才是品牌立于不败之地的关键。',
          practicePinyin: 'Duǎnqī cùxiāo gùrán néng lādòng xiāoliàng, rán’ér chángqī kǒubēi cái shì pǐnpái lìyúbùbàizhīdì de guānjiàn.',
        },
      ],
      roleplay: {
        roleDescription: 'Vi tranh luận chiến lược thương hiệu dài hạn vs khuyến mãi ngắn hạn cùng Cô Linh!',
        turns: [
          {
            coachZh: 'Vi，市场部建议这个月大幅降价冲量，你觉得这个策略可行吗？',
            coachPinyin: 'Vi, shìchǎngbù jiànyì zhège yuè dàfú jiàngjià chōngliàng, nǐ juéde zhège cèlüè kěxíng ma?',
            coachVi: 'Vi ơi, phòng marketing đề xuất tháng này giảm giá sâu để đẩy số, em thấy chiến lược này khả thi không?',
            hintVi: 'Dùng 固然...然而... và 权衡利弊 để phân tích dài hạn.',
            fallbackUpgrade: {
              hanzi: '短期降价固然能拉动销量，然而我们必须权衡利弊，长期口碑才是品牌的关键。',
              pinyin: 'Duǎnqī jiàngjià gùrán néng lādòng xiāoliàng, rán’ér wǒmen bìxū quánhéng lìbì, chángqī kǒubēi cái shì pǐnpái de guānjiàn.',
            },
          },
        ],
      },
    },
  ],
  listening: [
    {
      id: 'zh-hsk6-l1',
      pack: 'exam',
      packLabel: '📝 HSK 6 · Cao cấp',
      speedLabel: 'Tốc độ thi HSK 6',
      audioText: '归根结底，技术创新与用户体验是相辅相成的，只有精益求精才能赢得长期口碑。',
      audioPinyin: 'Guīgēnjiédǐ, jìshù chuàngxīn yǔ yònghù tǐyàn shì xiāngfǔxiāngchéng de, zhǐyǒu jīngyìqiújīng cái néng yíngdé chángqī kǒubēi.',
      viTranscript: 'Quy cho cùng, đổi mới công nghệ và trải nghiệm người dùng bổ trợ lẫn nhau, chỉ có không ngừng hoàn thiện mới giành được uy tín lâu dài.',
      keywords: ['归根结底', '相辅相成', '精益求精'],
      toneDecode: 'Chuỗi 3 thành ngữ liên tiếp — lắng nghe nhịp ngắt gọn để bắt ý cốt lõi.',
      intentQuestion: 'Quan điểm cốt lõi của người nói là gì?',
      intentOptions: ['Công nghệ và trải nghiệm bổ trợ nhau, cần liên tục hoàn thiện', 'Chỉ cần tập trung quảng cáo', 'Công nghệ không liên quan trải nghiệm'],
      modelReplies: ['非常赞同，产品力与口碑确实相辅相成。'],
    },
    {
      id: 'zh-hsk6-l2',
      pack: 'work',
      packLabel: '⚖️ HSK 6 · Đàm phán',
      speedLabel: 'Tốc độ thi HSK 6',
      audioText: '高水平的商务谈判讲究求同存异、不卑不亢，既守住核心底线，又为对方留有余地。',
      audioPinyin: 'Gāo shuǐpíng de shāngwù tánpàn jiǎngjiu qiútóngcúnyì, bùbēibùkàng, jì shǒuzhù héxīn dǐxiàn, yòu wèi duìfāng liú yǒu yúdì.',
      viTranscript: 'Đàm phán thương mại đẳng cấp đề cao tìm điểm chung tôn trọng khác biệt, không tự ti cũng chẳng kiêu ngạo, vừa giữ lằn ranh cốt lõi vừa để đường lui cho đối phương.',
      keywords: ['求同存异', '不卑不亢', '留有余地'],
      toneDecode: 'Nhấn chắc nhịp 4–4 ở 求同存异 và 不卑不亢.',
      intentQuestion: 'Nguyên tắc vàng của đàm phán cấp cao là gì?',
      intentOptions: ['Giữ nguyên tắc cốt lõi nhưng vẫn linh hoạt chừa khoảng thở', 'Nhượng bộ hoàn toàn để ký nhanh', 'Ép đối phương chấp nhận mọi điều khoản'],
      modelReplies: ['确实如此，不卑不亢才能赢得长期尊重。'],
    },
    {
      id: 'zh-hsk6-l3',
      pack: 'exam',
      packLabel: '🛡 HSK 6 · Khủng hoảng',
      speedLabel: 'Tốc độ bản xứ HSK 6',
      audioText: '面对突发状况，盲目推诿只会雪上加霜，唯有冷静权衡利弊、妥善处理，方能化挑战为契机。',
      audioPinyin: 'Miànduì tūfā zhuàngkuàng, mángmù tuīwěi zhǐhuì xuěshàngjiāshuāng, wéiyǒu lěngjìng quánhéng lìbì, tuǒshàn chǔlǐ, fāng néng huà tiǎozhàn wéi qìjī.',
      viTranscript: 'Trước tình huống bất ngờ, đổ lỗi mù quáng chỉ khiến tuyết thêm dày, chỉ có bình tĩnh cân nhắc thiệt hơn và xử lý thỏa đáng mới biến thách thức thành cơ hội.',
      keywords: ['雪上加霜', '权衡利弊', '化挑战为契机'],
      toneDecode: 'Nghe rõ sự chuyển sắc thái từ 盲目推诿 sang 唯有冷静.',
      intentQuestion: 'Thái độ đúng đắn khi gặp sự cố đột xuất là gì?',
      intentOptions: ['Bình tĩnh cân nhắc thiệt hơn và xử lý thỏa đáng', 'Đổ trách nhiệm cho bộ phận khác', 'Che giấu thông tin chờ qua chuyện'],
      modelReplies: ['毋庸置疑，冷静应对才能妥善化解风险。'],
    },
  ],
  scenarios: [
    {
      id: 'hsk6-sc-1',
      featured: true,
      icon: '⚖️',
      level: 'HSK 6',
      title: 'Phản biện chiến lược & Cân nhắc thiệt hơn (HSK 6)',
      desc: 'Dùng thành ngữ 4 chữ và cấu trúc lập luận chặt chẽ như người bản xứ qua 3 lượt.',
      isFreeTalk: false,
      opener: {
        hanzi: 'Vi，面对竞争对手的降价冲击，你认为我们应该立刻跟进，还是另辟蹊径？',
        pinyin: 'Vi, miànduì jìngzhēng duìshǒu de jiàngjià chōngjī, nǐ rènwéi wǒmen yīnggāi lìkè gēnjìn, háishi lìngpìxījìng?',
        vi: 'Vi ơi, trước cú sốc giảm giá từ đối thủ, em nghĩ mình nên giảm theo ngay hay đi hướng khác?',
      },
      turns: [
        {
          coachHanzi: '你说得一针见血！但如果短时间内销量下滑，董事会肯定会有压力，你怎么稳住大局？',
          coachPinyin: 'Nǐ shuō de yīzhēnjiànxiě! Dàn rúguǒ duǎn shíjiān nèi xiāoliàng xiàhuá, dǒngshìhuì kěndìng huì yǒu yālì, nǐ zěnme wěnzhù dàjú?',
          coachVi: 'Em nói trúng tim đen! Nhưng nếu doanh số tụt ngắn hạn, HĐQT chắc chắn gây áp lực, em giữ ổn định cục diện thế nào?',
          hints: [
            { hanzi: '短期降价固然有效，然而我们要权衡利弊，用数据证明长期留存价值。', pinyin: 'Duǎnqī jiàngjià gùrán yǒuxiào, rán’ér wǒmen yào quánhéng lìbì, yòng shùjù zhèngmíng chángqī liúcún jiàzhí.', vi: 'Giảm giá ngắn hạn quả thực có tác dụng, nhưng cần cân nhắc thiệt hơn và dùng dữ liệu chứng minh giá trị dài hạn.' },
            { hanzi: '我们可以推出增值服务包，既不伤品牌定位，又能稳住核心客户。', pinyin: 'Wǒmen kěyǐ tuīchū zēngzhí fúwùbāo, jì bù shāng pǐnpái dìngwèi, yòu néng wěnzhù héxīn kèhù.', vi: 'Mình tung gói dịch vụ gia tăng, vừa không hại định vị thương hiệu vừa giữ khách cốt lõi.' },
          ],
        },
        {
          coachHanzi: '那在接下来的合作谈判中，如果对方坚持苛刻条款，你打算如何把握分寸？',
          coachPinyin: 'Nà zài jiē xiàlái de hézuò tánpàn zhōng, rúguǒ duìfāng jiānchí kēkè tiáokuǎn, nǐ dǎsuàn rúhé bǎwò fēncùn?',
          coachVi: 'Vậy trong đàm phán hợp tác sắp tới, nếu đối phương khăng khăng điều khoản khắt khe, em định giữ chừng mực thế nào?',
          hints: [
            { hanzi: '高水平谈判讲究求同存异、不卑不亢，守住底线同时留有余地。', pinyin: 'Gāo shuǐpíng tánpàn jiǎngjiu qiútóngcúnyì, bùbēibùkàng, shǒuzhù dǐxiàn tóngshí liú yǒu yúdì.', vi: 'Đàm phán đẳng cấp cần tìm điểm chung, đĩnh đạc, giữ lằn ranh nhưng vẫn chừa đường lui.' },
          ],
        },
        {
          coachHanzi: '非常出色！你的逻辑已然融会贯通，完全可以独当一面了！',
          coachPinyin: 'Fēicháng chūsè! Nǐ de luójí yǐrán rónghuìguàntōng, wánquán kěyǐ dúdāngyīmiàn le!',
          coachVi: 'Xuất sắc quá! Tư duy lập luận của em đã nhuần nhuyễn, hoàn toàn có thể tự gánh vác một mảng lớn rồi!',
          hints: [
            { hanzi: '归根结底还是团队相辅相成的功劳，我们继续精益求精！', pinyin: 'Guīgēnjiédǐ háishi tuánduì xiāngfǔxiāngchéng de gōngláo, wǒmen jìxù jīngyìqiújīng!', vi: 'Quy cho cùng vẫn là công sức bổ trợ nhau của cả nhóm, mình tiếp tục hoàn thiện nhé!' },
          ],
        },
      ],
    },
    {
      id: 'hsk6-sc-2',
      featured: false,
      icon: '🛡',
      level: 'HSK 6',
      title: 'Họp báo xử lý khủng hoảng chất lượng (HSK 6)',
      desc: 'Luyện phát ngôn bản lĩnh, minh bạch và giữ vững niềm tin công chúng trước truyền thông.',
      isFreeTalk: false,
      opener: {
        hanzi: 'Vi，网上突然出现关于我们新批次产品的负面反馈，你作为负责人会先采取哪一步？',
        pinyin: 'Vi, wǎngshàng tūrán chūxiàn guānyú wǒmen xīn pīcì chǎnpǐn de fùmiàn fǎnkuì, nǐ zuòwéi fùzérén huì xiān cǎiqǔ nǎ yī bù?',
        vi: 'Vi ơi, trên mạng bỗng xuất hiện phản hồi tiêu cực về lô sản phẩm mới, là người phụ trách em sẽ làm bước nào trước?',
      },
      turns: [
        {
          coachHanzi: '查清原因后，如果确认确实存在局部瑕疵，公关声明应该如何措辞？',
          coachPinyin: 'Cháqīng yuányīn hòu, rúguǒ quèrèn quèshí cúnzài júbù xiácī, gōngguān shēngmíng yīnggāi rúhé cuòcí?',
          coachVi: 'Sau khi làm rõ nguyên nhân, nếu xác nhận đúng là có lỗi cục bộ, thông cáo PR nên dùng lời lẽ thế nào?',
          hints: [
            { hanzi: '坦诚致歉固然必要，然而更重要的是公布切实可行的补救方案与时间表。', pinyin: 'Tǎnchéng zhìqiàn gùrán bìyào, rán’ér gèng zhòngyào de shì gōngbù qièshí kěxíng de bǔjiù fāng’àn yǔ shíjiānbiǎo.', vi: 'Xin lỗi thẳng thắn tất nhiên cần thiết, nhưng quan trọng hơn là công bố phương án khắc phục và mốc thời gian khả thi.' },
          ],
        },
        {
          coachHanzi: '记者追问这是否意味着品控体系全面失守，你该如何不卑不亢地回应？',
          coachPinyin: 'Jìzhě zhuīwèn zhè shìfǒu yìwèizhe pǐnkòng tǐxì quánmiàn shīshǒu, nǐ gāi rúhé bùbēibùkàng de huíyìng?',
          coachVi: 'Phóng viên hỏi dồn liệu điều đó có nghĩa hệ thống kiểm soát chất lượng sụp đổ toàn diện không, em đáp sao cho đĩnh đạc?',
          hints: [
            { hanzi: '个别疏漏毋庸置疑必须整改，但绝不能以偏概全，我们已全面升级复检标准。', pinyin: 'Gèbié shūlòu wúyōngzhìyí bìxū zhěnggǎi, dàn jué bùnéng yǐpiāngàiquán, wǒmen yǐ quánmiàn shēngjí fùjiǎn biāozhǔn.', vi: 'Sơ suất cục bộ chắc chắn phải khắc phục, nhưng không thể lấy một phần đánh giá toàn bộ; chúng tôi đã nâng chuẩn kiểm tra lại toàn diện.' },
          ],
        },
        {
          coachHanzi: '回应得既坦诚又滴水不漏，完全展现出成熟管理者的担当！',
          coachPinyin: 'Huíyìng de jì tǎnchéng yòu dīshuǐbùlòu, wánquán zhǎnxiàn chū chéngshú guǎnlǐzhě de dāndāng!',
          coachVi: 'Phản hồi vừa chân thành vừa kín kẽ, thể hiện rõ bản lĩnh của người quản lý trưởng thành!',
          hints: [
            { hanzi: '感谢支持，唯有把危机妥善化解，才能化挑战为品牌升级的契机。', pinyin: 'Gǎnxiè zhīchí, wéiyǒu bǎ wēijī tuǒshàn huàjiě, cái néng huà tiǎozhàn wéi pǐnpái shēngjí de qìjī.', vi: 'Cảm ơn sự ủng hộ, chỉ khi xử lý thỏa đáng khủng hoảng mới biến thách thức thành cơ hội nâng tầm thương hiệu.' },
          ],
        },
      ],
    },
  ],
  reflex: [
    {
      id: 'hsk6-rf-1',
      pack: 'exam',
      packLabel: '📝 HSK 6 · Tranh luận',
      coachAsk: '你如何看待“好产品不需要营销”这种说法？',
      coachPinyin: 'Nǐ rúhé kàndài "hǎo chǎnpǐn bù xūyào yíngxiāo" zhè zhǒng shuōfǎ?',
      coachVi: 'Vi nhìn nhận thế nào về quan điểm "sản phẩm tốt không cần marketing"?',
      models: [
        {
          hanzi: '好产品固然是根本，然而产品与营销其实是相辅相成的，缺一不可。',
          pinyin: 'Hǎo chǎnpǐn gùrán shì gēnběn, rán’ér chǎnpǐn yǔ yíngxiāo qíshí shì xiāngfǔxiāngchéng de, quēyībùkě.',
        },
      ],
    },
    {
      id: 'hsk6-rf-2',
      pack: 'work',
      packLabel: '⚖️ HSK 6 · Phản biện',
      coachAsk: '面对激烈的行业竞争，你会选择打价格战还是深耕品质？',
      coachPinyin: 'Miànduì jīliè de hángyè jìngzhēng, nǐ huì xuǎnzé dǎ jiàgézhàn háishi shēngēng pǐnzhì?',
      coachVi: 'Trước cạnh tranh gay gắt, Vi chọn chiến tranh giá hay đào sâu chất lượng?',
      models: [
        {
          hanzi: '价格战固然见效快，然而归根结底只有精益求精打磨品质，才能筑起真正的品牌护城河。',
          pinyin: 'Jiàgézhàn gùrán jiànxiào kuài, rán’ér guīgēnjiédǐ zhǐyǒu jīngyìqiújīng dǎmó pǐnzhì, cái néng zhùqǐ zhēnzhèng de pǐnpái hùchénghé.',
        },
      ],
    },
    {
      id: 'hsk6-rf-3',
      pack: 'exam',
      packLabel: '🛡 HSK 6 · Xử lý',
      coachAsk: '当关键决策时间紧迫、信息又不完整时，你怎么拍板？',
      coachPinyin: 'Dāng guānjiàn juécè shíjiān jǐnpò, xìnxī yòu bù wánzhěng shí, nǐ zěnme pāibǎn?',
      coachVi: 'Khi quyết định then chốt gấp gáp mà thông tin chưa đủ, Vi chốt thế nào?',
      models: [
        {
          hanzi: '我会迅速抓取核心数据权衡利弊，先做可控范围内的小步验证，再动态调整策略。',
          pinyin: 'Wǒ huì xùnsù zhuāqǔ héxīn shùjù quánhéng lìbì, xiān zuò kěkòng fànwéi nèi de xiǎobù yànzhèng, zài dòngtài tiáozhěng cèlüè.',
        },
      ],
    },
  ],
  game: RAW_HSK6_DAYS.map((d, i) => ({
    stage: i + 1,
    arena: 'HSK 6 · Cao Cấp',
    title: d.title,
    passThreshold: 82,
    targetText: d.drillPhrase,
    targetPinyin: d.drillPinyin,
    vi: d.drillVi,
    tipVi: `Trọng tâm HSK 6: ${d.grammarPattern}. Giữ giọng trầm ấm, sắc bén và tròn 4 thanh điệu!`,
  })),
});

export { HSK7_PACK, HSK8_PACK, HSK9_PACK };

export const HSK_ADVANCED_PACKS = {
  hsk5: HSK5_PACK,
  hsk6: HSK6_PACK,
  hsk7: HSK7_PACK,
  hsk8: HSK8_PACK,
  hsk9: HSK9_PACK,
};
