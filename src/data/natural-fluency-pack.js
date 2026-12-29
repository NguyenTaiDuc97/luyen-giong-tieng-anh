// Deep Natural Communication Suite (v64 + v65 Deep Expansion)
// 1. Conversational Fillers & A-R-E (Answer -> Reason -> Example/Follow-up) Scaffolds (EN, ZH, RU)
// 2. 3-Second Real-World Curveball Challenges (1.15x pressure drills + polite buying-time lifelines)
// 3. 4-3-2 Fluency Storytelling Prompts (60s -> 45s -> 30s) with Power Chunks
// 4. Blind News Retell Briefings (EN Executive/Tech + ZH HSK 6-9)
// 5. Textbook vs. Real Native Contrasts (EN Connected Speech & Phrasal Verbs + ZH 地道口语)
import {
  CURVEBALL_PROMPTS_EXTRA,
  FLUENCY_432_PROMPTS_EXTRA,
  NEWS_RETELL_BRIEFS_EXTRA,
  TEXTBOOK_VS_NATIVE_EXTRA,
} from './natural-fluency-expansion.js';

export const CONVERSATIONAL_FILLERS = {
  en: {
    areSteps: [
      { code: 'A', label: 'Trả lời thẳng', sample: 'Honestly, I am a big fan of...' },
      { code: 'R', label: 'Thêm lý do', sample: 'The main reason is that...' },
      { code: 'E', label: 'Ví dụ + Hỏi lại', sample: 'For instance... How about on your end?' },
    ],
    groups: [
      {
        title: 'Mở đầu tự nhiên',
        items: [
          { text: 'Honestly, ', vi: 'Thật lòng mà nói…' },
          { text: 'To be fair, ', vi: 'Công bằng mà nói…' },
          { text: 'Off the top of my head, ', vi: 'Nghĩ nhanh trong đầu thì…' },
          { text: 'Funny enough, ', vi: 'Trùng hợp/buồn cười là…' },
        ],
      },
      {
        title: 'Câu giờ lịch sự (3s)',
        items: [
          { text: 'Good question—let me think for a second. ', vi: 'Câu hỏi hay đấy, để tôi nghĩ 1 giây…' },
          { text: 'Let me put it this way: ', vi: 'Để tôi diễn đạt theo cách này nhé…' },
          { text: 'That is actually a great point. ', vi: 'Đó thực sự là một góc nhìn rất hay.' },
        ],
      },
      {
        title: 'Nối ý & Hỏi ngược',
        items: [
          { text: 'The main reason is ', vi: 'Lý do chính là…' },
          { text: 'For instance, ', vi: 'Ví dụ như…' },
          { text: 'How about on your end?', vi: 'Còn phía anh/chị thì sao?' },
          { text: 'What is your take on that?', vi: 'Góc nhìn của anh/chị về chuyện đó thế nào?' },
        ],
      },
    ],
    lifelines: [
      { text: 'Good question—give me just a second to gather my thoughts.', vi: 'Câu hỏi hay—cho tôi 1 giây sắp xếp lại ý nhé.' },
      { text: 'Let me look at that from a practical angle first.', vi: 'Để tôi nhìn chuyện đó từ góc độ thực tế trước đã.' },
      { text: 'Fair point—here is how I see the trade-off.', vi: 'Ý rất hợp lý—đây là cách tôi cân nhắc được-mất.' },
    ],
  },
  zh: {
    areSteps: [
      { code: 'A', label: 'Nêu quan điểm', sample: '说实话，我个人觉得…' },
      { code: 'R', label: 'Thêm lý do', sample: '主要原因是因为…' },
      { code: 'E', label: 'Ví dụ + Hỏi ngược', sample: '比如说… 你那边怎么看？' },
    ],
    groups: [
      {
        title: 'Mở đầu tự nhiên',
        items: [
          { text: '说实话，', pinyin: 'Shuō shíhuà,', vi: 'Nói thật là…' },
          { text: '怎么说呢，', pinyin: 'Zěnme shuō ne,', vi: 'Nói sao nhỉ…' },
          { text: '其实吧，', pinyin: 'Qíshí ba,', vi: 'Thật ra thì…' },
          { text: '话虽如此，', pinyin: 'Huà suī rúcǐ,', vi: 'Nói vậy nhưng… (HSK 7+)' },
        ],
      },
      {
        title: 'Câu giờ lịch sự (3s)',
        items: [
          { text: '这个问题很有意思，我先理一下思路。', pinyin: 'Zhège wèntí hěn yǒuyìsi, wǒ xiān lǐ yīxià sīlù.', vi: 'Câu hỏi thú vị đấy, để mình sắp xếp lại ý chút.' },
          { text: '换个角度来看，', pinyin: 'Huàn gè jiǎodù lái kàn,', vi: 'Đổi góc nhìn mà xem thì…' },
          { text: '你这么一说还真是，', pinyin: 'Nǐ zhème yī shuō hái zhēn shì,', vi: 'Bạn nói vậy công nhận đúng thật…' },
        ],
      },
      {
        title: 'Nối ý & Hỏi ngược',
        items: [
          { text: '主要原因是', pinyin: 'Zhǔyào yuányīn shì', vi: 'Lý do chính là…' },
          { text: '举个例子，', pinyin: 'Jǔ gè lìzi,', vi: 'Lấy ví dụ nhé…' },
          { text: '你平时怎么看？', pinyin: 'Nǐ píngshí zěnme kàn?', vi: 'Bình thường bạn nghĩ sao?' },
          { text: '换成你会怎么选？', pinyin: 'Huànchéng nǐ huì zěnme xuǎn?', vi: 'Đổi lại là bạn thì bạn chọn sao?' },
        ],
      },
    ],
    lifelines: [
      { text: '这个问题很尖锐，让我从两个层面来拆解一下。', pinyin: 'Zhège wèntí hěn jiānruì, ràng wǒ cóng liǎng gè céngmiàn lái chāijiě yīxià.', vi: 'Câu hỏi rất sắc bén, để tôi bóc tách từ 2 khía cạnh nhé.' },
      { text: '怎么说呢，这事儿得权衡利弊来看。', pinyin: 'Zěnme shuō ne, zhè shìr děi quánhéng lìbì lái kàn.', vi: 'Nói sao nhỉ, việc này phải cân nhắc thiệt hơn.' },
      { text: '稍等一下，我先确认一个关键细节再回答您。', pinyin: 'Shāoděng yīxià, wǒ xiān quèrèn yī gè guānjiàn xìjié zài huídá nín.', vi: 'Đợi chút nhé, tôi xác nhận lại 1 chi tiết then chốt rồi đáp ngay.' },
    ],
  },
  ru: {
    areSteps: [
      { code: 'A', label: 'Trả lời thẳng', sample: 'Честно говоря, я считаю, что…' },
      { code: 'R', label: 'Thêm lý do', sample: 'Главная причина в том, что…' },
      { code: 'E', label: 'Ví dụ + Hỏi lại', sample: 'Например… А вы как думаете?' },
    ],
    groups: [
      {
        title: 'Mở đầu tự nhiên',
        items: [
          { text: 'Честно говоря, ', vi: 'Nói thật là…' },
          { text: 'По правде говоря, ', vi: 'Nói công bằng thì…' },
          { text: 'На самом деле, ', vi: 'Thật ra thì…' },
        ],
      },
      {
        title: 'Câu giờ & Hỏi ngược',
        items: [
          { text: 'Хороший вопрос, дайте подумать секунду. ', vi: 'Câu hỏi hay, cho tôi nghĩ 1 giây.' },
          { text: 'А как вы считаете?', vi: 'Còn bạn nghĩ sao?' },
        ],
      },
    ],
    lifelines: [
      { text: 'Отличный вопрос, дайте секунду собраться с мыслями.', vi: 'Câu hỏi tuyệt vời, cho tôi 1 giây sắp xếp ý.' },
    ],
  },
};

export const CURVEBALL_PROMPTS = {
  en: [
    {
      text: 'Hold on—our CFO just slashed the budget by fifteen percent. Can we still deliver on time without cutting quality?',
      phonetic: '/hoʊld ɑːn aʊər siː ɛf oʊ dʒʌst slæʃt ðə ˈbʌdʒɪt baɪ ˌfɪfˈtiːn pərˈsɛnt/',
      vi: 'Khoan đã—CFO vừa cắt ngân sách 15%. Mình có giao kịp tiến độ mà không giảm chất lượng được không?',
      hints: [
        { text: 'Good question—let me prioritize the core scope first so quality never drops, and phase out the nice-to-haves.', vi: 'Câu hỏi hay—để mình ưu tiên hạng mục cốt lõi giữ nguyên chất lượng, phần phụ đẩy sang đợt sau.' },
        { text: 'To be fair, we can keep the launch date if we trim non-essential spend and focus strictly on high-impact items.', vi: 'Công bằng mà nói, ta vẫn giữ ngày ra mắt nếu cắt chi phí phụ và dồn vào hạng mục tác động lớn.' },
      ],
    },
    {
      text: 'Wait a minute, your competitor offered us a lower price AND faster delivery. Honestly, why should I stick with you?',
      phonetic: '/weɪt ə ˈmɪnɪt jʊr kəmˈpɛtɪtər ˈɔːfərd ʌs ə ˈloʊər praɪs ænd ˈfæstər dɪˈlɪvəri/',
      vi: 'Chờ chút, đối thủ chào bên tôi giá thấp hơn VÀ giao nhanh hơn. Nói thật, sao tôi phải chọn bên anh?',
      hints: [
        { text: 'Fair point! Price gets you started, but our charging network and after-sales support save you far more over three years.', vi: 'Ý rất xác đáng! Giá chỉ là ban đầu, mạng lưới sạc và hậu mãi giúp anh tiết kiệm hơn nhiều trong 3 năm.' },
        { text: 'I respect that—let us compare total cost of ownership and warranty coverage side by side before you decide.', vi: 'Tôi tôn trọng điều đó—mình so sánh tổng chi phí sở hữu và bảo hành song song trước khi anh chốt nhé.' },
      ],
    },
    {
      text: 'Sorry to interrupt, but our flight just got pushed back three hours and the client dinner is at seven. What is our backup plan?',
      phonetic: '/ˈsɑːri tə ˌɪntəˈrʌpt bʌt aʊər flaɪt dʒʌst ɡɑːt pʊʃt bæk θriː ˈaʊərz/',
      vi: 'Xin lỗi ngắt lời, chuyến bay vừa bị dời 3 tiếng mà tiệc khách lúc 7 giờ. Phương án dự phòng của mình là gì?',
      hints: [
        { text: 'Let us text the client right now, shift dinner to eight-thirty, and have our local lead greet them first.', vi: 'Mình nhắn khách ngay bây giờ, dời tiệc sang 8h30 và nhờ trưởng nhóm tại chỗ đón tiếp trước.' },
        { text: 'No panic—I will call the restaurant to hold a quiet room and ask if they prefer a quick breakfast tomorrow instead.', vi: 'Đừng lo—tôi sẽ gọi nhà hàng giữ phòng yên tĩnh và hỏi khách có muốn đổi sang bữa sáng mai không.' },
      ],
    },
    {
      text: 'Pushback for a second: I think your team is moving way too fast and burning people out. How do you respond to that?',
      phonetic: '/ˈpʊʃbæk fər ə ˈsɛkənd aɪ θɪŋk jʊr tiːm ɪz ˈmuːvɪŋ weɪ tuː fæst/',
      vi: 'Phản biện nhẹ chút nhé: tôi thấy đội của anh đang chạy quá nhanh khiến mọi người kiệt sức. Anh đáp lại thế nào?',
      hints: [
        { text: 'I appreciate your honesty. Speed only works when it is sustainable, so let us cut low-value meetings and protect focus time.', vi: 'Tôi trân trọng sự thẳng thắn của bạn. Tốc độ chỉ bền khi hợp lý, nên ta sẽ cắt họp thừa để bảo vệ thời gian tập trung.' },
        { text: 'That is a fair challenge—let me check workload across the team today and rebalance priorities before Friday.', vi: 'Góp ý rất đáng suy ngẫm—hôm nay tôi sẽ rà lại khối lượng việc của nhóm và cân đối ưu tiên trước thứ Sáu.' },
      ],
    },
    {
      text: 'Quick curveball: if you only had thirty seconds in an elevator with a global investor, how would you pitch Vietnam right now?',
      phonetic: '/kwɪk ˈkɜːrvbɔːl ɪf ju ˈoʊnli hæd ˈθɜːrti ˈsɛkəndz ɪn ən ˈɛləveɪtər/',
      vi: 'Câu hỏi xoáy nhanh: nếu chỉ có 30 giây trong thang máy với nhà đầu tư toàn cầu, anh sẽ giới thiệu Việt Nam thế nào?',
      hints: [
        { text: 'Off the top of my head: young tech-savvy talent, booming EV adoption, and unbeatable execution speed in Southeast Asia.', vi: 'Nghĩ nhanh thì: nhân lực trẻ rành công nghệ, xe điện bùng nổ, và tốc độ thực thi số một Đông Nam Á.' },
        { text: 'In one line: Vietnam combines fast-growing consumer demand with a highly resilient manufacturing hub—worth seeing in person!', vi: 'Tóm trong 1 câu: Việt Nam kết hợp sức mua tăng nhanh với trung tâm sản xuất cực vững—rất đáng đến tận nơi xem!' },
      ],
    },
  ],
  zh: [
    {
      text: '打断一下！总部突然把预算砍了百分之二十，但上线时间一天都不能推迟，你现在怎么破局？',
      phonetic: 'Dǎduàn yīxià! Zǒngbù tūrán bǎ yùsuàn kǎn le bǎifēnzhī èrshí, dàn shàngxiàn shíjiān yī tiān dōu bùnéng tuīchí, nǐ xiànzài zěnme pòjú?',
      vi: 'Ngắt lời chút! Trụ sở đột ngột cắt 20% ngân sách nhưng ngày ra mắt không được lùi 1 ngày, giờ chị phá vỡ thế bế tắc thế nào?',
      hints: [
        { text: '说实话，压力确实大，但我们可以优先保核心功能落地，把非核心推广延后到二期。', pinyin: 'Shuō shíhuà, yālì quèshí dà, dàn wǒmen kěyǐ yōuxiān bǎo héxīn gōngnéng luòdì, bǎ fēi héxīn tuīguǎng yánhòu dào èrqī.', vi: 'Nói thật là áp lực lớn, nhưng mình ưu tiên giữ tính năng cốt lõi chạy đúng hạn, đẩy phần phụ sang giai đoạn 2.' },
        { text: '越是资源吃紧，越要权衡利弊、集中火力打透最关键的转化环节。', pinyin: 'Yuè shì zīyuán chījǐn, yuè yào quánhéng lìbì, jízhōng huǒlì dǎtòu zuì guānjiàn de zhuǎnhuà huánjié.', vi: 'Càng thiếu nguồn lực càng phải cân nhắc thiệt hơn, dồn hỏa lực vào khâu chuyển đổi then chốt nhất.' },
      ],
    },
    {
      text: '老实说，另一家供应商报价更低，交期还快一周。给我一个不得不选你们的理由！',
      phonetic: 'Lǎoshí shuō, lìng yī jiā gōngyìngshāng bàojià gèng dī, jiāoqī hái kuài yī zhōu. Gěi wǒ yī gè bùdébù xuǎn nǐmen de lǐyóu!',
      vi: 'Nói thẳng nhé, nhà cung cấp kia báo giá rẻ hơn mà giao nhanh hơn 1 tuần. Cho tôi 1 lý do bắt buộc phải chọn bên chị đi!',
      hints: [
        { text: '低价固然诱人，但我们提供全程溯源质检和24小时售后响应，长期算下来综合成本反而更低。', pinyin: 'Dījià gùrán yòurén, dàn wǒmen tígōng quánchéng sùyuán zhìjiǎn hé 24 xiǎoshí shòuhòu xiǎngyìng, chángqī suàn xiàlái zōnghé chéngběn fǎn’ér gèng dī.', vi: 'Giá rẻ quả thực hấp dẫn, nhưng bên em kiểm định truy xuất toàn trình và hậu mãi 24h, tính dài hạn tổng chi phí ngược lại thấp hơn.' },
        { text: '您说得在理，不过合作看的不止首单价格，更是零返工的稳定交付与口碑保障。', pinyin: 'Nín shuō de zàilǐ, bùguò hézuò kàn de bùzhǐ shǒudān jiàgé, gèng shì líng fǎngōng de wěndìng jiāofù yǔ kǒubēi bǎozhàng.', vi: 'Anh nói có lý, nhưng hợp tác đâu chỉ nhìn giá đơn đầu, mà là giao hàng ổn định không lỗi và uy tín lâu dài.' },
      ],
    },
    {
      text: '突发状况！网上突然冒出一条吐槽我们服务的爆款视频，媒体马上要采访，你第一句话怎么回？',
      phonetic: 'Tūfā zhuàngkuàng! Wǎngshàng tūrán màochū yī tiáo tùcáo wǒmen fúwù de bàokuǎn shìpín, méitǐ mǎshàng yào cǎifǎng, nǐ dì yī jù huà zěnme huí?',
      vi: 'Sự cố bất ngờ! Trên mạng bỗng viral 1 clip chê dịch vụ bên mình, báo chí sắp phỏng vấn, câu đầu tiên chị đáp sao?',
      hints: [
        { text: '首先感谢用户反馈，我们已第一时间核查实情，绝不回避问题，两小时内公布整改方案。', pinyin: 'Shǒuxiān gǎnxiè yònghù fǎnkuì, wǒmen yǐ dì yī shíjiān héchá shíqíng, jué bù huíbì wèntí, liǎng xiǎoshí nèi gōngbù zhěnggǎi fāng’àn.', vi: 'Trước hết cảm ơn phản hồi của khách, chúng tôi đã xác minh ngay lập tức, không né tránh và sẽ công bố phương án khắc phục trong 2 giờ.' },
        { text: '坦诚致歉固然必要，更关键的是迅速核实细节并拿出有诚意的补救措施，守住公信力。', pinyin: 'Tǎnchéng zhìqiàn gùrán bìyào, gèng guānjiàn de shì xùnsù héshí xìjié bìng náchū yǒu chéngyì de bǔjiù cuòshī, shǒuzhù gōngxìnlì.', vi: 'Xin lỗi thẳng thắn tất nhiên cần thiết, then chốt hơn là xác minh nhanh và đưa ra biện pháp khắc phục thiện chí để giữ uy tín.' },
      ],
    },
    {
      text: '突然问一个扎心的问题：你觉得AI发展这么快，三年后我们现在做的工作会被淘汰吗？',
      phonetic: 'Tūrán wèn yī gè zhāxīn de wèntí: nǐ juéde AI fāzhǎn zhème kuài, sān nián hòu wǒmen xiànzài zuò de gōngzuò huì bèi táotài ma?',
      vi: 'Hỏi bất ngờ một câu xoáy tim nhé: AI phát triển nhanh thế này, 3 năm nữa công việc mình làm có bị đào thải không?',
      hints: [
        { text: '怎么说呢，淘汰人的不是AI，而是不会善用AI赋能自己的人；高情商沟通和战略判断依然不可替代。', pinyin: 'Zěnme shuō ne, táotài rén de bù shì AI, ér shì bù huì shànyòng AI fùnéng zìjǐ de rén; gāo qíngshāng gōutōng hé zhànlüè pànduàn yīrán bùkě tìdài.', vi: 'Nói sao nhỉ, thứ đào thải người không phải AI mà là người không biết tận dụng AI; giao tiếp EQ cao và phán đoán chiến lược vẫn không thể thay thế.' },
        { text: '与其焦虑被取代，不如与时俱进，把重复性工作交给工具，把精力投入更有温度的创造中。', pinyin: 'Yǔqí jiāolǜ bèi qǔdài, bùrú yǔshíjùjìn, bǎ chóngfùxìng gōngzuò jiāogěi gōngjù, bǎ jīnglì tóurù gèng yǒu wēndù de chuàngzào zhōng.', vi: 'Thà tiến cùng thời đại giao việc lặp lại cho công cụ và dồn tâm sức vào sáng tạo giàu cảm xúc còn hơn lo âu.' },
      ],
    },
  ],
  ru: [
    {
      text: 'Минуточку! Бюджет только что сократили на двадцать процентов. Как мы всё равно успеем к сроку?',
      phonetic: 'Minutochku! Byudzhet tolko chto sokratili na dvadtsat protsentov.',
      vi: 'Khoan đã! Ngân sách vừa bị cắt 20%. Làm sao mình vẫn kịp hạn?',
      hints: [
        { text: 'Хороший вопрос — давайте сначала сфокусируемся на самых важных задачах и перенесём второстепенные.', vi: 'Câu hỏi hay — mình tập trung vào việc quan trọng nhất trước và dời việc phụ lại.' },
      ],
    },
  ],
};

export const FLUENCY_432_PROMPTS = {
  en: [
    {
      id: 'f432-en-1',
      icon: '⚡',
      level: 'Executive · EV',
      title: 'Why Electric Vehicles Are Winning Drivers Over',
      question: 'Imagine a skeptical friend asks why they should switch from a gas car to an EV this year.',
      outlineVi: [
        'A (Chốt ý): Nêu ấn tượng mạnh nhất khi lái xe điện (êm, bốc, tiết kiệm).',
        'R (Lý do): So sánh chi phí sạc/bảo dưỡng & mạng lưới trạm sạc nhanh.',
        'E (Ví dụ): Kể 1 chuyến đi thực tế hoặc mời họ đi lái thử cuối tuần.',
      ],
      chunks: ['peace of mind', 'total cost of ownership', 'smooth acceleration', 'fast-charging network'],
      sampleNative: 'Honestly, once you drive an EV for a week, it is hard to go back to gas. The cabin is whisper-quiet, acceleration is instant, and the total cost of ownership drops fast thanks to lower charging and maintenance bills. Last month I took a 300-kilometer trip, stopped twenty minutes for coffee while fast-charging, and felt complete peace of mind. You should definitely test-drive one this weekend!',
    },
    {
      id: 'f432-en-2',
      icon: '📊',
      level: 'Leadership · B2–C1',
      title: 'Turning Around a Tough Month at Work',
      question: 'Share a story about a challenging week or target at work and how your team bounced back.',
      outlineVi: [
        'A (Bối cảnh): Thách thức lớn nhất tuần/tháng đó là gì?',
        'R (Hành động): Bạn đã tháo điểm nghẽn và phân bổ lại nhóm thế nào?',
        'E (Kết quả): Con số cải thiện & bài học đúc rút cho lần sau.',
      ],
      chunks: ['walk through the bottlenecks', 'align on priorities', 'step up', 'paid off'],
      sampleNative: 'Earlier this quarter we were trailing our monthly target by ten percent. Instead of pushing everyone to work longer hours, I called a short sync to walk through the bottlenecks and align on our top two priorities. We shifted senior advisors to peak weekend slots and streamlined check-in. That focus paid off—we finished twelve percent ahead of target and morale actually went up.',
    },
    {
      id: 'f432-en-3',
      icon: '🤝',
      level: 'VIP Negotiation',
      title: 'Handling an Unhappy Customer Like a Pro',
      question: 'Explain how you calm down an upset VIP customer and turn a complaint into loyalty.',
      outlineVi: [
        'A (Thái độ): Lắng nghe không ngắt lời & đồng cảm trước tiên.',
        'R (Giải pháp): Đưa phương án cụ thể có mốc giờ rõ ràng.',
        'E (Chốt niềm tin): Đích thân theo sát & báo lại kết quả đúng hẹn.',
      ],
      chunks: ['completely understand', 'personally follow up', 'win-win solution', 'earn back trust'],
      sampleNative: 'When a VIP customer is frustrated, the worst mistake is making excuses. I start by listening closely and saying I completely understand their concern. Next, I give them one concrete action plan with an exact deadline—for example, locking in a priority service slot and promising to personally follow up by five. Following through faster than promised is the fastest way to earn back trust.',
    },
    {
      id: 'f432-en-4',
      icon: '✈️',
      level: 'Real Life · Travel',
      title: 'A Memorable Trip or City You Love',
      question: 'Tell a foreign partner about your favorite destination in Vietnam and why they should visit.',
      outlineVi: [
        'A (Điểm đến): Tên thành phố / vùng đất bạn thích nhất.',
        'R (Điểm đặc biệt): Ẩm thực, con người hoặc cảnh quan khác biệt.',
        'E (Gợi ý): Gợi ý 1 trải nghiệm không thể bỏ lỡ nếu họ ghé thăm.',
      ],
      chunks: ['hands down', 'local vibe', 'worth every minute', 'must-try spot'],
      sampleNative: 'If you ever get a free weekend in Vietnam, Da Nang is hands down my top recommendation. You get clean beaches, mountain views, and incredible street food all within twenty minutes of the airport. What really stands out is the relaxed local vibe—people are genuinely warm and welcoming. Make sure you grab fresh seafood by the coast at sunset; it is worth every minute.',
    },
    {
      id: 'f432-en-5',
      icon: '💪',
      level: 'Mindset · Daily',
      title: 'How You Build a Daily English Habit',
      question: 'Describe your realistic routine for staying sharp in English despite a packed work schedule.',
      outlineVi: [
        'A (Thói quen): Chọn khung giờ cố định (sáng sớm / lúc lái xe).',
        'R (Phương pháp): Nghe rảnh tay + nói to 5–10 phút mỗi ngày.',
        'E (Thành quả): Thay đổi rõ rệt sau vài tuần kiên trì.',
      ],
      chunks: ['consistency beats intensity', 'hands-free listening', 'out loud', 'comfort zone'],
      sampleNative: 'With a busy work schedule, I learned that consistency beats intensity every single time. Instead of waiting for a free hour, I do ten minutes of hands-free listening on my commute and speak out loud with AI every evening. At first I felt awkward making mistakes, but stretching beyond my comfort zone every day made my reactions way faster in real meetings.',
    },
    {
      id: 'f432-en-6',
      icon: '🤖',
      level: 'Tech · Future',
      title: 'How AI Is Changing Everyday Work',
      question: 'Give your honest take on how AI tools help managers today—and what stays uniquely human.',
      outlineVi: [
        'A (Quan điểm): AI là trợ lý tăng tốc cực mạnh, không phải đối thủ.',
        'R (Ứng dụng): Tự động hóa báo cáo, tóm tắt họp, luyện ngoại ngữ.',
        'E (Giá trị người): Niềm tin, EQ và quyết định táo bạo vẫn cần con người.',
      ],
      chunks: ['game changer', 'cut out busywork', 'human judgment', 'stay ahead of the curve'],
      sampleNative: 'To be fair, AI has been a total game changer for my daily workflow. It cuts out hours of repetitive busywork like drafting summaries, crunching numbers, and prepping agendas. That said, AI still cannot replace human judgment, genuine empathy with customers, or bold leadership under pressure. Teams that combine AI speed with high-EQ leadership will stay way ahead of the curve.',
    },
  ],
  zh: [
    {
      id: 'f432-zh-1',
      icon: '☕',
      level: 'HSK 4–5 · Đời sống',
      title: '我最喜欢的放松方式与周末安排',
      question: '分享一下你平时工作很忙的时候，周末最喜欢怎么给自己“充电”？',
      outlineVi: [
        'A (Mở đầu): Nêu 1–2 hoạt động yêu thích cuối tuần.',
        'R (Lý do): Vì sao cách đó giúp nạp năng lượng / giải tỏa áp lực?',
        'E (Ví dụ): Kể cụ thể cuối tuần vừa rồi hoặc mời đối phương cùng thử.',
      ],
      chunks: ['说实话', '充电放松', '换个心情', '一举两得'],
      sampleNative: '说实话，平时工作节奏这么快，周末我最看重的就是彻底放松、给自己充充电。周六上午我一般会去公园慢跑半小时，然后找一家安静的咖啡馆看会儿书，既锻炼了身体又沉淀了思绪，一举两得。下午陪家人吃顿好饭、聊聊天，整个人周一的状态就会特别饱满。',
    },
    {
      id: 'f432-zh-2',
      icon: '⚖️',
      level: 'HSK 6 · Phản biện',
      title: '“性价比”还是“品牌口碑”更重要？',
      question: '如今消费者越来越理性，你买东西或做产品时，更看重短期低价还是长期口碑？',
      outlineVi: [
        'A (Thừa nhận): Dùng 固然 thừa nhận ưu thế của giá tốt.',
        'R (Phản biện): Dùng 然而 / 归根结底 nhấn mạnh chất lượng & uy tín.',
        'E (Ví dụ): Nêu ví dụ thực tế về trải nghiệm hậu mãi đáng tiền.',
      ],
      chunks: ['固然……然而……', '归根结底', '精益求精', '相辅相成'],
      sampleNative: '短期低价固然能快速吸引眼球，然而归根结底，真正能留住客户的还是产品品质和长期口碑。现在大家购物都越来越理性，与其买一件便宜却三天两头出问题的东西，不如选一款做工精益求精、售后靠谱的品牌。在我看来，合理定价与卓越体验其实是相辅相成的。',
    },
    {
      id: 'f432-zh-3',
      icon: '🏛',
      level: 'HSK 7 · Thương mại & AI',
      title: '数字化与AI如何为团队赋能？',
      question: '结合你的观察，人工智能和数字化工具正在怎样重塑日常办公与商业模式？',
      outlineVi: [
        'A (Khái quát): Dùng 纵观 nêu xu hướng AI hiện tại.',
        'R (Phân tích): Dùng 赋能 / 迭代 giải thích cách tăng hiệu suất.',
        'E (Lưu ý): Nhấn mạnh quản trị dữ liệu & năng lực con người.',
      ],
      chunks: ['纵观当下', '为……赋能', '持续迭代', '游刃有余'],
      sampleNative: '纵观当下各行各业，AI早就不是停留在概念里的噱头，而是真正能为日常工作赋能的效率引擎。通过把重复的数据整理和初稿撰写交给工具，团队能把宝贵时间投入到策略思考与产品持续迭代上。当然，我们也要守住数据隐私底线，善用工具的人才能在复杂变局中游刃有余。',
    },
    {
      id: 'f432-zh-4',
      icon: '🎙',
      level: 'HSK 8 · Điều hành',
      title: '面对突发危机，管理者该如何化危为机？',
      question: '如果项目或品牌突然遇到负面舆情或重大延误，你认为领导者最关键的三步是什么？',
      outlineVi: [
        'A (Tâm thế): 临危不乱 — giữ bình tĩnh, không đổ lỗi.',
        'R (Hành động): 坦诚回应 + 迅速核实 + đưa phương án khắc phục.',
        'E (Tầm nhìn): 化危为机 — nâng chuẩn quy trình để tăng 公信力.',
      ],
      chunks: ['越是……越要……', '临危不乱', '公信力', '化危为机'],
      sampleNative: '越是风云变幻的突发时刻，决策者越要临危不乱、审时度势。第一步绝对不是互相推诿，而是第一时间核清事实、坦诚发声；第二步要给出切实可行的补救时间表，用透明行动守住公信力；第三步则是复盘机制漏洞，把一次危机变成升级服务标准的契机，真正实现化危为机。',
    },
    {
      id: 'f432-zh-5',
      icon: '👑',
      level: 'HSK 9 · Văn hóa & Triết lý',
      title: '快节奏时代，如何守住内心的“留白”？',
      question: '在人人追求高效率与“内卷”的当下，为什么东方的“留白”与“宁静致远”反而越来越珍贵？',
      outlineVi: [
        'A (Đặt vấn đề): Nhịp sống quá nhanh khiến con người dễ kiệt sức.',
        'R (Triết lý): Giải thích giá trị của 留白 & 宁静致远 trong sáng tạo.',
        'E (Liên hệ): Cách bản thân giữ sự 豁达 và tự chủ mỗi ngày.',
      ],
      chunks: ['诚如古人所言', '留白', '宁静致远', '行而不辍'],
      sampleNative: '诚如古人所言，非宁静无以致远。当所有人都被信息洪流裹挟着盲目内卷时，懂得在日程与心境中刻意“留白”，恰恰是一种高阶的清醒。就像中国山水画一样，恰到好处的空白才让画面生出余韵；人也唯有定期沉淀、返璞归真，方能在漫长征途中豁达笃定、行而不辍。',
    },
  ],
  ru: [
    {
      id: 'f432-ru-1',
      icon: '☕',
      level: 'B1–B2 · Жизнь',
      title: 'Мой идеальный выходной день',
      question: 'Расскажите, как вы предпочитаете отдыхать и восстанавливать силы после рабочей недели.',
      outlineVi: [
        'A (Mở đầu): Nêu hoạt động yêu thích cuối tuần.',
        'R (Lý do): Tại sao nó giúp bạn thấy khỏe khoắn hơn?',
        'E (Ví dụ): Kể một kỷ niệm cuối tuần gần đây.',
      ],
      chunks: ['честно говоря', 'восстановить силы', 'сменить обстановку'],
      sampleNative: 'Честно говоря, после напряжённой рабочей недели мне важнее всего сменить обстановку. В субботу утром я люблю спокойно выпить кофе и пройтись пешком, а вечером провести время с семьёй. Такой ритм помогает быстро восстановить силы к понедельнику.',
    },
  ],
};

export const NEWS_RETELL_BRIEFS = {
  en: [
    {
      id: 'retell-en-1',
      icon: '🔋',
      level: 'B2–C1 · EV & Tech',
      title: 'Southeast Asia EV Adoption Surge',
      audioText: 'Across Southeast Asia, electric vehicle sales nearly doubled over the past year as drivers discovered lower running costs and faster home charging. While some buyers still ask about long-distance trips, expanding highway fast-chargers and flexible battery policies are rapidly removing range anxiety and reshaping urban mobility.',
      viSummary: 'Doanh số xe điện Đông Nam Á gần như tăng gấp đôi nhờ chi phí vận hành thấp và sạc tại nhà tiện lợi; trạm sạc nhanh cao tốc đang xóa bỏ nỗi lo quãng đường.',
      keyPoints: [
        { label: 'Sales nearly doubled', keywords: ['double', 'doubled', 'surge', 'grow', 'growing', 'sales'] },
        { label: 'Lower running costs / home charging', keywords: ['cost', 'cheaper', 'saving', 'home', 'charging', 'charge'] },
        { label: 'Fast-chargers remove range anxiety', keywords: ['highway', 'fast', 'range', 'anxiety', 'long', 'distance', 'network'] },
      ],
      modelRetell: 'To sum up, EV sales in Southeast Asia have almost doubled because drivers love the lower running costs and easy home charging. Even better, more highway fast-chargers are quickly removing range anxiety for long trips.',
    },
    {
      id: 'retell-en-2',
      icon: '🤖',
      level: 'C1 · AI & Workplace',
      title: 'Why Human EQ Still Wins in the AI Era',
      audioText: 'A recent leadership survey found that managers save over five hours every week using AI to summarize meetings and draft routine reports. However, top executives emphasize that technology alone never closes a tough partnership—trust, listening deeply, and calm judgment during a crisis remain the true competitive edge.',
      viSummary: 'Quản lý tiết kiệm hơn 5 giờ/tuần nhờ AI tóm tắt họp và viết báo cáo, nhưng niềm tin, lắng nghe sâu và phán đoán điềm tĩnh khi khủng hoảng mới là lợi thế thật sự.',
      keyPoints: [
        { label: 'Saves 5+ hours/week on routine work', keywords: ['five', '5', 'hours', 'save', 'saving', 'summary', 'summarize', 'report'] },
        { label: 'Tech alone cannot close partnerships', keywords: ['alone', 'partner', 'deal', 'close', 'cannot', 'never'] },
        { label: 'Trust, listening & calm judgment win', keywords: ['trust', 'listen', 'listening', 'calm', 'judgment', 'crisis', 'eq', 'human'] },
      ],
      modelRetell: 'In short, AI saves managers more than five hours a week on reports and meeting notes, yet human trust, deep listening, and calm judgment during crises are still what win major partnerships.',
    },
    {
      id: 'retell-en-3',
      icon: '🌍',
      level: 'B2–C1 · Global Business',
      title: 'Building Resilient Regional Supply Chains',
      audioText: 'After several years of unexpected shipping disruptions, global manufacturers are shifting from single-country sourcing to diversified regional hubs. Companies that invest early in local supplier partnerships and transparent quality tracking recover twice as fast when sudden bottlenecks strike.',
      viSummary: 'Sau nhiều năm gián đoạn vận tải, doanh nghiệp toàn cầu chuyển sang đa dạng hóa chuỗi cung ứng khu vực; nơi đầu tư sớm vào đối tác địa phương phục hồi nhanh gấp đôi.',
      keyPoints: [
        { label: 'Shift from single-country to diversified hubs', keywords: ['diversif', 'region', 'hub', 'single', 'shift', 'multi'] },
        { label: 'Invest in local suppliers & quality tracking', keywords: ['local', 'supplier', 'partner', 'quality', 'track', 'transparent'] },
        { label: 'Recover twice as fast from disruptions', keywords: ['twice', 'fast', 'faster', 'recover', 'bottleneck', 'disruption'] },
      ],
      modelRetell: 'Basically, global companies are moving away from relying on a single country and building diversified regional supply chains. Investing in local suppliers and transparent quality tracking helps them bounce back twice as fast from disruptions.',
    },
    {
      id: 'retell-en-4',
      icon: '☕',
      level: 'B2 · Customer Experience',
      title: 'The Power of Small Follow-Ups',
      audioText: 'Customer loyalty researchers discovered that eighty percent of referrals happen not during the initial purchase, but within the first thirty days afterward. A simple proactive check-in call to answer small questions builds far stronger word of mouth than an expensive advertising campaign.',
      viSummary: '80% lượt giới thiệu khách mới đến trong 30 ngày đầu sau mua; một cuộc gọi hỏi thăm chủ động tạo hiệu ứng truyền miệng mạnh hơn quảng cáo đắt tiền.',
      keyPoints: [
        { label: '80% of referrals happen in first 30 days', keywords: ['80', 'eighty', 'referral', 'thirty', '30', 'after', 'purchase'] },
        { label: 'Proactive check-in call answers questions', keywords: ['call', 'check-in', 'check in', 'proactive', 'follow', 'question'] },
        { label: 'Beats expensive ads via word of mouth', keywords: ['word of mouth', 'ad', 'advertising', 'campaign', 'loyalty', 'stronger'] },
      ],
      modelRetell: 'The key takeaway is that eighty percent of customer referrals happen in the first month after buying. Making a quick proactive follow-up call drives much stronger word of mouth than throwing money at ads.',
    },
  ],
  zh: [
    {
      id: 'retell-zh-1',
      icon: '⚡',
      level: 'HSK 7 · Kinh tế & EV',
      title: '东南亚新能源汽车加速普及',
      audioText: '近年来，东南亚新能源汽车市场呈现出强劲的增长态势。随着快充基础设施不断完善以及绿色转型政策落地，越来越多年轻家庭开始看重电动车的静音体验与长期使用性价比，行业竞争正从单纯价格战转向生态服务与品牌口碑的全面较量。',
      audioPinyin: 'Jìnniánlái, Dōngnányà xīn néngyuán qìchē shìchǎng chéngxiàn chū qiángjìng de zēngzhǎng tàishì. Suízhe kuàichōng jīchǔ shèshī bùduàn wánshàn yǐjí lǜsè zhuǎnxíng zhèngcè luòdì, yuèláiyuè duō niánqīng jiātíng kāishǐ kànzhòng diàndòngchē de jìngyīn tǐyàn yǔ chángqī shǐyòng xìngjiàbǐ, hángyè jìngzhēng zhèng cóng dānchún jiàgézhàn zhuǎnxiàng shēngtài fúwù yǔ pǐnpái kǒubēi de quánmiàn jiàoliàng.',
      viSummary: 'Thị trường xe điện Đông Nam Á tăng trưởng mạnh nhờ hạ tầng sạc nhanh & chính sách xanh; người dùng chuộng độ êm & chi phí dài hạn, cạnh tranh chuyển từ giá sang hệ sinh thái & uy tín.',
      keyPoints: [
        { label: 'Thị trường tăng mạnh nhờ trạm sạc & chính sách xanh', keywords: ['增长', '充电', '快充', '政策', '绿色', '东南亚'] },
        { label: 'Khách chuộng độ êm & tính kinh tế dài hạn', keywords: ['静音', '体验', '性价比', '家庭', '长期'] },
        { label: 'Cạnh tranh chuyển sang dịch vụ hệ sinh thái & uy tín', keywords: ['价格战', '服务', '生态', '口碑', '品牌'] },
      ],
      modelRetell: '简而言之，得益于快充网络完善和政策支持，东南亚电动车市场增长迅猛；消费者更看重静音体验和性价比，品牌竞争也正从价格战升级为服务生态与口碑的较量。',
    },
    {
      id: 'retell-zh-2',
      icon: '🤖',
      level: 'HSK 8 · AI & Quản trị',
      title: '人工智能时代的“人机协同”新范式',
      audioText: '最新行业调研显示，高频使用人工智能工具的管理者平均每周能节省五小时以上的事务性工作时间。然而专家普遍认为，诚然算法在数据归纳与初稿生成上极具优势，但真正决定团队上限的，依然是面对不确定性时的战略定力、同理心沟通与跨文化领导力。',
      audioPinyin: 'Zuìxīn hángyè diàoyán xiǎnshì, gāopín shǐyòng réngōng zhìnéng gōngjù de guǎnlǐzhě píngjūn měizhōu néng jiéshěng wǔ xiǎoshí yǐshàng de shìwùxìng gōngzuò shíjiān. Rán’ér zhuānjiā pǔbiàn rènwéi, chéngrán suànfǎ zài shùjù guīnà yǔ chūgǎo shēngchéng shàng jíjù yōushì, dàn zhēnzhèng juédìng tuánduì shàngxiàn de, yīrán shì miànduì bù quèdìngxìng shí de zhànlüè dìnglì, tónglǐxīn gōutōng yǔ kuàwénhuà lǐngdǎolì.',
      viSummary: 'Quản lý dùng AI tiết kiệm hơn 5 giờ/tuần việc sự vụ, nhưng yếu tố quyết định trần năng lực đội ngũ vẫn là bản lĩnh chiến lược, giao tiếp đồng cảm và lãnh đạo đa văn hóa.',
      keyPoints: [
        { label: 'Tiết kiệm >5 giờ/tuần việc sự vụ nhờ AI', keywords: ['五小时', '5小时', '节省', '效率', '人工智能', 'AI', '工具'] },
        { label: 'Thuật toán mạnh về tổng hợp dữ liệu & bản nháp', keywords: ['算法', '数据', '初稿', '优势'] },
        { label: 'Bản lĩnh chiến lược, đồng cảm & lãnh đạo vẫn cốt lõi', keywords: ['战略', '定力', '沟通', '同理心', '领导力', '团队'] },
      ],
      modelRetell: '这段报道的核心在于：AI固然能帮管理者每周省下五小时以上的事务性时间，但决定团队上限的归根结底还是人的战略定力、同理心沟通与领导力。',
    },
    {
      id: 'retell-zh-3',
      icon: '🌏',
      level: 'HSK 8–9 · Văn hóa & Thương mại',
      title: '中越经贸升级与文化互鉴',
      audioText: '随着跨境物流提速与产业链深度协同，中越两国在智能制造、绿色能源与数字贸易领域的合作日益紧密。更具深意的是，两国民众在茶文化、传统礼仪与青年创意交流上虽各有千秋，却殊途同归，这种润物细无声的文化共鸣，正为长期经贸互信注入源源不断的温度。',
      audioPinyin: 'Suízhe kuàjìng wùliú tísù yǔ chǎnyèliàn shēndù xiétóng, Zhōng-Yuè liǎngguó zài zhìnéng zhìzào, lǜsè néngyuán yǔ shùzì màoyì lǐngyù de hézuò rìyì jǐnmì. Gèng jù shēnyì de shì, liǎngguó mínzhòng zài chá wénhuà, chuántǒng lǐyí yǔ qīngnián chuàngyì jiāoliú shàng suī gèyǒuqiānqiū, què shūtútóngguī, zhè zhǒng rùnwùxìwúshēng de wénhuà gòngmíng, zhèng wéi chángqī jīngmào hùxìn zhùrù yuányuánbùduàn de wēndù.',
      viSummary: 'Hợp tác Trung–Việt trong sản xuất thông minh, năng lượng xanh và thương mại số ngày càng chặt; đồng điệu văn hóa trà, lễ nghi và sáng tạo trẻ bồi đắp lòng tin kinh tế bền vững.',
      keyPoints: [
        { label: 'Hợp tác chuỗi cung ứng, năng lượng xanh & thương mại số', keywords: ['物流', '产业链', '制造', '能源', '贸易', '合作', '中越'] },
        { label: 'Văn hóa trà, lễ nghi各有千秋 nhưng殊途同归', keywords: ['茶', '礼仪', '文化', '千秋', '殊途同归', '青年'] },
        { label: 'Sự đồng điệu văn hóa bồi đắp lòng tin kinh tế lâu dài', keywords: ['共鸣', '互信', '经贸', '温度', '长期'] },
      ],
      modelRetell: '总而言之，中越不仅在智能制造和绿色能源上深化产业链协同，更通过茶文化与青年交流产生深层文化共鸣，为长期经贸互信增添了持久温度。',
    },
    {
      id: 'retell-zh-4',
      icon: '🍵',
      level: 'HSK 9 · Tư duy & Xã hội',
      title: '信息过载时代的“深度思考力”',
      audioText: '短视频与即时消息极大降低了获取资讯的门槛，却也在潜移默化中切碎了人们的注意力。诚如学者所警示的那样，若一味沉溺于碎片化爽感而丧失独立思辨，人便容易随波逐流；唯有刻意放慢节奏、定期精读与复盘沉淀，方能在喧嚣之中保持头脑清明、言之有物。',
      audioPinyin: 'Duǎnshìpín yǔ jíshí xiāoxi jídà jiàngdī le huòqǔ zīxùn de ménkǎn, què yě zài qiányímòhuà zhōng qiēsuì le rénmen de zhùyìlì. Chéngrú xuézhě suǒ jǐngshì de nàyàng, ruò yīwèi chénnì yú suìpiànhuà shuǎnggǎn ér sàngshī dúlì sībiàn, rén biàn róngyì suíbōzhúliú; wéiyǒu kèyì fàngmàn jiézòu, dìngqī jīngdú yǔ fùpán chéndiàn, fāng néng zài xuānxiāo zhīzhōng bǎochí tóunǎo qīngmíng, yánzhīyǒuwù.',
      viSummary: 'Video ngắn làm dễ tiếp cận thông tin nhưng cắt vụn sự tập trung; chỉ cố ý sống chậm, đọc sâu và chiêm nghiệm định kỳ mới giữ được tư duy độc lập, nói năng có chiều sâu.',
      keyPoints: [
        { label: 'Video ngắn hạ rào cản thông tin nhưng phân mảnh chú ý', keywords: ['短视频', '碎片', '注意力', '资讯', '切碎'] },
        { label: 'Dễ mất tư duy phản biện & chạy theo số đông', keywords: ['思辨', '独立', '随波逐流', '沉溺'] },
        { label: 'Đọc sâu & chiêm nghiệm giúp đầu óc minh mẫn', keywords: ['放慢', '精读', '复盘', '沉淀', '清明', '思考'] },
      ],
      modelRetell: '归根结底，短视频虽带来便捷却容易切碎注意力、削弱独立思辨；我们唯有刻意放慢节奏、坚持深度阅读与复盘沉淀，才能在信息喧嚣中保持清明与洞见。',
    },
  ],
  ru: [
    {
      id: 'retell-ru-1',
      icon: '⚡',
      level: 'B2 · Технологии',
      title: 'Рост популярности электромобилей',
      audioText: 'За последний год продажи электромобилей в Азии выросли почти вдвое благодаря быстрой зарядке и низким расходам на обслуживание. Всё больше водителей выбирают тихий и экологичный транспорт для города.',
      viSummary: 'Doanh số xe điện châu Á tăng gần gấp đôi nhờ sạc nhanh và chi phí bảo dưỡng thấp; ngày càng nhiều tài xế chọn phương tiện êm ái, xanh cho đô thị.',
      keyPoints: [
        { label: 'Продажи выросли вдвое', keywords: ['продаж', 'вдвое', 'вырос', 'рост'] },
        { label: 'Быстрая зарядка и низкие расходы', keywords: ['заряд', 'расход', 'обслуж', 'дешев'] },
      ],
      modelRetell: 'Короче говоря, электромобили становятся всё популярнее благодаря быстрой зарядке, экономии и комфортной тихой езде.',
    },
  ],
};

export const TEXTBOOK_VS_NATIVE = {
  en: [
    {
      id: 'tvn-en-1',
      tag: 'Nối âm tốc độ thật',
      textbook: 'What do you think about this idea?',
      native: 'Whaddaya think of this idea?',
      phonetic: '/ˈwʌdəjə θɪŋk əv ðɪs aɪˈdiːə/',
      vi: 'Bạn thấy ý tưởng này sao?',
      noteVi: 'Người Mỹ nuốt "What do you" thành /ˈwʌdəjə/ trong hội thoại đời thường — nhận ra cụm này giúp nghe phim & họp nhanh hơn hẳn.',
    },
    {
      id: 'tvn-en-2',
      tag: 'Phrasal Verb',
      textbook: 'Let us decide later depending on the situation.',
      native: 'Let us play it by ear.',
      phonetic: '/lɛt ʌs pleɪ ɪt baɪ ɪr/',
      vi: 'Tới đâu tính tới đó nhé / Tùy tình hình rồi chốt.',
      noteVi: 'Cụm cực đắt của người Mỹ khi hẹn lịch linh hoạt, nghe tự nhiên gấp 10 lần "decide depending on the situation".',
    },
    {
      id: 'tvn-en-3',
      tag: 'Công sở Mỹ',
      textbook: 'I will contact you briefly next week.',
      native: 'I will touch base with you next week.',
      phonetic: '/aɪ wɪl tʌtʃ beɪs wɪð ju nɛkst wiːk/',
      vi: 'Tuần tới tôi sẽ nhắn/gọi trao đổi nhanh với bạn nhé.',
      noteVi: '"Touch base" là câu cửa miệng số 1 trong môi trường kinh doanh Mỹ.',
    },
    {
      id: 'tvn-en-4',
      tag: 'Từ chối khéo',
      textbook: 'I cannot go to dinner tonight, maybe another time.',
      native: 'Can I take a rain check on dinner tonight?',
      phonetic: '/kæn aɪ teɪk ə reɪn tʃɛk ɑːn ˈdɪnər təˈnaɪt/',
      vi: 'Hẹn bạn bữa tối hôm khác được không? (Từ chối cực lịch sự)',
      noteVi: '"Take a rain check" vừa từ chối nhẹ nhàng vừa thể hiện bạn thật sự muốn gặp lần sau.',
    },
    {
      id: 'tvn-en-5',
      tag: 'Nối âm tốc độ thật',
      textbook: 'Let me check my calendar and get back to you.',
      native: 'Lemme check my calendar and circle back.',
      phonetic: '/ˈlɛmi tʃɛk maɪ ˈkæləndər ænd ˈsɜːrkəl bæk/',
      vi: 'Để tôi xem lịch rồi báo lại bạn ngay nhé.',
      noteVi: '"Let me" thường đọc lướt thành "Lemme" (/ˈlɛmi/), kết hợp "circle back" cực chuẩn sếp Mỹ.',
    },
    {
      id: 'tvn-en-6',
      tag: 'Hiểu sâu / Đồng điệu',
      textbook: 'We have the exact same way of thinking.',
      native: 'We are totally on the same wavelength.',
      phonetic: '/wi ɑːr ˈtoʊtəli ɑːn ðə seɪm ˈweɪvlɛŋθ/',
      vi: 'Tụi mình hoàn toàn chung tần số / hiểu ý nhau quá!',
      noteVi: 'Tạo thiện cảm cực nhanh khi nói chuyện với đối tác hợp gu.',
    },
    {
      id: 'tvn-en-7',
      tag: 'Bắt tay làm ngay',
      textbook: 'We will start working very quickly from day one.',
      native: 'We will hit the ground running on day one.',
      phonetic: '/wi wɪl hɪt ðə ɡraʊnd ˈrʌnɪŋ ɑːn deɪ wʌn/',
      vi: 'Mình sẽ bắt nhịp chạy hết tốc lực ngay từ ngày đầu.',
      noteVi: 'Thành ngữ truyền năng lượng hành động rất mạnh trong các buổi kickoff.',
    },
    {
      id: 'tvn-en-8',
      tag: 'Đời thường Mỹ',
      textbook: 'It is hard for me to understand this completely.',
      native: 'I am still trying to wrap my head around this.',
      phonetic: '/aɪ æm stɪl ˈtraɪɪŋ tə ræp maɪ hɛd əˈraʊnd ðɪs/',
      vi: 'Tôi vẫn đang cố tiêu hóa / nắm trọn vấn đề này.',
      noteVi: 'Nói "wrap my head around" tự nhiên và thông minh hơn hẳn "I don\'t understand".',
    },
    {
      id: 'tvn-en-9',
      tag: 'Nối âm tốc độ thật',
      textbook: 'Did you get a chance to review the deck?',
      native: 'Didja get a chance to look over the deck?',
      phonetic: '/ˈdɪdʒə ɡɛt ə tʃæns tə lʊk ˈoʊvər ðə dɛk/',
      vi: 'Bạn đã kịp xem qua bản slide chưa?',
      noteVi: '"Did + you" nối thành /ˈdɪdʒə/, "get a" đọc Flap T thành /ˈɡɛ-də/.',
    },
    {
      id: 'tvn-en-10',
      tag: 'Chốt gọn',
      textbook: 'To summarize the most important point...',
      native: 'Long story short, the numbers look solid.',
      phonetic: '/lɔːŋ ˈstɔːri ʃɔːrt ðə ˈnʌmbərz lʊk ˈsɑːlɪd/',
      vi: 'Nói ngắn gọn thì các con số trông rất vững.',
      noteVi: '"Long story short" và "solid" là hai từ cửa miệng tạo phong thái bản xứ tức thì.',
    },
  ],
  zh: [
    {
      id: 'tvn-zh-1',
      tag: 'Đời thường cực tự nhiên',
      textbook: '不客气，这是我应该做的。',
      native: '没事儿，小意思，别见外！',
      phonetic: 'Méishìr, xiǎoyìsi, bié jiànwài!',
      vi: 'Có gì đâu, chuyện nhỏ ấy mà, đừng khách sáo!',
      noteVi: 'Nói với bạn bè/đồng nghiệp thân thì "没事儿，别见外" ấm áp và bản xứ hơn hẳn "不客气".',
    },
    {
      id: 'tvn-zh-2',
      tag: 'Công sở đời thật',
      textbook: '我最近工作非常忙，没有时间。',
      native: '最近忙飞了，连轴转根本停不下来！',
      phonetic: 'Zuìjìn mángfēi le, liánzhóuzhuǎn gēnběn tíng bù xiàlái!',
      vi: 'Dạo này bận tối mặt, quay như chong chóng không kịp thở!',
      noteVi: '"忙飞了" và "连轴转" là cách người Trung nói thật mỗi ngày khi công việc dồn dập.',
    },
    {
      id: 'tvn-zh-3',
      tag: 'Đồng ý cực ngầu',
      textbook: '我完全同意你的意见，没有问题。',
      native: '懂了，没毛病，这个方案挺靠谱的！',
      phonetic: 'Dǒng le, méi máobìng, zhège fāng’àn tǐng kàopǔ de!',
      vi: 'Hiểu rồi, chuẩn không cần chỉnh, phương án này rất đáng tin đấy!',
      noteVi: '"没毛病" (quá chuẩn) và "靠谱" (đáng tin cậy) xuất hiện liên tục trong văn nói Trung Quốc hiện đại.',
    },
    {
      id: 'tvn-zh-4',
      tag: 'Khen tinh tế',
      textbook: '你做得非常好，我很佩服你。',
      native: '你这波操作绝了，细节拿捏得死死的！',
      phonetic: 'Nǐ zhè bō cāozuò jué le, xìjié nánie de sǐsǐ de!',
      vi: 'Pha xử lý này đỉnh thật sự, chi tiết nào cũng làm chủ tuyệt đối!',
      noteVi: '"拿捏" (làm chủ tinh tế) là từ hot cực sang và sống động khi khen đồng nghiệp/bạn bè.',
    },
    {
      id: 'tvn-zh-5',
      tag: 'Nghe hiểu mạng xã hội',
      textbook: '现在行业里的竞争实在太激烈了。',
      native: '现在行业太卷了，大家都在拼差异化。',
      phonetic: 'Xiànzài hángyè tài juǎn le, dàjiā dōu zài pīn chāyìhuà.',
      vi: 'Ngành bây giờ cạnh tranh khốc liệt quá ("nội quyển"), ai cũng đua tạo khác biệt.',
      noteVi: 'Hiểu chữ "卷" (内卷) là chìa khóa đọc báo & tám chuyện với giới trẻ, doanh nhân Trung Quốc.',
    },
    {
      id: 'tvn-zh-6',
      tag: 'Chốt việc nhanh',
      textbook: '好，那我们就这样决定了。',
      native: '行，那就这么拍板，回头我拉个群同步！',
      phonetic: 'Xíng, nà jiù zhème pāibǎn, huítóu wǒ lā gè qún tóngbù!',
      vi: 'Ok, chốt hạ vậy nhé, lát mình tạo nhóm WeChat đồng bộ luôn!',
      noteVi: '"拍板" (chốt hạ) + "拉个群" (tạo nhóm chat) là ngôn ngữ công sở Trung Quốc chuẩn 100%.',
    },
    {
      id: 'tvn-zh-7',
      tag: 'Trấn an / Thoải mái',
      textbook: '没关系，不用太担心这件事。',
      native: '放宽心，多大点儿事，船到桥头自然直！',
      phonetic: 'Fàngkuānxīn, duōdà diǎnr shì, chuándàoqiáotóu zìránzhí!',
      vi: 'Cứ nhẹ lòng đi, chuyện nhỏ xíu mà, tới đâu sẽ có cách gỡ tới đó!',
      noteVi: 'Kết hợp khẩu ngữ "放宽心" với tục ngữ "船到桥头自然直" nghe cực duyên dáng.',
    },
    {
      id: 'tvn-zh-8',
      tag: 'Suy nghĩ lại / Phản biện',
      textbook: '我觉得这个想法可能有点问题。',
      native: '话虽如此，但落地的时候恐怕没那么顺。',
      phonetic: 'Huà suī rúcǐ, dàn luòdì de shíhou kǒngpà méi nàme shùn.',
      vi: 'Nói vậy thôi chứ lúc triển khai thực tế e là không êm thế đâu.',
      noteVi: 'Phản biện mềm nhưng sắc kiểu HSK 7–8, giữ thể diện tuyệt đối cho đối phương.',
    },
    {
      id: 'tvn-zh-9',
      tag: 'Ăn uống / Gu thật',
      textbook: '这家餐厅的菜很好吃，价格合理。',
      native: '这家店绝了，地道又实惠，闭眼点都不踩雷！',
      phonetic: 'Zhè jiā diàn jué le, dìdào yòu shíhuì, bìyǎn diǎn dōu bù cǎiléi!',
      vi: 'Quán này đỉnh lắm, chuẩn vị lại hời, nhắm mắt gọi món nào cũng ngon không bị hớ!',
      noteVi: '"不踩雷" (không giẫm mìn / không bị hớ) là từ cửa miệng khi review quán ăn, mua sắm.',
    },
    {
      id: 'tvn-zh-10',
      tag: 'Tâm thế bản lĩnh (HSK 8–9)',
      textbook: '我们要冷静一点，慢慢想办法解决。',
      native: '先沉住气，把脉络捋顺了自然就能破局。',
      phonetic: 'Xiān chénzhùqì, bǎ màiluò lǚshùn le zìrán jiù néng pòjú.',
      vi: 'Cứ giữ bình tĩnh đã, gỡ mạch logic cho thông là tự khắc phá được thế bí.',
      noteVi: '"沉住气" và "捋顺" (lǚshùn — gỡ cho mượt) nghe cực chất lãnh đạo Trung Hoa.',
    },
  ],
  ru: [
    {
      id: 'tvn-ru-1',
      tag: 'Живая речь',
      textbook: 'Я полностью с вами согласен.',
      native: 'Согласен на все сто, в точку!',
      phonetic: 'Soglasen na vse sto, v tochku!',
      vi: 'Đồng ý 100%, nói trúng phóc luôn!',
      noteVi: 'Cách tán thành tự nhiên và giàu cảm xúc hơn hẳn câu sách giáo khoa.',
    },
  ],
};

export function evaluateFluencyReply(text, lang = 'en') {
  const clean = String(text || '').trim();
  if (!clean) return null;
  if (lang === 'zh') {
    const chars = clean.replace(/[^\u4e00-\u9fff]/g, '').length;
    const hasReason = /因为|所以|原因|虽然|但是|固然|然而|而且|比如|举个例子|一方面/.test(clean);
    const hasFollowup = /[？?]|怎么看|觉得呢|怎么样|同意吗|呢$/.test(clean);
    if (chars < 7) {
      return { level: 'short', badge: '💡 Hơi ngắn — thử mở rộng A-R-E (thêm 因为 / 比如说 + hỏi ngược)!' };
    }
    if (hasReason && hasFollowup) {
      return { level: 'native', badge: '🔥 Trôi chảy chuẩn bản xứ (Đủ lý do + giữ nhịp hỏi ngược)!' };
    }
    if (hasReason || chars >= 18) {
      return { level: 'good', badge: '👍 Diễn đạt mạch lạc! Thử thêm 1 câu hỏi ngược để kéo dài hội thoại.' };
    }
    return { level: 'ok', badge: '✨ Tự nhiên! Thêm 1 ví dụ cụ thể (比如说…) sẽ hay hơn nữa.' };
  }

  const words = clean.split(/\s+/).filter(Boolean);
  const low = clean.toLowerCase();
  const hasReason = /\b(because|since|so|actually|honestly|for example|for instance|the reason|however|although|while)\b/.test(low);
  const hasFollowup = /\?|how about|what do you|what's your|do you think|on your end/.test(low);
  if (words.length < 5) {
    return { level: 'short', badge: '💡 Hơi ngắn — thử khung A-R-E: thêm "because…" + ví dụ hoặc hỏi ngược lại!' };
  }
  if (hasReason && hasFollowup) {
    return { level: 'native', badge: '🔥 Đẳng cấp bản xứ (Đủ A-R-E + biết hỏi ngược giữ nhịp)!' };
  }
  if (hasReason || words.length >= 14) {
    return { level: 'good', badge: '👍 Mạch lạc lắm! Lượt sau thử hỏi ngược ("How about on your end?") nhé.' };
  }
  return { level: 'ok', badge: '✨ Tự nhiên! Thêm 1 từ đệm ("Honestly…") + lý do là cực mượt.' };
}

for (const code of ['en', 'zh', 'ru']) {
  if (CURVEBALL_PROMPTS_EXTRA[code]?.length) CURVEBALL_PROMPTS[code].push(...CURVEBALL_PROMPTS_EXTRA[code]);
  if (FLUENCY_432_PROMPTS_EXTRA[code]?.length) FLUENCY_432_PROMPTS[code].push(...FLUENCY_432_PROMPTS_EXTRA[code]);
  if (NEWS_RETELL_BRIEFS_EXTRA[code]?.length) NEWS_RETELL_BRIEFS[code].push(...NEWS_RETELL_BRIEFS_EXTRA[code]);
  if (TEXTBOOK_VS_NATIVE_EXTRA[code]?.length) TEXTBOOK_VS_NATIVE[code].push(...TEXTBOOK_VS_NATIVE_EXTRA[code]);
}

export function getAllNaturalFluencyStudioSentences(lang = 'en') {
  const out = [];
  const add = (t) => {
    const s = String(t || '').trim();
    if (s) out.push(s);
  };
  const fillers = CONVERSATIONAL_FILLERS[lang];
  if (fillers) {
    for (const grp of fillers.groups || []) {
      for (const it of grp.items || []) add(it.text);
    }
    for (const lf of fillers.lifelines || []) add(lf.text);
  }
  for (const cb of CURVEBALL_PROMPTS[lang] || []) {
    add(cb.text);
    for (const h of cb.hints || []) add(h.text);
  }
  for (const p of FLUENCY_432_PROMPTS[lang] || []) {
    add(p.sampleNative);
    for (const ch of p.chunks || []) add(ch);
  }
  for (const b of NEWS_RETELL_BRIEFS[lang] || []) {
    add(b.audioText);
    add(b.modelRetell);
  }
  for (const tvn of TEXTBOOK_VS_NATIVE[lang] || []) {
    add(tvn.native);
  }
  return out;
}
