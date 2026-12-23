// HuaSpeak Daily — Luyện Giao tiếp Tiếng Trung Bản xứ Mỗi ngày (地道日常口语 · 15 Chủ đề xoay tua hằng ngày)
// Thiết kế riêng để nói tự nhiên như người Trung Quốc thật: có trợ từ ngữ khí (呀/呢/吧/啦/哈), so sánh Sách giáo khoa vs Bản xứ, và đối thoại nhiều lượt cùng Cô Linh!

export const ZH_NATIVE_FILLERS = [
  { hanzi: '说实话...', pinyin: 'Shuō shíhuà...', vi: 'Nói thật là...' },
  { hanzi: '对了！', pinyin: 'Duì le!', vi: 'À đúng rồi!' },
  { hanzi: '没事儿，别客气！', pinyin: 'Méishìr, bié kèqi!', vi: 'Không sao đâu, đừng khách sáo!' },
  { hanzi: '太巧了吧！', pinyin: 'Tài qiǎo le ba!', vi: 'Trùng hợp quá trời!' },
  { hanzi: '真的假的？', pinyin: 'Zhēn de jiǎ de?', vi: 'Thật hay đùa đấy?' },
  { hanzi: '怪不得呢！', pinyin: 'Guàibude ne!', vi: 'Thảo nào!' },
  { hanzi: '改天请你喝奶茶！', pinyin: 'Gǎitiān qǐng nǐ hē nǎichá!', vi: 'Hôm khác mời bạn uống trà sữa nhé!' },
  { hanzi: '回头聊哈！', pinyin: 'Huítóu liáo ha!', vi: 'Lát nữa/hôm khác nói chuyện tiếp nha!' },
];

export const ZH_DAILY_NATIVE_TOPICS = [
  {
    id: 'zh-native-1',
    dayNum: 1,
    icon: '☀️',
    tag: 'Buổi sáng & Cà phê',
    title: 'Chào buổi sáng & Tám chuyện cà phê như bạn thân',
    subtitle: 'Bỏ câu cứng nhắc "早上好，你吃早饭了吗", nói mượt như người Bắc Kinh / Thượng Hải thật!',
    textbookVsNative: [
      {
        textbook: '早上好，你今天吃早饭了吗？',
        native: '早呀！今天吃早饭没？',
        pinyin: 'Zǎo ya! Jīntiān chī zǎofàn méi?',
        vi: 'Chào buổi sáng nha! Nay ăn sáng chưa?',
      },
      {
        textbook: '我非常困，我想喝咖啡。',
        native: '我困死了，赶紧来杯美式续续命！',
        pinyin: 'Wǒ kùn sǐ le, gǎnjǐn lái bēi Měishì xùxu mìng!',
        vi: 'Buồn ngủ xỉu, làm ngay ly Americano hồi sức thôi!',
      },
    ],
    opener: {
      hanzi: '早呀！昨晚睡得好不好？今天吃早饭没？',
      pinyin: 'Zǎo ya! Zuówǎn shuì de hǎo bù hǎo? Jīntiān chī zǎofàn méi?',
      vi: 'Chào buổi sáng nha! Tối qua ngủ ngon không? Nay ăn sáng chưa?',
    },
    turns: [
      {
        hints: [
          { hanzi: '早呀！我睡得挺好的，刚喝了杯咖啡！', pinyin: 'Zǎo ya! Wǒ shuì de tǐng hǎo de, gāng hē le bēi kāfēi!', vi: 'Chào sáng nha! Mình ngủ khá ngon, vừa uống ly cà phê xong!' },
          { hanzi: '说实话有点儿困，正打算点杯拿铁提提神呢！', pinyin: 'Shuō shíhuà yǒudiǎnr kùn, zhèng dǎsuàn diǎn bēi nátiě títi shén ne!', vi: 'Nói thật là hơi buồn ngủ, đang định gọi ly latte cho tỉnh táo đây!' },
        ],
        coachReply: {
          hanzi: '哈哈我也是！早上不喝杯咖啡总觉得没开机。对了，你今天忙不忙呀？',
          pinyin: 'Hāhā wǒ yě shì! Zǎoshang bù hē bēi kāfēi zǒng juéde méi kāijī. Duì le, nǐ jīntiān máng bù máng ya?',
          vi: 'Haha mình cũng thế! Sáng không uống ly cà phê cứ thấy chưa "khởi động máy". À đúng rồi, hôm nay bạn có bận không?',
        },
        nativeUpgrade: {
          hanzi: '早呀！睡得还行，正准备来杯拿铁提提神呢，你呢？',
          pinyin: 'Zǎo ya! Shuì de hái xíng, zhèng zhǔnbèi lái bēi nátiě títi shén ne, nǐ ne?',
          whyVi: 'Dùng "还行" (cũng ổn) + "来杯..." (làm một ly...) + "呢" ở cuối câu nghe cực tự nhiên!',
        },
      },
      {
        hints: [
          { hanzi: '上午有点儿忙，下午就轻松多啦！', pinyin: 'Shàngwǔ yǒudiǎnr máng, xiàwǔ jiù qīngsōng duō la!', vi: 'Sáng hơi bận chút, chiều thì nhẹ nhàng hơn nhiều rồi!' },
          { hanzi: '还好，忙完手头这几件事就能抽空练会儿中文！', pinyin: 'Hái hǎo, máng wán shǒutóu zhè jǐ jiàn shì jiù néng chōukòng liàn huìr Zhōngwén!', vi: 'Cũng ổn, xong mấy việc trước mắt là tranh thủ luyện tiếng Trung chút!' },
        ],
        coachReply: {
          hanzi: '太自律了吧！那你先忙着，中午有空咱们再唠唠，今天加油哈！',
          pinyin: 'Tài zìlǜ le ba! Nà nǐ xiān mángzhe, zhōngwǔ yǒukòng zánmen zài làolao, jīntiān jiāyóu ha!',
          vi: 'Kỷ luật quá đi mất! Vậy bạn cứ làm việc đi nhé, trưa rảnh tụi mình tám tiếp, nay cố lên nha!',
        },
        nativeUpgrade: {
          hanzi: '上午稍微忙点儿，下午就空下来了，到时候再聊哈！',
          pinyin: 'Shàngwǔ shāowēi máng diǎnr, xiàwǔ jiù kòng xiàlái le, dào shíhou zài liáo ha!',
          whyVi: 'Người bản xứ rất hay dùng "空下来" (rảnh ra) và "到时候再聊哈" (lúc đó nói tiếp nha)!',
        },
      },
      {
        hints: [
          { hanzi: '好嘞，你也加油！回头聊哈！', pinyin: 'Hǎo lei, nǐ yě jiāyóu! Huítóu liáo ha!', vi: 'Ok luôn, bạn cũng cố lên nhé! Lát nói chuyện tiếp nha!' },
          { hanzi: '没问题，忙完我微信找你！', pinyin: 'Méi wèntí, máng wán wǒ Wēixìn zhǎo nǐ!', vi: 'Không vấn đề, làm xong mình nhắn WeChat cho bạn!' },
        ],
        coachReply: {
          hanzi: '好嘞！说定了哦，拜拜～',
          pinyin: 'Hǎo lei! Shuōdìng le o, bāibāi~',
          vi: 'Ok chốt nhé! Chốt đơn vậy nha, bye bye~',
        },
        nativeUpgrade: {
          hanzi: '好嘞，你也忙去吧，中午见！',
          pinyin: 'Hǎo lei, nǐ yě máng qù ba, zhōngwǔ jiàn!',
          whyVi: '"好嘞 (hǎo lei)" là cách đáp "Okela / Được luôn" cực kỳ thân thiện và chuẩn bản xứ!',
        },
      },
    ],
  },
  {
    id: 'zh-native-2',
    dayNum: 2,
    icon: '🧋',
    tag: 'Trà sữa & Quán nước',
    title: 'Gọi trà sữa chuẩn dân sành (少冰半糖 · 去冰三分糖)',
    subtitle: 'Đặt đồ uống ở quán trà sữa, chọn đá/đường/topping và mời bạn bè siêu tự nhiên.',
    textbookVsNative: [
      {
        textbook: '我要一杯奶茶，少放冰，不要太甜。',
        native: '我要一杯招牌奶茶，少冰、三分糖，加份珍珠！',
        pinyin: 'Wǒ yào yì bēi zhāopái nǎichá, shǎobīng, sānfēntáng, jiā fèn zhēnzhū!',
        vi: 'Cho mình 1 ly trà sữa đặc trưng, ít đá, 30% đường, thêm phần trân châu!',
      },
      {
        textbook: '今天我付钱请你喝。',
        native: '这杯算我的，别跟我客气哈！',
        pinyin: 'Zhè bēi suàn wǒ de, bié gēn wǒ kèqi ha!',
        vi: 'Ly này tính của mình nhé, đừng khách sáo với mình nha!',
      },
    ],
    opener: {
      hanzi: '下午好呀！我正准备点奶茶呢，要不要顺便帮你带一杯？你想喝啥口味的？',
      pinyin: 'Xiàwǔ hǎo ya! Wǒ zhèng zhǔnbèi diǎn nǎichá ne, yào bú yào shùnbiàn bāng nǐ dài yì bēi? Nǐ xiǎng hē shá kǒuwèi de?',
      vi: 'Chào buổi chiều nha! Mình đang định đặt trà sữa, tiện đặt luôn cho bạn 1 ly không? Bạn muốn uống vị gì?',
    },
    turns: [
      {
        hints: [
          { hanzi: '太好了！帮我点一杯茉莉奶绿吧，去冰、三分糖！', pinyin: 'Tài hǎo le! Bāng wǒ diǎn yì bēi mòlì nǎilǜ ba, qùbīng, sānfēntáng!', vi: 'Tuyệt quá! Đặt giúp mình 1 ly trà sữa nhài nhé, không đá, 30% đường!' },
          { hanzi: '真的吗？那我要一杯珍珠奶茶，少冰半糖就行！', pinyin: 'Zhēn de ma? Nà wǒ yào yì bēi zhēnzhū nǎichá, shǎobīng bàntáng jiù xíng!', vi: 'Thật á? Thế cho mình 1 ly trà sữa trân châu, ít đá 50% đường là được!' },
        ],
        coachReply: {
          hanzi: '没问题！要不要再加点儿芋圆或者椰果？他们家小料挺好吃的！',
          pinyin: 'Méi wèntí! Yào bú yào zài jiā diǎnr yùyuán huòzhě yēguǒ? Tāmen jiā xiǎoliào tǐng hǎochī de!',
          vi: 'Không vấn đề! Có muốn thêm khoai dẻo hay thạch dừa không? Topping quán này ngon lắm!',
        },
        nativeUpgrade: {
          hanzi: '太懂我啦！帮我来杯茉莉奶绿，少冰三分糖就行！',
          pinyin: 'Tài dǒng wǒ la! Bāng wǒ lái bēi mòlì nǎilǜ, shǎobīng sānfēntáng jiù xíng!',
          whyVi: '"太懂我啦" (Hiểu mình quá trời!) là câu khen bạn thân cực hay dùng ngoài đời!',
        },
      },
      {
        hints: [
          { hanzi: '那加一份椰果吧，多少钱一会儿我微信转你！', pinyin: 'Nà jiā yí fèn yēguǒ ba, duōshao qián yíhuìr wǒ Wēixìn zhuǎn nǐ!', vi: 'Vậy thêm 1 phần thạch dừa nhé, bao nhiêu tiền lát mình chuyển khoản WeChat bạn!' },
          { hanzi: '不用加料啦，清爽点儿就好，太谢谢你啦！', pinyin: 'Búyòng jiāliào la, qīngshuǎng diǎnr jiù hǎo, tài xièxie nǐ la!', vi: 'Khỏi thêm topping đâu, thanh mát chút là được, cảm ơn bạn nhiều nha!' },
        ],
        coachReply: {
          hanzi: '哎呀转什么转，这杯我请你！上次你还帮了我大忙呢！',
          pinyin: 'Āiyā zhuǎn shénme zhuǎn, zhè bēi wǒ qǐng nǐ! Shàngcì nǐ hái bāng le wǒ dàmáng ne!',
          vi: 'Ôi giời chuyển khoản gì chứ, ly này mình mời! Lần trước bạn còn giúp mình việc lớn nữa mà!',
        },
        nativeUpgrade: {
          hanzi: '不用加料啦，多少钱待会儿我转给你！',
          pinyin: 'Búyòng jiāliào la, duōshao qián dāihuìr wǒ zhuǎn gěi nǐ!',
          whyVi: '"待会儿 (dāihuìr)" và "转给你" (chuyển khoản cho bạn) là khẩu ngữ hàng ngày 100% ở Trung Quốc!',
        },
      },
      {
        hints: [
          { hanzi: '哈哈那我就不客气啦，改天换我请你吃饭！', pinyin: 'Hāhā nà wǒ jiù bú kèqi la, gǎitiān huàn wǒ qǐng nǐ chīfàn!', vi: 'Haha thế mình không khách sáo nữa nha, hôm khác tới lượt mình mời cơm!' },
          { hanzi: '太感谢啦，有你这个朋友真幸福！', pinyin: 'Tài gǎnxiè la, yǒu nǐ zhège péngyou zhēn xìngfú!', vi: 'Cảm ơn nhiều lắm, có người bạn như bạn thật hạnh phúc!' },
        ],
        coachReply: {
          hanzi: '哈哈一言为定！大概二十分钟送到，到了我叫你哈！',
          pinyin: 'Hāhā yìyán wéidìng! Dàgài èrshí fēnzhōng sòngdào, dào le wǒ jiào nǐ ha!',
          vi: 'Haha chốt lời nhé! Khoảng 20 phút nữa giao tới, tới nơi mình gọi nha!',
        },
        nativeUpgrade: {
          hanzi: '那我就不跟你客气啦，下次换我请客！',
          pinyin: 'Nà wǒ jiù bù gēn nǐ kèqi la, xiàcì huàn wǒ qǐngkè!',
          whyVi: 'Câu "下次换我请客" (Lần sau tới lượt mình mời) là câu xã giao lịch thiệp đỉnh cao!',
        },
      },
    ],
  },
  {
    id: 'zh-native-3',
    dayNum: 3,
    icon: '🍜',
    tag: 'Ăn trưa & Quán ngon',
    title: 'Trưa nay ăn gì? Rủ nhau đi ăn trưa cực tự nhiên',
    subtitle: 'Giải quyết câu hỏi kinh điển nhất mỗi ngày "中午吃什么" bằng khẩu ngữ sống động.',
    textbookVsNative: [
      {
        textbook: '中午你想吃什么菜？',
        native: '中午吃啥呀？有啥想吃的没？',
        pinyin: 'Zhōngwǔ chī shá ya? Yǒu shá xiǎng chī de méi?',
        vi: 'Trưa nay ăn gì nhỉ? Có món nào thèm không?',
      },
      {
        textbook: '这家饭馆的菜很好吃。',
        native: '那家馆子巨好吃，去晚了还得排队！',
        pinyin: 'Nà jiā guǎnzi jù hǎochī, qù wǎn le hái děi páiduì!',
        vi: 'Quán đó ngon xỉu luôn, đi muộn còn phải xếp hàng đấy!',
      },
    ],
    opener: {
      hanzi: '快十二点了，肚子都饿扁了！中午吃啥呀，你有什么推荐没？',
      pinyin: 'Kuài shí\'èr diǎn le, dùzi dōu è biǎn le! Zhōngwǔ chī shá ya, nǐ yǒu shénme tuījiàn méi?',
      vi: 'Sắp 12 giờ rồi, bụng đói meo luôn! Trưa nay ăn gì nhỉ, bạn có gợi ý quán nào không?',
    },
    turns: [
      {
        hints: [
          { hanzi: '听说楼下新开了家面馆，听说味道特别赞，要不要去试试？', pinyin: 'Tīngshuō lóuxià xīn kāi le jiā miànguǎn, tīngshuō wèidào tèbié zàn, yào bú yào qù shìshi?', vi: 'Nghe nói dưới nhà mới mở quán mì ngon lắm, đi thử xem sao không?' },
          { hanzi: '我都行，随便吃点儿清淡的吧，最近吃太油腻了。', pinyin: 'Wǒ dōu xíng, suíbiàn chī diǎnr qīngdàn de ba, zuìjìn chī tài yóunì le.', vi: 'Mình sao cũng được, ăn gì thanh đạm chút nhé, dạo này ăn nhiều dầu mỡ quá.' },
        ],
        coachReply: {
          hanzi: '太巧了吧！我也正想吃点儿热乎又清淡的呢！那咱们现在就下楼？',
          pinyin: 'Tài qiǎo le ba! Wǒ yě zhèng xiǎng chī diǎnr rèhu yòu qīngdàn de ne! Nà zánmen xiànzài jiù xiàlóu?',
          vi: 'Trùng hợp quá trời! Mình cũng đang thèm gì nóng hổi mà thanh đạm đây! Giờ xuống lầu luôn nhé?',
        },
        nativeUpgrade: {
          hanzi: '我都行，不挑食！要不去楼下新开那家尝尝？',
          pinyin: 'Wǒ dōu xíng, bù tiāoshí! Yàobù qù lóuxià xīn kāi nà jiā chángchang?',
          whyVi: '"不挑食" (không kén ăn) + "要不..." (hay là...) giúp câu nói mềm mại y hệt người bản xứ!',
        },
      },
      {
        hints: [
          { hanzi: '走吧走吧！再晚点儿估计要排队了！', pinyin: 'Zǒu ba zǒu ba! Zài wǎn diǎnr gūjì yào páiduì le!', vi: 'Đi thôi đi thôi! Muộn hơn chút nữa chắc phải xếp hàng đấy!' },
          { hanzi: '等我两分钟，拿上手机和包咱们马上出发！', pinyin: 'Děng wǒ liǎng fēnzhōng, ná shàng shǒujī hé bāo zánmen mǎshàng chūfā!', vi: 'Đợi mình 2 phút, cầm điện thoại với túi là đi liền!' },
        ],
        coachReply: {
          hanzi: '哈哈走起！一边吃一边顺便聊聊天！',
          pinyin: 'Hāhā zǒuqǐ! Yìbiān chī yìbiān shùnbiàn liáoliao tiān!',
          vi: 'Haha triển luôn! Vừa ăn vừa tiện tám chuyện nhé!',
        },
        nativeUpgrade: {
          hanzi: '走起！早点儿去还能占个靠窗的好位子！',
          pinyin: 'Zǒuqǐ! Zǎodiǎnr qù hái néng zhàn gè kàochuāng de hǎo wèizi!',
          whyVi: '"走起 (zǒuqǐ)" = "Đi thôi nào / Triển thôi!" — từ cực phổ biến trong giao tiếp giới trẻ Trung Quốc!',
        },
      },
    ],
  },
  {
    id: 'zh-native-4',
    dayNum: 4,
    icon: '👏',
    tag: 'Khen khéo & Xã giao',
    title: 'Khen người bản xứ cực khéo (夸人夸到心坎里)',
    subtitle: 'Cách khen ngoại hình, gu ăn mặc, năng lực và cách đáp lại lời khen không bị sượng.',
    textbookVsNative: [
      {
        textbook: '你的衣服很漂亮。',
        native: '哇，你今天这身穿搭绝了，显得特别有气质！',
        pinyin: 'Wā, nǐ jīntiān zhè shēn chuāndā jué le, xiǎnde tèbié yǒu qìzhì!',
        vi: 'Oa, bộ đồ hôm nay của bạn đỉnh quá, trông cực kỳ có khí chất!',
      },
      {
        textbook: '哪里哪里，过奖了。',
        native: '哈哈谢谢夸奖，你嘴真甜！',
        pinyin: 'Hāhā xièxie kuājiǎng, nǐ zuǐ zhēn tián!',
        vi: 'Haha cảm ơn lời khen, bạn khéo nói thế!',
      },
    ],
    opener: {
      hanzi: '哇，你今天这套衣服也太好看了吧！而且感觉你气色特别好，最近是不是有什么好事儿？',
      pinyin: 'Wā, nǐ jīntiān zhè tào yīfu yě tài hǎokàn le ba! Érqiě gǎnjué nǐ qìsè tèbié hǎo, zuìjìn shì bú shì yǒu shénme hǎoshìr?',
      vi: 'Oa, bộ đồ hôm nay của bạn đẹp quá đi mất! Mà trông thần sắc bạn tươi tắn lắm, dạo này có chuyện vui gì à?',
    },
    turns: [
      {
        hints: [
          { hanzi: '哈哈谢谢夸奖！你嘴真甜，听你这么说我开心了一整天！', pinyin: 'Hāhā xièxie kuājiǎng! Nǐ zuǐ zhēn tián, tīng nǐ zhème shuō wǒ kāixīn le yì zhěng tiān!', vi: 'Haha cảm ơn lời khen! Bạn khéo miệng thế, nghe bạn nói mà vui cả ngày luôn!' },
          { hanzi: '真的吗？这是上周刚买的新款，我本来还有点儿担心不适合呢！', pinyin: 'Zhēn de ma? Zhè shì shàngzhōu gāng mǎi de xīnkuǎn, wǒ běnlái hái yǒudiǎnr dānxīn bú shìhé ne!', vi: 'Thật á? Đây là mẫu mới tuần trước vừa mua, ban đầu mình còn hơi lo không hợp!' },
        ],
        coachReply: {
          hanzi: '一点儿都不夸张，是真的超级适合你！你在哪家店买的呀，改天我也去逛逛！',
          pinyin: 'Yìdiǎnr dōu bù kuāzhāng, shì zhēn de chāojí shìhé nǐ! Nǐ zài nǎ jiā diàn mǎi de ya, gǎitiān wǒ yě qù guàngguang!',
          vi: 'Chẳng nói quá chút nào đâu, thật sự cực kỳ hợp bạn luôn! Bạn mua ở shop nào thế, hôm khác mình cũng ghé xem!',
        },
        nativeUpgrade: {
          hanzi: '哈哈哪有啦，谢谢你！其实你今天的搭配也超有气质！',
          pinyin: 'Hāhā nǎ yǒu la, xièxie nǐ! Qíshí nǐ jīntiān de dāpèi yě chāo yǒu qìzhì!',
          whyVi: 'Khen lại người đối diện bằng "其实你的...也超..." là bí quyết tạo thiện cảm cực đỉnh!',
        },
      },
      {
        hints: [
          { hanzi: '一会儿我把店铺链接发你微信，周末咱们也可以一起去逛！', pinyin: 'Yíhuìr wǒ bǎ diànpù liànjiē fā nǐ Wēixìn, zhōumò zánmen yě kěyǐ yìqǐ qù guàng!', vi: 'Lát mình gửi link shop qua WeChat cho bạn, cuối tuần tụi mình cũng có thể đi dạo chung!' },
          { hanzi: '就在市中心那家商场二楼，他们家最近刚好在打折！', pinyin: 'Jiù zài shìzhōngxīn nà jiā shāngchǎng èr lóu, tāmen jiā zuìjìn gānghǎo zài dǎzhé!', vi: 'Ngay tầng 2 trung tâm thương mại trung tâm đó, bên họ dạo này đúng dịp giảm giá!' },
        ],
        coachReply: {
          hanzi: '哇塞，那周末咱们必须约起来！跟你逛街审美肯定在线！',
          pinyin: 'Wāsāi, nà zhōumò zánmen bìxū yuē qǐlái! Gēn nǐ guàngjiē shěnměi kěndìng zàixiàn!',
          vi: 'Wao, vậy cuối tuần nhất định phải hẹn nhau đi rồi! Đi shopping với bạn là gu thẩm mỹ đảm bảo chuẩn!',
        },
        nativeUpgrade: {
          hanzi: '待会儿我把链接发你，周末有空咱们一起去挑！',
          pinyin: 'Dāihuìr wǒ bǎ liànjiē fā nǐ, zhōumò yǒukòng zánmen yìqǐ qù tiāo!',
          whyVi: 'Dùng "发你" gọn nhẹ thay vì "发给你", thêm "一起去挑" (cùng đi chọn) siêu tự nhiên!',
        },
      },
    ],
  },
  {
    id: 'zh-native-5',
    dayNum: 5,
    icon: '🤝',
    tag: 'Từ chối khéo',
    title: 'Từ chối lời mời khéo léo mà vẫn giữ tình cảm',
    subtitle: 'Học cách nói "Không đi được" cực duyên bằng 实在不好意思 · 下次一定补上!',
    textbookVsNative: [
      {
        textbook: '对不起，我今天晚上不能去。',
        native: '真不好意思呀，今晚实在抽不开身，下次一定补上！',
        pinyin: 'Zhēn bù hǎoyìsi ya, jīnwǎn shízài chōu bù kāi shēn, xiàcì yídìng bǔshàng!',
        vi: 'Thật ngại quá đi, tối nay mình thực sự không dứt ra được, lần sau nhất định bù nha!',
      },
      {
        textbook: '我太忙了，没时间。',
        native: '我这周事情堆一块儿了，等忙完这阵儿我主动约你！',
        pinyin: 'Wǒ zhè zhōu shìqing duī yíkuàir le, děng máng wán zhè zhènr wǒ zhǔdòng yuē nǐ!',
        vi: 'Tuần này việc mình dồn cục luôn, đợi qua đợt bận này mình chủ động hẹn bạn nhé!',
      },
    ],
    opener: {
      hanzi: '嗨，今晚下班我们几个朋友打算去吃烤肉，你要不要一起来热闹热闹？',
      pinyin: 'Hāi, jīnwǎn xiàbān wǒmen jǐ gè péngyou dǎsuàn qù chī kǎoròu, nǐ yào bú yào yìqǐ lái rènao rènao?',
      vi: 'Hi, tối nay tan làm tụi mình định đi ăn đồ nướng, bạn có muốn đi cùng cho vui không?',
    },
    turns: [
      {
        hints: [
          { hanzi: '真不好意思呀，今晚家里有点儿事实在走不开，你们吃开心点儿！', pinyin: 'Zhēn bù hǎoyìsi ya, jīnwǎn jiālǐ yǒudiǎnr shì shízài zǒu bù kāi, nǐmen chī kāixīn diǎnr!', vi: 'Ngại quá đi mất, tối nay nhà có chút việc thật sự không đi được, mọi người ăn vui vẻ nhé!' },
          { hanzi: '好想去呀，可惜今晚实在抽不开身，下次一定补上！', pinyin: 'Hǎo xiǎng qù ya, kěxī jīnwǎn shízài chōu bù kāi shēn, xiàcì yídìng bǔshàng!', vi: 'Muốn đi quá trời, tiếc là tối nay kẹt cứng không rút ra được, lần sau nhất định bù!' },
        ],
        coachReply: {
          hanzi: '没事儿没事儿，家里事儿要紧！那等这周末你有空了，咱们再单约喝下午茶！',
          pinyin: 'Méishìr méishìr, jiālǐ shìr yàojǐn! Nà děng zhè zhōumò nǐ yǒukòng le, zánmen zài dānyuē hē xiàwǔchá!',
          vi: 'Không sao đâu, việc nhà quan trọng hơn! Đợi cuối tuần bạn rảnh tụi mình hẹn riêng đi trà chiều nhé!',
        },
        nativeUpgrade: {
          hanzi: '太遗憾啦，今晚实在抽不开身，周末我主动约你补回来！',
          pinyin: 'Tài yíhàn la, jīnwǎn shízài chōu bù kāi shēn, zhōumò wǒ zhǔdòng yuē nǐ bǔ huílái!',
          whyVi: 'Công thức từ chối vàng: Bày tỏ tiếc nuối ("太遗憾啦") → Lý do ngắn → Hẹn bù ("周末补回来")!',
        },
      },
      {
        hints: [
          { hanzi: '一言为定！周末下午茶我请客，就这么说定了哈！', pinyin: 'Yìyán wéidìng! Zhōumò xiàwǔchá wǒ qǐngkè, jiù zhème shuōdìng le ha!', vi: 'Chốt lời luôn! Trà chiều cuối tuần mình mời, cứ quyết thế nha!' },
          { hanzi: '谢谢你理解，到时候我提前微信跟你约时间！', pinyin: 'Xièxie nǐ lǐjiě, dào shíhou wǒ tíqián Wēixìn gēn nǐ yuē shíjiān!', vi: 'Cảm ơn bạn đã hiểu nhé, tới lúc đó mình nhắn WeChat hẹn giờ trước!' },
        ],
        coachReply: {
          hanzi: '哈哈没毛病！那你今晚忙完早点儿休息，周末见！',
          pinyin: 'Hāhā méi máobìng! Nà nǐ jīnwǎn máng wán zǎodiǎnr xiūxi, zhōumò jiàn!',
          vi: 'Haha chuẩn luôn! Tối nay làm xong nghỉ sớm nhé, cuối tuần gặp!',
        },
        nativeUpgrade: {
          hanzi: '太感谢你理解啦，周末下午茶算我的！',
          pinyin: 'Tài gǎnxiè nǐ lǐjiě la, zhōumò xiàwǔchá suàn wǒ de!',
          whyVi: 'Ngắn gọn, ấm áp và cực kỳ lịch sự theo phong cách giao tiếp bản xứ!',
        },
      },
    ],
  },
  {
    id: 'zh-native-6',
    dayNum: 6,
    icon: '🍲',
    tag: 'Ăn lẩu cùng bạn thân',
    title: 'Lên kèo ăn lẩu & Chọn nước dùng (微辣 · 鸳鸯锅)',
    subtitle: 'Cách đặt nồi lẩu 2 ngăn, chọn mức cay và gọi món cực sành điệu ở Trung Quốc.',
    textbookVsNative: [
      {
        textbook: '我不能吃太辣，我们要两个味道的火锅。',
        native: '点个鸳鸯锅吧，一半微辣一半番茄，照顾到所有人！',
        pinyin: 'Diǎn gè yuānyāngguō ba, yíbàn wēilà yíbàn fānqié, zhàogù dào suǒyǒurén!',
        vi: 'Gọi nồi lẩu 2 ngăn đi, nửa cay nhẹ nửa cà chua cho ai cũng ăn được!',
      },
    ],
    opener: {
      hanzi: '天一凉就特别想吃火锅！今晚咱们点个鸳鸯锅怎么样？你能吃辣吗？',
      pinyin: 'Tiān yì liáng jiù tèbié xiǎng chī huǒguō! Jīnwǎn zánmen diǎn gè yuānyāngguō zěnmeyàng? Nǐ néng chī là ma?',
      vi: 'Trời hơi se lạnh là thèm ăn lẩu liền! Tối nay gọi nồi 2 ngăn nhé? Bạn ăn cay được không?',
    },
    turns: [
      {
        hints: [
          { hanzi: '鸳鸯锅最棒了！我平时只能吃微辣，番茄锅我也超爱！', pinyin: 'Yuānyāngguō zuì bàng le! Wǒ píngshí zhǐ néng chī wēilà, fānqiéguō wǒ yě chāo ài!', vi: 'Nồi 2 ngăn là đỉnh nhất! Mình chỉ ăn được cay nhẹ, nước lẩu cà chua mình cũng mê tít!' },
          { hanzi: '我挺能吃辣的，微辣中辣都行，你定就行！', pinyin: 'Wǒ tǐng néng chī là de, wēilà zhōnglà dōu xíng, nǐ dìng jiù xíng!', vi: 'Mình ăn cay khá ổn, cay nhẹ hay cay vừa đều được, bạn chốt đi!' },
        ],
        coachReply: {
          hanzi: '太合拍了！那肉类咱们点肥牛卷和虾滑，青菜你想加啥？',
          pinyin: 'Tài hépāi le! Nà ròulèi zánmen diǎn féiniújuǎn hé xiāhuá, qīngcài nǐ xiǎng jiā shá?',
          vi: 'Hợp gu quá trời! Thịt mình gọi ba chỉ bò cuộn với chả tôm, rau bạn muốn thêm gì?',
        },
        nativeUpgrade: {
          hanzi: '鸳鸯锅绝配！微辣配番茄，谁都能吃爽！',
          pinyin: 'Yuānyāngguō juépèi! Wēilà pèi fānqié, shéi dōu néng chī shuǎng!',
          whyVi: '"绝配" (cặp bài trùng) + "吃爽" (ăn đã miệng) nghe đúng chất dân bản xứ sành ăn!',
        },
      },
      {
        hints: [
          { hanzi: '再来份生菜、金针菇和豆腐吧，这样荤素搭配刚刚好！', pinyin: 'Zài lái fèn shēngcài, jīnzhēngū hé dòufu ba, zhèyàng hūnsù dāpèi gānggāng hǎo!', vi: 'Thêm đĩa xà lách, nấm kim châm với đậu phụ nữa, thịt rau cân bằng vừa đẹp!' },
          { hanzi: '我喜欢土豆片和娃娃菜，顺便再来扎冰酸梅汤解解辣！', pinyin: 'Wǒ xǐhuan tǔdòupiàn hé wáwacài, shùnbiàn zài lái zhā bīng suānméitāng jiějie là!', vi: 'Mình thích khoai tây lát với cải thảo non, tiện gọi bình nước mơ lạnh giải cay!' },
        ],
        coachReply: {
          hanzi: '懂吃！酸梅汤配火锅简直绝了！今晚必须吃开心！',
          pinyin: 'Dǒng chī! Suānméitāng pèi huǒguō jiǎnzhí jué le! Jīnwǎn bìxū chī kāixīn!',
          vi: 'Sành ăn quá! Nước mơ lạnh ăn kèm lẩu thì hết sảy luôn! Tối nay ăn thật đã nhé!',
        },
        nativeUpgrade: {
          hanzi: '加份娃娃菜和菌菇拼盘，再来瓶冰酸梅汤解腻！',
          pinyin: 'Jiā fèn wáwacài hé jūngū pīnpán, zài lái píng bīng suānméitāng jiěnì!',
          whyVi: '"解腻 (jiěnì)" (giải ngấy) là từ người Trung Quốc dùng cực nhiều khi đi ăn nhà hàng!',
        },
      },
    ],
  },
  {
    id: 'zh-native-7',
    dayNum: 7,
    icon: '🚕',
    tag: 'Gọi xe & Đặt ship',
    title: 'Gọi xe công nghệ & Nhận hàng ship như sống ở Trung Quốc',
    subtitle: 'Trao đổi nhanh gọn với tài xế Didi và anh shipper (外卖小哥) không bị lúng túng.',
    textbookVsNative: [
      {
        textbook: '师傅，请把我送到东门。',
        native: '师傅您好，麻烦停东门路口就行，谢谢哈！',
        pinyin: 'Shīfu nínhǎo, máfán tíng dōngmén lùkǒu jiù xíng, xièxie ha!',
        vi: 'Bác tài ơi, phiền bác dừng ở ngã tư cổng Đông là được ạ, cảm ơn bác nha!',
      },
    ],
    opener: {
      hanzi: '喂您好，我是外卖小哥！您的餐已经到小区门口啦，放外卖柜还是送上楼？',
      pinyin: 'Wéi nínhǎo, wǒ shì wàimài xiǎogē! Nín de cān yǐjīng dào xiǎoqū ménkǒu la, fàng wàimàiguì háishi sòng shànglóu?',
      vi: 'Alo chào chị, em là shipper ạ! Đồ ăn tới cổng khu chung cư rồi, để tủ nhận hàng hay mang lên tầng ạ?',
    },
    turns: [
      {
        hints: [
          { hanzi: '麻烦放门口外卖柜就行，辛苦你啦！', pinyin: 'Máfán fàng ménkǒu wàimàiguì jiù xíng, xīnkǔ nǐ la!', vi: 'Phiền bạn bỏ vào tủ nhận hàng ở cổng là được nhé, vất vả cho bạn rồi!' },
          { hanzi: '我现在正好在门口呢，马上出来拿，谢谢师傅！', pinyin: 'Wǒ xiànzài zhènghǎo zài ménkǒu ne, mǎshàng chūlái ná, xièxie shīfu!', vi: 'Mình đúng lúc đang ở cổng đây, ra lấy ngay liền, cảm ơn bạn nhé!' },
        ],
        coachReply: {
          hanzi: '好嘞，已经给您放好啦，取餐码发您手机上了！祝您用餐愉快，记得给个五星好评哦！',
          pinyin: 'Hǎo lei, yǐjīng gěi nín fàng hǎo la, qǔcānmǎ fā nín shǒujī shàng le! Zhù nín yòngcān yúkuài, jìde gěi gè wǔxīng hǎopíng o!',
          vi: 'Dạ vâng, em bỏ ngăn nắp rồi, mã lấy đồ đã gửi qua điện thoại chị! Chúc chị ngon miệng, nhớ cho em 5 sao nhé!',
        },
        nativeUpgrade: {
          hanzi: '放外卖柜就行，我待会儿下去拿，辛苦啦！',
          pinyin: 'Fàng wàimàiguì jiù xíng, wǒ dāihuìr xiàqù ná, xīnkǔ la!',
          whyVi: '"辛苦啦 (xīnkǔ la)" là câu lịch sự người Trung Quốc luôn nói với shipper & bác tài!',
        },
      },
      {
        hints: [
          { hanzi: '收到啦，一定给你五星好评，路上注意安全！', pinyin: 'Shōudào la, yídìng gěi nǐ wǔxīng hǎopíng, lùshàng zhùyì ānquán!', vi: 'Nhận được rồi nha, chắc chắn cho 5 sao, đi đường cẩn thận nhé!' },
        ],
        coachReply: {
          hanzi: '谢谢姐！再见啦！',
          pinyin: 'Xièxie jiě! Zàijiàn la!',
          vi: 'Em cảm ơn chị ạ! Chào chị nha!',
        },
        nativeUpgrade: {
          hanzi: '好嘞收到，一定五星好评，骑车慢点儿哈！',
          pinyin: 'Hǎo lei shōudào, yídìng wǔxīng hǎopíng, qíchē màndiǎnr ha!',
          whyVi: '"骑车慢点儿哈" (Chạy xe chậm cẩn thận nhé) cực ấm áp và đúng văn hóa đời sống Trung Quốc!',
        },
      },
    ],
  },
  {
    id: 'zh-native-8',
    dayNum: 8,
    icon: '💛',
    tag: 'Động viên & Tâm sự',
    title: 'Tâm sự lúc áp lực & An ủi nhau thật ấm lòng',
    subtitle: 'Nói những câu chia sẻ cảm xúc tự nhiên như người thân chứ không sáo rỗng.',
    textbookVsNative: [
      {
        textbook: '别难过，一切都会好的。',
        native: '没事儿的，别给自己太大压力，慢慢来，有我陪着你呢！',
        pinyin: 'Méishìr de, bié gěi zìjǐ tài dà yālì, mànmàn lái, yǒu wǒ péizhe nǐ ne!',
        vi: 'Không sao đâu, đừng tự tạo áp lực quá lớn, cứ từ từ thôi, có mình ở bên bạn mà!',
      },
    ],
    opener: {
      hanzi: '感觉你今天有点儿累呀，是不是最近事情太多、压力有点儿大？想聊聊吗？',
      pinyin: 'Gǎnjué nǐ jīntiān yǒudiǎnr lèi ya, shì bú shì zuìjìn shìqing tài duō, yālì yǒudiǎnr dà? Xiǎng liáoliao ma?',
      vi: 'Cảm giác hôm nay bạn hơi mệt đó, có phải dạo này nhiều việc, hơi áp lực không? Muốn tâm sự chút không?',
    },
    turns: [
      {
        hints: [
          { hanzi: '说实话最近确实有点儿累，不过跟你聊完心情轻松多啦！', pinyin: 'Shuō shíhuà zuìjìn quèshí yǒudiǎnr lèi, búguò gēn nǐ liáo wán xīnqíng qīngsōng duō la!', vi: 'Nói thật dạo này đúng là hơi mệt, nhưng nói chuyện với bạn xong thấy nhẹ nhõm hẳn!' },
          { hanzi: '还好啦，就是偶尔觉得学中文记不住词有点儿着急。', pinyin: 'Hái hǎo la, jiùshì ǒu\'ěr juéde xué Zhōngwén jì bú zhù cí yǒudiǎnr zháojí.', vi: 'Cũng ổn thôi, chỉ thỉnh thoảng thấy học tiếng Trung khó nhớ từ hơi sốt ruột chút.' },
        ],
        coachReply: {
          hanzi: '太正常啦！学语言本来就是慢慢积累的，你现在已经说得特别自然了，别太着急，咱们每天进步一点点就超棒！',
          pinyin: 'Tài zhèngcháng la! Xué yǔyán běnlái jiùshì mànmàn jīlěi de, nǐ xiànzài yǐjīng shuō de tèbié zìrán le, bié tài zháojí, zánmen měitiān jìnbù yìdiǎndiǎn jiù chāo bàng!',
          vi: 'Bình thường quá đi chứ! Học ngoại ngữ vốn là tích lũy dần dần, giờ bạn nói đã tự nhiên lắm rồi, đừng vội, mỗi ngày tiến thêm xíu là quá đỉnh!',
        },
        nativeUpgrade: {
          hanzi: '说实话最近稍微有点儿累，但调整一下心态就好了！',
          pinyin: 'Shuō shíhuà zuìjìn shāowēi yǒudiǎnr lèi, dàn tiáozhěng yíxià xīntài jiù hǎo le!',
          whyVi: '"调整一下心态" (điều chỉnh lại tâm trạng) là cách diễn đạt rất chín chắn và bản xứ!',
        },
      },
      {
        hints: [
          { hanzi: '听你这么一说我又有动力啦！谢谢你一直鼓励我！', pinyin: 'Tīng nǐ zhème yì shuō wǒ yòu yǒu dònglì la! Xièxie nǐ yìzhí gǔlì wǒ!', vi: 'Nghe bạn nói thế mình lại có động lực rồi! Cảm ơn bạn luôn động viên mình!' },
        ],
        coachReply: {
          hanzi: '那必须的！今晚早点儿洗个热水澡好好睡一觉，明天又是元气满满的一天！',
          pinyin: 'Nà bìxū de! Jīnwǎn zǎodiǎnr xǐ gè rèshuǐzǎo hǎohao shuì yí jiào, míngtiān yòu shì yuánqì mǎnmǎn de yì tiān!',
          vi: 'Chuyện đương nhiên mà! Tối nay tắm nước nóng ngủ sớm một giấc thật ngon, mai lại là một ngày tràn đầy năng lượng!',
        },
        nativeUpgrade: {
          hanzi: '听完瞬间被治愈了！今晚好好休息，明天继续冲！',
          pinyin: 'Tīng wán shùnjiān bèi zhìyù le! Jīnwǎn hǎohao xiūxi, míngtiān jìxù chōng!',
          whyVi: '"被治愈了" (được chữa lành) + "继续冲" (tiếp tục chiến tiếp) cực kỳ đời thường và trẻ trung!',
        },
      },
    ],
  },
  {
    id: 'zh-native-9',
    dayNum: 9,
    icon: '🛍️',
    tag: 'Mua sắm & Chọn đồ',
    title: 'Đi shopping thử đồ & Hỏi size, màu sắc tự nhiên',
    subtitle: 'Trao đổi với nhân viên bán hàng cực trôi chảy như người bản xứ đi trung tâm thương mại.',
    textbookVsNative: [
      {
        textbook: '请问这件衣服有大一号的吗？',
        native: '美女，这件还有大一码的吗？我想试穿一下！',
        pinyin: 'Měinǚ, zhè jiàn hái yǒu dà yì mǎ de ma? Wǒ xiǎng shìchuān yíxià!',
        vi: 'Bạn xinh ơi, chiếc này còn lớn hơn 1 size không? Mình muốn mặc thử chút!',
      },
    ],
    opener: {
      hanzi: '您好欢迎光临！您随便看看，喜欢哪款都可以试穿哦，平时一般穿什么码呀？',
      pinyin: 'Nínhǎo huānyíng guānglín! Nín suíbiàn kànkan, xǐhuan nǎ kuǎn dōu kěyǐ shìchuān o, píngshí yìbān chuān shénme mǎ ya?',
      vi: 'Chào chị ạ! Chị cứ xem tự nhiên, thích mẫu nào cứ thử thoải mái, bình thường chị mặc size mấy ạ?',
    },
    turns: [
      {
        hints: [
          { hanzi: '我平时穿M码，麻烦帮我拿一下这件米白色的试试！', pinyin: 'Wǒ píngshí chuān M mǎ, máfán bāng wǒ ná yíxià zhè jiàn mǐbáisè de shìshi!', vi: 'Mình thường mặc size M, phiền bạn lấy giúp chiếc màu trắng kem này thử chút nhé!' },
          { hanzi: '我先随便逛逛，有看中的再叫你哈，谢谢！', pinyin: 'Wǒ xiān suíbiàn guàngguang, yǒu kànzhòng de zài jiào nǐ ha, xièxie!', vi: 'Mình xem tự nhiên trước nhé, ưng cái nào mình gọi bạn nha, cảm ơn!' },
        ],
        coachReply: {
          hanzi: '好的马上给您拿！这件米白色超级显白，试衣间在右手边，您慢走～',
          pinyin: 'Hǎo de mǎshàng gěi nín ná! Zhè jiàn mǐbáisè chāojí xiǎnbái, shìyījiān zài yòushǒubiān, nín mànzǒu~',
          vi: 'Dạ em lấy ngay ạ! Màu trắng kem này cực kỳ tôn da, phòng thử đồ bên tay phải ạ!',
        },
        nativeUpgrade: {
          hanzi: '帮我拿件M码的试试，还有其他浅色系吗？',
          pinyin: 'Bāng wǒ ná jiàn M mǎ de shìshi, hái yǒu qítā qiǎnsèxì ma?',
          whyVi: '"浅色系" (tông màu sáng) và "显白" (tôn da trắng) là từ vựng mua sắm bản xứ siêu đắt giá!',
        },
      },
      {
        hints: [
          { hanzi: '穿起来版型挺好看的，请问今天有活动或者会员折扣吗？', pinyin: 'Chuān qǐlái bǎnxíng tǐng hǎokàn de, qǐngwèn jīntiān yǒu huódòng huòzhě huìyuán zhékòu ma?', vi: 'Mặc lên phom dáng đẹp ghê, cho hỏi hôm nay có chương trình hay giảm giá thành viên không?' },
        ],
        coachReply: {
          hanzi: '有的！今天会员满减可以打八五折，而且还能免费改裤长呢！',
          pinyin: 'Yǒu de! Jīntiān huìyuán mǎnjiǎn kěyǐ dǎ bāwǔ zhé, érqiě hái néng miǎnfèi gǎi kùcháng ne!',
          vi: 'Có ạ! Hôm nay thành viên được giảm 15%, lại còn miễn phí sửa chiều dài nữa ạ!',
        },
        nativeUpgrade: {
          hanzi: '版型和面料都不错，那我就拿这件吧，麻烦帮我包一下！',
          pinyin: 'Bǎnxíng hé miànliào dōu búcuò, nà wǒ jiù ná zhè jiàn ba, máfán bāng wǒ bāo yíxià!',
          whyVi: '"拿这件" (lấy chiếc này) + "包一下" (gói giúp mình) gọn gàng chuẩn dân bản xứ!',
        },
      },
    ],
  },
  {
    id: 'zh-native-10',
    dayNum: 10,
    icon: '✈️',
    tag: 'Du lịch & Check-in',
    title: 'Đi du lịch tự túc, Hỏi đường & Nhờ chụp ảnh đẹp',
    subtitle: 'Nhờ người qua đường chụp ảnh, hỏi góc check-in và quán ăn địa phương siêu dễ thương.',
    textbookVsNative: [
      {
        textbook: '请问你可以帮我拍一张照片吗？',
        native: '不好意思打扰一下，能麻烦帮我拍张照吗？把后面风景带进去就行！',
        pinyin: 'Bù hǎoyìsi dǎrǎo yíxià, néng máfán bāng wǒ pāi zhāng zhào ma? Bǎ hòumiàn fēngjǐng dài jìnqù jiù xíng!',
        vi: 'Xin lỗi làm phiền chút, nhờ bạn chụp giúp mình tấm ảnh được không? Lấy cả phong cảnh đằng sau là được ạ!',
      },
    ],
    opener: {
      hanzi: '你好呀，我看你也在逛古城！你是第一次来这边玩吗？感觉怎么样？',
      pinyin: 'Nǐ hǎo ya, wǒ kàn nǐ yě zài guàng gǔchéng! Nǐ shì dì yī cì lái zhèbiān wán ma? Gǎnjué zěnmeyàng?',
      vi: 'Chào bạn nha, thấy bạn cũng đang dạo cổ trấn! Bạn lần đầu tới đây chơi à? Thấy sao?',
    },
    turns: [
      {
        hints: [
          { hanzi: '是呀，第一次来！这里风景太出片了，就是人稍微有点儿多！', pinyin: 'Shì ya, dì yī cì lái! Zhèlǐ fēngjǐng tài chūpiàn le, jiùshì rén shāowēi yǒudiǎnr duō!', vi: 'Đúng rồi, lần đầu tới! Cảnh ở đây lên hình đẹp mê ly luôn, mỗi tội hơi đông người xíu!' },
          { hanzi: '对呀！对了，附近有没有本地人常去的小吃店推荐呀？', pinyin: 'Duì ya! Duì le, fùjìn yǒu méiyǒu běndìrén cháng qù de xiǎochīdiàn tuījiàn ya?', vi: 'Đúng nha! À đúng rồi, gần đây có quán ăn vặt nào người địa phương hay ăn không chỉ mình với?' },
        ],
        coachReply: {
          hanzi: '哈哈你问对人啦！往前直走过桥右拐，巷子里有家老字号小吃店，性价比超高！',
          pinyin: 'Hāhā nǐ wèn duì rén la! Wǎng qián zhízǒu guòqiáo yòuguǎi, xiàngzi lǐ yǒu jiā lǎozìhào xiǎochīdiàn, xìngjiàbǐ chāo gāo!',
          vi: 'Haha hỏi đúng người rồi đó! Đi thẳng qua cầu rẽ phải, trong hẻm có quán ăn vặt lâu đời, ngon bổ rẻ cực kỳ!',
        },
        nativeUpgrade: {
          hanzi: '这里也太出片了吧！顺便问一下附近有啥本地人爱吃的馆子？',
          pinyin: 'Zhèlǐ yě tài chūpiàn le ba! Shùnbiàn wèn yíxià fùjìn yǒu shá běndìrén ài chī de guǎnzi?',
          whyVi: '"出片 (chūpiàn)" = chụp ảnh cực ăn hình — từ khóa du lịch hot nhất của người Trung Quốc!',
        },
      },
      {
        hints: [
          { hanzi: '太感谢啦！顺便能麻烦你帮我拍张照片吗？谢谢呀！', pinyin: 'Tài gǎnxiè la! Shùnbiàn néng máfán nǐ bāng wǒ pāi zhāng zhàopiàn ma? Xièxie ya!', vi: 'Cảm ơn nhiều nha! Tiện thể nhờ bạn chụp giúp mình tấm ảnh được không?' },
        ],
        coachReply: {
          hanzi: '没问题交给我！来，往左站一点儿光线更好，三、二、一，咔嚓！哇拍得超美！',
          pinyin: 'Méi wèntí jiāo gěi wǒ! Lái, wǎng zuǒ zhàn yìdiǎnr guāngxiàn gèng hǎo, sān, èr, yī, kāchā! Wā pāi de chāo měi!',
          vi: 'Không vấn đề cứ để mình! Nào, đứng dịch sang trái chút ánh sáng đẹp hơn, 3-2-1 tách! Oa chụp đẹp xuất sắc!',
        },
        nativeUpgrade: {
          hanzi: '哇你拍照技术也太好了吧，太感谢你啦，玩得开心！',
          pinyin: 'Wā nǐ pāizhào jìshù yě tài hǎo le ba, tài gǎnxiè nǐ la, wán de kāixīn!',
          whyVi: 'Khen tay nghề chụp ảnh + chúc chơi vui ("玩得开心") là cách kết chuyện cực duyên!',
        },
      },
    ],
  },
  {
    id: 'zh-native-11',
    dayNum: 11,
    icon: '🏠',
    tag: 'Gia đình & Cuối tuần',
    title: 'Trò chuyện ấm áp trong gia đình mỗi tối',
    subtitle: 'Hỏi han nhau sau một ngày làm việc, bàn thực đơn tối và kế hoạch cuối tuần.',
    textbookVsNative: [
      {
        textbook: '你今天工作累吗？晚饭想吃什么？',
        native: '回来啦！今天上班累不累呀？晚上想吃点儿啥，我来做！',
        pinyin: 'Huílái la! Jīntiān shàngbān lèi bù lèi ya? Wǎnshang xiǎng chī diǎnr shá, wǒ lái zuò!',
        vi: 'Về rồi à! Nay đi làm có mệt không? Tối muốn ăn gì để mình nấu cho!',
      },
    ],
    opener: {
      hanzi: '回来啦！今天外面挺热的吧？先喝口水歇会儿，晚上想吃点儿啥？',
      pinyin: 'Huílái la! Jīntiān wàimiàn tǐng rè de ba? Xiān hē kǒu shuǐ xiē huìr, wǎnshang xiǎng chī diǎnr shá?',
      vi: 'Về rồi à! Nay ngoài trời nóng lắm đúng không? Uống ngụm nước nghỉ lát đi, tối muốn ăn gì nè?',
    },
    turns: [
      {
        hints: [
          { hanzi: '别太麻烦啦，随便炒两个家常菜、煲个汤就挺香的！', pinyin: 'Bié tài máfán la, suíbiàn chǎo liǎng gè jiāchángcài, bāo gè tāng jiù tǐng xiāng de!', vi: 'Đừng cầu kỳ quá nha, xào đại hai món cơm nhà, nấu nồi canh là ngon rồi!' },
          { hanzi: '今天辛苦你啦，咱们一起做饭吧，我帮你洗菜切菜！', pinyin: 'Jīntiān xīnkǔ nǐ la, zánmen yìqǐ zuòfàn ba, wǒ bāng nǐ xǐcài qiēcài!', vi: 'Nay bạn vất vả rồi, mình cùng nấu cơm nhé, mình rửa rau cắt rau phụ bạn!' },
        ],
        coachReply: {
          hanzi: '好呀，两个人一起做饭又快又温馨！对了，这周末咱们要不要带家人去郊外透透气？',
          pinyin: 'Hǎo ya, liǎng gè rén yìqǐ zuòfàn yòu kuài yòu wēnxīn! Duì le, zhè zhōumò zánmen yào bú yào dài jiārén qù jiāowài tòutou qì?',
          vi: 'Ừa, hai người cùng nấu vừa nhanh vừa ấm cúng! À đúng rồi, cuối tuần này có muốn đưa cả nhà ra ngoại ô hít thở không khí không?',
        },
        nativeUpgrade: {
          hanzi: '别忙活太累啦，简单弄两个家常菜就行，我来打下手！',
          pinyin: 'Bié mánghuo tài lèi la, jiǎndān nòng liǎng gè jiāchángcài jiù xíng, wǒ lái dǎxiàshǒu!',
          whyVi: '"打下手 (dǎxiàshǒu)" = phụ bếp / phụ giúp — câu cửa miệng siêu ngọt trong gia đình Trung Quốc!',
        },
      },
      {
        hints: [
          { hanzi: '太赞了！周末去郊外野餐、晒晒太阳肯定特别舒服！', pinyin: 'Tài zàn le! Zhōumò qù jiāowài yěcān, shàishai tàiyáng kěndìng tèbié shūfu!', vi: 'Quá tuyệt! Cuối tuần đi ngoại ô dã ngoại tắm nắng chắc chắn siêu thoải mái!' },
        ],
        coachReply: {
          hanzi: '那就这么说定啦！明天我顺便把零食和水果买齐！',
          pinyin: 'Nà jiù zhème shuōdìng la! Míngtiān wǒ shùnbiàn bǎ língshí hé shuǐguǒ mǎiqí!',
          vi: 'Vậy chốt thế nhé! Mai mình tiện mua đủ đồ ăn vặt với hoa quả luôn!',
        },
        nativeUpgrade: {
          hanzi: '好主意！周末全家一起出去散散心，想想就开心！',
          pinyin: 'Hǎo zhǔyi! Zhōumò quánjiā yìqǐ chūqù sànsan xīn, xiǎngxiang jiù kāixīn!',
          whyVi: '"散散心" (giải khuây, thư giãn) + "想想就开心" (nghĩ thôi đã thấy vui) nghe cực mượt!',
        },
      },
    ],
  },
  {
    id: 'zh-native-12',
    dayNum: 12,
    icon: '💼',
    tag: 'Công sở & Đồng nghiệp',
    title: 'Nhờ đồng nghiệp hỗ trợ & Phối hợp cực chuyên nghiệp',
    subtitle: 'Nói chuyện với đồng nghiệp Trung Quốc vừa lịch sự vừa gần gũi, không bị cứng như email.',
    textbookVsNative: [
      {
        textbook: '请帮我检查一下这个文件。',
        native: '亲，方便帮我扫一眼这份PPT吗？改完我请你喝咖啡！',
        pinyin: 'Qīn, fāngbiàn bāng wǒ sǎo yì yǎn zhè fèn PPT ma? Gǎi wán wǒ qǐng nǐ hē kāfēi!',
        vi: 'Bạn ơi, tiện ngó giúp mình bản PPT này xíu không? Sửa xong mình mời cà phê nhé!',
      },
    ],
    opener: {
      hanzi: '嗨，在忙吗？我刚把明天的会议资料整理好了，方便帮我把把关、看一眼吗？',
      pinyin: 'Hāi, zài máng ma? Wǒ gāng bǎ míngtiān de huìyì zīliào zhěnglǐ hǎo le, fāngbiàn bāng wǒ bǎbaguān, kàn yì yǎn ma?',
      vi: 'Hi, đang bận không? Mình vừa soạn xong tài liệu họp ngày mai, tiện xem qua góp ý giúp mình một chút không?',
    },
    turns: [
      {
        hints: [
          { hanzi: '不忙不忙，你直接发我吧，我马上帮你仔细看一眼！', pinyin: 'Bù máng bù máng, nǐ zhíjiē fā wǒ ba, wǒ mǎshàng bāng nǐ zǐxì kàn yì yǎn!', vi: 'Không bận đâu, bạn cứ gửi thẳng qua mình nhé, mình xem kỹ giúp bạn ngay!' },
          { hanzi: '我手头这个表十分钟弄完，弄完立刻帮你看，没问题！', pinyin: 'Wǒ shǒutóu zhège biǎo shí fēnzhōng nòng wán, nòng wán lìkè bāng nǐ kàn, méi wèntí!', vi: 'Mình làm xong bảng này 10 phút nữa là xem giúp bạn liền, không vấn đề!' },
        ],
        coachReply: {
          hanzi: '太靠谱啦！发你啦，重点帮我看看第三页的数据有没有错漏，感激不尽！',
          pinyin: 'Tài kàopǔ la! Fā nǐ la, zhòngdiǎn bāng wǒ kànkan dì sān yè de shùjù yǒu méiyǒu cuòlòu, gǎnjī bú jìn!',
          vi: 'Đáng tin cậy quá đi! Gửi bạn rồi nha, xem kỹ giúp mình số liệu trang 3 có sai sót gì không, cảm ơn ngàn lần!',
        },
        nativeUpgrade: {
          hanzi: '没问题，发过来吧，我顺手帮你把数据核对一下！',
          pinyin: 'Méi wèntí, fā guòlái ba, wǒ shùnshǒu bāng nǐ bǎ shùjù héduì yíxià!',
          whyVi: '"顺手" (tiện tay) + "核对一下" (đối chiếu kiểm tra) nghe vừa chuyên nghiệp vừa cực thân thiện!',
        },
      },
      {
        hints: [
          { hanzi: '收到啦！看完有什么建议我直接在文档里标出来哈！', pinyin: 'Shōudào la! Kàn wán yǒu shénme jiànyì wǒ zhíjiē zài wéndàng lǐ biāo chūlái ha!', vi: 'Nhận được rồi nha! Xem xong có góp ý gì mình đánh dấu thẳng trong file luôn nhé!' },
        ],
        coachReply: {
          hanzi: '爱你！合作起来就是爽快，下午茶我请你！',
          pinyin: 'Ài nǐ! Hézuò qǐlái jiùshì shuǎngkuài, xiàwǔchá wǒ qǐng nǐ!',
          vi: 'Yêu thế! Làm việc chung quá ăn ý luôn, trà chiều mình mời nhé!',
        },
        nativeUpgrade: {
          hanzi: '放心交给我，二十分钟内给你反馈！',
          pinyin: 'Fàngxīn jiāo gěi wǒ, èrshí fēnzhōng nèi gěi nǐ fǎnkuì!',
          whyVi: 'Cho mốc thời gian rõ ("二十分钟内给你反馈") giúp đồng nghiệp đánh giá bạn cực kỳ chuyên nghiệp!',
        },
      },
    ],
  },
  {
    id: 'zh-native-13',
    dayNum: 13,
    icon: '🌦️',
    tag: 'Thời tiết & Giao mùa',
    title: 'Bắt chuyện cực tự nhiên về Thời tiết & Chăm sóc sức khỏe',
    subtitle: 'Cách mở lời xã giao an toàn nhất với bất kỳ ai người Trung Quốc.',
    textbookVsNative: [
      {
        textbook: '今天天气很冷，你要多穿衣服。',
        native: '今天降温好猛呀，出门一定把外套穿上，可别着凉了！',
        pinyin: 'Jīntiān jiàngwēn hǎo měng ya, chūmén yídìng bǎ wàitào chuānshàng, kě bié zháoliáng le!',
        vi: 'Nay nhiệt độ giảm mạnh ghê, ra ngoài nhớ khoác áo vào, đừng để cảm lạnh nhé!',
      },
    ],
    opener: {
      hanzi: '今天早晚温差也太大了吧！你出门带外套了吗？别着凉了哦！',
      pinyin: 'Jīntiān zǎowǎn wēnchā yě tài dà le ba! Nǐ chūmén dài wàitào le ma? Bié zháoliáng le o!',
      vi: 'Nay sáng tối chênh lệch nhiệt độ kinh khủng luôn! Ra ngoài bạn có mang áo khoác không? Đừng để cảm lạnh nha!',
    },
    turns: [
      {
        hints: [
          { hanzi: '带啦带啦！换季的时候最容易感冒了，你也要注意保暖呀！', pinyin: 'Dài la dài la! Huànjì de shíhou zuì róngyì gǎnmào le, nǐ yě yào zhùyì bǎonuǎn ya!', vi: 'Có mang chứ! Lúc giao mùa dễ bị cảm nhất đấy, bạn cũng nhớ giữ ấm nha!' },
        ],
        coachReply: {
          hanzi: '哈哈谢谢关心！这种天气最适合泡杯热姜茶或者去吃顿热腾腾的砂锅！',
          pinyin: 'Hāhā xièxie guānxīn! Zhè zhǒng tiānqì zuì shìhé pào bēi rè jiāngchá huòzhě qù chī dùn rèténgténg de shāguō!',
          vi: 'Haha cảm ơn bạn quan tâm! Thời tiết này hợp nhất pha ly trà gừng nóng hoặc ăn nồi cơm niêu nóng hổi!',
        },
        nativeUpgrade: {
          hanzi: '多亏看了天气预报带了件风衣，你也要多穿点儿哈！',
          pinyin: 'Duōkuī kàn le tiānqì yùbào dài le jiàn fēngyī, nǐ yě yào duō chuān diǎnr ha!',
          whyVi: '"多亏..." (may nhờ...) là từ nối cực kỳ tự nhiên trong hội thoại bản xứ!',
        },
      },
    ],
  },
  {
    id: 'zh-native-14',
    dayNum: 14,
    icon: '🎬',
    tag: 'Phim ảnh & Giải trí',
    title: 'Tám chuyện phim hay, nhạc & Podcast tiếng Trung',
    subtitle: 'Học cách giới thiệu bộ phim / bài hát yêu thích bằng 强烈安利 (nhiệt liệt đề cử)!',
    textbookVsNative: [
      {
        textbook: '这部电影非常好看，我推荐你看。',
        native: '这部剧太上头了，强烈安利给你，看完根本停不下来！',
        pinyin: 'Zhè bù jù tài shàngtóu le, qiángliè ānlì gěi nǐ, kàn wán gēnběn tíng bù xiàlái!',
        vi: 'Bộ phim này cuốn xỉu luôn, nhiệt liệt đề cử cho bạn, xem rồi không dứt ra được!',
      },
    ],
    opener: {
      hanzi: '最近剧荒啦，你最近有没有追什么好看的中文剧或者综艺呀？快安利给我！',
      pinyin: 'Zuìjìn jùhuāng la, nǐ zuìjìn yǒu méiyǒu zhuī shénme hǎokàn de Zhōngwénjù huòzhě zōngyì ya? Kuài ānlì gěi wǒ!',
      vi: 'Dạo này đói phim quá, gần đây bạn có cày bộ phim hay show Trung Quốc nào cuốn không? Đề cử mình ngay với!',
    },
    turns: [
      {
        hints: [
          { hanzi: '我最近在看一部都市生活剧，台词特别实用，顺便还能练中文听力！', pinyin: 'Wǒ zuìjìn zài kàn yí bù dūshì shēnghuójù, táicí tèbié shíyòng, shùnbiàn hái néng liàn Zhōngwén tīnglì!', vi: 'Dạo này mình đang xem bộ phim đời sống đô thị, lời thoại rất thực tế, tiện luyện nghe tiếng Trung luôn!' },
        ],
        coachReply: {
          hanzi: '哇一举两得！看现代剧确实最容易学到地道口语，快把剧名发给我，今晚就追！',
          pinyin: 'Wā yìjǔ liǎngdé! Kàn xiàndàijù quèshí zuì róngyì xuédào dìdào kǒuyǔ, kuài bǎ jùmíng fā gěi wǒ, jīnwǎn jiù zhuī!',
          vi: 'Oa một công đôi việc! Xem phim hiện đại đúng là dễ học khẩu ngữ bản xứ nhất, gửi tên phim cho mình ngay, tối nay cày liền!',
        },
        nativeUpgrade: {
          hanzi: '强推最近那部生活剧，既解压又能跟着练地道发音！',
          pinyin: 'Qiángtuī zuìjìn nà bù shēnghuójù, jì jiěyā yòu néng gēnzhe liàn dìdào fāyīn!',
          whyVi: '"强推" (cực lực đề cử) + "解压" (xả stress) đúng 100% ngôn ngữ đời thường Trung Quốc!',
        },
      },
    ],
  },
  {
    id: 'zh-native-15',
    dayNum: 15,
    icon: '👋',
    tag: 'Chào tạm biệt & Hẹn lại',
    title: 'Kết thúc cuộc trò chuyện & Hẹn gặp lại thật duyên',
    subtitle: 'Bỏ câu khô khan "再见", chào tạm biệt ấm áp như người bản xứ thực thụ!',
    textbookVsNative: [
      {
        textbook: '时间不早了，我先走了，再见。',
        native: '天不早啦，那我就先撤啦，到家给你发消息，回头见！',
        pinyin: 'Tiān bù zǎo la, nà wǒ jiù xiān chè la, dàojiā gěi nǐ fā xiāoxi, huítóu jiàn!',
        vi: 'Trời cũng muộn rồi, vậy mình xin phép về trước nha, tới nhà mình nhắn tin cho, hẹn gặp lại!',
      },
    ],
    opener: {
      hanzi: '今天跟你聊天太开心了，不知不觉都这么晚了！回去路上要注意安全哦！',
      pinyin: 'Jīntiān gēn nǐ liáotiān tài kāixīn le, bùzhī bùjué dōu zhème wǎn le! Huíqù lùshàng yào zhùyì ānquán o!',
      vi: 'Hôm nay nói chuyện với bạn vui quá trời, thoáng cái đã muộn thế này rồi! Đường về nhớ cẩn thận nhé!',
    },
    turns: [
      {
        hints: [
          { hanzi: '我也是，今天聊得超尽兴！到家我给你报个平安，晚安啦！', pinyin: 'Wǒ yě shì, jīntiān liáo de chāo jìnxìng! Dàojiā wǒ gěi nǐ bào gè píng\'ān, wǎn\'ān la!', vi: 'Mình cũng thế, nay tám đã đời luôn! Về tới nhà mình báo bình an nhé, ngủ ngon nha!' },
        ],
        coachReply: {
          hanzi: '好嘞，等你消息哦！明天咱们继续一起练地道中文，晚安好梦～',
          pinyin: 'Hǎo lei, děng nǐ xiāoxi o! Míngtiān zánmen jìxù yìqǐ liàn dìdào Zhōngwén, wǎn\'ān hǎomèng~',
          vi: 'Okela, đợi tin nhắn bạn nha! Mai tụi mình lại luyện tiếng Trung bản xứ tiếp nhé, ngủ ngon mơ đẹp~',
        },
        nativeUpgrade: {
          hanzi: '今天太开心啦，到家报平安，咱们明天继续聊哈！',
          pinyin: 'Jīntiān tài kāixīn la, dàojiā bào píng\'ān, zánmen míngtiān jìxù liáo ha!',
          whyVi: '"到家报平安" (Về tới nhà nhắn báo bình an) là câu tạm biệt tinh tế và ấm áp nhất!',
        },
      },
    ],
  },
];

// Chọn tự động chủ đề giao tiếp bản xứ của NGÀY HÔM NAY theo giờ Việt Nam (UTC+7)
export function getTodayNativeTopic(now = new Date()) {
  const vnTime = new Date(now.getTime() + 7 * 3600 * 1000);
  const dayOfYear = Math.floor(
    (Date.UTC(vnTime.getUTCFullYear(), vnTime.getUTCMonth(), vnTime.getUTCDate()) -
      Date.UTC(vnTime.getUTCFullYear(), 0, 0)) /
      86400000
  );
  return ZH_DAILY_NATIVE_TOPICS[dayOfYear % ZH_DAILY_NATIVE_TOPICS.length];
}
