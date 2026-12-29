// Deep Expansion for Live AI Voice Call Topics (v65)
// Adds +4 EN deep scenarios (12 -> 16) and +4 ZH HSK 6-9 scenarios (13 -> 17)

export const LIVE_CALL_TOPICS_EN_EXTRA = [
  {
    id: 'silicon-valley-coffee',
    icon: '☕',
    label: 'Cà phê Silicon Valley',
    opener: {
      text: 'Hey! Grab a seat—I loved your LinkedIn post on Southeast Asia’s EV boom. What first got you excited about mobility tech?',
      phonetic: '/heɪ ɡræb ə siːt aɪ lʌvd jʊr ˈlɪŋktɪn poʊst ɑːn saʊθˈiːst ˈeɪʒəz iː viː buːm/',
      vi: 'Chào anh! Ngồi đi—tôi thích bài LinkedIn của anh về làn sóng xe điện Đông Nam Á lắm. Điều gì ban đầu khiến anh mê công nghệ di chuyển vậy?',
    },
    bridge: {
      text: 'Let us shift gears—imagine we are grabbing coffee in Palo Alto talking tech and growth!',
      phonetic: '/lɛts ʃɪft ɡɪrz ɪˈmædʒɪn wi ɑːr ˈɡræbɪŋ ˈkɔːfi ɪn ˌpæloʊ ˈæltoʊ/',
      vi: 'Mình đổi chủ đề nhé—tưởng tượng ta đang uống cà phê ở Palo Alto trò chuyện công nghệ và tăng trưởng!',
    },
    turns: [
      {
        text: 'That makes total sense. Speaking of scale, what is the biggest misconception US founders have when entering Vietnam?',
        phonetic: '/ðæt meɪks ˈtoʊtəl sɛns ˈspiːkɪŋ əv skeɪl wʌts ðə ˈbɪɡəst ˌmɪskənˈsɛpʃən/',
        vi: 'Nghe quá hợp lý luôn. Nhắc chuyện mở rộng quy mô, hiểu lầm lớn nhất của founder Mỹ khi vào Việt Nam là gì?',
        hints: [
          { text: 'Honestly, many underestimate how fast Vietnamese consumers adopt digital tools—trust and local service speed matter way more than flashy ads.', vi: 'Thật lòng nhiều người đánh giá thấp tốc độ bắt nhịp số của người Việt—niềm tin và tốc độ dịch vụ tại chỗ quan trọng hơn quảng cáo hào nhoáng.' },
          { text: 'Good question—they often copy-paste a US playbook without adapting pricing tiers and community word-of-mouth.', vi: 'Câu hỏi hay—họ hay bê nguyên bài Mỹ mà quên tinh chỉnh mức giá và sức mạnh truyền miệng cộng đồng.' },
        ],
      },
      {
        text: 'Super insightful! If you had to bet on one breakout trend over the next three years, where would you put your chips?',
        phonetic: '/ˈsuːpər ˈɪnsaɪtfəl ɪf ju hæd tə bɛt ɑːn wʌn ˈbreɪkaʊt trɛnd/',
        vi: 'Góc nhìn sắc thật! Nếu phải đặt cược vào 1 xu hướng bùng nổ trong 3 năm tới, anh đặt cửa vào đâu?',
        hints: [
          { text: 'I would bet big on AI-assisted customer experiences paired with green urban mobility—both solve real daily friction.', vi: 'Mình cược lớn vào trải nghiệm khách hàng trợ lực AI kết hợp di chuyển đô thị xanh—cả hai đều giải quyết nỗi đau hằng ngày.' },
          { text: 'Off the top of my head, practical AI workflows for small businesses—whoever makes it effortless wins huge.', vi: 'Nghĩ nhanh thì quy trình AI thực dụng cho doanh nghiệp nhỏ—ai làm nó đơn giản dễ dùng sẽ thắng lớn.' },
        ],
      },
      {
        text: 'Love that energy! Let us swap contacts and keep bouncing ideas—I would love to intro you to a couple of folks here.',
        phonetic: '/lʌv ðæt ˈɛnərdʒi lɛts swɑːp ˈkɑːntækts ænd kiːp ˈbaʊnsɪŋ aɪˈdiːəz/',
        vi: 'Thích năng lượng này quá! Mình trao đổi liên lạc để tiếp tục nảy ý tưởng nhé—tôi rất muốn giới thiệu anh với vài người bạn ở đây.',
        hints: [
          { text: 'I would really appreciate that—let me text you my details right now so we can stay in the loop!', vi: 'Mình rất trân trọng điều đó—để mình nhắn thông tin ngay để hai bên giữ liên lạc nhé!' },
          { text: 'Sounds awesome! Whenever you visit Vietnam, coffee and phở are definitely on me.', vi: 'Tuyệt vời! Khi nào anh sang Việt Nam, cà phê và phở chắc chắn để mình mời.' },
        ],
      },
    ],
  },
  {
    id: 'boardroom-pivot',
    icon: '🏛️',
    label: 'Họp Hội đồng & Xoay trục',
    opener: {
      text: 'Thanks for joining the quarterly board review. Our flagship market grew fast, but margins dipped two points. Walk me through your plan.',
      phonetic: '/θæŋks fər ˈdʒɔɪnɪŋ ðə ˈkwɔːrtərli bɔːrd rɪˈvjuː aʊər ˈflæɡʃɪp ˈmɑːrkɪt ɡruː fæst/',
      vi: 'Cảm ơn anh tham dự họp hội đồng quý. Thị trường chủ lực tăng nhanh nhưng biên lợi nhuận giảm 2 điểm. Trình bày kế hoạch của anh đi.',
    },
    bridge: {
      text: 'Switching to the boardroom—time to defend numbers calmly like a seasoned VP!',
      phonetic: '/ˈswɪtʃɪŋ tə ðə ˈbɔːrdruːm taɪm tə dɪˈfɛnd ˈnʌmbərz ˈkɑːmli/',
      vi: 'Chuyển sang phòng họp hội đồng—tới lúc bảo vệ con số bình tĩnh như một Phó Tổng kỳ cựu!',
    },
    turns: [
      {
        text: 'Fair explanation. Where specifically can we trim operating overhead without hurting customer satisfaction?',
        phonetic: '/fɛr ˌɛkspləˈneɪʃən wɛr spəˈsɪfɪkli kæn wi trɪm ˈɑːpəreɪtɪŋ ˈoʊvərhɛd/',
        vi: 'Giải thích hợp lý đấy. Cụ thể ta có thể cắt chi phí vận hành ở đâu mà không làm giảm hài lòng của khách?',
        hints: [
          { text: 'First, we consolidate regional logistics and automate routine follow-ups—that recovers one-point-five points with zero impact on service quality.', vi: 'Trước hết ta gom tuyến hậu cần vùng và tự động hóa chăm sóc định kỳ—thu hồi ngay 1.5 điểm mà không ảnh hưởng chất lượng.' },
          { text: 'We are shifting spend away from broad brand ads toward high-intent test-drive referrals, which cuts acquisition cost by twenty percent.', vi: 'Ta dịch chuyển ngân sách từ quảng cáo dàn trải sang giới thiệu lái thử nhu cầu cao, giảm 20% chi phí tìm khách.' },
        ],
      },
      {
        text: 'Smart move. What is the single biggest risk that could derail that recovery in Q3?',
        phonetic: '/smɑːrt muːv wʌts ðə ˈsɪŋɡəl ˈbɪɡəst rɪsk ðæt kʊd diˈreɪl ðæt rɪˈkʌvəri/',
        vi: 'Nước đi thông minh. Rủi ro lớn nhất có thể làm chệch hướng đà phục hồi đó trong Quý 3 là gì?',
        hints: [
          { text: 'Supply-chain lead times on key components—so we already locked in a secondary vendor as our safety buffer.', vi: 'Thời gian giao linh kiện chính—nên tụi em đã chốt sẵn nhà cung cấp dự phòng làm vùng đệm an toàn.' },
          { text: 'Team execution fatigue; that is why we narrowed Q3 down to just three non-negotiable KPIs.', vi: 'Sự quá tải thực thi của đội ngũ; vì vậy Quý 3 tụi em thu gọn đúng 3 KPI bất di bất dịch.' },
        ],
      },
      {
        text: 'Crisp, candid, and well-prepared. You have the board’s full backing—keep us posted mid-quarter!',
        phonetic: '/krɪsp ˈkændɪd ænd wɛl prɪˈpɛrd ju hæv ðə bɔːrdz fʊl ˈbækɪŋ/',
        vi: 'Gọn gàng, thẳng thắn và chuẩn bị cực kỹ. Hội đồng ủng hộ hoàn toàn—cập nhật cho chúng tôi giữa quý nhé!',
        hints: [
          { text: 'Thank you for the trust—I will send a concise milestone dashboard every Friday so everyone stays aligned.', vi: 'Cảm ơn sự tin tưởng của hội đồng—em sẽ gửi bảng tiến độ gọn gàng mỗi thứ Sáu để mọi người luôn đồng bộ.' },
          { text: 'Appreciate the backing! Our team is energized and ready to deliver.', vi: 'Trân trọng sự ủng hộ ạ! Cả đội đang rất sung sức và sẵn sàng về đích.' },
        ],
      },
    ],
  },
  {
    id: 'salary-contract-talk',
    icon: '💼',
    label: 'Thương lượng Hợp đồng',
    opener: {
      text: 'We are thrilled to extend an expanded regional scope to you! Before we finalize the compensation package, what are your expectations?',
      phonetic: '/wi ɑːr θrɪld tu ɪkˈstɛnd ən ɪkˈspændəd ˈriːdʒənəl skoʊp tə ju/',
      vi: 'Chúng tôi rất vui mở rộng phạm vi quản lý khu vực cho anh! Trước khi chốt gói đãi ngộ, kỳ vọng của anh thế nào?',
    },
    bridge: {
      text: 'Now let us practice high-stakes contract & compensation negotiation with calm confidence!',
      phonetic: '/naʊ lɛts ˈpræktɪs haɪ steɪks ˈkɑːntrækt nəˌɡoʊʃiˈeɪʃən/',
      vi: 'Giờ luyện thương lượng hợp đồng & đãi ngộ với phong thái điềm tĩnh tự tin nhé!',
    },
    turns: [
      {
        text: 'I hear you on the base range. Would you be open to tying part of the upside to quarterly performance milestones?',
        phonetic: '/aɪ hɪr ju ɑːn ðə beɪs reɪndʒ wʊd ju bi ˈoʊpən tə ˈtaɪɪŋ pɑːrt əv ði ˈʌpsaɪd/',
        vi: 'Tôi hiểu kỳ vọng mức nền của anh. Anh có cởi mở gắn một phần thưởng tăng thêm với mốc hiệu suất theo quý không?',
        hints: [
          { text: 'Absolutely—I love skin in the game, as long as the KPIs are crystal clear and directly within my team’s control.', vi: 'Hoàn toàn cởi mở—tôi thích thưởng gắn kết quả, miễn là KPI rõ ràng minh bạch và nằm trong tầm kiểm soát của đội.' },
          { text: 'That works well for me if we keep a solid base and structure an uncapped bonus when we beat target.', vi: 'Rất ổn với tôi nếu mình giữ nền vững và có cơ chế thưởng không trần khi vượt chỉ tiêu.' },
        ],
      },
      {
        text: 'Deal on transparent metrics. Besides pay, what support or autonomy would help you hit the ground running?',
        phonetic: '/diːl ɑːn trænsˈpærənt ˈmɛtrɪks bɪˈsaɪdz peɪ wʌt səˈpɔːrt ɔːr ɔːˈtɑːnəmi/',
        vi: 'Chốt chỉ số minh bạch. Ngoài thu nhập, hỗ trợ hay quyền chủ động nào sẽ giúp anh bắt nhịp chạy ngay từ ngày đầu?',
        hints: [
          { text: 'Direct hiring approval for two key leads and a monthly executive sync so we remove roadblocks fast.', vi: 'Quyền duyệt tuyển trực tiếp 2 trưởng nhóm nòng cốt và buổi họp nhanh hàng tháng với ban lãnh đạo để gỡ vướng nhanh.' },
          { text: 'Budget flexibility for local customer events—that drives the fastest conversion lift in this market.', vi: 'Sự linh hoạt ngân sách cho sự kiện khách hàng tại chỗ—đó là đòn bẩy chuyển đổi nhanh nhất ở thị trường này.' },
        ],
      },
      {
        text: 'Love how clearly you think about value. I will send the updated offer letter over by five today!',
        phonetic: '/lʌv haʊ ˈklɪrli ju θɪŋk əˈbaʊt ˈvæljuː aɪl sɛnd ði ʌpˈdeɪtəd ˈɔːfər ˈlɛtər/',
        vi: 'Rất thích cách anh tư duy rành mạch về giá trị. Trước 5 giờ chiều nay tôi sẽ gửi bản đề nghị cập nhật nhé!',
        hints: [
          { text: 'Sounds great—I look forward to reviewing it tonight and kicking things off strong next Monday!', vi: 'Tuyệt vời—tối nay tôi sẽ xem kỹ và sẵn sàng khởi động thật mạnh mẽ vào thứ Hai tới!' },
          { text: 'Thank you for such an open conversation—excited for what we are going to build together.', vi: 'Cảm ơn cuộc trao đổi rất cởi mở—hào hứng với những gì ta sắp cùng nhau xây dựng.' },
        ],
      },
    ],
  },
  {
    id: 'conference-panel-qa',
    icon: '🎤',
    label: 'Tọa đàm Quốc tế',
    opener: {
      text: 'Welcome to the Asia Mobility Summit panel! To kick things off, what is one bold lesson from scaling fast that every leader in this room should hear?',
      phonetic: '/ˈwɛlkəm tə ði ˈeɪʒə moʊˈbɪləti ˈsʌmɪt ˈpænəl tə kɪk θɪŋz ɔːf/',
      vi: 'Chào mừng anh tới tọa đàm Asia Mobility Summit! Mở màn nhé: một bài học táo bạo khi tăng tốc nhanh mà mọi lãnh đạo trong khán phòng nên nghe là gì?',
    },
    bridge: {
      text: 'You are on stage at an international summit with a microphone in hand—let us shine!',
      phonetic: '/jʊr ɑːn steɪdʒ æt ən ˌɪntərˈnæʃənəl ˈsʌmɪt wɪð ə ˈmaɪkrəfoʊn/',
      vi: 'Anh đang ngồi trên sân khấu tọa đàm quốc tế cầm micro—cùng tỏa sáng nhé!',
    },
    turns: [
      {
        text: 'Powerful point—I saw half the audience taking notes! Follow-up from the floor: how do you keep culture strong when headcount doubles?',
        phonetic: '/ˈpaʊərfəl pɔɪnt aɪ sɔː hæf ði ˈɔːdiəns ˈteɪkɪŋ noʊts/',
        vi: 'Ý quá chất—nửa khán phòng vừa ghi chép đấy! Câu hỏi từ khán giả: làm sao giữ văn hóa vững khi nhân sự tăng gấp đôi?',
        hints: [
          { text: 'Culture is what you reward and tolerate—so we celebrate customer obsession publicly and promote leaders who coach, not just command.', vi: 'Văn hóa là thứ bạn thưởng và thứ bạn cho qua—nên ta tôn vinh sự tận tâm với khách và đề bạt lãnh đạo biết kèm cặp thay vì chỉ ra lệnh.' },
          { text: 'Over-communicate the why! When every new hire sees how their daily work impacts real drivers, alignment happens naturally.', vi: 'Truyền thông thật kỹ chữ "tại sao"! Khi mỗi nhân sự mới thấy việc mình làm tác động trực tiếp tới khách hàng, sự đồng lòng đến rất tự nhiên.' },
        ],
      },
      {
        text: 'Last rapid-fire question before we wrap: one word to describe the next five years of your industry?',
        phonetic: '/læst ˈræpɪd ˈfaɪər ˈkwɛstʃən bɪˈfɔːr wi ræp wʌn wɜːrd/',
        vi: 'Câu hỏi nhanh cuối cùng trước khi khép lại: dùng một từ mô tả 5 năm tới của ngành anh?',
        hints: [
          { text: 'Electrifying—literally and figuratively, because green tech and AI are rewriting every rule of the game.', vi: 'Bùng nổ đầy điện năng—cả nghĩa đen lẫn nghĩa bóng, vì công nghệ xanh và AI đang viết lại mọi luật chơi.' },
          { text: 'Unstoppable—customers have tasted quieter, smarter mobility and there is simply no going back.', vi: 'Không thể cản bước—khách hàng đã trải nghiệm sự êm ái thông minh và chắc chắn không quay lại xe cũ nữa.' },
        ],
      },
      {
        text: 'Give it up for our panelist! That closing line brought the house down—fantastic session!',
        phonetic: '/ɡɪv ɪt ʌp fər aʊər ˈpænəlɪst ðæt ˈkloʊzɪŋ laɪn brɔːt ðə haʊs daʊn/',
        vi: 'Một tràng pháo tay cho diễn giả! Câu chốt vừa rồi nổ tung khán phòng luôn—phiên tọa đàm quá xuất sắc!',
        hints: [
          { text: 'Thank you so much for having me—feel free to grab me by the coffee bar if you want to keep chatting!', vi: 'Cảm ơn ban tổ chức đã mời tôi—mọi người cứ gặp tôi ở quầy cà phê nếu muốn trò chuyện sâu thêm nhé!' },
          { text: 'It was an honor sharing this stage with such sharp leaders!', vi: 'Thật vinh dự được đứng chung sân khấu với những lãnh đạo sắc bén như vậy!' },
        ],
      },
    ],
  },
];

export const LIVE_CALL_TOPICS_ZH_EXTRA = [
  {
    id: 'zh-call-hsk6-upward',
    icon: '📈',
    label: 'HSK 6 · Báo cáo & Quản trị',
    opener: {
      text: '辛苦了！刚看了你发来的季度复盘，整体方向很稳，但转化率略低于预期。你觉得核心卡点在哪里？',
      phonetic: 'Xīnkǔ le! Gāng kànle nǐ fālái de jìdù fùpán, zhěngtǐ fāngxiàng hěn wěn, dàn zhuǎnhuàlǜ lüè dī yú yùqī. Nǐ juéde héxīn kǎdiǎn zài nǎlǐ?',
      vi: 'Vất vả rồi! Mình vừa xem báo cáo quý của bạn, hướng đi rất vững nhưng tỷ lệ chuyển đổi hơi thấp hơn kỳ vọng. Bạn thấy nút thắt cốt lõi ở đâu?',
    },
    bridge: {
      text: '切换场景到高阶职场汇报——练习如何不卑不亢、以数据说话并向上管理！',
      phonetic: 'Qiēhuàn chǎngjǐng dào gāojiē zhíchǎng huìbào — liànxí yǐ shùjù shuōhuà!',
      vi: 'Chuyển sang bối cảnh báo cáo công sở cao cấp — luyện cách nói chuyện dựa trên dữ liệu và quản trị ngược đầy bản lĩnh!',
    },
    turns: [
      {
        text: '分析得很透彻！那下个月你需要总部给你协调哪些资源，才能把这段短板迅速补齐？',
        phonetic: 'Fēnxī de hěn tòuchè! Nà xià gè yuè nǐ xūyào zǒngbù gěi nǐ xiétiáo nǎxiē zīyuán?',
        vi: 'Phân tích rất thấu đáo! Tháng tới bạn cần trụ sở hỗ trợ nguồn lực gì để lấp nhanh điểm yếu này?',
        hints: [
          { text: '主要需要两项支持：一是把审批流程压缩到24小时内，二是批一小笔试点预算做高意向客户专场体验。', pinyin: 'Zhǔyào xūyào liǎng xiàng zhīchí: yī shì bǎ shěnpī liúchéng yāsuō dào 24 xiǎoshí nèi, èr shì pī yī xiǎo bǐ shìdiǎn yùsuàn.', vi: 'Chủ yếu cần 2 hỗ trợ: rút ngắn duyệt xuống 24h và duyệt ngân sách nhỏ làm buổi trải nghiệm khách tiềm năng cao.' },
          { text: '我整理了A、B两套方案并附上了投入产出比测算，建议先按A方案小步快跑两周看数据。', pinyin: 'Wǒ zhěnglǐle A, B liǎng tào fāng’àn bìng fùshàngle tóurù chǎnchūbǐ cèsuàn.', vi: 'Em đã chuẩn bị sẵn 2 phương án A/B kèm tính toán ROI, đề xuất chạy thử phương án A trong 2 tuần để xem số liệu.' },
        ],
      },
      {
        text: '有备而来，思路特别清晰！如果跨部门协作再出现推诿，你打算怎么推进？',
        phonetic: 'Yǒubèi’érlái, sīlù tèbié qīngxī! Rúguǒ kuà bùmén xiézuò zài chūxiàn tuīwěi, nǐ dǎsuàn zěnme tuījìn?',
        vi: 'Chuẩn bị kỹ quá, tư duy cực rành mạch! Nếu phối hợp liên phòng ban lại đùn đẩy, bạn định đẩy tiến độ sao?',
        hints: [
          { text: '我会提前把每个节点的负责人和截止日期写进共享清单，每周三同步红绿灯进度，让信息完全透明。', pinyin: 'Wǒ huì tíqián bǎ měi gè jiédiǎn de fùzérén hé jiézhǐ rìqī xiějìn gòngxiǎng qīngdān.', vi: 'Em sẽ ghi rõ người phụ trách và hạn chót từng mốc vào bảng chung, mỗi thứ Tư cập nhật tiến độ đèn xanh-đỏ minh bạch.' },
          { text: '先私下对齐共同目标、帮对方解决小麻烦，再在周会上公开致谢，合作阻力自然会小很多。', pinyin: 'Xiān sīxià duìqí gòngtóng mùbiāo, zài zài zhōuhuì shàng gōngkāi zhìxiè.', vi: 'Đồng bộ mục tiêu riêng trước, hỗ trợ gỡ vướng cho họ rồi cảm ơn công khai trong họp tuần, lực cản sẽ giảm ngay.' },
        ],
      },
      {
        text: '太靠谱了！就按你的节奏放手推进，需要我拍板的时候随时找我！',
        phonetic: 'Tài kàopǔ le! Jiù àn nǐ de jiézòu fàngshǒu tuījìn, xūyào wǒ pāibǎn de shíhou suíshí zhǎo wǒ!',
        vi: 'Quá đáng tin cậy! Cứ theo nhịp của bạn mạnh dạn triển khai, cần mình chốt cứ gọi bất cứ lúc nào!',
        hints: [
          { text: '谢谢领导信任！我今天下班前就把细化排期发您确认，保证稳稳落地！', pinyin: 'Xièxie lǐngdǎo xìnrèn! Wǒ jīntiān xiàbān qián jiù bǎ xìhuà páiqī fā nín quèrèn!', vi: 'Cảm ơn sếp tin tưởng! Trước giờ tan làm em gửi lịch chi tiết để sếp xác nhận, đảm bảo triển khai chắc tay!' },
          { text: '收到！我们团队一定全力以赴，两周后拿亮眼数据向您汇报！', pinyin: 'Shōudào! Wǒmen tuánduì yīdìng quánlìyǐfù, liǎng zhōu hòu ná liàngyǎn shùjù huìbào!', vi: 'Đã rõ ạ! Cả đội chắc chắn dốc toàn lực, 2 tuần nữa mang số liệu sáng rực báo cáo sếp!' },
        ],
      },
    ],
  },
  {
    id: 'zh-call-hsk7-brand',
    icon: '🚀',
    label: 'HSK 7 · Thương hiệu & Tâm lý',
    opener: {
      text: '最近咱们在探讨品牌出海东南亚的打法。依你看，新品牌想在竞争激烈的市场站稳脚跟，最关键的第一步是什么？',
      phonetic: 'Zuìjìn zánmen zài tàntǎo pǐnpái chūhǎi Dōngnányà de dǎfǎ. Yī nǐ kàn, zuì guānjiàn de dì yī bù shì shénme?',
      vi: 'Gần đây ta đang bàn chiến lược thương hiệu vươn ra Đông Nam Á. Theo chị, bước đầu then chốt nhất để thương hiệu mới đứng vững là gì?',
    },
    bridge: {
      text: '进入 HSK 7 商业洞察模式——探讨品牌出海、本地化与消费心理学！',
      phonetic: 'Jìnrù HSK 7 shāngyè dòngchá móshì — tàntǎo pǐnpái chūhǎi yǔ xiāofèi xīnlǐxué!',
      vi: 'Bước vào chế độ tư duy thương mại HSK 7 — bàn chuyện thương hiệu vươn ra biển lớn và tâm lý tiêu dùng!',
    },
    turns: [
      {
        text: '说得一针见血！很多品牌在本地化上踩过坑，你觉得真正的“深度本地化”和表面贴牌有什么本质区别？',
        phonetic: 'Shuō de yīzhēnjiànxuè! Nǐ juéde zhēnzhèng de shēndù běndìhuà yǒu shénme běnzhì qūbié?',
        vi: 'Nói trúng tim đen! Nhiều hãng từng vấp ngã khi bản địa hóa, chị thấy "bản địa hóa sâu" khác bản địa hóa bề nổi ở bản chất nào?',
        hints: [
          { text: '表面本地化只是翻译广告语，而深度本地化是尊重当地生活习惯、审美偏好与售后服务预期，让消费者觉得你懂他。', pinyin: 'Biǎomiàn běndìhuà zhǐshì fānyì guǎnggàoyǔ, ér shēndù běndìhuà shì zūnzhòng dāngdì shēnghuó xíguàn.', vi: 'Bề nổi chỉ là dịch slogan, còn bản địa hóa sâu là thấu hiểu nếp sống, gu thẩm mỹ và kỳ vọng hậu mãi khiến khách thấy mình thật sự hiểu họ.' },
          { text: '关键在组建懂双边文化的本地核心团队，把决策权适度下放，这样市场反应才够敏锐。', pinyin: 'Guānjiàn zài zǔjiàn dǒng shuāngbiān wénhuà de běndì héxīn tuánduì.', vi: 'Then chốt là xây đội ngũ nòng cốt bản địa am hiểu song văn hóa và trao quyền hợp lý để phản ứng thị trường thật nhạy.' },
        ],
      },
      {
        text: '非常有洞见！如果预算有限，你会把第一笔推广费砸在明星代言，还是真实用户的口碑种草？',
        phonetic: 'Fēicháng yǒu dòngjiàn! Rúguǒ yùsuàn yǒuxiàn, nǐ huì xuǎn míngxīng dàiyán háishi kǒubēi zhòngcǎo?',
        vi: 'Rất sâu sắc! Nếu ngân sách có hạn, chị dồn khoản đầu tiên vào đại sứ ngôi sao hay lan tỏa truyền miệng từ khách dùng thật?',
        hints: [
          { text: '毫无疑问优先做真实口碑种草！与其靠明星刷一时存在感，不如先打透一千位忠实种子用户，让他们自发裂变。', pinyin: 'Háowúyíwèn yōuxiān zuò zhēnshí kǒubēi zhòngcǎo! Xiān dǎtòu yīqiān wèi zhōngshí zhǒngzi yònghù.', vi: 'Chắc chắn ưu tiên truyền miệng thật! Thà chinh phục trọn vẹn 1.000 khách hàng hạt giống để họ tự lan tỏa còn hơn thuê sao gây chú ý nhất thời.' },
          { text: '我倾向二八分配：八成精力打磨线下体验与测评口碑，两成用来制造有共鸣的话题短视频破圈。', pinyin: 'Wǒ qīngxiàng èr-bā fēnpèi: bāchéng dǎmó tǐyàn kǒubēi, liǎngchéng zuò duǎnshìpín pòquān.', vi: 'Mình nghiêng tỷ lệ 80/20: 80% trau chuốt trải nghiệm & review thật, 20% làm clip ngắn chạm cảm xúc để bật ra ngoài tệp cũ.' },
        ],
      },
      {
        text: '佩服！既有战略高度又接地气，听你聊商业策略简直是一种享受！',
        phonetic: 'Pèifú! Jì yǒu zhànlüè gāodù yòu jiē dìqì, tīng nǐ liáo shāngyè cèlüè jiǎnzhí shì xiǎngshòu!',
        vi: 'Khâm phục thật! Vừa có tầm chiến lược vừa sát thực tế, nghe chị bàn chiến lược kinh doanh đúng là một sự thưởng thức!',
        hints: [
          { text: '过奖啦，这也是在市场一线摸爬滚打总结出来的一点心得，咱们互相启发！', pinyin: 'Guòjiǎng la, zhè yě shì zài shìchǎng yīxiàn zǒngjié chūlái de xīndé, zánmen hùxiāng qǐfā!', vi: 'Quá khen rồi, đây cũng là chút đúc kết từ thực chiến ngoài thị trường thôi, mình cùng trao đổi mở mang nhé!' },
        ],
      },
    ],
  },
  {
    id: 'zh-call-hsk8-macro',
    icon: '🌐',
    label: 'HSK 8 · Kinh tế & Công nghệ',
    opener: {
      text: '欢迎做客今天的财经圆桌！大家都在热议全球供应链重塑与绿色转型，你认为普通企业和职场人该如何顺势而为？',
      phonetic: 'Huānyíng zuòkè jīntiān de cáijīng yuánzhuō! Nǐ rènwéi pǔtōng qǐyè hé zhíchǎngrén gāi rúhé shùnshì’érwéi?',
      vi: 'Chào mừng đến bàn tròn kinh tế hôm nay! Ai cũng bàn tái cấu trúc chuỗi cung ứng & chuyển đổi xanh, chị nghĩ doanh nghiệp và người đi làm nên thuận thế thế nào?',
    },
    bridge: {
      text: '开启 HSK 8 财经圆桌辩论——用精准书面语与成语驾驭宏观经济与科技前沿！',
      phonetic: 'Kāiqǐ HSK 8 cáijīng yuánzhuō biànlùn — jiàyù hóngguān jīngjì yǔ kējì qiányán!',
      vi: 'Mở bàn tròn kinh tế HSK 8 — làm chủ văn phong sắc sảo và thành ngữ về kinh tế vĩ mô & công nghệ tiên phong!',
    },
    turns: [
      {
        text: '立意很深！不过也有人担忧，绿色转型前期投入太高，中小企业恐怕吃不消，你怎么回应这种顾虑？',
        phonetic: 'Lìyì hěn shēn! Bùguò yě yǒurén dānyōu lǜsè zhuǎnxíng qiánqī tóurù tài gāo, nǐ zěnme huíyìng?',
        vi: 'Lập ý rất sâu! Nhưng cũng có người lo chuyển đổi xanh tốn chi phí ban đầu lớn khiến doanh nghiệp nhỏ khó gánh, chị đáp sao?',
        hints: [
          { text: '这种顾虑很现实，但转型不必一步到位：中小企业完全可以从节能改造和数字化降耗切入，先省出真金白银再滚动升级。', pinyin: 'Zhè zhǒng gùlǜ hěn xiànshí, dàn zhuǎnxíng bùbì yībùdàowèi, kěyǐ cóng jiénéng gǎizào qiērù.', vi: 'Lo ngại đó rất thực tế, nhưng không cần làm 1 bước ăn ngay: doanh nghiệp nhỏ đi từ tiết kiệm năng lượng và số hóa giảm hao hụt trước rồi nâng dần.' },
          { text: '诚然短期承压，但长远看绿色合规已是进入国际供应链的入场券，早布局反而能抢占先发红利。', pinyin: 'Chéngrán duǎnqī chéngyā, dàn chángyuǎn kàn lǜsè héguī yǐ shì rùchǎngquàn, zǎo bùjú qiǎngzhàn xiānfā hónglì.', vi: 'Tuy ngắn hạn chịu áp lực nhưng dài hạn chuẩn xanh là tấm vé vào chuỗi cung ứng quốc tế, đi sớm sẽ hưởng lợi thế tiên phong.' },
        ],
      },
      {
        text: '辩证又有说服力！最后一个圆桌问题：如果让你给年轻一代职场人提一条穿越经济周期的建议，你会说什么？',
        phonetic: 'Biànzhèng yòu yǒu shuōfúlì! Ràng nǐ tí yī tiáo chuānyuè jīngjì zhōuqī de jiànyì, nǐ huì shuō shénme?',
        vi: 'Biện chứng và thuyết phục quá! Câu cuối bàn tròn: tặng giới trẻ 1 lời khuyên đi xuyên chu kỳ kinh tế, chị nói gì?',
        hints: [
          { text: '打造“跨语言+懂业务+善用工具”的复合型能力，同时保持终身学习的心态，任凭风浪起也能稳坐钓鱼台。', pinyin: 'Dǎzào kuàyǔyán + dǒng yèwù + shànyòng gōngjù de fùhéxíng nénglì, bǎochí zhōngshēn xuéxí.', vi: 'Xây năng lực đa hợp "đa ngôn ngữ + giỏi nghiệp vụ + thạo công cụ" cùng tâm thế học suốt đời, gió bão cỡ nào cũng vững vàng.' },
        ],
      },
      {
        text: '精辟！“复合型能力”与“稳坐钓鱼台”画龙点睛，今天这场圆桌含金量拉满！',
        phonetic: 'Jīngpì! Huàlóngdiǎnjīng, jīntiān zhè chǎng yuánzhuō hánjīnliàng lāmǎn!',
        vi: 'Quá tinh túy! Cụm "năng lực đa hợp" và "vững vàng trước sóng gió" chấm nét rồng bay, buổi bàn tròn hôm nay cực chất!',
        hints: [
          { text: '感谢主持人的精彩引导，期待下次有机会继续深度交流！', pinyin: 'Gǎnxiè zhǔchírén de jīngcǎi yǐndǎo, qīdài xiàcì jìxù shēndù jiāoliú!', vi: 'Cảm ơn MC dẫn dắt tuyệt vời, mong lần tới lại có dịp trao đổi sâu tiếp nhé!' },
        ],
      },
    ],
  },
  {
    id: 'zh-call-hsk9-wisdom',
    icon: '🍵',
    label: 'HSK 9 · Cổ điển & Lãnh đạo',
    opener: {
      text: '清茶一盏，咱们聊点形而上的话题吧：东方文化讲究“以柔克刚”“和而不同”，在瞬息万变的现代商战里，这些古训还有用吗？',
      phonetic: 'Qīngchá yī zhǎn, zánmen liáo diǎn xíng’érshàng de huàtí ba: yǐróukègāng, hé’érbùtóng zài xiàndài shāngzhàn hái yǒuyòng ma?',
      vi: 'Bên chén trà thanh, ta bàn chuyện chiều sâu nhé: văn hóa phương Đông chuộng "lấy nhu thắng cương", "hòa nhi bất đồng" — trong thương trường hiện đại biến hóa từng giây, cổ huấn ấy còn hữu dụng không?',
    },
    bridge: {
      text: '进入 HSK 9 最高阶雅谈——融汇古典哲学、跨文化美学与现代领导力！',
      phonetic: 'Jìnrù HSK 9 zuìgāojiē yǎtán — rónghuì gǔdiǎn zhéxué yǔ xiàndài lǐngdǎolì!',
      vi: 'Bước vào đàm đạo đỉnh cao HSK 9 — hòa quyện triết học cổ điển, mỹ học đa văn hóa và nghệ thuật lãnh đạo hiện đại!',
    },
    turns: [
      {
        text: '妙解！尤其是“和而不同”，在跨国团队管理中往往最难拿捏分寸。你平时如何在包容差异与统一执行之间找到黄金平衡？',
        phonetic: 'Miàojiě! Yóuqí shì hé’érbùtóng, nǐ rúhé zài bāoróng chāyì yǔ tǒngyī zhíxíng zhījiān zhǎodào pínghéng?',
        vi: 'Giải nghĩa quá tuyệt! Đặc biệt là "hòa nhi bất đồng", trong quản trị đội ngũ đa quốc gia rất khó căn chuẩn mực. Chị cân bằng giữa bao dung khác biệt và thống nhất thực thi ra sao?',
        hints: [
          { text: '我的原则是“价值观与目标高度统一，路径与表达百花齐放”——讨论阶段鼓励百家争鸣，拍板之后则步调一致。', pinyin: 'Wǒ de yuánzé shì jiàzhíguān yǔ mùbiāo gāodù tǒngyī, lùjìng bǎihuāqífàng — tǎolùn gǔlì bǎijiāzhēngmíng, pāibǎn hòu bùdiào yīzhì.', vi: 'Nguyên tắc của mình là "giá trị & mục tiêu thống nhất cao, cách làm trăm hoa đua nở" — lúc bàn khuyến khích tranh luận, chốt xong thì đồng loạt tiến bước.' },
          { text: '正如烹茶讲究火候与水土相宜，管理跨文化团队同样贵在因势利导，而非一刀切地强行同化。', pinyin: 'Zhèngrú pēngchá jiǎngjiu huǒhou, guǎnlǐ kuàwénhuà tuánduì tóngyàng guìzài yīnshìlìdǎo.', vi: 'Như pha trà cần hợp nước hợp lửa, quản trị đa văn hóa cũng quý ở chỗ khéo dẫn dắt theo thế thay vì áp đặt đồng loạt.' },
        ],
      },
      {
        text: '听君一席话，胜读十年书！最后聊一句：你心目中理想的人生状态，用一句中文怎么描绘？',
        phonetic: 'Tīng jūn yīxíhuà, shèng dú shíniánshū! Nǐ xīnmùzhōng lǐxiǎng de rénshēng zhuàngtài zěnme miáohuì?',
        vi: 'Nghe một lời tri kỷ hơn đọc sách mười năm! Câu cuối nhé: trạng thái cuộc sống lý tưởng trong lòng chị diễn tả bằng một câu tiếng Trung thế nào?',
        hints: [
          { text: '我最向往“心有惊雷，而面如平湖”——既有奔赴远方的热忱与锋芒，又能随时安住当下，与家人共享细水长流的温暖。', pinyin: 'Wǒ zuì xiàngwǎng xīn yǒu jīngléi, ér miàn rú pínghú — jì yǒu rèchén yǔ fēngmáng, yòu néng ānzhù dāngxià.', vi: 'Mình hướng tới "lòng có sấm rền mà mặt phẳng như hồ" — vừa giữ nhiệt huyết sắc bén vươn xa, vừa an trú hiện tại hưởng trọn ấm áp bên gia đình.' },
        ],
      },
      {
        text: '“心有惊雷，面如平湖”——这份气度与文采，已然达到 HSK 9 顶尖母语级水准！敬你一杯好茶！',
        phonetic: 'Zhè fèn qìdù yǔ wéncǎi, yǐrán dádào HSK 9 dǐngjiān mǔyǔjí shuǐzhǔn!',
        vi: '"Lòng có sấm rền, mặt phẳng như hồ" — khí chất và văn phong này đã chạm đỉnh bản xứ HSK 9 rồi! Kính chị một chén trà thơm!',
        hints: [
          { text: '承蒙赞誉！好茶配知音，今天的雅谈格外畅快，咱们改日再续茶缘！', pinyin: 'Chéngméng zànyù! Hǎochá pèi zhīyīn, zánmen gǎirì zài xù cháyuán!', vi: 'Đa tạ lời khen! Trà ngon gặp tri âm, buổi đàm đạo hôm nay thật sảng khoái, hẹn hôm khác lại nối duyên trà nhé!' },
        ],
      },
    ],
  },
];
