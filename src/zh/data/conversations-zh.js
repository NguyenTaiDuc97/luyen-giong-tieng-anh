// HuaSpeak Daily — 8 Kịch bản Gọi & Nhập vai HSK 4 + 15 Thẻ Phản xạ 5 Giây chuẩn HSK 4 & HSKK Trung cấp

export const ZH_SCENARIOS = [
  {
    id: 'zh-hsk4-freetalk',
    featured: true,
    icon: '🎓',
    level: 'HSK 4 · Tự do',
    title: 'Luyện nói tự do chuẩn HSK 4 cùng Cô Linh',
    desc: 'Trò chuyện thoải mái mọi chủ đề HSK 4 (đời sống, công việc, du lịch, gia đình) — tự động gạch đỏ sửa xanh mọi lỗi chính tả & ngữ pháp HSK 4!',
    isFreeTalk: true,
    opener: {
      hanzi: '你好呀！欢迎来到HSK四级每日口语练习！今天生活或工作上有什么新鲜事想分享吗？',
      pinyin: 'Nǐ hǎo ya! Huānyíng láidào HSK sìjí měirì kǒuyǔ liànxí! Jīntiān shēnghuó huò gōngzuò shàng yǒu shénme xīnxiānshì xiǎng fēnxiǎng ma?',
      vi: 'Chào chị nha! Chào mừng đến buổi luyện nói HSK 4 mỗi ngày! Hôm nay trong cuộc sống hay công việc có chuyện gì mới muốn chia sẻ không?',
    },
    hints: [
      { hanzi: '今天虽然有点儿忙，但是我觉得收获很大！', pinyin: 'Jīntiān suīrán yǒudiǎnr máng, dànshì wǒ juéde shōuhuò hěn dà!', vi: 'Hôm nay tuy hơi bận nhưng tôi thấy thu hoạch rất nhiều!' },
      { hanzi: '我最近养成了每天练习中文十五分钟的好习惯。', pinyin: 'Wǒ zuìjìn yǎngchéng le měitiān liànxí Zhōngwén shíwǔ fēnzhōng de hǎo xíguàn.', vi: 'Gần đây tôi đã tạo được thói quen tốt luyện tiếng Trung 15 phút mỗi ngày.' },
      { hanzi: '周末无论天气怎么样，我都想好好陪家人放松一下。', pinyin: 'Zhōumò wúlùn tiānqì zěnmeyàng, wǒ dōu xiǎng hǎohao péi jiārén fàngsōng yíxià.', vi: 'Cuối tuần dù thời tiết thế nào tôi cũng muốn thư giãn bên gia đình.' },
    ],
    turns: [],
  },
  {
    id: 'zh-hsk4-interview',
    icon: '💼',
    level: 'HSK 4A · Công việc',
    title: 'Phỏng vấn & Giới thiệu ưu điểm (Bài 3 HSK 4)',
    desc: 'Luyện trả lời nhà tuyển dụng bằng 不仅...而且..., 认真负责, 积累经验 đầy tự tin.',
    opener: {
      hanzi: '您好，欢迎来参加面试！请先简单介绍一下您自己和您的主要优点吧。',
      pinyin: 'Nínhǎo, huānyíng lái cānjiā miànshì! Qǐng xiān jiǎndān jièshào yíxià nín zìjǐ hé nín de zhǔyào yōudiǎn ba.',
      vi: 'Xin chào, chào mừng đến buổi phỏng vấn! Trước tiên bạn hãy giới thiệu ngắn gọn bản thân và ưu điểm chính của mình nhé.',
    },
    turns: [
      {
        coachHanzi: '听起来非常优秀！如果在工作中遇到很大压力，您一般会怎么克服呢？',
        coachPinyin: 'Tīng qǐlái fēicháng yōuxiù! Rúguǒ zài gōngzuò zhōng yùdào hěn dà yālì, nín yìbān huì zěnme kèfú ne?',
        coachVi: 'Nghe rất xuất sắc! Nếu trong công việc gặp áp lực lớn, bạn thường khắc phục bằng cách nào?',
        hints: [
          { hanzi: '我会先冷静分析原因，然后按照重要顺序一步步解决。', pinyin: 'Wǒ huì xiān lěngjìng fēnxī yuányīn, ránhòu ànzhào zhòngyào shùnxù yíbùbù jiějué.', vi: 'Tôi sẽ bình tĩnh phân tích nguyên nhân trước, sau đó giải quyết từng bước theo thứ tự quan trọng.' },
          { hanzi: '对我来说，适当的压力反而能变成前进的动力！', pinyin: 'Duì wǒ láishuō, shìdàng de yālì fǎn\'ér néng biànchéng qiánjìn de dònglì!', vi: 'Đối với tôi, áp lực vừa phải trái lại còn thành động lực tiến lên!' },
        ],
      },
      {
        coachHanzi: '回答得既专业又真诚，给我留下了非常深刻的印象！请问您对我们公司还有什么想了解的吗？',
        coachPinyin: 'Huídá de jì zhuānyè yòu zhēnchéng, gěi wǒ liúxià le fēicháng shēnkè de yìnxiàng! Qǐngwèn nín duì wǒmen gōngsī hái yǒu shénme xiǎng liǎojiě de ma?',
        coachVi: 'Trả lời vừa chuyên nghiệp vừa chân thành, để lại cho tôi ấn tượng rất sâu sắc! Bạn còn muốn tìm hiểu thêm gì về công ty chúng tôi không?',
        hints: [
          { hanzi: '非常感谢您给我这个机会，我很期待能加入团队共同成长！', pinyin: 'Fēicháng gǎnxiè nín gěi wǒ zhège jīhuì, wǒ hěn qīdài néng jiārù tuánduì gòngtóng chéngzhǎng!', vi: 'Rất cảm ơn bạn đã trao cơ hội này, tôi rất mong được gia nhập và cùng phát triển!' },
        ],
      },
    ],
  },
  {
    id: 'zh-hsk4-shopping',
    icon: '🛍️',
    level: 'HSK 4A · Tiêu dùng',
    title: 'Chọn đồ hợp lý — Chỉ mua đúng, không mua đắt (Bài 5 HSK 4)',
    desc: 'Thảo luận về 质量, 价格, 实用, 打折 và áp dụng 既...又..., 虽然...但是...',
    opener: {
      hanzi: '这款新品今天打七折，设计特别流行！请问您更看重款式还是质量呢？',
      pinyin: 'Zhè kuǎn xīnpǐn jīntiān dǎ qī zhé, shèjì tèbié liúxíng! Qǐngwèn nín gèng kànzhòng kuǎnshì háishi zhìliàng ne?',
      vi: 'Mẫu mới này hôm nay giảm 30%, thiết kế rất hợp mốt! Cho hỏi chị coi trọng kiểu dáng hay chất lượng hơn ạ?',
    },
    turns: [
      {
        coachHanzi: '完全理解！这款既实用又耐用，而且如果不合适，七天内可以免费退换哦。',
        coachPinyin: 'Wánquán lǐjiě! Zhè kuǎn jì shíyòng yòu nàiyòng, érqiě rúguǒ bù héshì, qī tiān nèi kěyǐ miǎnfèi tuìhuàn o.',
        coachVi: 'Hoàn toàn hiểu ạ! Mẫu này vừa thực dụng vừa bền, hơn nữa nếu không vừa có thể đổi trả miễn phí trong 7 ngày.',
        hints: [
          { hanzi: '既然质量有保证，还可以退换，那我就选这一款吧！', pinyin: 'Jìrán zhìliàng yǒu bǎozhèng, hái kěyǐ tuìhuàn, nà wǒ jiù xuǎn zhè yì kuǎn ba!', vi: 'Đã đảm bảo chất lượng lại còn đổi trả được thì tôi chọn mẫu này nhé!' },
          { hanzi: '麻烦帮我仔细检查一下包装，谢谢！', pinyin: 'Máfán bāng wǒ zǐxì jiǎnchá yíxià bāozhuāng, xièxie!', vi: 'Phiền bạn kiểm tra kỹ bao bì giúp tôi nhé, cảm ơn!' },
        ],
      },
    ],
  },
  {
    id: 'zh-hsk4-health',
    icon: '🧘‍♀️',
    level: 'HSK 4A · Sức khỏe',
    title: 'Bàn về Sức khỏe & Thói quen sống điều độ (Bài 10 HSK 4)',
    desc: 'Sử dụng 锻炼, 熬夜, 规律, 精力, 千万别 và 养成...的习惯 cực tự nhiên.',
    opener: {
      hanzi: '最近工作节奏好快，我天天熬夜，感觉精力越来越差了。你平时是怎么保持好状态的？',
      pinyin: 'Zuìjìn gōngzuò jiézòu hǎo kuài, wǒ tiāntiān áoyè, gǎnjué jīnglì yuèláiyuè chà le. Nǐ píngshí shì zěnme bǎochí hǎo zhuàngtài de?',
      vi: 'Gần đây nhịp làm việc nhanh quá, mình thức khuya suốt thấy năng lượng tụt hẳn. Bình thường bạn giữ phong độ tốt bằng cách nào vậy?',
    },
    turns: [
      {
        coachHanzi: '你太自律了！可是我每天下班都很累，总是坚持不下去怎么办呀？',
        coachPinyin: 'Nǐ tài zìlǜ le! Kěshì wǒ měitiān xiàbān dōu hěn lèi, zǒngshì jiānchí bú xiàqù zěnme bàn ya?',
        coachVi: 'Bạn kỷ luật quá! Nhưng mỗi ngày tan làm mình đều rất mệt, cứ không kiên trì nổi thì làm sao giờ?',
        hints: [
          { hanzi: '千万别给自己太大压力，只要每天从锻炼十五分钟开始就行！', pinyin: 'Qiānwàn bié gěi zìjǐ tài dà yālì, zhǐyào měitiān cóng duànliàn shíwǔ fēnzhōng kāishǐ jiù xíng!', vi: 'Tuyệt đối đừng tự tạo áp lực quá lớn, chỉ cần mỗi ngày bắt đầu từ 15 phút tập là được!' },
          { hanzi: '只有养成早睡的习惯，第二天效率反而会更高！', pinyin: 'Zhǐyǒu yǎngchéng zǎoshuì de xíguàn, dì èr tiān xiàolǜ fǎn\'ér huì gèng gāo!', vi: 'Chỉ khi tạo thói quen ngủ sớm thì hôm sau hiệu suất trái lại sẽ cao hơn!' },
        ],
      },
    ],
  },
  {
    id: 'zh-hsk4-travel',
    icon: '✈️',
    level: 'HSK 4B · Du lịch',
    title: 'Xử lý sự cố chuyến bay & Lịch trình du lịch',
    desc: 'Ứng dụng 航班, 推迟, 来得及, 提前通知, 顺便 vào tình huống thực tế tại Trung Quốc.',
    opener: {
      hanzi: '您好女士，很抱歉通知您，由于天气原因，您预订的航班推迟一小时起飞。',
      pinyin: 'Nínhǎo nǚshì, hěn bàoqiàn tōngzhī nín, yóuyú tiānqì yuányīn, nín yùdìng de hángbān tuīchí yì xiǎoshí qǐfēi.',
      vi: 'Chào quý khách, rất xin lỗi thông báo do lý do thời tiết, chuyến bay chị đặt bị hoãn cất cánh 1 tiếng ạ.',
    },
    turns: [
      {
        coachHanzi: '非常感谢您的理解！我们已经为您准备了免费饮品券，登机口依然在十二号不变。',
        coachPinyin: 'Fēicháng gǎnxiè nín de lǐjiě! Wǒmen yǐjīng wèi nín zhǔnbèi le miǎnfèi yǐnpǐnquàn, dēngjīkǒu yīrán zài shí\'èr hào búbiàn.',
        coachVi: 'Rất cảm ơn sự thông cảm của chị! Bên em đã chuẩn bị phiếu đồ uống miễn phí, cổng lên máy bay vẫn giữ nguyên cửa số 12 ạ.',
        hints: [
          { hanzi: '没关系，安全第一！我正好顺便通知酒店把入住时间推迟一点儿。', pinyin: 'Méi guānxi, ānquán dì yī! Wǒ zhènghǎo shùnbiàn tōngzhī jiǔdiàn bǎ rùzhù shíjiān tuīchí yìdiǎnr.', vi: 'Không sao đâu, an toàn là trên hết! Tôi tiện báo khách sạn dời giờ nhận phòng muộn chút.' },
          { hanzi: '请问大约几点开始登机？我怕待会儿逛店来不及。', pinyin: 'Qǐngwèn dàyuē jǐ diǎn kāishǐ dēngjī? Wǒ pà dāihuìr guàngdiàn láibují.', vi: 'Cho hỏi khoảng mấy giờ bắt đầu lên máy bay? Tôi sợ lát dạo cửa hàng không kịp.' },
        ],
      },
    ],
  },
  {
    id: 'zh-hsk4-partner',
    icon: '🤝',
    level: 'HSK 4B · Đối tác',
    title: 'Đàm phán hợp tác & Chốt phương án (HSK 4B)',
    desc: 'Sử dụng 按照, 根据, 方案, 保证, 信任 giao tiếp chuyên nghiệp với đối tác Trung Quốc.',
    opener: {
      hanzi: '您好！关于我们上次商量的合作方案，您看完以后觉得还有哪些方面需要调整吗？',
      pinyin: 'Nínhǎo! Guānyú wǒmen shàngcì shāngliang de hézuò fāng\'àn, nín kànwán yǐhòu juéde hái yǒu nǎxiē fāngmiàn xūyào tiáozhěng ma?',
      vi: 'Xin chào! Về phương án hợp tác chúng ta bàn lần trước, chị xem xong thấy còn mặt nào cần điều chỉnh không?',
    },
    turns: [
      {
        coachHanzi: '您考虑得非常仔细！只要双方确定好交货标准，我们保证按时保质完成。',
        coachPinyin: 'Nín kǎolǜ de fēicháng zǐxì! Zhǐyào shuāngfāng quèdìng hǎo jiāohuò biāozhǔn, wǒmen bǎozhèng ànshí bǎozhì wánchéng.',
        coachVi: 'Chị cân nhắc rất tỉ mỉ! Chỉ cần hai bên chốt rõ tiêu chuẩn giao hàng, bên em cam kết hoàn thành đúng hạn đúng chất lượng.',
        hints: [
          { hanzi: '太好了！在互相尊重和信任的基础上，我相信我们一定能合作愉快！', pinyin: 'Tài hǎo le! Zài hùxiāng zūnzhòng hé xìnrèn de jīchǔ shàng, wǒ xiāngxìn wǒmen yídìng néng hézuò yúkuài!', vi: 'Tuyệt quá! Trên cơ sở tôn trọng và tin tưởng nhau, tôi tin chúng ta chắc chắn hợp tác vui vẻ!' },
        ],
      },
    ],
  },
  {
    id: 'zh-hsk4-culture',
    icon: '🏮',
    level: 'HSK 4B · Văn hóa',
    title: 'Chia sẻ Văn hóa, Lễ hội & Ẩm thực Trung – Việt',
    desc: 'Luyện chủ đề văn hóa cực hay xuất hiện trong đề thi HSK 4 & HSKK Trung cấp.',
    opener: {
      hanzi: '听说越南和中国一样都过春节和中秋节！你们过中秋节一般有什么传统习俗呢？',
      pinyin: 'Tīngshuō Yuènán hé Zhōngguó yíyàng dōu guò Chūnjié hé Zhōngqiūjié! Nǐmen guò Zhōngqiūjié yìbān yǒu shénme chuántǒng xísú ne?',
      vi: 'Nghe nói Việt Nam cũng ăn Tết Nguyên Đán và Trung thu giống Trung Quốc! Trung thu bên chị thường có phong tục truyền thống gì vậy?',
    },
    turns: [
      {
        coachHanzi: '听起来真热闹温馨！以后有机会我一定要去越南亲身体验一下！',
        coachPinyin: 'Tīng qǐlái zhēn rènao wēnxīn! Yǐhòu yǒu jīhuì wǒ yídìng yào qù Yuènán qīnshēn tǐyàn yíxià!',
        coachVi: 'Nghe náo nhiệt ấm áp quá! Sau này có dịp nhất định mình phải sang Việt Nam tự trải nghiệm một chuyến!',
        hints: [
          { hanzi: '非常欢迎你来越南！除了传统节日以外，越南的美食和风景也非常值得体验！', pinyin: 'Fēicháng huānyíng nǐ lái Yuènán! Chúle chuántǒng jiérì yǐwài, Yuènán de měishí hé fēngjǐng yě fēicháng zhíde tǐyàn!', vi: 'Rất hoan nghênh bạn tới Việt Nam! Ngoài lễ hội truyền thống, ẩm thực và phong cảnh Việt Nam cũng rất đáng trải nghiệm!' },
        ],
      },
    ],
  },
  {
    id: 'zh-hsk4-green',
    icon: '🌿',
    level: 'HSK 4B · Xã hội',
    title: 'Bảo vệ môi trường & Cuộc sống xanh (Bài 17 HSK 4)',
    desc: 'Luyện bày tỏ quan điểm xã hội mạch lạc với 保护环境, 节约, 减少, 从小事做起.',
    opener: {
      hanzi: '现在大家越来越关注环保了。在日常生活中，你觉得普通人可以从哪些小事做起呢？',
      pinyin: 'Xiànzài dàjiā yuèláiyuè guānzhù huánbǎo le. Zài rìcháng shēnghuó zhōng, nǐ juéde pǔtōngrén kěyǐ cóng nǎxiē xiǎoshì zuòqǐ ne?',
      vi: 'Giờ mọi người ngày càng quan tâm bảo vệ môi trường. Trong đời sống hàng ngày, chị thấy mỗi người có thể bắt đầu từ việc nhỏ nào?',
    },
    turns: [
      {
        coachHanzi: '说得真棒！如果每个人都养成节约环保的好习惯，我们的地球一定会更美丽！',
        coachPinyin: 'Shuō de zhēn bàng! Rúguǒ měi gè rén dōu yǎngchéng jiéyuē huánbǎo de hǎo xíguàn, wǒmen de dìqiú yídìng huì gèng měilì!',
        coachVi: 'Nói hay quá! Nếu ai cũng tạo được thói quen tiết kiệm bảo vệ môi trường thì Trái Đất của chúng ta chắc chắn đẹp hơn nhiều!',
        hints: [
          { hanzi: '是的，首先随手关灯节约用水，其次出门多带环保袋减少塑料垃圾！', pinyin: 'Shì de, shǒuxiān suíshǒu guāndēng jiéyuē yòngshuǐ, qícì chūmén duō dài huánbǎodài jiǎnshǎo sùliào lājī!', vi: 'Đúng vậy, đầu tiên tiện tay tắt đèn tiết kiệm nước, thứ hai ra ngoài mang túi vải giảm rác thải nhựa!' },
        ],
      },
    ],
  },
];

// 15 Thẻ Phản xạ 5 Giây chuẩn HSK 4 (Luyện bật ngay liên từ & mẫu câu HSK 4!)
export const ZH_REFLEX_PROMPTS = [
  // Gói 1: HSK 4A Đời sống & Tình cảm (5)
  {
    id: 'zr-hsk4-1', pack: 'life', packLabel: '🎯 HSK 4A · Đời sống',
    coachAsk: '你觉得真正的好朋友应该有什么特点？',
    coachPinyin: 'Nǐ juéde zhēnzhèng de hǎo péngyou yīnggāi yǒu shénme tèdiǎn?',
    coachVi: 'Chị thấy một người bạn tốt thực sự nên có đặc điểm gì?',
    models: [
      { hanzi: '好朋友不仅要诚实，而且要懂得互相理解和支持。', pinyin: 'Hǎo péngyou bùjǐn yào chéngshí, érqiě yào dǒngde hùxiāng lǐjiě hé zhīchí.' },
      { hanzi: '对我来说，信任和真诚是友谊最重要的基础。', pinyin: 'Duì wǒ láishuō, xìnrèn hé zhēnchéng shì yǒuyì zuì zhòngyào de jīchǔ.' },
    ],
  },
  {
    id: 'zr-hsk4-2', pack: 'life', packLabel: '🎯 HSK 4A · Đời sống',
    coachAsk: '买东西的时候，你更看重价格还是质量？',
    coachPinyin: 'Mǎi dōngxi de shíhou, nǐ gèng kànzhòng jiàgé háishi zhìliàng?',
    coachVi: 'Khi mua đồ chị coi trọng giá cả hay chất lượng hơn?',
    models: [
      { hanzi: '我更看重质量，因为一分钱一分货，实用才最值得。', pinyin: 'Wǒ gèng kànzhòng zhìliàng, yīnwèi yì fēn qián yì fēn huò, shíyòng cái zuì zhíde.' },
      { hanzi: '虽然我也喜欢打折，但是只买适合自己的东西。', pinyin: 'Suīrán wǒ yě xǐhuan dǎzhé, dànshì zhǐ mǎi shìhé zìjǐ de dōngxi.' },
    ],
  },
  {
    id: 'zr-hsk4-3', pack: 'life', packLabel: '🎯 HSK 4A · Đời sống',
    coachAsk: '你平时压力大的时候怎么放松心情？',
    coachPinyin: 'Nǐ píngshí yālì dà de shíhou zěnme fàngsōng xīnqíng?',
    coachVi: 'Lúc áp lực cao chị thường thư giãn tâm trạng bằng cách nào?',
    models: [
      { hanzi: '我会去公园散步或者听听音乐，很快就能调整好心情。', pinyin: 'Wǒ huì qù gōngyuán sànbù huòzhě tīngting yīnyuè, hěn kuài jiù néng tiáozhěng hǎo xīnqíng.' },
      { hanzi: '对我来说，和家人喝茶聊天是最好的放松方式。', pinyin: 'Duì wǒ láishuō, hé jiārén hēchá liáotiān shì zuì hǎo de fàngsōng fāngshì.' },
    ],
  },
  {
    id: 'zr-hsk4-4', pack: 'life', packLabel: '🎯 HSK 4A · Đời sống',
    coachAsk: '为什么医生总是提醒大家别经常熬夜？',
    coachPinyin: 'Wèishénme yīshēng zǒngshì tíxǐng dàjiā bié jīngcháng áoyè?',
    coachVi: 'Vì sao bác sĩ luôn nhắc mọi người đừng thường xuyên thức khuya?',
    models: [
      { hanzi: '因为经常熬夜不仅影响健康，而且会让第二天精力不足。', pinyin: 'Yīnwèi jīngcháng áoyè bùjǐn yǐngxiǎng jiànkāng, érqiě huì ràng dì èr tiān jīnglì bùzú.' },
      { hanzi: '只有养成早睡早起的规律习惯，身体才会越来越好。', pinyin: 'Zhǐyǒu yǎngchéng zǎoshuì zǎoqǐ de guīlǜ xíguàn, shēntǐ cái huì yuèláiyuè hǎo.' },
    ],
  },
  {
    id: 'zr-hsk4-5', pack: 'life', packLabel: '🎯 HSK 4A · Đời sống',
    coachAsk: '你觉得什么是生活中最简单的幸福？',
    coachPinyin: 'Nǐ juéde shénme shì shēnghuó zhōng zuì jiǎndān de xìngfú?',
    coachVi: 'Chị thấy điều gì là hạnh phúc giản dị nhất trong cuộc sống?',
    models: [
      { hanzi: '对我来说，全家平安健康、互相陪伴就是最大的幸福。', pinyin: 'Duì wǒ láishuō, quánjiā píng\'ān jiànkāng, hùxiāng péibàn jiùshì zuìdà de xìngfú.' },
      { hanzi: '懂得珍惜眼前的一切，心情自然就会满足快乐。', pinyin: 'Dǒngde zhēnxī yǎnqián de yíqiè, xīnqíng zìrán jiù huì mǎnzú kuàilè.' },
    ],
  },

  // Gói 2: HSK 4 · Công việc & Kỹ năng (5)
  {
    id: 'zr-hsk4-6', pack: 'work', packLabel: '💼 HSK 4 · Công việc',
    coachAsk: '怎么才能在面试中给对方留下好印象？',
    coachPinyin: 'Zěnme cái néng zài miànshì zhōng gěi duìfāng liúxià hǎo yìnxiàng?',
    coachVi: 'Làm thế nào để để lại ấn tượng tốt trong buổi phỏng vấn?',
    models: [
      { hanzi: '首先提前准备好资料，其次保持微笑、自信和礼貌。', pinyin: 'Shǒuxiān tíqián zhǔnbèi hǎo zīliào, qícì bǎochí wēixiào, zìxìn hé lǐmào.' },
      { hanzi: '只要诚实清楚地展示自己的优点和能力，就能给人好印象。', pinyin: 'Zhǐyào chéngshí qīngchu de zhǎnshì zìjǐ de yōudiǎn hé nénglì, jiù néng gěi rén hǎo yìnxiàng.' },
    ],
  },
  {
    id: 'zr-hsk4-7', pack: 'work', packLabel: '💼 HSK 4 · Công việc',
    coachAsk: '现在出发去机场，路上有点儿堵车，还来得及吗？',
    coachPinyin: 'Xiànzài chūfā qù jīchǎng, lùshàng yǒudiǎnr dǔchē, hái láidejí ma?',
    coachVi: 'Bây giờ đi sân bay nhưng đường hơi kẹt xe, còn kịp không?',
    models: [
      { hanzi: '既然路上堵车，我们改坐地铁吧，肯定来得及！', pinyin: 'Jìrán lùshàng dǔchē, wǒmen gǎi zuò dìtiě ba, kěndìng láidejí!' },
      { hanzi: '离起飞还有两小时，只要现在立刻出发就完全来得及。', pinyin: 'Lí qǐfēi hái yǒu liǎng xiǎoshí, zhǐyào xiànzài lìkè chūfā jiù wánquán láidejí.' },
    ],
  },
  {
    id: 'zr-hsk4-8', pack: 'work', packLabel: '💼 HSK 4 · Công việc',
    coachAsk: '工作中遇到突然的困难，你会怎么处理？',
    coachPinyin: 'Gōngzuò zhōng yùdào tūrán de kùnnan, nǐ huì zěnme chǔlǐ?',
    coachVi: 'Gặp khó khăn đột xuất trong công việc chị sẽ xử lý thế nào?',
    models: [
      { hanzi: '我会先冷静思考原因，再跟同事商量最好的解决办法。', pinyin: 'Wǒ huì xiān lěngjìng sīkǎo yuányīn, zài gēn tóngshì shāngliang zuì hǎo de jiějué bànfǎ.' },
      { hanzi: '越着急反而越容易出错，按照计划一步步克服就行。', pinyin: 'Yuè zháojí fǎn\'ér yuè róngyì chūcuò, ànzhào jìhuà yíbùbù kèfú jiù xíng.' },
    ],
  },
  {
    id: 'zr-hsk4-9', pack: 'work', packLabel: '💼 HSK 4 · Công việc',
    coachAsk: '为什么说认真仔细在工作中非常重要？',
    coachPinyin: 'Wèishénme shuō rènzhēn zǐxì zài gōngzuò zhōng fēicháng zhòngyào?',
    coachVi: 'Vì sao nói nghiêm túc tỉ mỉ rất quan trọng trong công việc?',
    models: [
      { hanzi: '因为认真仔细不仅能减少失误，还能赢得大家的信任。', pinyin: 'Yīnwèi rènzhēn zǐxì bùjǐn néng jiǎnshǎo shīwù, hái néng yíngdé dàjiā de xìnrèn.' },
      { hanzi: '只有把每个细节都做好，才能保证工作的高质量。', pinyin: 'Zhǐyǒu bǎ měi gè xìjié dōu zuòhǎo, cái néng bǎozhèng gōngzuò de gāo zhìliàng.' },
    ],
  },
  {
    id: 'zr-hsk4-10', pack: 'work', packLabel: '💼 HSK 4 · Công việc',
    coachAsk: '如果临时不能按时赴约，你应该怎么做？',
    coachPinyin: 'Rúguǒ línshí bù néng ànshí fùyuē, nǐ yīnggāi zěnme zuò?',
    coachVi: 'Nếu đột xuất không thể tới hẹn đúng giờ, chị nên làm gì?',
    models: [
      { hanzi: '一定要提前通知对方并诚恳道歉，商量推迟的时间。', pinyin: 'Yídìng yào tíqián tōngzhī duìfāng bìng chéngkěn dàoqiàn, shāngliang tuīchí de shíjiān.' },
      { hanzi: '我会第一时间打电话说明原因，这样才显得有礼貌。', pinyin: 'Wǒ huì dì yī shíjiān dǎ diànhuà shuōmíng yuányīn, zhèyàng cái xiǎnde yǒu lǐmào.' },
    ],
  },

  // Gói 3: HSK 4B & Luyện thi HSKK Trung cấp (5)
  {
    id: 'zr-hsk4-11', pack: 'exam', packLabel: '📝 HSK 4B · HSKK',
    coachAsk: '网络和智能手机给你的生活带来了什么变化？',
    coachPinyin: 'Wǎngluò hé zhìnéng shǒujī gěi nǐ de shēnghuó dàilái le shénme biànhuà?',
    coachVi: 'Internet và điện thoại thông minh mang lại thay đổi gì cho cuộc sống của chị?',
    models: [
      { hanzi: '移动支付和线上学习给我的生活带来了极大的方便！', pinyin: 'Yídòng zhīfù hé xiànshàng xuéxí gěi wǒ de shēnghuó dàilái le jídà de fāngbiàn!' },
      { hanzi: '不仅联系亲友更方便，而且随时随地都能查资料学中文。', pinyin: 'Bùjǐn liánxì qīnyǒu gèng fāngbiàn, érqiě suíshí suídì dōu néng chá zīliào xué Zhōngwén.' },
    ],
  },
  {
    id: 'zr-hsk4-12', pack: 'exam', packLabel: '📝 HSK 4B · HSKK',
    coachAsk: '平时你是怎么提高中文听力和口语能力的？',
    coachPinyin: 'Píngshí nǐ shì zěnme tígāo Zhōngwén tīnglì hé kǒuyǔ nénglì de?',
    coachVi: 'Bình thường chị nâng cao kỹ năng nghe và nói tiếng Trung bằng cách nào?',
    models: [
      { hanzi: '我每天都坚持无字幕练听力和跟读，进步非常明显！', pinyin: 'Wǒ měitiān dōu jiānchí wú zìmù liàn tīnglì hé gēndú, jìnbù fēicháng míngxiǎn!' },
      { hanzi: '首先多听标准发音，其次不怕犯错，大胆开口和老师对话。', pinyin: 'Shǒuxiān duō tīng biāozhǔn fāyīn, qícì bú pà fàncuò, dàdǎn kāikǒu hé lǎoshī duìhuà.' },
    ],
  },
  {
    id: 'zr-hsk4-13', pack: 'exam', packLabel: '📝 HSK 4B · HSKK',
    coachAsk: '你认为去一个新的地方旅游，最大的收获是什么？',
    coachPinyin: 'Nǐ rènwéi qù yí gè xīn de dìfang lǚyóu, zuìdà de shōuhuò shì shénme?',
    coachVi: 'Chị cho rằng đi du lịch tới một nơi mới, thu hoạch lớn nhất là gì?',
    models: [
      { hanzi: '除了欣赏美丽的风景以外，还能体验不同的文化和风俗。', pinyin: 'Chúle xīnshǎng měilì de fēngjǐng yǐwài, hái néng tǐyàn bùtóng de wénhuà hé fēngsú.' },
      { hanzi: '旅行不仅能放松心情，而且能开阔眼界、丰富人生经历。', pinyin: 'Lǚxíng bùjǐn néng fàngsōng xīnqíng, érqiě néng kāikuò yǎnjiè, fēngfù rénshēng jīnglì.' },
    ],
  },
  {
    id: 'zr-hsk4-14', pack: 'exam', packLabel: '📝 HSK 4B · HSKK',
    coachAsk: '保护环境方面，我们平时可以做些什么？',
    coachPinyin: 'Bǎohù huánjìng fāngmiàn, wǒmen píngshí kěyǐ zuò xiē shénme?',
    coachVi: 'Về mặt bảo vệ môi trường, bình thường chúng ta có thể làm gì?',
    models: [
      { hanzi: '我们可以从节约水电、减少使用塑料袋这些小事做起。', pinyin: 'Wǒmen kěyǐ cóng jiéyuē shuǐdiàn, jiǎnshǎo shǐyòng sùliàodài zhèxiē xiǎoshì zuòqǐ.' },
      { hanzi: '多乘坐公共交通工具，既方便又能为环保出一份力。', pinyin: 'Duō chéngzuò gōnggòng jiāotōng gōngjù, jì fāngbiàn yòu néng wèi huánbǎo chū yí fèn lì.' },
    ],
  },
  {
    id: 'zr-hsk4-15', pack: 'exam', packLabel: '📝 HSK 4B · HSKK',
    coachAsk: '你对今年通过HSK四级考试有信心吗？',
    coachPinyin: 'Nǐ duì jīnnián tōngguò HSK sìjí kǎoshì yǒu xìnxīn ma?',
    coachVi: 'Chị có tự tin vượt qua kỳ thi HSK 4 năm nay không?',
    models: [
      { hanzi: '非常有信心！只要按照计划坚持复习，我一定能顺利通过！', pinyin: 'Fēicháng yǒu xìnxīn! Zhǐyào ànzhào jìhuà jiānchí fùxí, wǒ yídìng néng shùnlì tōngguò!' },
      { hanzi: '既然定下了目标，无论多忙我都会每天坚持练习！', pinyin: 'Jìrán dìngxià le mùbiāo, wúlùn duō máng wǒ dōu huì měitiān jiānchí liànxí!' },
    ],
  },
];
