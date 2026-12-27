// HuaSpeak Daily — Bộ Giáo Trình Nâng Cao HSK 5 · HSK 6 · HSK 7–9 (Chuẩn HSK 3.0 dành riêng cho Vi)
// 100% Hán tự Giản Thể + Pinyin đầy đủ dấu thanh điệu + Nghĩa Việt chuẩn học thuật & thực chiến!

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
];

// ============================================================================
// 3. HSK 7–9 — TINH THÔNG BẢN XỨ (CHUẨN HSK 3.0 · ĐÀM PHÁN CẤP CAO, HỌC THUẬT & PHONG THÁI LÃNH ĐẠO)
// ============================================================================
const RAW_HSK79_DAYS = [
  {
    day: 1, week: 1, category: 'hsk79-work',
    title: 'HSK 7–9 · Bài 1: Đàm phán chiến lược & Tư duy tầm vĩ mô',
    focus: 'Cấu trúc: 纵观全局 · 互利共赢 · 卓有成效',
    grammarPattern: '纵观... (Nhìn bao quát toàn cục)',
    drillPhrase: '纵观亚太市场格局，唯有深化产业链协同，才能实现真正意义上的互利共赢。',
    drillPinyin: 'Zòngguān Yàtài shìchǎng géjú, wéiyǒu shēnhuà chǎnyèliàn xiétóng, cái néng shíxiàn zhēnzhèng yìyì shàng de hùlìgòngyíng.',
    drillVi: 'Nhìn bao quát cục diện thị trường châu Á - Thái Bình Dương, chỉ khi gắn kết sâu chuỗi cung ứng mới đạt được đôi bên cùng thắng thực sự.',
    words: [
      ['纵观', 'zòngguān', 'Nhìn bao quát / Xuyên suốt', '纵观近十年科技史，每一次生态重构都孕育着弯道超车的机遇。', 'Zòngguān jìn shínián kējìshǐ, měi yī cì shēngtài chónggòu dōu yùnyù zhe wāndào chāochē de jīyù.', 'Nhìn xuyên suốt lịch sử công nghệ 10 năm qua, mỗi lần tái cấu trúc hệ sinh thái đều ươm mầm cơ hội bứt phá.'],
      ['格局', 'géjú', 'Cục diện / Tầm nhìn', '打开格局，不要只盯着眼前的得失，而要看三到五年的复利。', 'Dǎkāi géjú, bùyào zhǐ dīngzhe yǎnqián de déshī, ér yào kàn sān dào wǔ nián de fùlì.', 'Mở rộng tầm nhìn, đừng chỉ nhìn được mất trước mắt mà hãy nhìn lãi kép 3 đến 5 năm tới.'],
      ['卓有成效', 'zhuóyǒuchéngxiào', 'Đạt hiệu quả vượt bậc', '双方高层就区域合作展开了坦诚且卓有成效的对话。', 'Shuāngfāng gāocéng jiù qūyù hézuò zhǎnkāi le tǎnchéng qiě zhuóyǒuchéngxiào de duìhuà.', 'Lãnh đạo cấp cao hai bên đã có cuộc đối thoại thẳng thắn và đạt hiệu quả vượt bậc về hợp tác khu vực.'],
      ['互利共赢', 'hùlìgòngyíng', 'Đôi bên cùng có lợi (Win-Win)', '我们始终秉持开放包容、互利共赢的长期合作理念。', 'Wǒmen shǐzhōng bǐngchí kāifàng bāoróng, hùlìgòngyíng de chángqī hézuò lǐniàn.', 'Chúng tôi luôn giữ vững triết lý hợp tác dài hạn cởi mở, bao dung và đôi bên cùng thắng.'],
    ],
  },
  {
    day: 2, week: 1, category: 'hsk79-work',
    title: 'HSK 7–9 · Bài 2: Diễn thuyết trước hội nghị & Truyền cảm hứng',
    focus: 'Cấu trúc: 掷地有声 · 薪火相传 · 破局而出',
    grammarPattern: '诚然...但更值得深思的是...',
    drillPhrase: '诚然，前路充满未知与变数，但更值得深思的是我们如何以笃定的步伐破局而出。',
    drillPinyin: 'Chéngrán, qiánlù chōngmǎn wèizhī yǔ biànshù, dàn gèng zhídé shēnsī de shì wǒmen rúhé yǐ dǔdìng de bùfá pòjú’érchū.',
    drillVi: 'Thật vậy, chặng đường phía trước đầy ẩn số và biến động, nhưng điều đáng suy ngẫm hơn là làm sao ta bứt phá bằng những bước đi vững vàng.',
    words: [
      ['诚然', 'chéngrán', 'Thật vậy / Quả nhiên (văn viết/diễn thuyết)', '诚然，人工智能极大提升了效率，但人类独有的共情力无可替代。', 'Chéngrán, réngōng zhìnéng jídà tíshēng le xiàolǜ, dàn rénlèi dúyǒu de gòngqínglì wúkětìdài.', 'Thật vậy, AI nâng cao hiệu suất vượt bậc, nhưng năng lực thấu cảm riêng có của con người là không thể thay thế.'],
      ['笃定', 'dǔdìng', 'Vững tin / Kiên định điềm tĩnh', '无论外界如何喧嚣，她内心始终保持着一份从容与笃定。', 'Wúlùn wàijiè rúhé xuānxiāo, tā nèixīn shǐzhōng bǎochí zhe yī fèn cóngróng yǔ dǔdìng.', 'Dù bên ngoài ồn ào thế nào, nội tâm cô ấy luôn giữ sự ung dung và kiên định.'],
      ['破局', 'pòjú', 'Phá vỡ thế bế tắc / Bứt phá', '在红海市场中，唯有重新定义用户价值才能真正实现破局。', 'Zài hónghǎi shìchǎng zhōng, wéiyǒu chóngxīn dìngyì yònghù jiàzhí cái néng zhēnzhèng shíxiàn pòjú.', 'Trong thị trường đại dương đỏ, chỉ có tái định nghĩa giá trị người dùng mới thực sự bứt phá.'],
      ['掷地有声', 'zhìdìyǒushēng', 'Lời nói đanh thép có trọng lượng', '她在峰会上的总结发言逻辑缜密、掷地有声，赢得全场掌声。', 'Tā zài fēnghuì shàng de zǒngjié fāyán luójí zhěnmì, zhìdìyǒushēng, yíngdé quánchǎng zhǎngshēng.', 'Bài phát biểu tổng kết của cô ấy tại hội nghị thượng đỉnh chặt chẽ, đầy trọng lượng, nhận tràng pháo tay vang dội.'],
    ],
  },
  {
    day: 3, week: 2, category: 'hsk79-grammar',
    title: 'HSK 7–9 · Bài 3: Tinh hoa văn ngôn & Tục ngữ trí tuệ',
    focus: 'Cấu trúc: 厚积薄发 · 运筹帷幄 · 不谋而合',
    grammarPattern: '厚积薄发 (Tích lũy sâu dày, bùng nổ đúng lúc)',
    drillPhrase: '真正的蜕变从来不是一蹴而就的，而是厚积薄发后的水到渠成。',
    drillPinyin: 'Zhēnzhèng de tuìbiàn cónglái bù shì yīcù’érjiù de, ér shì hòujībófā hòu de shuǐdàoqúchéng.',
    drillVi: 'Sự lột xác thực sự chưa bao giờ đến trong một sớm một chiều, mà là kết quả chín muồi tự nhiên sau quá trình tích lũy sâu dày.',
    words: [
      ['厚积薄发', 'hòujībófā', 'Tích lũy dày dặn để bứt phá đúng lúc', '语言能力讲究厚积薄发，每天扎实的输入终会转化为流利的输出。', 'Yǔyán nénglì jiǎngjiu hòujībófā, měitiān zhāshi de shūrù zhōng huì zhuǎnhuà wéi liúlì de shūchū.', 'Năng lực ngôn ngữ đòi hỏi tích lũy bền bỉ, đầu vào vững chắc mỗi ngày sẽ hóa thành đầu ra trôi chảy.'],
      ['水到渠成', 'shuǐdàoqúchéng', 'Nước chảy thành sông (Mọi việc tự chín muồi)', '只要把基本功打牢，考过高等级证书自然是水到渠成的事。', 'Zhǐyào bǎ jīběngōng dǎláo, kǎoguò gāo děngjí zhèngshū zìrán shì shuǐdàoqúchéng de shì.', 'Chỉ cần nền tảng vững chắc, thi đỗ chứng chỉ cao cấp tự nhiên sẽ chín muồi.'],
      ['不谋而合', 'bùmóu’érhé', 'Không hẹn mà gặp / Trùng hợp ý tưởng', '您提出的品牌升级思路，与我们团队的规划可谓不谋而合。', 'Nín tíchū de pǐnpái shēngjí sīlù, yǔ wǒmen tuánduì de guīhuà kěwèi bùmóu’érhé.', 'Ý tưởng nâng cấp thương hiệu anh/chị nêu ra quả thực trùng khớp hoàn toàn với kế hoạch nhóm chúng tôi.'],
      ['一蹴而就', 'yīcù’érjiù', 'Thành công ngay lập tức (thường dùng phủ định)', '建立跨文化信任绝非一蹴而就，需要长期的真诚与专业沉淀。', 'Jiànlì kuà wénhuà xìnrèn juéfēi yīcù’érjiù, xūyào chángqī de zhēnchéng yǔ zhuānyè chéndiàn.', 'Xây dựng niềm tin xuyên văn hóa tuyệt đối không thể ngày một ngày hai, mà cần sự chân thành và chuyên môn lâu dài.'],
    ],
  },
  {
    day: 4, week: 2, category: 'hsk79-exam',
    title: 'HSK 7–9 · Bài 4: Chuyên sâu Học thuật, Công nghệ & Triết lý sống',
    focus: 'Cấu trúc: 洞察本质 · 与时俱进 · 游刃有余',
    grammarPattern: '游刃有余 (Xử lý nhẹ nhàng, dư sức làm chủ)',
    drillPhrase: '当你能够洞察问题本质并与时俱进地迭代认知，面对复杂局面自然会游刃有余。',
    drillPinyin: 'Dāng nǐ nénggòu dòngchá wèntí běnzhì bìng yǔshíjùjìn de diédài rènzhī, miànduì fùzá júmiàn zìrán huì yóurènyǒuyú.',
    drillVi: 'Khi bạn nhìn thấu bản chất vấn đề và liên tục cập nhật tư duy theo thời đại, đối mặt tình huống phức tạp tự nhiên sẽ xử lý nhẹ nhàng dư sức.',
    words: [
      ['洞察', 'dòngchá', 'Nhìn thấu / Thấu hiểu sâu sắc', '精准洞察消费者的潜在需求，是打造爆款产品的核心前提。', 'Jīngzhǔn dòngchá xiāofèizhě de qiánzài xūqiú, shì dǎzào bàokuǎn chǎnpǐn de héxīn qiántí.', 'Thấu hiểu chính xác nhu cầu tiềm ẩn của khách hàng là tiền đề cốt lõi để tạo sản phẩm bùng nổ.'],
      ['与时俱进', 'yǔshíjùjìn', 'Tiến bước cùng thời đại', '保持好奇心、与时俱进地学习新技能，是职场永不过时的护城河。', 'Bǎochí hàoqíxīn, yǔshíjùjìn de xuéxí xīn jìnéng, shì zhíchǎng yǒng bù guòshí de hùchénghé.', 'Giữ sự tò mò và học kỹ năng mới theo thời đại là hào lũy không bao giờ lỗi thời nơi công sở.'],
      ['游刃有余', 'yóurènyǒuyú', 'Thuần thục nhẹ nhàng, dư sức làm chủ', '经过系统训练，她在中英双语商务谈判中已经做到游刃有余。', 'Jīngguò xìtǒng xùnliàn, tā zài Zhōng-Yīng shuāngyǔ shāngwù tánpàn zhōng yǐjīng zuòdào yóurènyǒuyú.', 'Sau quá trình rèn luyện bài bản, cô ấy đã làm chủ nhẹ nhàng các cuộc đàm phán song ngữ Trung–Anh.'],
      ['沉淀', 'chéndiàn', 'Lắng đọng / Tích lũy chiều sâu', '时间是最好的筛选器，所有用心打磨的作品终会留下时间的沉淀。', 'Shíjiān shì zuì hǎo de shāixuǎnqì, suǒyǒu yòngxīn dǎmó de zuòpǐn zhōng huì liúxià shíjiān de chéndiàn.', 'Thời gian là bộ lọc tốt nhất, mọi tác phẩm được chăm chút tận tâm đều để lại chiều sâu theo năm tháng.'],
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
  ],
  scenarios: [
    {
      id: 'hsk5-sc-1',
      featured: true,
      icon: '💼',
      level: 'HSK 5',
      title: 'Họp đề xuất tối ưu dự án (HSK 5)',
      desc: 'Luyện nêu quan điểm khách quan & chốt phương án cùng đối tác Trung Quốc.',
      isFreeTalk: false,
      opener: {
        hanzi: 'Vi你好！针对下季度的推广方案，你觉得我们最应该优先解决哪一块？',
        pinyin: 'Vi nǐ hǎo! Zhēnduì xià jìdù de tuīguǎng fāng’àn, nǐ juéde wǒmen zuì yīnggāi yōuxiān jiějué nǎ yī kuài?',
        vi: 'Chào Vi! Với phương án quảng bá quý tới, em thấy mình nên ưu tiên giải quyết mảng nào nhất?',
      },
      hints: ['在我看来，我们应该先明确核心重点。', '与其分散精力，不如把体验细节做到极致。'],
      turns: [],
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
  ],
  scenarios: [
    {
      id: 'hsk6-sc-1',
      featured: true,
      icon: '⚖️',
      level: 'HSK 6',
      title: 'Phản biện chiến lược & Cân nhắc thiệt hơn (HSK 6)',
      desc: 'Dùng thành ngữ 4 chữ và cấu trúc lập luận chặt chẽ như người bản xứ.',
      isFreeTalk: false,
      opener: {
        hanzi: 'Vi，面对竞争对手的降价冲击，你认为我们应该立刻跟进，还是另辟蹊径？',
        pinyin: 'Vi, miànduì jìngzhēng duìshǒu de jiàngjià chōngjī, nǐ rènwéi wǒmen yīnggāi lìkè gēnjìn, háishi lìngpìxījìng?',
        vi: 'Vi ơi, trước cú sốc giảm giá từ đối thủ, em nghĩ mình nên giảm theo ngay hay đi hướng khác?',
      },
      hints: ['短期降价固然有效，然而我们要权衡利弊。', '归根结底，用户体验才是护城河。'],
      turns: [],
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

export const HSK79_PACK = buildPack({
  key: 'hsk79',
  tag: 'HSK 7–9',
  badge: 'HSK 7–9 · Tinh Thông (HSK 3.0)',
  rawDays: RAW_HSK79_DAYS,
  drills: [
    {
      id: 'hsk79-keynote',
      symbol: 'Phong thái Diễn thuyết HSK 7–9',
      name: 'Nhịp điệu đỉnh cao: 纵观全局 · 厚积薄发 · 游刃有余',
      tagline: 'Chuẩn phát thanh viên & Nhà lãnh đạo song ngữ Trung–Việt',
      tipVi: 'Ở đẳng cấp HSK 7–9, tốc độ không cần nhanh mà cần "có độ lắng": dừng nhẹ 0.4 giây sau 诚然 / 纵观 để lời nói có trọng lượng (掷地有声).',
      phrases: RAW_HSK79_DAYS.map((d) => ({ hanzi: d.drillPhrase, pinyin: d.drillPinyin, vi: d.drillVi })),
    },
  ],
  liveClasses: [
    {
      id: 'hsk79-cls-1',
      number: 1,
      badge: 'HSK 7–9 · TINH THÔNG',
      duration: '12 phút',
      title: 'Đàm phán cấp cao & Phát biểu hội nghị',
      subtitle: 'Làm chủ 纵观 · 互利共赢 · 厚积薄发 · 游刃有余',
      coachIntroZh: 'Vi太棒了！欢迎进入HSK 7–9大师级课堂，今天我们打磨真正母语级的高端表达。',
      coachIntroPinyin: 'Vi tài bàng le! Huānyíng jìnrù HSK 7–9 dàshījí kètáng, jīntiān wǒmen dǎmó zhēnzhèng mǔyǔjí de gāoduān biǎodá.',
      coachIntroVi: 'Vi xuất sắc quá! Chào mừng đến lớp Tinh thông HSK 7–9, hôm nay mình rèn phong thái diễn đạt đẳng cấp bản xứ nhé.',
      warmupHintVi: 'Mẹo HSK 7–9: Kết hợp từ văn ngôn trang trọng (诚然 / 唯有 / 纵观) với thành ngữ 4 chữ đúng ngữ cảnh sẽ nâng tầm toàn bộ bài nói!',
      lessons: [
        {
          formula: '纵观 [Bối cảnh lớn]，唯有 [Giải pháp cốt lõi]，才能实现 [Tầm nhìn]。',
          pinyin: 'Zòngguān [...], wéiyǒu [...], cái néng shíxiàn [...].',
          meaningVi: 'Nhìn bao quát..., chỉ có..., mới có thể hiện thực hóa...',
          coachExplainVi: 'Câu mở đầu kinh điển trong phát biểu hội nghị thượng đỉnh và đàm phán chiến lược cấp cao.',
          practiceTarget: '纵观亚太市场格局，唯有深化产业链协同，才能实现真正意义上的互利共赢。',
          practicePinyin: 'Zòngguān Yàtài shìchǎng géjú, wéiyǒu shēnhuà chǎnyèliàn xiétóng, cái néng shíxiàn zhēnzhèng yìyì shàng de hùlìgòngyíng.',
        },
      ],
      roleplay: {
        roleDescription: 'Vi phát biểu khai mạc & trao đổi hợp tác khu vực cùng đối tác cấp cao (HSK 7–9)!',
        turns: [
          {
            coachZh: 'Vi总，非常荣幸邀请您出席本次峰会。面对当前复杂的区域市场，您最核心的判断是什么？',
            coachPinyin: 'Vi zǒng, fēicháng róngxìng yāoqǐng nín chūxí běncì fēnghuì. Miànduì dāngqián fùzá de qūyù shìchǎng, nín zuì héxīn de pànduàn shì shénme?',
            coachVi: 'Rất vinh dự mời Vi tham dự hội nghị thượng đỉnh lần này. Trước thị trường khu vực phức tạp hiện nay, nhận định cốt lõi nhất của chị là gì?',
            hintVi: 'Dùng 纵观... 唯有... 互利共赢 hoặc 诚然... 破局而出.',
            fallbackUpgrade: {
              hanzi: '诚然，市场充满变数，但纵观全局，唯有与时俱进、深化协同，才能实现互利共赢。',
              pinyin: 'Chéngrán, shìchǎng chōngmǎn biànshù, dàn zòngguān quánjú, wéiyǒu yǔshíjùjìn, shēnhuà xiétóng, cái néng shíxiàn hùlìgòngyíng.',
            },
          },
        ],
      },
    },
  ],
  listening: [
    {
      id: 'zh-hsk79-l1',
      pack: 'exam',
      packLabel: '👑 HSK 7–9 · Tinh thông',
      speedLabel: 'Tốc độ bản xứ cao cấp',
      audioText: '真正的蜕变从来不是一蹴而就的，而是厚积薄发后的水到渠成。',
      audioPinyin: 'Zhēnzhèng de tuìbiàn cónglái bù shì yīcù’érjiù de, ér shì hòujībófā hòu de shuǐdàoqúchéng.',
      viTranscript: 'Sự lột xác thực sự chưa bao giờ đến trong một sớm một chiều, mà là sự chín muồi tự nhiên sau tích lũy sâu dày.',
      keywords: ['一蹴而就', '厚积薄发', '水到渠成'],
      toneDecode: 'Phân biệt âm bật hơi "cù" (一蹴而就) và "qú" (水到渠成).',
      intentQuestion: 'Câu nói nhấn mạnh điều gì về sự trưởng thành?',
      intentOptions: ['Cần tích lũy bền bỉ rồi mới bứt phá chín muồi', 'Có thể thành công chỉ sau một đêm', 'Không cần rèn luyện nền tảng'],
      modelReplies: ['非常赞同，持续沉淀才能做到游刃有余。'],
    },
  ],
  scenarios: [
    {
      id: 'hsk79-sc-1',
      featured: true,
      icon: '👑',
      level: 'HSK 7–9',
      title: 'Hội nghị Thượng đỉnh & Đàm phán Chiến lược (HSK 7–9)',
      desc: 'Giao tiếp đẳng cấp lãnh đạo với từ vựng HSK 3.0 cao cấp & thành ngữ đắt giá.',
      isFreeTalk: false,
      opener: {
        hanzi: 'Vi你好，您提出的合作构想与我们的长期战略不谋而合，我们非常期待进一步落实。',
        pinyin: 'Vi nǐ hǎo, nín tíchū de hézuò gòuxiǎng yǔ wǒmen de chángqī zhànlüè bùmóu’érhé, wǒmen fēicháng qīdài jìnyībù luòshí.',
        vi: 'Chào Vi, ý tưởng hợp tác chị đưa ra trùng khớp hoàn toàn với chiến lược dài hạn của chúng tôi, rất mong sớm triển khai sâu hơn.',
      },
      hints: ['纵观全局，互利共赢是双方最稳固的基石。', '期待双方展开卓有成效的合作。'],
      turns: [],
    },
  ],
  reflex: [
    {
      id: 'hsk79-rf-1',
      pack: 'work',
      packLabel: '👑 HSK 7–9 · Chiến lược',
      coachAsk: '在充满不确定性的时代，个人如何保持长期竞争力？',
      coachPinyin: 'Zài chōngmǎn bù quèdìngxìng de shídài, gèrén rúhé bǎochí chángqī jìngzhēnglì?',
      coachVi: 'Trong thời đại nhiều biến động, mỗi cá nhân làm sao giữ năng lực cạnh tranh dài hạn?',
      models: [
        {
          hanzi: '唯有洞察本质、与时俱进地迭代认知，才能在复杂变化中游刃有余。',
          pinyin: 'Wéiyǒu dòngchá běnzhì, yǔshíjùjìn de diédài rènzhī, cái néng zài fùzá biànhuà zhōng yóurènyǒuyú.',
        },
      ],
    },
  ],
  game: RAW_HSK79_DAYS.map((d, i) => ({
    stage: i + 1,
    arena: 'HSK 7–9 · Tinh Thông',
    title: d.title,
    passThreshold: 84,
    targetText: d.drillPhrase,
    targetPinyin: d.drillPinyin,
    vi: d.drillVi,
    tipVi: `Đẳng cấp HSK 7–9: ${d.grammarPattern}. Giữ nhịp trầm lắng, tròn âm bật hơi và nhấn vào thành ngữ 4 chữ!`,
  })),
});

export const HSK_ADVANCED_PACKS = {
  hsk5: HSK5_PACK,
  hsk6: HSK6_PACK,
  hsk79: HSK79_PACK,
};
